// Run with node --import tsx --test scripts/resources/technical-article-search.test.ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { createArticleSearch, normalizeArticleText } from "../../components/resources/technical-articles/articleSearch";
import type { ClassifiedTechnicalArticleItem as Article } from "../../data/resources/technical-articles/technical-articles.types";

function sample(title: string, overrides: Partial<Article> = {}): Article {
  return {
    id: title, slug: title, title, summary: "", tags: [], content: [], relatedProducts: [],
    primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps",
    category: "pumps-valves", coverImage: "", date: "2026-01-01", ...overrides,
  };
}

test("matches across card fields, ranks stronger fields first and keeps exact body matches", () => {
  const cards = [
    sample("Newer", { date: "2026-02-01", tags: ["High pressure"] }),
    sample("Older", { tags: ["High pressure"] }),
    sample("Summary", { summary: "High pressure" }),
    sample("Body", { content: [{ title: "", content: "High pressure" }] }),
    sample("High pressure"),
    sample("Noise", { content: [{ title: "High flow", content: "Check inlet pressure." }] }),
  ];
  const search = createArticleSearch(cards, () => "Pumps");
  assert.deepEqual(search("high-pressure").articles.map(a => a.title),
    ["High pressure", "Newer", "Older", "Summary", "Body"]);
  assert.deepEqual(search("", "pumps").articles, cards);
  assert.equal(search("   ").articles[0].title, "Newer");
  assert.equal(search("high pressure", "valves").articles.length, 0);
});

test("uses aliases, typo fallback and a literal opt-out without changing valid phrases or model numbers", () => {
  const pump = sample("Miniature diaphragm pump", { tags: ["High pressure", "Rigid tubing", "DPL30H-BS"] });
  const height = sample("Suction height");
  const search = createArticleSearch([pump, height], () => "Pumps");
  for (const query of ["micro pump", "hard tube", "tubing rigid", "high pressure pump"]) {
    assert.deepEqual(search(query).articles, [pump], query);
  }
  assert.deepEqual(search("suction height").articles, [height]);
  assert.equal(search("suction height").corrected, undefined);
  assert.equal(search("height pressure").corrected, "high pressure");
  assert.deepEqual(search("height pressure", undefined, true).articles, []);
  for (const typo of ["pressuer", "presure", "presssure", "pressuro"]) {
    assert.equal(search(typo).corrected, "pressure", typo);
  }
  for (const query of ["DPL30", "DPL30H DS", "DPL30H-BB", "DPL30H ZZ", "DPL30X", "DPL3OH", "---"]) {
    assert.deepEqual(search(query).articles, [], query);
    assert.equal(search(query).corrected, undefined);
  }
  assert.notEqual(normalizeArticleText("पंप"), normalizeArticleText("पप"));
  assert.equal(normalizeArticleText("PRESIÓN"), "presion");
});

test("all localized article lists preserve navigation order and find the installation article", async t => {
  // Match the local Next server. Without development mode the Italian and
  // Hindi draft link resolvers intentionally fall back to English cards.
  Object.assign(process.env, { NODE_ENV: "development" });
  const { getTechnicalArticlesPageData } = await import("../../services/resources/technical-articles/getTechnicalArticlesPageData");
  const { getGermanTechnicalArticlesPageData } = await import("../../services/resources/technical-articles/getGermanTechnicalArticlesPageData");
  const { getHindiTechnicalArticlesPageData } = await import("../../services/resources/technical-articles/getHindiTechnicalArticlesPageData");
  const { getItalianTechnicalArticlesPageData } = await import("../../services/resources/technical-articles/getItalianTechnicalArticlesPageData");
  const queries = {
    "zh-CN": ["高压安装", "高压泵安装", "高压隔膜泵安装", "硬管安装", "DPL30H 安装", "DPL30H安装"],
    en: ["DPL30H installation", "high pressure installation", "rigid tubing installation", "installation DPL30H"],
    es: ["DPL30H instalación", "DPL30H instalacion", "alta presión instalación"],
    fr: ["DPL30H installation", "haute pression installation"],
    ko: ["DPL30H 설치", "고압 설치"],
    ru: ["DPL30H монтаж", "высокое давление монтаж"],
    de: ["DPL30H Montage", "Hochdruck Montage"],
    it: ["DPL30H installazione", "alta pressione installazione"],
    hi: ["DPL30H स्थापना", "हाई प्रेशर स्थापना"],
  };
  for (const locale of Object.keys(queries) as Array<keyof typeof queries>) {
    const page = locale === "de" ? getGermanTechnicalArticlesPageData()
      : locale === "it" ? getItalianTechnicalArticlesPageData()
      : locale === "hi" ? getHindiTechnicalArticlesPageData() : getTechnicalArticlesPageData(locale);
    const { articles } = page;
    await t.test(locale + " (" + articles.length + " articles)", () => {
      const target = articles.find(a => a.slug === (locale === "zh-CN"
        ? "dpl30h-hard-tube-installation" : "high-pressure-diaphragm-pump-rigid-tubing-installation"));
      assert.ok(target);
      const search = createArticleSearch(articles, () => "");
      const originalOrder = articles.map(a => a.id);
      for (const query of [...queries[locale], "DPL30H-BS", "ＤＰＬ３０Ｈ－ＢＳ", "dpl30h bs", "DPL30HBS"]) {
        assert.equal(search(query).articles[0]?.slug, target.slug, query);
      }
      for (const model of ["DPL30H-DS", "DPL30H ZZ", "DPL30"]) {
        assert(!search(model).articles.includes(target), model);
      }
      assert.equal(search("DPL30H ZZ").articles.length, 0);
      for (const category of ["pumps", "miniature-diaphragm-pumps"]) {
        assert.equal(search(queries[locale][0], category).articles[0]?.slug, target.slug);
      }
      assert.equal(search("DPL30H BS", "valves").articles.length, 0);
      if (locale === "en") {
        const high = search("high pressure");
        assert(high.articles.includes(target));
        for (const q of ["HIGH  pressure", "high-pressure", "height pressure"]) {
          assert.deepEqual(search(q).articles, high.articles);
        }
        assert.equal(search("height pressure").corrected, "high pressure");
        assert(search("suction height").articles.length > 0);
        assert.equal(search("suction height").corrected, undefined);
      }
      for (const article of articles) {
        assert(search(article.title).articles.includes(article), article.title);
      }
      assert.deepEqual(articles.map(a => a.id), originalOrder);
      assert.deepEqual(search("", "pumps").articles, articles.filter(a => a.primaryCategory === "pumps"));
    });
  }
});
