export const FITTINGS_PATH = "/products/fittings/";
export const FITTING_SELECTION_PATH = `${FITTINGS_PATH}selection/`;
export const DEGASSING_TYPE_DETAIL_PATH = `${FITTING_SELECTION_PATH}degassing-modules/hollow-fiber/`;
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

// The draft language menu needs route existence without importing the catalogue,
// its product data, or its localized text into the site header.
const fittingCatalogueGroups: Record<string, readonly string[]> = {
  "hard-tube-fittings": [
    "flat-bottom", "flat-bottom/hf", "flat-bottom/hfl", "flat-bottom/hf6", "flat-bottom/hfl6",
    "ferrule", "ferrule/hn", "ferrule/hnf", "ferrule/hn6", "ferrule/hnf6", "ferrule/hne", "ferrule/hne6",
    "retaining-ring", "retaining-ring/hsf6", "retaining-ring/hfl6-u40", "retaining-ring/cl-1",
    "high-pressure", "high-pressure/pnc", "high-pressure/pnc6", "high-pressure/pnf", "high-pressure/pu", "high-pressure/put",
    "plugs", "plugs/hbl", "plugs/hbl6", "plugs/hbl6x",
  ],
  "barbed-fittings": ["plugs", ...["straight", "elbow", "tee", "y"].flatMap(group => [group, `${group}/equal`, `${group}/reducing`])],
  "thread-to-barbed-fittings": ["thread-seal", "bottom-seal", "elbow", "swivel", "female-thread"],
  "female-thread-adapters": ["straight", "square", "tee", "y", "bulkhead"],
  "bulkhead-barbed-fittings": ["pmb"],
  filters: ["inline-filter", "diaphragm-check-valve"],
  "degassing-modules": ["hollow-fiber"],
};

export function isFittingCatalogueGroupPath(pathname: string) {
  if (!pathname.startsWith(FITTING_SELECTION_PATH)) return false;
  const [type, ...group] = pathname.slice(FITTING_SELECTION_PATH.length).replace(/\/$/, "").split("/");
  return Object.hasOwn(fittingCatalogueGroups, type) && fittingCatalogueGroups[type].includes(group.join("/"));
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
