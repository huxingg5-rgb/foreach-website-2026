import { isVideoGuideLocaleAvailable, getVideoGuideDetailLocales } from "@/data/resources/installation-guide/video-guide-route-availability";
import { localizeValvelessPumpCategoryPath } from "@/data/products/selection/valveless-pump-routes";
import { getLegacyTubingSelectionTarget, getTubingLanguagePath, resolveTubingPage } from "@/data/products/selection/tubing-selection-routes";
import { FITTINGS_PATH, FITTING_SELECTION_PATH, getFittingCatalogueTypeFromPath, getFittingTypeSelectionHref, isFittingTypeSelectionId, normalizeFittingSelectionPath } from "@/data/products/selection/fitting-selection-paths";
import { hasCompleteFittingCatalogue, isFittingCategoryDetailPath, isLocalizedFittingCataloguePath } from "@/lib/i18n/fitting-category-detail-paths";
import { dpl30hInstallationSlug, dpl30hInstallationIntlSlug, installationArticleLinks, getTechnicalArticleLanguagePath } from "@/data/resources/technical-articles/technical-article-availability";
import type { LocaleCode } from "@/lib/i18n";
import { getDraftHrefForEnglish, getDraftLocaleFromPath, getEnglishDraftSourcePath, isDraftLocale, isLocalizedGermanDraftPath, isLocalizedHindiDraftPath, isLocalizedItalianDraftPath, type DraftLocale } from "@/lib/i18n/draft-languages";
import inkjetRoutes from "@/data/applications/industrial-inkjet-routes.json";

const LOCALE_PATH_PREFIXES = ["en", "es", "fr", "ko", "ru"] as const;

type LocalePathPrefix = (typeof LOCALE_PATH_PREFIXES)[number];

/* ================================
   判断某个字符串是否是官网语言前缀
   例子：
   en → true
   zh-CN → false，因为中文不放在 URL 前缀里
   products → false
================================ */
function isLocalePathPrefix(value: string): value is LocalePathPrefix {
  return LOCALE_PATH_PREFIXES.includes(value as LocalePathPrefix);
}

/* ================================
   清理路径格式
   作用：
   1. 只保留 pathname，不处理 query 和 hash
   2. 确保路径始终以 / 开头
   3. 避免出现空路径
================================ */
function normalizePathname(pathname: string) {
  const pathOnly = pathname.split("?")[0]?.split("#")[0] || "/";

  if (!pathOnly.startsWith("/")) {
    return `/${pathOnly}`;
  }

  return pathOnly || "/";
}

/* ================================
   去掉路径中的语言前缀
   例子：
   /en/resources/datasheets → /resources/datasheets
   /es/about/history → /about/history
   /fr → /
   /about/history → /about/history
================================ */
export function stripLocalePrefixFromPath(pathname: string) {
  const pathOnly = normalizePathname(pathname);

  const pathParts = pathOnly.split("/").filter(Boolean);

  const firstPart = pathParts[0];

  if (firstPart && (isLocalePathPrefix(firstPart) || getDraftLocaleFromPath(pathOnly))) {
    const restPath = pathParts.slice(1).join("/");

    return restPath ? `/${restPath}` : "/";
  }

  return pathOnly;
}

/* ================================
   根据语言代码获取 URL 前缀
   说明：
   1. 中文返回空字符串，因为中文路径不加 /zh-CN
   2. 外语返回对应前缀
================================ */
function getLocalePathPrefix(localeCode: LocaleCode) {
  switch (localeCode) {
    case "zh-CN":
      return "";

    case "en":
      return "/en";

    case "es":
      return "/es";

    case "fr":
      return "/fr";

    case "ko":
      return "/ko";

    case "ru":
      return "/ru";

    default:
      return "";
  }
}

/* ================================
   根据目标语言生成新路径
   例子：
   当前 /resources/datasheets，切英文 → /en/resources/datasheets
   当前 /en/resources/datasheets，切法文 → /fr/resources/datasheets
   当前 /fr/resources/datasheets，切中文 → /resources/datasheets
   当前 /en，切中文 → /
================================ */
function buildLocalizedPathname(pathname: string, localeCode: LocaleCode) {
  if (/^\/(?:en|es|fr|ko|ru)\/applications\/ivd(?:\/|$)/.test(pathname)) {
    return localeCode === "zh-CN" ? "/applications/ivd/" : pathname.replace(/^\/(?:en|es|fr|ko|ru)/, `/${localeCode}`);
  }
  if (/^\/(?:en|es|fr|ko|ru)\/applications\/?$/.test(pathname) && localeCode === "zh-CN") {
    return "/applications/ivd/";
  }
  if (/^(?:\/(?:en|es|fr|ko|ru))?\/products\/tubing-assemblies(?:\/|$)/.test(pathname)) {
    const assemblyPath = pathname.replace(/^\/(?:en|es|fr|ko|ru)/, "");
    return `${getLocalePathPrefix(localeCode)}${assemblyPath.replace(/\/?$/, "/")}`;
  }
  const tubingPath = getTubingLanguagePath(pathname, localeCode);
  if (tubingPath) return tubingPath;
  const productLocalizedPath = localizeValvelessPumpCategoryPath(
    stripLocalePrefixFromPath(pathname), localeCode,
  );
  const pathWithoutLocale = getTechnicalArticleLanguagePath(productLocalizedPath, localeCode);

  const localePrefix = getLocalePathPrefix(localeCode);

  if (!localePrefix) {
    return pathWithoutLocale;
  }

  return pathWithoutLocale === "/"
    ? localePrefix
    : `${localePrefix}${pathWithoutLocale}`;
}

function getGermanLanguageHref(englishHref: string, fittingPathPattern?: string) {
  const germanHref = getDraftHrefForEnglish(englishHref, "de");
  const germanPath = normalizePathname(germanHref).replace(/\/+$/, "");
  if (isLocalizedGermanDraftPath(germanPath, fittingPathPattern)) return germanHref;

  // Filters and anchors on an untranslated detail do not carry over to its overview.
  let parentPath = germanPath.slice(0, germanPath.lastIndexOf("/"));
  while (parentPath.startsWith("/de/")) {
    if (isLocalizedGermanDraftPath(parentPath, fittingPathPattern)) return `${parentPath}/`;
    parentPath = parentPath.slice(0, parentPath.lastIndexOf("/"));
  }

  return /^\/de\/about(?:\/|$)/.test(germanPath) ? "/de/about/foreach/" : "/de/";
}

/** One destination for normal clicks, modified clicks and native link actions. */
export function getLanguageHref(
  pathname: string,
  locale: LocaleCode | DraftLocale,
  suffix = "",
  fittingPathPattern?: string,
): string {
  pathname = normalizeFittingSelectionPath(getEnglishDraftSourcePath(pathname));
  const guidePath = stripLocalePrefixFromPath(pathname).replace(/\/?$/, "/");
  if (guidePath === "/resources/technical-articles/" + dpl30hInstallationSlug + "/" ||
      guidePath === "/resources/technical-articles/" + dpl30hInstallationIntlSlug + "/") {
    return installationArticleLinks()[locale] + suffix;
  }
  if (/^\/resources\/technical-articles\/miniature-diaphragm-pumps-topics\/(?:(?:selection-and-applications|installation-and-commissioning)\/)?$/.test(guidePath)) {
    return locale === "zh-CN" ? "/resources/technical-articles/" : "/" + locale + guidePath + suffix;
  }
  if (pathname.includes("/products/tubing/") && suffix.includes("productType=")) {
    const source = new URL(pathname + suffix, "https://www.foreachtek.com");
    const legacy = getLegacyTubingSelectionTarget(source);
    if (legacy) pathname = new URL(legacy, source).pathname;
    if (resolveTubingPage(pathname)) {
      source.searchParams.delete("productType");
      if (source.searchParams.get("category") === "tubing") source.searchParams.delete("category");
      suffix = source.search + source.hash;
    }
  }
  if (stripLocalePrefixFromPath(pathname).replace(/\/?$/, "/") === FITTING_SELECTION_PATH) {
    const source = new URL(pathname + suffix, "https://www.foreachtek.com");
    const typeId = source.searchParams.get("productType");
    if (isFittingTypeSelectionId(typeId)) {
      source.searchParams.delete("productType");
      pathname = getFittingTypeSelectionHref(typeId);
      suffix = source.search + source.hash;
    }
  }

  const fittingSource = stripLocalePrefixFromPath(pathname).replace(/\/?$/, "/");
  const fittingGroup = fittingSource.match(/^\/products\/fittings\/selection\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?(?:\/[a-z0-9-]+)?\/$/)
    ?? fittingSource.match(/^\/products\/fittings\/([a-z0-9-]+)\/options(?:\/([a-z0-9-]+))?\/$/);
  const typeId = fittingGroup?.[1];
  const hasEnglishFittingGroup = fittingGroup && !["washers", "male", "female", "male-cores", "accessories", "q20", "q40", "q60"].includes(fittingGroup[2]);
  const hasTranslatedFittingCatalogue = hasCompleteFittingCatalogue(locale) && isLocalizedFittingCataloguePath(fittingSource);
  const fittingSelectionBase = !fittingGroup || getFittingCatalogueTypeFromPath(fittingSource) || locale === "zh-CN"
    || isFittingCategoryDetailPath(fittingSource) || hasTranslatedFittingCatalogue || (locale === "en" && hasEnglishFittingGroup) ? undefined
    : isFittingTypeSelectionId(typeId) ? getFittingTypeSelectionHref(typeId) : undefined;

  if (isDraftLocale(locale)) {
    const draftSuffix = fittingSelectionBase ? new URL(pathname + suffix, "https://www.foreachtek.com").search : suffix;
    if (process.env.NODE_ENV !== "development" && !hasTranslatedFittingCatalogue
      && (fittingSource === FITTING_SELECTION_PATH || isFittingTypeSelectionId(typeId))) {
      const search = new URL(pathname + suffix, "https://www.foreachtek.com").search;
      const modelPath = !typeId || typeId === "degassing-modules" ? FITTINGS_PATH : FITTINGS_PATH + typeId + "/";
      const modelUrl = new URL("/" + locale + modelPath + search, "https://www.foreachtek.com");
      if (typeId === "degassing-modules") modelUrl.searchParams.set("productType", typeId);
      const isLocalized = locale === "de"
        ? isLocalizedGermanDraftPath(modelUrl.pathname, fittingPathPattern)
        : locale === "it" ? isLocalizedItalianDraftPath(modelUrl.pathname) : isLocalizedHindiDraftPath(modelUrl.pathname);
      return isLocalized ? modelUrl.pathname + modelUrl.search : getLanguageHref(fittingSelectionBase ?? pathname, "en", draftSuffix);
    }

    const englishHref = getLanguageHref(fittingSelectionBase ?? pathname, "en", draftSuffix);
    return locale === "de"
      ? getGermanLanguageHref(englishHref, fittingPathPattern)
      : getDraftHrefForEnglish(englishHref, locale);
  }

  if (locale === "zh-CN") {
    const sourceRoute = stripLocalePrefixFromPath(pathname).replace(/\/?$/, "/");
    const inkjetHub = stripLocalePrefixFromPath(inkjetRoutes.hub) + "/";
    const translatedFilter = stripLocalePrefixFromPath(inkjetRoutes.inkFiltration) + "/";
    if (sourceRoute.startsWith(inkjetHub) && sourceRoute !== translatedFilter) return "/applications/ivd/";
  }
  const domain = pathname.match(/^\/(?:en|es|fr|ko|ru)\/applications\/(life-science|lab-automation|analytical-instruments|environmental-monitoring|synthetic-biology)\/[^/]+/)?.[1];
  const useDomainHub = Boolean(domain && locale === "zh-CN");
  // Chinese lists still use their original client pagination, so the foreign
  // static /page/N/ routes must switch to the corresponding Chinese list root.
  const chinesePaginationBase = locale === "zh-CN"
    ? normalizePathname(pathname).match(/^(\/(?:en|es|fr|ko|ru)\/(?:products\/.+|resources\/(?:technical-articles|installation-guide)))\/page\/(?:[2-9]\d*|1\d+)\/?$/)?.[1]
    : undefined;
  // YouTube detail slugs are generated only by the foreign detail route; the
  // Chinese route generates the original Chinese guide IDs instead. The SV10
  // overview is English-only, so its other language choices use their guide hub.
  const normalizedSource = normalizePathname(pathname);
  const videoGuideSlug = normalizedSource.match(/^\/(?:en|es|fr|ko|ru)\/resources\/installation-guide\/(youtube-[^/]+)\/?$/)?.[1];
  const useVideoPlayer = Boolean(videoGuideSlug && !isVideoGuideLocaleAvailable(locale, videoGuideSlug));
  const useInstallationGuideHub =
    useVideoPlayer ||
    (locale === "zh-CN" && videoGuideSlug && !getVideoGuideDetailLocales(videoGuideSlug)?.includes("zh-CN")) ||
    (locale !== "en" && /^\/en\/resources\/installation-guide\/sv10-solenoid-valve-overview\/?$/.test(normalizedSource));
  const sourcePath = useDomainHub ? `/en/applications/${domain}/`
    : useInstallationGuideHub ? "/resources/installation-guide/"
    : fittingSelectionBase ?? chinesePaginationBase ?? pathname;
  const localizedPath = buildLocalizedPathname(sourcePath, locale);
  const target = new URL(localizedPath, "https://www.foreachtek.com");
  if (useVideoPlayer && videoGuideSlug && locale !== "zh-CN") target.searchParams.set("guide", videoGuideSlug);
  target.pathname = target.pathname === "/" ? "/" : target.pathname.replace(/\/+$/, "") + "/";
  const url = new URL(pathname + suffix, "https://www.foreachtek.com");
  url.searchParams.delete("lang");
  url.searchParams.delete("locale");
  if (locale === "zh-CN" && url.searchParams.get("guide")?.startsWith("youtube-")) url.searchParams.delete("guide");
  if (chinesePaginationBase) url.searchParams.delete("page");
  // A localized category fallback can carry its own selector (for example productType).
  // Keep that selector authoritative while retaining unrelated source parameters.
  const targetKeys = new Set(target.searchParams.keys());
  for (const [key, value] of url.searchParams) {
    if (!targetKeys.has(key)) target.searchParams.append(key, value);
  }
  // Section IDs from a deep document do not identify sections in its hub fallback.
  const useIvdHub = locale === "zh-CN" && /^\/(?:en|es|fr|ko|ru)\/applications\/ivd(?:\/|$)/.test(pathname);
  const hash = useDomainHub || useIvdHub || useInstallationGuideHub || fittingSelectionBase ? "" : target.hash || url.hash;
  return target.pathname + target.search + hash;
}
