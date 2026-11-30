import zh from "./zh-CN.json";
import en from "./en.json";
import es from "./es.json";
import fr from "./fr.json";
import ko from "./ko.json";
import ru from "./ru.json";
import de from "./de.json";
import it from "./it.json";
import hi from "./hi.json";
import { coverImage, productPath } from "../../quick-disconnect-fitting-locales/shared";
import { FITTING_PUBLISHED_PRODUCTS } from "@/data/products/selection/fitting-publication.generated";
import type {
  DiaphragmPumpEngineeringArticleCopy,
  EngineeringArticleBlock,
  EngineeringArticleLink,
} from "../../diaphragm-pump-engineering-article.types";

export const couplingSealLifeVideoId = "youtube-quick-connect-sealing-compatibility";
export const couplingSealLifeAnchors = [
  "leak-signs", "cycle-wear", "seal-materials", "leak-testing", "maintenance", "series-selection",
] as const;

export const couplingSealLifeModels = [
  "Q2002-PNV-SACN", "Q4006-PNV-SPPE", "Q6008-PNV-SPPE",
] as const;

const texts = { "zh-CN": zh, en, es, fr, ko, ru, de, it, hi };
type ArticleLocale = keyof typeof texts;

// Series figures from the same standard configurations as the pressure guide.
// The temperature/pressure envelope of the assembled pair remains model-specific.
const series = [
  { model: "Q20", nominal: "1/8″", tubing: "1.6–6.4", materials: "POM + NBR / PP + EPDM", pressure: "8.3" },
  { model: "Q40", nominal: "1/4″", tubing: "6.4–9.5", materials: "POM + NBR / PP + EPDM", pressure: "8.3" },
  { model: "Q60", nominal: "3/8″", tubing: "9.5–19.0", materials: "PP + EPDM", pressure: "4.2" },
] as const;

const articlePath = "/resources/technical-articles/";
const pressurePath = articlePath + "quick-disconnect-coupling-pressure-rating/";
const replacementPath = "/resources/selection-support/fitting-replacement/";

function productHref(model: (typeof couplingSealLifeModels)[number]) {
  const product = FITTING_PUBLISHED_PRODUCTS.find(item => item.foreachModel === model);
  if (!product) throw new Error(`Missing published quick disconnect model: ${model}`);
  return product.detailHref.replace(/\/$/, "") + "/";
}

const links = {
  overview: articlePath + "what-is-a-quick-disconnect-fitting/",
  pressure: pressurePath,
  compatibility: "/resources/material-compatibility/",
  leaks: articlePath + "virtual-leaks-causes-diagnosis-prevention/",
  assembly: articlePath + "tubing-assembly-configurator-guide/",
  replacement: replacementPath,
  q20: productHref(couplingSealLifeModels[0]),
  q40: productHref(couplingSealLifeModels[1]),
  q60: productHref(couplingSealLifeModels[2]),
  handbook: "https://www.parker.com/content/dam/Parker-com/Literature/Praedifa/Catalogs/Catalog_O-Ring-Handbook_PTD5705-EN.pdf",
} as const;

// The attachment is the editorial source. Generic material comparisons are
// conditioned on compound and exposure, per the Parker O-Ring Handbook.
export function getCouplingSealLifeCopy(locale: ArticleLocale): DiaphragmPumpEngineeringArticleCopy {
  const text = texts[locale];
  const useDecimalComma = ["es", "fr", "ru", "de", "it"].includes(locale);
  const formatDecimal = (value: string) => useDecimalComma ? value.replaceAll(".", ",") : value;
  const prefix = locale === "zh-CN" ? "" : ["de", "it", "hi"].includes(locale) ? "/en" : `/${locale}`;
  const link = (key: keyof typeof links): EngineeringArticleLink => {
    const href = key === "handbook" ? links[key]
      : key === "pressure" && prefix ? "https://www.foreachtek.com" + links[key]
      : prefix + links[key];
    const hrefLang = key === "pressure" ? "zh-CN" : key === "handbook" ? "en" : undefined;
    return { href, label: text.links[key], hrefLang };
  };
  const linksFor = (...keys: (keyof typeof links)[]): EngineeringArticleBlock[] =>
    keys.map(key => ({ type: "links", items: [link(key)] }));
  const tables: Partial<Record<(typeof couplingSealLifeAnchors)[number], EngineeringArticleBlock>> = {
    "seal-materials": { type: "table", ...text.materialTable },
    "leak-testing": { type: "table", ...text.testTable },
    "series-selection": {
      type: "table", headers: text.seriesTable.headers,
      rows: series.map((item, index) => [
        item.model, item.nominal, `${formatDecimal(item.tubing)} mm`, item.materials,
        `${formatDecimal(item.pressure)} ${locale === "ru" ? "бар" : "bar"}`, text.seriesTable.uses[index],
      ]),
    },
  };
  const sectionLinks = {
    "leak-signs": linksFor("overview"),
    "cycle-wear": linksFor("pressure"),
    "seal-materials": linksFor("compatibility", "handbook"),
    "leak-testing": linksFor("leaks"),
    "maintenance": linksFor("assembly"),
    "series-selection": linksFor("q20", "q40", "q60", "replacement"),
  };
  return {
    metadata: {
      title: text.title, seoTitle: text.seoTitle, seoDescription: text.description,
      coverImage, coverAlt: text.coverAlt,
    },
    deck: text.deck,
    leadBlocks: [{ type: "paragraph", text: text.deck }],
    sections: couplingSealLifeAnchors.map(id => {
      const { title, tocLabel, paragraphs } = text.sections[id];
      const blocks: EngineeringArticleBlock[] = paragraphs.map(paragraph => ({ type: "paragraph", text: paragraph }));
      const table = tables[id];
      if (table) blocks.push(table);
      blocks.push(...sectionLinks[id]);
      if (id === "maintenance" && locale === "zh-CN") blocks.push({
        type: "links", items: [{
          href: `/en/resources/installation-guide/${couplingSealLifeVideoId}/`,
          label: "观看快插接头连接与分离演示（英文）", hrefLang: "en",
        }],
      });
      return { title, tocLabel, blocks };
    }),
    faqTitle: "",
    faqItems: [],
    cta: { ...text.cta, productsHref: prefix + productPath },
  };
}

export function getCouplingSealLifeEdition(locale: "de" | "it" | "hi") {
  const copy = getCouplingSealLifeCopy(locale);
  return {
    kind: "selection" as const,
    family: "instrument" as const,
    copy,
    navigation: copy.sections.map((section, index) => ({
      id: couplingSealLifeAnchors[index],
      label: section.tocLabel ?? section.title,
    })),
    subject: { about: [copy.metadata.title], mentions: ["Q20", "Q40", "Q60", "NBR", "EPDM", "FKM"] },
  };
}
