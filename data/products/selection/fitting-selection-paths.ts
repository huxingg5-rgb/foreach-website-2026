export const FITTINGS_PATH = "/products/fittings/";
export const FITTING_SELECTION_PATH = `${FITTINGS_PATH}selection/`;
export const FITTING_TYPE_SELECTION_IDS = [
  "hard-tube-fittings",
  "barbed-fittings",
  "thread-to-barbed-fittings",
  "luer-fittings",
  "quick-connect-fittings",
  "female-thread-adapters",
  "bulkhead-barbed-fittings",
  "filters",
  "degassing-modules",
] as const;

export type FittingTypeSelectionId = (typeof FITTING_TYPE_SELECTION_IDS)[number];

export function isFittingTypeSelectionId(value: string | null | undefined): value is FittingTypeSelectionId {
  return FITTING_TYPE_SELECTION_IDS.some(id => id === value);
}

export function getFittingTypeSelectionHref(type: string) {
  return `${FITTING_SELECTION_PATH}${type}/`;
}

export function getFittingCatalogueBrowseHref(locale: string, type?: string) {
  const prefix = locale === "zh" || locale === "zh-CN" ? "" : `/${locale}`;
  if (!type) return prefix + FITTING_SELECTION_PATH;
  if (isFittingTypeSelectionId(type)) {
    return prefix + getFittingTypeSelectionHref(type);
  }
  return `${prefix}${FITTING_SELECTION_PATH}?productType=${encodeURIComponent(type)}`;
}

export function getFittingCatalogueTypeFromPath(pathname: string) {
  if (!pathname.startsWith(FITTING_SELECTION_PATH)) return undefined;
  const type = pathname.slice(FITTING_SELECTION_PATH.length).replace(/\/$/, "");
  return isFittingTypeSelectionId(type) ? type : undefined;
}

export function getFittingGroupHref(type: string, group: string) {
  return `${getFittingTypeSelectionHref(type)}${group}/`;
}

export function getFittingSubgroupHref(type: string, group: string, subgroup: string) {
  return `${getFittingGroupHref(type, group)}${subgroup}/`;
}

export function normalizeFittingSelectionPath(path: string) {
  return path.replace(/^(\/(?:[a-z]{2}\/)?products\/fittings\/)([a-z0-9-]+)\/selection(?=\/|[?#]|$)/, "$1selection/$2");
}
