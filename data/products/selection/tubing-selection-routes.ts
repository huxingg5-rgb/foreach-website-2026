export const tubingMaterials = [
  "pvc-tubing", "tpu-tubing", "fep-tubing", "ptfe-tubing", "peek-tubing", "pfa-tubing",
] as const;

export function isTubingMaterial(value: string | undefined): value is typeof tubingMaterials[number] {
  return tubingMaterials.some(material => material === value);
}

/** These four languages published /{material}/ as a detail page before filters had URLs. */
export const tubingSelectionSegmentLocales = ["es", "fr", "ko", "ru"] as const;

export function usesTubingSelectionSegment(locale: string): locale is typeof tubingSelectionSegmentLocales[number] {
  return tubingSelectionSegmentLocales.some(code => code === locale);
}

export function getTubingSelectionPath(locale: string, material?: string) {
  const base = `${locale === "zh" || locale === "zh-CN" ? "" : `/${locale}`}/products/tubing/`;
  if (!isTubingMaterial(material)) return base;
  return `${base}${usesTubingSelectionSegment(locale) ? "selection/" : ""}${material}/`;
}

export function getTubingDetailPath(locale: string, material: string) {
  const base = getTubingSelectionPath(locale);
  return `${base}${material}/${usesTubingSelectionSegment(locale) ? "" : "details/"}`;
}

/** Only migrate valid material filters on the category URL, never detail pages. */
export function getLegacyTubingSelectionTarget(url: URL): string | undefined {
  const legacy = url.pathname.match(/^\/(en\/)?products\/tubing\/selection\/([^/]+)\/?$/);
  if (legacy && isTubingMaterial(legacy[2])) {
    return getTubingSelectionPath(legacy[1] ? "en" : "zh", legacy[2]) + url.search + url.hash;
  }
  const match = url.pathname.match(/^\/(?:(en|es|fr|ko|ru|de|it|hi)\/)?products\/tubing\/?$/);
  const material = url.searchParams.get("productType") || undefined;
  if (!match || !isTubingMaterial(material)) return undefined;
  const target = new URL(url);
  target.pathname = getTubingSelectionPath(match[1] || "zh", material);
  target.searchParams.delete("productType");
  if (target.searchParams.get("category") === "tubing") target.searchParams.delete("category");
  return `${target.pathname}${target.search}${target.hash}`;
}

/** Use the same page role for the language switch, navigation and structured data. */
export function resolveTubingPage(pathname: string) {
  const path = pathname.split(/[?#]/, 1)[0].replace(/\/?$/, "/");
  const match = path.match(/^\/(?:(en|es|fr|ko|ru|de|it|hi)\/)?products\/tubing\/(?:selection\/)?([^/]+)(?:\/details)?\/$/);
  if (!match || !isTubingMaterial(match[2])) return;
  const locale = match[1] || "zh";
  const material = match[2];
  if (path === getTubingDetailPath(locale, material)) return { material, detail: true };
  if (path === getTubingSelectionPath(locale, material) || path === getTubingSelectionPath(locale) + "selection/" + material + "/") {
    return { material, detail: false };
  }
}

export function getTubingLanguagePath(pathname: string, targetLocale: string): string | undefined {
  const page = resolveTubingPage(pathname);
  if (!page) return undefined;
  return page.detail
    ? getTubingDetailPath(targetLocale, page.material)
    : getTubingSelectionPath(targetLocale, page.material);
}

export function getTubingSelectionRedirects() {
  const locales = process.env.NODE_ENV === "development" ? ["zh", "en", "de"] : ["zh", "en"];
  return locales.flatMap(locale => tubingMaterials.map(material => ({
    source: `${locale === "zh" ? "" : `/${locale}`}/products/tubing/selection/${material}`,
    destination: getTubingSelectionPath(locale, material),
    permanent: true,
  })));
}
