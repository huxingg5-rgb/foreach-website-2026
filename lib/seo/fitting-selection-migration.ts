import {
  FITTINGS_PATH,
  FITTING_SELECTION_PATH,
  FITTING_TYPE_SELECTION_IDS,
  getFittingTypeSelectionHref,
  isFittingTypeSelectionId,
} from "../../data/products/selection/fitting-selection-paths";
import { draftLanguages } from "../i18n/draft-language-identifiers";
import { fittingCategoryDetailPublicLocales } from "../i18n/fitting-category-detail-paths";

const selectionGroups = [
  "barbed-fittings",
  "hard-tube-fittings",
  "bulkhead-barbed-fittings",
  "female-thread-adapters",
  "filters",
  "luer-fittings",
  "thread-to-barbed-fittings",
];

const publicPrefixes = ["", "/en", ...fittingCategoryDetailPublicLocales.map(locale => "/" + locale)];
const draftPrefixes = Object.keys(draftLanguages).map(locale => "/" + locale);

export function getLegacyFittingSelectionTarget(url: URL, includeDrafts = false) {
  const pathname = url.pathname.replace(/\/?$/, "/");
  const prefix = (includeDrafts ? [...publicPrefixes, ...draftPrefixes] : publicPrefixes)
    .find(candidate => pathname === candidate + FITTING_SELECTION_PATH);
  const type = url.searchParams.get("productType");
  if (prefix === undefined || !isFittingTypeSelectionId(type)) return;

  const target = new URL(url);
  target.pathname = prefix + getFittingTypeSelectionHref(type);
  target.searchParams.delete("productType");
  return target.pathname + target.search + target.hash;
}

export function getFittingSelectionRedirectEntries() {
  const prefixes = process.env.NODE_ENV === "development" ? [...publicPrefixes, ...draftPrefixes] : publicPrefixes;
  const landings = prefixes.flatMap(prefix => FITTING_TYPE_SELECTION_IDS.map(type => ({
    source: `${prefix}${FITTINGS_PATH}${type}/selection`,
    destination: `${prefix}${getFittingTypeSelectionHref(type)}`,
    statusCode: 301 as const,
  })));
  const groups = ["", "/en"].flatMap(prefix => {
    const groupTypes = prefix ? selectionGroups : [...selectionGroups, "quick-connect-fittings"];
    return groupTypes.map(type => ({
      source: `${prefix}${FITTINGS_PATH}${type}/selection/:path+`,
      destination: `${prefix}${getFittingTypeSelectionHref(type)}:path*/`,
      statusCode: 301 as const,
    }));
  });
  return [...landings, ...groups];
}
