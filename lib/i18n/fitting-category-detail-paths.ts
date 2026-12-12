import type { LuerPairPreset } from "@/data/products/configurator/luer-combination";
import type { QuickConnectCategory } from "@/data/products/selection/quick-connect-collections.zh";
import { FITTING_SELECTION_PATH, getFittingCatalogueTypeFromPath, isFittingCatalogueGroupPath } from "../../data/products/selection/fitting-selection-paths";
import { publishedTranslationBuild } from "./published-translations";

const quickConnectCategories = {
  overview: true,
  elbow: true,
  "hose-barb": true,
  npt: true,
  bulkhead: true,
  valved: true,
  "1-4-inch-hose-barb": true,
} satisfies Record<QuickConnectCategory, true>;

const luerCategories = {
  "inline-integral": true,
  "inline-rotating": true,
  "panel-rotating": true,
  "panel-fixed": true,
  "female-port-plug": true,
} satisfies Record<LuerPairPreset, true>;

export const fittingCategoryDetailPublicLocales = ["es", "fr", "ko", "ru"] as const;
export const fittingCategoryDetailDraftLocales = ["de", "it", "hi"] as const;
export const completeFittingCatalogueLocales = [
  ...fittingCategoryDetailPublicLocales,
  ...(process.env.NODE_ENV === "development" || publishedTranslationBuild ? fittingCategoryDetailDraftLocales : []),
] as const;
export type CompleteFittingCatalogueLocale = (typeof completeFittingCatalogueLocales)[number];

export function hasCompleteFittingCatalogue(locale: string): locale is CompleteFittingCatalogueLocale {
  return completeFittingCatalogueLocales.some(language => language === locale);
}

export type FittingCategoryDetailLocale =
  | (typeof fittingCategoryDetailPublicLocales)[number]
  | (typeof fittingCategoryDetailDraftLocales)[number];

export const fittingCategoryDetailSegments = [
  ...Object.keys(quickConnectCategories).map(slug => ["fittings", "quick-connect-fittings", "options", slug]),
  ...Object.keys(luerCategories).map(slug => ["fittings", "selection", "luer-fittings", slug]),
];

export function isFittingCategoryDetailPath(pathname: string) {
  const [root, category, type, section, slug, ...remaining] = pathname.split("/").filter(Boolean);
  if (root !== "products" || category !== "fittings" || !slug || remaining.length) return false;
  if (type === "quick-connect-fittings" && section === "options") return Object.hasOwn(quickConnectCategories, slug);
  return type === "selection" && section === "luer-fittings" && Object.hasOwn(luerCategories, slug);
}

export function isLocalizedFittingCataloguePath(pathname: string) {
  return pathname === FITTING_SELECTION_PATH
    || Boolean(getFittingCatalogueTypeFromPath(pathname))
    || isFittingCatalogueGroupPath(pathname)
    || isFittingCategoryDetailPath(pathname);
}
