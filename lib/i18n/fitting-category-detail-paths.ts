import type { LuerPairPreset } from "@/data/products/configurator/luer-combination";
import type { QuickConnectCategory } from "@/data/products/selection/quick-connect-collections.zh";

const quickConnectCategories = {
  overview: true,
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
