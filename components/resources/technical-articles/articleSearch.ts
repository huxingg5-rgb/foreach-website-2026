import type { ClassifiedTechnicalArticleItem as Article } from "@/data/resources/technical-articles/technical-articles.types";

// Preserve vowel signs in Hindi and the original searchable text in every locale.
export function normalizeArticleText(value: string) {
  return value.normalize("NFKC").toLowerCase()
    .replace(/[\u00c0-\u024f\u1e00-\u1eff]/gu, c => c.normalize("NFD").replace(/\p{M}/gu, ""))
    .replace(/ß/g, "ss").replace(/ё/g, "е")
    .replace(/[\s\p{Pd}_]+/gu, " ")
    .replace(/\b(dpgl|dpl) *(\d+h?) *(bs|ds|bb|db)\b/g, "$1$2 $3")
    .trim();
}

// Keep technical phrases intact so that "high" and "pressure" in unrelated
// sentences don't qualify an article. Aliases apply to whole query terms only.
const groups = [
  ["high pressure", "हाई प्रेशर"], ["height pressure"], ["diaphragm pump", "diaphragm pumps"],
  ["micro", "miniature"], ["rigid tubing", "rigid tube", "hard tube", "hard tubing"],
  ["installation", "install", "installing", "montage"], ["wiring", "wire connection"],
  ["alta presion"], ["alta pressione"], ["haute pression"], ["высокое давление", "высокого давления"],
  ["tubo rigido", "tubos rigidos", "tubi rigidi"], ["tube rigide", "tubes rigides"],
  ["경질 튜브"],
  ["安装", "装配"], ["接管", "连接管路"], ["检漏", "泄漏检查"],
];
const aliases = new Map<string, string[]>();
for (const group of groups) {
  for (const term of group) aliases.set(term, group.filter(other => other !== term));
}

// Split Chinese technical compounds, including queries without spaces next to a model.
const chineseTerms = /(隔膜泵|柱塞泵|注射泵|蠕动泵|隔膜|微型|高压|低压|背压|无刷|有刷|硬管|软管|接头|卡套|安装|装配|接管|接线|调速|选型|检漏|泄漏|流量|压力|测试|故障|排查)/u;

function splitTerms(query: string) {
  const words = query.replace(/(\p{Script=Han}+)/gu, " $1 ").trim().split(/\s+/);
  const terms: string[] = [];
  for (let i = 0; i < words.length; i++) {
    const pair = words[i] + " " + words[i + 1];
    // Treat suffixes as part of a model, including unknown suffixes: ZZ
    // must not match a DPL30H article that happens to mention a nozzle.
    if (aliases.has(pair) || /^[a-z]+\d+[a-z0-9]* [a-z]{1,2}$/.test(pair)) {
      terms.push(pair);
      i++;
    } else {
      terms.push(...words[i].split(chineseTerms).filter(Boolean));
    }
  }
  return [...new Set(terms)];
}

function indexArticle(article: Article, category: string) {
  const title = normalizeArticleText(article.title);
  const tags = article.tags.map(normalizeArticleText);
  const summary = normalizeArticleText(article.summary);
  const products = [...article.relatedProducts, ...(article.relationKeys ?? [])].map(normalizeArticleText);
  const body = normalizeArticleText([article.date, category,
    ...article.content.map(block => block.title + " " + block.content)].join("\n"));
  return { article, title, tags, summary, products, body };
}

type Document = ReturnType<typeof indexArticle>;

function contains(text: string, term: string) {
  if (!text.includes(term)) return false;
  // A complete model like DPL30 must not be treated as a prefix of DPL30H.
  if (/^[a-z]+\d+[a-z0-9]*(?: [a-z]{1,2})?$/.test(term)) {
    return new RegExp("\\b" + term + "\\b").test(text);
  }
  return true;
}

function fieldScore(doc: Document, term: string) {
  if (doc.title === term) return 10;
  if (doc.tags.includes(term)) return 8;
  if (contains(doc.title, term)) return 6;
  if (doc.tags.some(tag => contains(tag, term))) return 5;
  if (contains(doc.summary, term)) return 4;
  return 0;
}

function score(doc: Document, query: string, terms: string[]) {
  const direct = fieldScore(doc, query);
  if (direct >= 8) return 100 + direct;
  if (direct === 6) return 100;
  let total = 0;
  let expanded = false;
  for (const term of terms) {
    let strength = fieldScore(doc, term);
    if (!strength) {
      strength = Math.max(0, ...(aliases.get(term) ?? []).map(alias => fieldScore(doc, alias)));
      if (!strength) {
        total = 0;
        break;
      }
      expanded = true;
    }
    total += strength;
  }
  // Allow separated terms across the card, but require a contiguous phrase
  // in the long text. A loose match throughout a long article creates noise.
  if (total && !expanded) return 50 + total / terms.length + direct;
  if (direct) return 40 + direct;
  if (doc.products.some(product => contains(product, query))) return 35;
  if (contains(doc.body, query)) return 30;
  return total ? 10 + total / terms.length : 0;
}

// One insertion, deletion, substitution or adjacent transposition.
function oneEdit(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a.length < b.length) return oneEdit(b, a);
  let i = 0;
  while (i < b.length && a[i] === b[i]) i++;
  if (a.length > b.length) return a.slice(i + 1) === b.slice(i);
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

function suggest(query: string, vocabulary: Set<string>) {
  // "height" is valid in "suction height". Correct only this specific phrase.
  if (/\bheight pressure\b/u.test(query)) return query.replace(/\bheight pressure\b/u, "high pressure");
  const words = query.split(" ");
  for (const [index, word] of words.entries()) {
    if (!/^[\p{Script=Latin}\p{Script=Cyrillic}]{5,32}$/u.test(word) || vocabulary.has(word)) continue;
    const candidates = [...vocabulary].filter(candidate => oneEdit(word, candidate));
    if (candidates.length === 1) {
      words[index] = candidates[0];
      return words.join(" ");
    }
  }
}

export function createArticleSearch(articles: Article[], categoryLabel: (article: Article) => string) {
  // Most visits start on the topic card. Index only on the first actual query.
  let index: Document[] | undefined;
  const vocabulary = new Set<string>();
  return (value: string, category?: string, originalOnly = false) => {
    const query = normalizeArticleText(value);
    const inCategory = (a: Article) => !category || category === a.primaryCategory || category === a.secondaryCategory;
    if (!value.trim()) {
      const items = articles.filter(inCategory);
      if (!category) items.sort((a, b) => b.date.localeCompare(a.date));
      return { articles: items };
    }
    if (!query) return { articles: [] };
    if (!index) {
      index = articles.map(article => indexArticle(article, categoryLabel(article)));
      for (const doc of index) {
        for (const field of [doc.title, ...doc.tags]) {
          for (const word of field.split(" ")) {
            if (/^[\p{Script=Latin}\p{Script=Cyrillic}]{5,32}$/u.test(word)) vocabulary.add(word);
          }
        }
      }
    }
    const scope = index.filter(doc => inCategory(doc.article));
    function rank(text: string) {
      const terms = splitTerms(text);
      return scope.map(doc => ({ article: doc.article, score: score(doc, text, terms) }))
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score || b.article.date.localeCompare(a.article.date))
        .map(item => item.article);
    }
    const matches = rank(query);
    if (!matches.length && !originalOnly) {
      const corrected = suggest(query, vocabulary);
      if (corrected) {
        const alternatives = rank(corrected);
        if (alternatives.length) return { articles: alternatives, corrected };
      }
    }
    return { articles: matches };
  };
}
