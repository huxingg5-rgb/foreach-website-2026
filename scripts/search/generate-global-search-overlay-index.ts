import { replaceSmtp4CompactItems } from "../../data/search/smtp4-search";
import { replaceHardTubePlugCompactItems } from "../../data/search/hard-tube-plug-search";
import {buildCompactSolenoidSearchItems, isSolenoidSearchHref} from "../../data/search/solenoid-search";
import { getLocalizedApplicationDocument } from '../../services/applications/international-localized';
import { localizedApplicationHref } from '../../data/applications/international-locales/routes';
import { getApplicationIndexData } from '../../data/applications/application-index-locales';
import { getLocalizedInkjetPage, inkjetRouteKeys } from '../../data/applications/industrial-inkjet-localized';
import type { InkjetLocale } from '../../data/applications/inkjet-guide-navigation';
import inkjetRoutes from '../../data/applications/industrial-inkjet-routes.json';
import { getEnglishApplicationDocument } from "../../services/applications/english-localized";
import { getReviewDocument, isFinalizedEnglishReference } from "../../services/applications/english-review";
import { getReviewHub } from "../../data/applications/english-review";
import { getLocalizedIvdDocument } from "../../services/applications/ivd-localized";
import { ivdRoutes, ivdDocumentHref } from "../../data/applications/ivd-locales/routes";
import { normalizeControlModulePath } from "../../data/products/selection/control-module-routes";
import { applicationRoutes, resolveApplicationHref } from "../../data/applications/application-routes";
import { getTubingMaterialCopy } from "../../data/products/tubing/content";
import { normalizePipettingPath } from "../../data/products/selection/pipetting-pump-routes";
import { replaceSmtp2CompactItems } from "../../data/search/smtp2-search";
import { getPumpSeriesProductDetailAdapter } from "../../services/products/adapters/getPumpSeriesProductDetailAdapter";
import { getValvelessForeignContent, getValvelessLocaleCopy } from "../../data/products/detail/valveless-pump-locales";
import { getDatasheetsStaticPageData } from "../../data/resources/datasheets.i18n";
import { getDegassingModuleCopy, getDegassingModulePath, isDegassingModuleLocale } from "../../data/products/detail/degassing-module-locales";
import { degassingModuleZh } from "../../data/products/detail/degassing-module.zh";
import fs from "node:fs";
import path from "node:path";

import { siteSearchIndex } from "../../data/search/site-search-index.generated";
import {
  applyDiaphragmPumpReferenceSearchItem,
  getDiaphragmPumpReferenceModel,
} from "../../data/products/detail/diaphragm-pump-reference-models";
import { isDiaphragmPumpPublicPath } from "../../data/products/detail/diaphragm-pump-routes";
import { datasheetZhItems } from "../../data/resources/datasheets.zh";
import { datasheetEnItems } from "../../data/resources/datasheets.en";
import { getInstallationGuidePageData } from "../../services/resources/installation-guide/getInstallationGuidePageData";
import { getVisibleNavigationItems } from "../../data/navigation";
import { getInternationalUiText } from "../../lib/international-ui";
import type { LocaleCode } from "../../lib/i18n";
import { getTechnicalArticlesPageData } from "../../services/resources/technical-articles/getTechnicalArticlesPageData";
import { getTechnicalArticleCategoryPath } from "../../data/resources/technical-articles/technical-article-taxonomy";
import { getNewsPageData } from "../../services/resources/news/getNewsPageData";
import { getMaterialCompatibilityPageData } from "../../services/resources/material-compatibility/getMaterialCompatibilityPageData";
import { getAnalyticalInstrumentsApplicationPageData } from "../../services/applications/analytical-instruments/getAnalyticalInstrumentsApplicationPageData";
import { getEnvironmentalMonitoringApplicationPageData } from "../../services/applications/environmental-monitoring/getEnvironmentalMonitoringApplicationPageData";
import { getIvdApplicationPageData } from "../../services/applications/ivd/getIvdApplicationPageData";
import { getLabAutomationApplicationPageData } from "../../services/applications/lab-automation/getLabAutomationApplicationPageData";
import { getLifeScienceApplicationPageData } from "../../services/applications/life-science/getLifeScienceApplicationPageData";
import { getSyntheticBiologyApplicationPageData } from "../../services/applications/synthetic-biology/getSyntheticBiologyApplicationPageData";
import { analyticalDocumentHref, analyticalDocuments } from "../../data/applications/analytical-documents/registry";
import { createEnglishApplicationData, type ApplicationSourceData, type EnglishApplicationKind } from "../../data/applications/application-english";
import { getApplicationWorkflow } from "../../data/applications/application-content";
import { applicationArticleHref, applicationArticleSection, resolveEnglishApplicationArticleHref } from "../../data/applications/application-article-links";

type SearchLocale = "zh-CN" | "en" | "es" | "fr" | "ko" | "ru";

type SearchModule =
  | "products"
  | "compatible-models"
  | "datasheets"
  | "installation-guides"
  | "technical-articles"
  | "material-compatibility"
  | "applications"
  | "news"
  | "pages";

type CompactSearchItem = {
  m: SearchModule;
  t: string;
  s?: string;
  d?: string;
  h: string;
  i?: string;
  x: string;
  k?: string;
  a?: string;
};

type UnknownObject = Record<string, unknown>;

const ROOT = process.cwd();
const OUTPUT_DIRECTORY_ARGUMENT = process.argv.find((argument) => argument.startsWith("--output-dir="));
const OUTPUT_DIRECTORY = OUTPUT_DIRECTORY_ARGUMENT
  ? path.resolve(ROOT, OUTPUT_DIRECTORY_ARGUMENT.slice("--output-dir=".length))
  : path.join(ROOT, "public", "search-data");
const LEGACY_OUTPUT_PATH = path.join(
  OUTPUT_DIRECTORY,
  "global-search-index.v2.json"
);
const SEARCH_LOCALES: SearchLocale[] = [
  "zh-CN",
  "en",
  "es",
  "fr",
  "ko",
  "ru",
];
const CHECK_MODE = process.argv.includes("--check");
// Update only the application pages changed by the English localization pass.
const ENGLISH_APPLICATIONS_ONLY = process.argv.includes("--english-applications-only");
const APPLICATIONS_ONLY = process.argv.includes("--applications-only");
const englishReviewRoutes = applicationRoutes.filter(route => route.kind !== 'ivd' && route.template === 'review' && !isFinalizedEnglishReference(route.kind, route.slug));
const englishApplicationPaths = new Set([...englishReviewRoutes.map(route => route.path), ...ivdRoutes.map(route => ivdDocumentHref('en', route.slug)), ...Object.values(inkjetRoutes)].map(href => href.replace(/\/+$/, '')));
function isLocalizedEnglishApplication(item: CompactSearchItem) {
  const raw = item.h.split(/[?#]/)[0];
  const pathname = resolveApplicationHref(raw.startsWith('/en/') ? raw : '/en' + raw).replace(/\/+$/, '');
  return englishApplicationPaths.has(pathname);
}
const LOCALES_ARGUMENT = process.argv.find((argument) =>
  argument.startsWith("--locales="),
);
const REQUESTED_SEARCH_LOCALES = LOCALES_ARGUMENT
  ? LOCALES_ARGUMENT
      .slice("--locales=".length)
      .split(",")
      .map((locale) => locale.trim())
      .filter((locale): locale is SearchLocale =>
        SEARCH_LOCALES.includes(locale as SearchLocale),
      )
  : SEARCH_LOCALES;

const MODULE_COPY: Record<
  SearchModule,
  { title: string; description: string; action: string }
> = {
  products: {
    title: "Products",
    description: "View product details and selection information.",
    action: "View Product",
  },
  "compatible-models": {
    title: "Compatible Model Search",
    description: "View the corresponding Foreach compatible product.",
    action: "View Compatible Product",
  },
  datasheets: {
    title: "Datasheets",
    description: "View or download the available product datasheet.",
    action: "View Datasheet",
  },
  "installation-guides": {
    title: "Installation Guides",
    description: "View product usage, operation, installation, and commissioning guidance.",
    action: "View Guide",
  },
  "technical-articles": {
    title: "Technical Articles",
    description: "Read the full technical article.",
    action: "Read Article",
  },
  "material-compatibility": {
    title: "Material Compatibility",
    description: "Review material compatibility information.",
    action: "View Material Data",
  },
  applications: {
    title: "Applications",
    description: "Explore the related fluid handling application.",
    action: "View Application",
  },
  news: {
    title: "News",
    description: "Read the full Foreach news update.",
    action: "View News",
  },
  pages: {
    title: "Pages",
    description: "Open this Foreach website page.",
    action: "Open Page",
  },
};

const APPLICATION_LOADERS: Array<{
  slug: string;
  load: (locale: string) => unknown;
}> = [
  {
    slug: "analytical-instruments",
    load: getAnalyticalInstrumentsApplicationPageData,
  },
  {
    slug: "environmental-monitoring",
    load: getEnvironmentalMonitoringApplicationPageData,
  },
  { slug: "ivd", load: getIvdApplicationPageData },
  {
    slug: "lab-automation",
    load: getLabAutomationApplicationPageData,
  },
  {
    slug: "life-science",
    load: getLifeScienceApplicationPageData,
  },
  {
    slug: "synthetic-biology",
    load: getSyntheticBiologyApplicationPageData,
  },
];

const APPLICATION_FALLBACK_TITLES: Record<
  Exclude<SearchLocale, "zh-CN">,
  Record<string, string>
> = {
  en: {
    "analytical-instruments": "Analytical Instruments",
    "environmental-monitoring": "Environmental Monitoring",
    ivd: "In Vitro Diagnostics (IVD)",
    "lab-automation": "Laboratory Automation",
    "life-science": "Life Science",
    "synthetic-biology": "Synthetic Biology",
  },
  es: {
    "analytical-instruments": "Instrumentos analíticos",
    "environmental-monitoring": "Monitoreo ambiental",
    ivd: "Diagnóstico in vitro (IVD)",
    "lab-automation": "Automatización de laboratorio",
    "life-science": "Ciencias de la vida",
    "synthetic-biology": "Biología sintética",
  },
  fr: {
    "analytical-instruments": "Instruments d’analyse",
    "environmental-monitoring": "Surveillance environnementale",
    ivd: "Diagnostic in vitro (IVD)",
    "lab-automation": "Automatisation de laboratoire",
    "life-science": "Sciences de la vie",
    "synthetic-biology": "Biologie synthétique",
  },
  ko: {
    "analytical-instruments": "분석 기기",
    "environmental-monitoring": "환경 모니터링",
    ivd: "체외진단(IVD)",
    "lab-automation": "실험실 자동화",
    "life-science": "생명 과학",
    "synthetic-biology": "합성 생물학",
  },
  ru: {
    "analytical-instruments": "Аналитические приборы",
    "environmental-monitoring": "Экологический мониторинг",
    ivd: "Диагностика in vitro (IVD)",
    "lab-automation": "Лабораторная автоматизация",
    "life-science": "Науки о жизни",
    "synthetic-biology": "Синтетическая биология",
  },
};

function text(value: unknown): string {
  if (
    value === null ||
    value === undefined ||
    (typeof value !== "string" &&
      typeof value !== "number" &&
      typeof value !== "boolean")
  ) {
    return "";
  }

  return String(value).trim();
}

function normalize(value: string): string {
  return value
    .toUpperCase()
    .replace(/[‐‑‒–—―﹘﹣－]/g, "-")
    .replace(/[\s\-_/·|.]+/g, "");
}

function shorten(value: unknown, maxLength = 150): string {
  const normalized = text(value).replace(/\s+/g, " ");
  return normalized.length <= maxLength
    ? normalized
    : `${normalized.slice(0, maxLength - 1)}…`;
}

function cleanImage(value: unknown): string {
  const image = text(value)
    .replace(/\\/g, "/")
    .replace(/^\/?public\//, "/");

  if (!image.startsWith("/")) return "";
  if (
    image.includes("/images/logo/") ||
    image.endsWith("foreach-logo-color.svg")
  ) {
    return "";
  }

  return image;
}

function compactStrings(values: unknown[]): string[] {
  const result = new Map<string, string>();

  function visit(value: unknown) {
    if (Array.isArray(value)) {
      for (const nestedValue of value) visit(nestedValue);
      return;
    }

    const stringValue = text(value);
    const key = normalize(stringValue);
    if (key && !result.has(key)) result.set(key, stringValue);
  }

  for (const value of values) visit(value);
  return [...result.values()];
}

function buildSearchText(values: unknown[]): string {
  return compactStrings(values)
    .map(normalize)
    .filter(Boolean)
    .join("|");
}

function containsHan(value: string): boolean {
  return /[\u3400-\u9fff]/.test(value);
}

function firstWithoutHan(values: unknown[]): string {
  for (const value of values) {
    const candidate = text(value);
    if (candidate && !containsHan(candidate)) return candidate;
  }

  return "";
}

function getTechnicalText(value: string): string {
  return value
    .replace(/[\u3400-\u9fff：｜]/g, "")
    .replace(/^\s*[:：|｜-]\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getPathLabel(href: string): string {
  const segment = href
    .split(/[?#]/)[0]
    .split("/")
    .filter(Boolean)
    .at(-1);

  if (!segment) return "Foreach Technology";

  return decodeURIComponent(segment)
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) =>
      /^[a-z]+$/.test(word)
        ? word.charAt(0).toUpperCase() + word.slice(1)
        : word.toUpperCase()
    )
    .join(" ");
}

function getNestedString(
  object: UnknownObject | null,
  paths: string[][]
): string {
  if (!object) return "";

  for (const pathParts of paths) {
    let current: unknown = object;

    for (const part of pathParts) {
      if (
        !current ||
        typeof current !== "object" ||
        Array.isArray(current)
      ) {
        current = undefined;
        break;
      }

      current = (current as UnknownObject)[part];
    }

    const value = text(current);
    if (value) return value;
  }

  return "";
}

function collectValuesByKeys(
  value: unknown,
  allowedKeys: Set<string>,
  maxDepth = 4,
  depth = 0,
  result: string[] = [],
  seen = new WeakSet<object>()
): string[] {
  if (
    !value ||
    typeof value !== "object" ||
    depth > maxDepth ||
    seen.has(value as object)
  ) {
    return result;
  }

  seen.add(value as object);

  if (Array.isArray(value)) {
    for (const child of value) {
      collectValuesByKeys(
        child,
        allowedKeys,
        maxDepth,
        depth + 1,
        result,
        seen
      );
    }
    return result;
  }

  for (const [key, child] of Object.entries(value as UnknownObject)) {
    if (allowedKeys.has(key)) {
      if (Array.isArray(child)) {
        for (const item of child) {
          const itemText = text(item);
          if (itemText) result.push(itemText);
        }
      } else {
        const childText = text(child);
        if (childText) result.push(childText);
      }
    }

    collectValuesByKeys(
      child,
      allowedKeys,
      maxDepth,
      depth + 1,
      result,
      seen
    );
  }

  return result;
}

function ui(locale: SearchLocale, value: string): string {
  return getInternationalUiText(locale as LocaleCode, value);
}

function getModuleCopy(locale: SearchLocale, module: SearchModule) {
  const copy = MODULE_COPY[module];
  return {
    title: ui(locale, copy.title),
    description: ui(locale, copy.description),
    action: ui(locale, copy.action),
  };
}

function loadProductAndCompatibleItems(
  locale: SearchLocale
): CompactSearchItem[] {
  const isChinese = locale === "zh-CN";

  return siteSearchIndex.flatMap((sourceItem) => {
    const item = applyDiaphragmPumpReferenceSearchItem(sourceItem, locale);
    const searchModule = item.module as SearchModule;
    if (
      searchModule !== "products" &&
      searchModule !== "compatible-models"
    ) {
      return [];
    }

    if (
      searchModule === "products" &&
      isDiaphragmPumpPublicPath(sourceItem.href) &&
      !getDiaphragmPumpReferenceModel(item.href)
    ) {
      return [];
    }

    const sourceTitle = text(item.title);
    const href = text(item.href);
    if (!sourceTitle || !href) return [];

    const copy = getModuleCopy(locale, searchModule);
    const tubingSlug = /^\/products\/tubing\/([^/]+)\/?$/.exec(href)?.[1];
    const tubing = tubingSlug ? getTubingMaterialCopy(tubingSlug, isChinese ? "zh" : locale) : undefined;
    if (tubing) {
      const title = tubing.cardTitle;
      const description = tubing.seoDescription;
      const subtitle = tubing.cardHeading;
      const keywords = buildSearchText([title, tubingSlug, "instrument tubing", "管材"]);
      return [{ m: searchModule, t: title, s: subtitle, d: description, h: href,
        ...(item.image ? { i: cleanImage(item.image) } : {}),
        x: buildSearchText([title, subtitle, description, keywords, href]), k: keywords, a: copy.action }];
    }
    const valvelessSlug = /^\/products\/pumps\/valveless-metering-pump\/([^/]+)\/?$/.exec(href)?.[1];
    const valveless = !isChinese && valvelessSlug ? getValvelessForeignContent(valvelessSlug, locale) : undefined;
    if (valveless) {
      const title = `${valveless.model} ${getValvelessLocaleCopy(locale).categoryName}`;
      const description = shorten(valveless.cardSummary, 180);
      const keywords = buildSearchText([valveless.model, valveless.cardSummary, ...valveless.commonApplications]);
      return [{ m: searchModule, t: title, s: valveless.model, d: description, h: href,
        i: cleanImage(valveless.source.mainImage),
        x: buildSearchText([title, description, keywords, href]), k: keywords, a: copy.action }];
    }
    const pistonSlug = /^\/products\/pumps\/piston-pump\/((?:ea|sm|tm)-\d+-(?:pmma|peek))\/?$/.exec(href)?.[1];
    const piston = pistonSlug ? getPumpSeriesProductDetailAdapter(pistonSlug, isChinese ? "zh" : locale) : null;
    if (piston) {
      const title = String(piston.model);
      const description = shorten(piston.advantages[0], 180);
      const keywords = buildSearchText([pistonSlug, title, ...piston.commonApplications, "piston pump", "plunger pump"]);
      return [{ m: searchModule, t: title, s: pistonSlug!.toUpperCase(), d: description, h: href,
        ...(piston.mainImage ? { i: cleanImage(piston.mainImage) } : {}),
        x: buildSearchText([title, description, keywords, href]), k: keywords, a: copy.action }];
    }

    const technicalTitle = getTechnicalText(sourceTitle);
    const title = isChinese
      ? sourceTitle
      : firstWithoutHan([
          sourceTitle,
          technicalTitle,
          item.model,
          item.productCode,
          getPathLabel(href),
        ]);
    const sourceSubtitle = text(item.subtitle);
    const fallbackModel = firstWithoutHan([item.model]);
    const fallbackProductCode = firstWithoutHan([item.productCode]);
    const subtitle = isChinese
      ? sourceSubtitle
      : firstWithoutHan([sourceSubtitle]) ||
        (fallbackModel && fallbackModel !== title
          ? `Model: ${fallbackModel}`
          : fallbackProductCode && fallbackProductCode !== title
            ? `Product code: ${fallbackProductCode}`
            : "");
    const description = isChinese
      ? shorten(item.description, 135)
      : copy.description;
    const image = cleanImage(item.image);
    const keywords = buildSearchText([
      item.model,
      item.productCode,
      item.keywords,
      sourceTitle,
      sourceSubtitle,
      title,
      subtitle,
      href,
      copy.title,
    ]);

    return [{
      m: searchModule,
      t: title,
      ...(subtitle ? { s: subtitle } : {}),
      ...(description ? { d: description } : {}),
      h: href,
      ...(image ? { i: image } : {}),
      x: buildSearchText([title, subtitle, description, keywords, href]),
      ...(keywords ? { k: keywords } : {}),
      a: isChinese
        ? text(item.actionLabel) || copy.action
        : copy.action,
    }];
  });
}

function loadDatasheets(locale: SearchLocale): CompactSearchItem[] {
  const sourceItems = locale === "zh-CN"
    ? datasheetZhItems
    : datasheetEnItems;
  // Scope this localization repair to the RPL resource; keep unrelated results unchanged.
  const localizedRpl = getDatasheetsStaticPageData(locale).datasheetItems.find(item => item.id.includes("valveless-pump"));
  const items = sourceItems.map(item => item.id.includes("valveless-pump") && localizedRpl ? localizedRpl : item);
  const copy = getModuleCopy(locale, "datasheets");

  return items.flatMap((item) => {
    const title = text(item.title);
    const href = text(item.downloadHref);
    if (!title || !href) return [];

    const subtitle = compactStrings([
      item.label,
      item.version
        ? locale === "zh-CN"
          ? `版本 ${item.version}`
          : `Version ${item.version}`
        : "",
      item.update
        ? locale === "zh-CN"
          ? `更新 ${item.update}`
          : `Updated ${item.update}`
        : "",
    ]).join(" · ");
    const description = shorten(item.description, 135) || copy.description;
    const image = cleanImage(item.image);
    const keywords = buildSearchText([
      item.title,
      item.label,
      item.keywords,
      item.version,
      item.update,
      item.productHref,
      href,
      copy.title,
    ]);

    return [{
      m: "datasheets" as const,
      t: title,
      ...(subtitle ? { s: subtitle } : {}),
      d: description,
      h: href,
      ...(image ? { i: image } : {}),
      x: buildSearchText([title, subtitle, description, keywords]),
      ...(keywords ? { k: keywords } : {}),
      a: copy.action,
    }];
  });
}

function loadInstallationGuides(
  locale: SearchLocale
): CompactSearchItem[] {
  const pageData = getInstallationGuidePageData(locale);
  const copy = getModuleCopy(locale, "installation-guides");

  return pageData.guides.flatMap((guide) => {
    const id = text(guide.id);
    const title = text(guide.title);
    if (!id || !title) return [];

    const subtitle = compactStrings([
      guide.category,
      guide.series,
    ]).join(" · ");
    const description = shorten(guide.description, 135) || copy.description;
    const keywords = buildSearchText([
      guide.tags,
      guide.keywords,
      guide.category,
      guide.series,
      copy.title,
      "usage guide",
      "installation guide",
      "使用教程",
      "安装教程",
    ]);

    return [{
      m: "installation-guides" as const,
      t: title,
      ...(subtitle ? { s: subtitle } : {}),
      d: description,
      h: guide.detailHref?.replace(/^\/en(?=\/)/, "") || `/resources/installation-guide?guide=${encodeURIComponent(id)}`,
      x: buildSearchText([title, subtitle, description, keywords]),
      ...(keywords ? { k: keywords } : {}),
      a: copy.action,
    }];
  });
}

async function loadTechnicalArticles(
  locale: SearchLocale
): Promise<CompactSearchItem[]> {
  const pageData = await getTechnicalArticlesPageData(locale);
  const copy = getModuleCopy(locale, "technical-articles");

  return pageData.articles.flatMap((article) => {
    const slug = text(article.slug || article.id);
    const title = text(article.title);
    if (!slug || !title) return [];

    const categoryPath = getTechnicalArticleCategoryPath(locale, article);
    const subtitle = compactStrings([categoryPath, article.date]).join(" · ");
    const description = shorten(article.summary, 145) || copy.description;
    const image = cleanImage(article.coverImage);
    const sectionTitles = collectValuesByKeys(
      article.content,
      new Set(["title"]),
      3
    );
    const keywords = buildSearchText([
      sectionTitles,
      article.relationKeys,
      article.tags,
      article.relatedProducts,
      categoryPath,
      article.primaryCategory,
      article.secondaryCategory,
      slug,
      copy.title,
    ]);

    return [{
      m: "technical-articles" as const,
      t: title,
      ...(subtitle ? { s: subtitle } : {}),
      d: description,
      h: `/resources/technical-articles/${slug}`,
      ...(image ? { i: image } : {}),
      x: buildSearchText([title, subtitle, description, keywords]),
      ...(keywords ? { k: keywords } : {}),
      a: copy.action,
    }];
  });
}

function loadNews(locale: SearchLocale): CompactSearchItem[] {
  const pageData = getNewsPageData(locale);
  const copy = getModuleCopy(locale, "news");

  return pageData.articles.flatMap((article) => {
    const slug = text(article.slug || article.id);
    const title = text(article.title);
    if (!slug || !title) return [];

    const subtitle = compactStrings([
      article.category,
      article.date,
    ]).join(" · ");
    const description = shorten(article.summary, 145) || copy.description;
    const image = cleanImage(article.coverImage);
    const sectionTitles = collectValuesByKeys(
      article.content,
      new Set(["title"]),
      3
    );
    const keywords = buildSearchText([
      sectionTitles,
      article.category,
      slug,
      copy.title,
    ]);

    return [{
      m: "news" as const,
      t: title,
      ...(subtitle ? { s: subtitle } : {}),
      d: description,
      h: `/resources/news/${slug}`,
      ...(image ? { i: image } : {}),
      x: buildSearchText([title, subtitle, description, keywords]),
      ...(keywords ? { k: keywords } : {}),
      a: copy.action,
    }];
  });
}

async function loadMaterialCompatibility(
  locale: SearchLocale
): Promise<CompactSearchItem[]> {
  const data = await getMaterialCompatibilityPageData(locale);
  const source = data as unknown as UnknownObject;
  const copy = getModuleCopy(locale, "material-compatibility");
  const items: CompactSearchItem[] = [];
  const pageTitle = getNestedString(source, [
    ["banner", "title"],
    ["hero", "title"],
  ]) || copy.title;
  const pageDescription = shorten(
    getNestedString(source, [
      ["banner", "description"],
      ["hero", "description"],
    ]),
    145
  ) || copy.description;
  const materials = Array.isArray(source.materialColumns)
    ? source.materialColumns.map(text).filter(Boolean)
    : [];

  items.push({
    m: "material-compatibility",
    t: pageTitle,
    d: pageDescription,
    h: "/resources/material-compatibility",
    x: buildSearchText([
      pageTitle,
      pageDescription,
      materials,
      copy.title,
    ]),
    k: buildSearchText([materials, copy.title]),
    a: copy.action,
  });

  for (const material of materials) {
    const title = locale === "zh-CN"
      ? `${material} 材料兼容与特性`
      : `${material} ${copy.title}`;

    items.push({
      m: "material-compatibility",
      t: title,
      s: copy.title,
      d: copy.description,
      h:
        "/resources/material-compatibility" +
        `?tab=features&q=${encodeURIComponent(material)}`,
      x: buildSearchText([
        title,
        material,
        copy.title,
        copy.description,
      ]),
      k: buildSearchText([material, copy.title]),
      a: copy.action,
    });
  }

  const rows = Array.isArray(source.compatibilityRows)
    ? source.compatibilityRows
    : [];

  for (const rawRow of rows) {
    if (!rawRow || typeof rawRow !== "object" || Array.isArray(rawRow)) {
      continue;
    }

    const name = text((rawRow as UnknownObject).name);
    if (!name) continue;

    items.push({
      m: "material-compatibility",
      t: name,
      s: copy.title,
      d: copy.description,
      h:
        "/resources/material-compatibility" +
        `?tab=compatibility&q=${encodeURIComponent(name)}`,
      x: buildSearchText([name, copy.title, copy.description]),
      k: buildSearchText([name, copy.title]),
      a: copy.action,
    });
  }

  return items;
}

function loadApplicationWorkflows(locale: SearchLocale): CompactSearchItem[] {
  if (locale !== "en") return [];
  const language = "en";
  const copy = getModuleCopy(locale, "applications");
  return APPLICATION_LOADERS.flatMap(({ slug, load }) => {
    const source = load(locale) as ApplicationSourceData;
    const page = locale === "en" ? createEnglishApplicationData(slug as EnglishApplicationKind, source) : source;
    const groups = "groups" in page ? page.groups : page.instruments ?? page.applications ?? [];
    return groups.flatMap(group => (group.modules ?? []).map(moduleItem => {
      const workflow = getApplicationWorkflow(slug, group.key, moduleItem.key, language);
      const groupCopy = group as unknown as { title: string };
      const moduleCopy = moduleItem as unknown as { title: string; description: string; tags?: string[] };
      return {
        m: "applications" as const,
        t: `${groupCopy.title} · ${moduleCopy.title}`,
        d: shorten(moduleCopy.description, 145),
        h: applicationArticleHref(slug,group.key)+'#'+applicationArticleSection(slug,group.key,moduleItem.key),
        x: buildSearchText([groupCopy.title, moduleCopy.title, moduleCopy.description, moduleCopy.tags, workflow?.inputs, workflow?.steps, workflow?.validation, workflow?.faults, workflow?.boundary]),
        k: buildSearchText([slug, group.key, moduleItem.key, moduleCopy.tags]),
        a: copy.action,
      };
    }));
  });
}

function loadApplications(locale: SearchLocale): CompactSearchItem[] {
  const copy = getModuleCopy(locale, "applications");

  return APPLICATION_LOADERS.flatMap<CompactSearchItem>(({ slug, load }) => {
    if (locale === "en" && slug === "analytical-instruments") {
      return analyticalDocuments.map((document) => {
        const keywords = buildSearchText([document.navLabel, document.keywords]);
        return {
          m: "applications" as const,
          t: document.title,
          d: document.description,
          h: analyticalDocumentHref(document.slug),
          x: buildSearchText([document.title, document.description, keywords]),
          k: keywords,
          a: copy.action,
        };
      });
    }

    const loaded = load(locale);
    if (!loaded || typeof loaded !== "object" || Array.isArray(loaded)) {
      return [];
    }

    const data = loaded as UnknownObject;
    const hero = data.hero &&
      typeof data.hero === "object" &&
      !Array.isArray(data.hero)
      ? data.hero as UnknownObject
      : null;
    const sourceTitle = compactStrings([
      hero?.title,
      hero?.highlight,
    ]).join(" ") || slug;
    const sourceDescription = shorten(hero?.description, 145);
    const fallbackTitle = locale === "zh-CN"
      ? getPathLabel(`/applications/${slug}`)
      : APPLICATION_FALLBACK_TITLES[locale][slug] ||
        getPathLabel(`/applications/${slug}`);
    const title = locale === "zh-CN" || !containsHan(sourceTitle)
      ? sourceTitle
      : fallbackTitle;
    const description = locale === "zh-CN" ||
      !containsHan(sourceDescription)
      ? sourceDescription || copy.description
      : copy.description;
    const image = cleanImage(hero?.backgroundImage || hero?.image);
    const namedKeywords = collectValuesByKeys(
      data,
      new Set([
        "title",
        "highlight",
        "label",
        "name",
        "keywords",
        "tags",
      ]),
      5
    );
    const keywords = buildSearchText([
      slug,
      namedKeywords,
      copy.title,
    ]);

    return [{
      m: "applications" as const,
      t: title,
      d: description,
      h: `/applications/${slug}`,
      ...(image ? { i: image } : {}),
      x: buildSearchText([title, description, keywords]),
      ...(keywords ? { k: keywords } : {}),
      a: copy.action,
    }];
  });
}

function getLocalizedValue(
  value: unknown,
  locale: SearchLocale
): string {
  const directValue = text(value);
  if (directValue) return directValue;
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return "";
  }

  const record = value as UnknownObject;
  return text(
    record[locale] ??
      record[locale === "zh-CN" ? "zh" : "en"] ??
      record.en ??
      record["zh-CN"]
  );
}

function normalizePageHref(href: string): string {
  const trimmed = normalizeControlModulePath(normalizePipettingPath(href.trim()));
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/downloads/") ||
    trimmed.includes("#") ||
    /\/(?:search)(?:\/|\?|$)/.test(trimmed)
  ) {
    return "";
  }

  const [pathname, query = ""] = trimmed.split("?");
  const normalizedPathname = pathname === "/"
    ? "/"
    : pathname.replace(/\/+$/, "");
  return query ? `${normalizedPathname}?${query}` : normalizedPathname;
}

function loadSitePages(locale: SearchLocale): CompactSearchItem[] {
  const navigation = getVisibleNavigationItems(locale);
  const copy = getModuleCopy(locale, "pages");
  const items: CompactSearchItem[] = [];
  const seen = new WeakSet<object>();
  // These English routes already have richer entries in the applications module.
  const analyticalDocumentHrefs = locale === "en"
    ? new Set(analyticalDocuments.map((document) => normalizePageHref(analyticalDocumentHref(document.slug))))
    : null;

  function visit(value: unknown) {
    if (!value || typeof value !== "object") return;
    const objectValue = value as object;
    if (seen.has(objectValue)) return;
    seen.add(objectValue);

    if (Array.isArray(value)) {
      for (const child of value) visit(child);
      return;
    }

    const object = value as UnknownObject;
    const title = getLocalizedValue(
      object.label ?? object.title,
      locale
    );
    const description = shorten(
      getLocalizedValue(object.description ?? object.alt, locale),
      145
    ) || copy.description;
    const localizedHref=getLocalizedValue(object.href,locale);
    const href = normalizePageHref(locale==='en' ? resolveEnglishApplicationArticleHref(localizedHref) : localizedHref);
    const imageObject = object.image &&
      typeof object.image === "object" &&
      !Array.isArray(object.image)
      ? object.image as UnknownObject
      : null;
    const image = cleanImage(imageObject?.src || object.src);

    const analyticalPathname = href.split(/[?#]/, 1)[0];
    const isAnalyticalDocument = analyticalDocumentHrefs?.has(
      analyticalPathname.startsWith("/en/") ? analyticalPathname : `/en${analyticalPathname}`,
    );
    if (title && href && !isAnalyticalDocument) {
      items.push({
        m: "pages",
        t: title,
        d: description,
        h: href,
        ...(image ? { i: image } : {}),
        x: buildSearchText([title, description, href, copy.title]),
        k: buildSearchText([title, href, copy.title]),
        a: copy.action,
      });
    }

    for (const child of Object.values(object)) visit(child);
  }

  visit(navigation);
  return items;
}

function scoreItemQuality(item: CompactSearchItem): number {
  return (item.i ? 3 : 0) + (item.d ? 2 : 0) + (item.s ? 1 : 0);
}

function deduplicate(items: CompactSearchItem[]): CompactSearchItem[] {
  const map = new Map<string, CompactSearchItem>();

  for (const item of items) {
    const normalizedHref = item.h.replace(/\/+$/, "") || "/";
    const key = item.m === "pages"
      ? `${item.m}::${normalizedHref}`
      : [item.m, normalizedHref, normalize(item.t)].join("::");
    const existing = map.get(key);

    if (!existing || scoreItemQuality(item) > scoreItemQuality(existing)) {
      map.set(key, item);
    }
  }

  return [...map.values()];
}

function buildInkjetSearchItem(
  locale: InkjetLocale,
  { document, href }: ReturnType<typeof getLocalizedInkjetPage>,
): CompactSearchItem {
  return {
    m: 'applications', t: document.title, d: document.description, h: href,
    x: buildSearchText([document.title, document.description, document.keywords, document.sections.map(section => section.title)]),
    k: buildSearchText([...document.keywords]), a: getModuleCopy(locale, 'applications').action,
  };
}

function buildInkjetSearchItems(locale: InkjetLocale) {
  return inkjetRouteKeys.map(key =>
    buildInkjetSearchItem(locale, getLocalizedInkjetPage(locale, key)),
  );
}

function buildDegassingSearchItem(locale: SearchLocale): CompactSearchItem {
  const copy = isDegassingModuleLocale(locale) ? getDegassingModuleCopy(locale) : undefined;
  const href = isDegassingModuleLocale(locale) ? getDegassingModulePath(locale) : degassingModuleZh.href;
  const title = copy?.title ?? degassingModuleZh.title;
  const description = copy?.description ?? degassingModuleZh.description;
  const keywords = copy?.searchKeywords ?? [degassingModuleZh.model, degassingModuleZh.name, degassingModuleZh.heading];
  return {
    m: "products", t: title, s: degassingModuleZh.model, d: description, h: href,
    i: degassingModuleZh.cardImage.src, x: buildSearchText([title, description, keywords, href]),
    k: buildSearchText([keywords]), a: getModuleCopy(locale, "products").action,
  };
}

async function buildLocaleIndex(
  locale: SearchLocale
): Promise<CompactSearchItem[]> {
  const [technicalArticles, materialCompatibility] = await Promise.all([
    loadTechnicalArticles(locale),
    loadMaterialCompatibility(locale),
  ]);

  const items: CompactSearchItem[] = [
    ...loadProductAndCompatibleItems(locale).filter(item => item.m !== "products"
      || (!isSolenoidSearchHref(item.h) && !item.h.replace(/\/?$/, "/").endsWith(degassingModuleZh.href))),
    buildDegassingSearchItem(locale),
    ...buildCompactSolenoidSearchItems(locale),
    ...loadDatasheets(locale),
    ...loadInstallationGuides(locale),
    ...technicalArticles,
    ...materialCompatibility,
    ...loadApplications(locale),
    ...loadApplicationWorkflows(locale),
    ...loadNews(locale),
    ...loadSitePages(locale).filter(item =>
      locale === 'zh-CN' || !item.h.startsWith(`/${locale}/applications/industrial-inkjet-printing`)
    ),
  ].map((item) => locale === "en" ? { ...item, h: resolveApplicationHref(item.h) } : item);
  if (locale === 'zh-CN') return deduplicate(items);
  const inkjetItems = buildInkjetSearchItems(locale);
  if (locale !== 'en') {
    const documents: CompactSearchItem[] = await Promise.all(applicationRoutes.map(async route => {
      const document = await getLocalizedApplicationDocument(locale, route.kind, route.slug);
      return { m: 'applications', t: document.title, d: document.description,
        h: localizedApplicationHref(locale, route.kind, route.slug),
        x: buildSearchText([document.title, document.description, document.keywords, document.sections.map(section => section.title)]),
        k: buildSearchText([...document.keywords]), a: getModuleCopy(locale, 'applications').action };
    }));
    const { copy, areas } = getApplicationIndexData(locale);
    const index: CompactSearchItem = { m: 'applications', t: copy.seoTitle, d: copy.seoDescription, h: '/' + locale + '/applications/',
      x: buildSearchText([copy.heading, copy.intro, areas.map(area => [area.title, area.description, area.topics.map(topic => topic.label)])]),
      k: buildSearchText(areas.map(area => area.title)), a: getModuleCopy(locale, 'applications').action };
    return deduplicate([...items.filter(item => item.m !== 'applications'), index, ...documents, ...inkjetItems]);
  }
  const ivdItems: CompactSearchItem[] = await Promise.all(ivdRoutes.map(async route => {
    const document = await getLocalizedIvdDocument(locale, route.slug);
    const href = ivdDocumentHref(locale, route.slug);
    return { m: "applications", t: document.title, d: document.description, h: href,
      x: buildSearchText([document.title, document.description, document.keywords, document.sections.map(section => section.title)]),
      k: buildSearchText([...document.keywords]), a: getModuleCopy(locale, "applications").action };
  }));
  const localizedItems = [...items.filter(item => !/^\/(?:(?:en|es|fr|ko|ru)\/)?applications\/ivd(?:\/|[?#]|$)/.test(item.h)), ...ivdItems];
  const reviewItems: CompactSearchItem[] = await Promise.all(englishReviewRoutes.map(async route => {
    const source = route.slug ? await getReviewDocument(route.kind, route.slug) : getReviewHub(route.kind);
    if (!source) throw new Error('Missing English application document: ' + route.path);
    const document = getEnglishApplicationDocument(source, route.kind);
    return { m: 'applications', t: document.title, d: document.description, h: route.path,
      x: buildSearchText([document.title, document.description, document.keywords, document.sections.map(section => section.title)]),
      k: buildSearchText([...document.keywords]), a: getModuleCopy('en', 'applications').action };
  }));
  return deduplicate([...localizedItems.filter(item => !isLocalizedEnglishApplication(item)), ...ivdItems, ...reviewItems, ...inkjetItems]);
}

function getOutputPath(locale: SearchLocale): string {
  return path.join(
    OUTPUT_DIRECTORY,
    `global-search-index.${locale}.v3.json`
  );
}

function writeOrCheckOutput(outputPath: string, output: string) {
  const locale = /global-search-index\.([a-z-]+)\.v3\.json$/i.exec(outputPath)?.[1] || "zh-CN";
  if (!process.argv.includes("--hard-tube-plugs-only")) output = JSON.stringify(replaceSmtp4CompactItems(replaceSmtp2CompactItems(JSON.parse(output), locale), locale));
  output = JSON.stringify(replaceHardTubePlugCompactItems(JSON.parse(output), locale));
  if (CHECK_MODE) {
    const currentOutput = fs.existsSync(outputPath)
      ? fs.readFileSync(outputPath, "utf8")
      : "";

    if (currentOutput !== output) {
      throw new Error(
        `全站搜索索引已过期：${outputPath}。` +
          "请运行 npm run search:generate。"
      );
    }
    return;
  }

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, output, "utf8");
}

function getCounts(items: CompactSearchItem[]) {
  return items.reduce<Record<string, number>>((result, item) => {
    result[item.m] = (result[item.m] ?? 0) + 1;
    return result;
  }, {});
}

async function main() {
  if (process.argv.includes("--hard-tube-plugs-only")) {
    for (const locale of REQUESTED_SEARCH_LOCALES) {
      const outputPath=getOutputPath(locale);
      writeOrCheckOutput(outputPath,fs.readFileSync(outputPath,"utf8"));
      if(locale === "zh-CN") writeOrCheckOutput(LEGACY_OUTPUT_PATH,fs.readFileSync(LEGACY_OUTPUT_PATH,"utf8"));
    }
    console.log("Hard-tube plug compact search updated in six locales; other entries preserved");return;
  }
  if (process.argv.includes("--smtp2-only") || process.argv.includes("--smtp4-only")) {
    for (const locale of REQUESTED_SEARCH_LOCALES) {
      const outputPath = getOutputPath(locale);
      const output = fs.readFileSync(outputPath, "utf8");
      writeOrCheckOutput(outputPath, output);
      if (locale === "zh-CN") writeOrCheckOutput(LEGACY_OUTPUT_PATH, fs.readFileSync(LEGACY_OUTPUT_PATH, "utf8"));
    }
    console.log("SMTP2 compact search entries updated; other entries preserved"); return;
  }
  if (process.argv.includes("--valveless-only")) {
    const isTarget = (item: CompactSearchItem) => item.m === "products" && /^\/products\/pumps\/valveless-metering-pump\/[^/]+\/?$/.test(item.h);
    for (const locale of REQUESTED_SEARCH_LOCALES.filter(locale => locale !== "zh-CN")) {
      const outputPath = getOutputPath(locale);
      const previous = JSON.parse(fs.readFileSync(outputPath, "utf8")) as CompactSearchItem[];
      const replacements = new Map(loadProductAndCompatibleItems(locale).filter(isTarget).map(item => [item.h, item]));
      if (replacements.size !== 5 || previous.filter(isTarget).length !== 5) throw new Error(`Expected five valveless products in ${locale}`);
      const items = previous.map(item => isTarget(item) ? replacements.get(item.h)! : item);
      if (items.some(item => !item)) throw new Error(`Unmatched valveless search route in ${locale}`);
      writeOrCheckOutput(outputPath, JSON.stringify(items));
    }
    console.log("Valveless search entries updated; unrelated entries and Chinese index preserved.");
    return;
  }
  if (process.argv.includes("--solenoid-only")) {
    for (const locale of REQUESTED_SEARCH_LOCALES) {
      const outputPath = getOutputPath(locale);
      const old = JSON.parse(fs.readFileSync(outputPath, "utf8")) as CompactSearchItem[];
      const items = [...old.filter(i => i.m !== "products" || !isSolenoidSearchHref(i.h)), ...buildCompactSolenoidSearchItems(locale)];
      writeOrCheckOutput(outputPath, JSON.stringify(items));
    }
    console.log("Solenoid overlay search updated in six locales; other entries preserved");return;
  }

  if (ENGLISH_APPLICATIONS_ONLY && (REQUESTED_SEARCH_LOCALES.length !== 1 || REQUESTED_SEARCH_LOCALES[0] !== 'en')) throw new Error('--english-applications-only requires --locales=en');
  if (APPLICATIONS_ONLY && REQUESTED_SEARCH_LOCALES.includes('zh-CN')) throw new Error('--applications-only requires explicit foreign --locales');
  const localeIndexes = await Promise.all(
    REQUESTED_SEARCH_LOCALES.map(async (locale) => ({
      locale,
      items: await buildLocaleIndex(locale),
    }))
  );

  for (const { locale, items } of localeIndexes) {
    const outputPath = getOutputPath(locale);
    const scoped = ENGLISH_APPLICATIONS_ONLY || APPLICATIONS_ONLY;
    const isTarget = locale === 'en' ? isLocalizedEnglishApplication : (item: CompactSearchItem) => item.m === 'applications';
    const previousItems = scoped ? JSON.parse(fs.readFileSync(outputPath, 'utf8')) as CompactSearchItem[] : [];
    const outputItems = scoped
      ? [...previousItems.filter(item => !isTarget(item)), ...items.filter(isTarget)]
      : items;
    const output = JSON.stringify(outputItems);
    writeOrCheckOutput(outputPath, output);

    if (locale === "zh-CN") {
      writeOrCheckOutput(LEGACY_OUTPUT_PATH, output);
    }

    const sizeKB = (Buffer.byteLength(output) / 1024).toFixed(1);
    console.log("============================================");
    console.log(
      CHECK_MODE
        ? `全站搜索索引检查通过：${locale}`
        : `全站搜索索引已生成：${locale}`
    );
    for (const [module, count] of Object.entries(getCounts(outputItems))) {
      console.log(`${module}: ${count}`);
    }
    console.log(`总计：${outputItems.length}`);
    console.log(`JSON 大小：${sizeKB} KB`);
    console.log(`输出：${outputPath}`);
  }
}

void main();
