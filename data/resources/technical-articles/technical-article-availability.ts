import { publishedTranslationBuild } from "@/lib/i18n/published-translations";
import type { TechnicalArticleLocale } from "./technical-articles.types";

export const hardTubeFittingsSlug = "hard-tube-fittings-selection-guide";
export const flangedTubingAssembliesSlug = "flanged-tubing-assemblies-selection-guide";
export const tubingAssemblyConfiguratorSlug = "tubing-assembly-configurator-guide";
export const ferruleFittingSlug = "what-is-a-ferrule-fitting";
export const compressionRingFittingSlug = "what-is-a-compression-ring-fitting";
export const luerFittingSlug = "what-is-a-luer-fitting";
export const barbedFittingSlug = "what-is-a-barbed-fitting";
export const commonHoseBarbSlug = "common-hose-barb-fittings";
export const couplingPanelInstallationSlug = "quick-disconnect-coupling-panel-installation";
export const couplingSealLifeSlug = "quick-disconnect-coupling-seal-life";
export const quickDisconnectFittingSlug = "what-is-a-quick-disconnect-fitting";
export const threadedHoseBarbFittingsSlug = "threaded-hose-barb-fittings-selection-guide";
export const barbedFittingExpansionRatioSlug = "barbed-fitting-expansion-ratio";
export const fittingMaterialSelectionSlug = "fitting-material-selection-guide";
export const femaleThreadAdaptersSlug = "female-thread-adapters-selection-guide";
export const bulkheadBarbedFittingSlug = "what-is-a-bulkhead-barbed-fitting";
export const samplingProbeSelectionSlug = "sampling-probe-selection-guide";
export const pipettingPumpVolumeErrorSlug = "pipetting-pump-volume-error-troubleshooting";
export const dpl30hInstallationSlug = "dpl30h-hard-tube-installation";
export const dpl30hInstallationIntlSlug = "high-pressure-diaphragm-pump-rigid-tubing-installation";
export const vacuumPumpDownSlug = "vacuum-pump-down-time-calculator";
export const syringePumpCommunicationSlug = "oem-syringe-pump-communication-interfaces";
export const samplingProbeSectionIds = ["selection-inputs", "inner-diameter", "outer-diameter", "effective-length", "tip-geometry", "side-holes"] as const;

// Locale-limited articles share this small registry with the header so the
// language switcher never needs to ship article bodies to the browser.
const limitedLocales: Partial<Record<string, readonly TechnicalArticleLocale[]>> = {
  [dpl30hInstallationSlug]: ["zh-CN"],
  [dpl30hInstallationIntlSlug]: ["en", "es", "fr", "ko", "ru"],
  "quick-disconnect-coupling-pressure-rating": ["zh-CN"],
  // Temporarily hidden at the user's request; retain the source for restoration.
  "diaphragm-pump-noise-test-conditions": [],
  "chemiluminescence-analyzer-diaphragm-pump-wash-waste": [],
};

export function isTechnicalArticleLocaleAvailable(slug: string, locale: TechnicalArticleLocale) {
  return limitedLocales[slug]?.includes(locale) ?? true;
}

export function getTechnicalArticleLanguagePath(pathWithoutLocale: string, locale: TechnicalArticleLocale) {
  const slug = pathWithoutLocale.match(/^\/resources\/technical-articles\/([^/]+)\/?$/)?.[1];
  return slug && !isTechnicalArticleLocaleAvailable(slug, locale)
    ? "/resources/technical-articles/"
    : pathWithoutLocale;
}

const articleLocales = ["en", "es", "fr", "ko", "ru", ...(publishedTranslationBuild ? ["de", "it", "hi"] : [])];

// Declare the list links in Next as well as the static export so client-side
// navigation replaces them with the selected article’s canonical and alternates.
export function technicalArticleListAlternates(locale: string) {
  const path = "/resources/technical-articles/";
  return {
    canonical: locale === "zh-CN" ? path : "/" + locale + path,
    languages: {
      "zh-CN": path,
      ...Object.fromEntries(articleLocales.map(lang => [lang, "/" + lang + path])),
    },
  };
}

export function installationArticleLinks(): Record<string, string> {
  const zh = "/resources/technical-articles/" + dpl30hInstallationSlug + "/";
  return {
    "zh-CN": zh,
    ...Object.fromEntries(articleLocales.map(locale => [locale, "/" + locale + "/resources/technical-articles/" + dpl30hInstallationIntlSlug + "/"])),
    "x-default": zh,
  };
}
