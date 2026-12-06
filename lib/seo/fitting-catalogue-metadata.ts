import type { Metadata } from "next";
import { getFittingCatalogueBrowseHref, type FittingTypeSelectionId } from "@/data/products/selection/fitting-selection-paths";
import { fittingCategoryDetailPublicLocales, type FittingCategoryDetailLocale } from "@/lib/i18n/fitting-category-detail-paths";

type CatalogueLocale = "zh" | "en" | FittingCategoryDetailLocale;

// Publish translated category pages once their introductions and all cards have localized copy.
const reviewedTranslatedTypes = new Set<FittingTypeSelectionId>([
  "luer-fittings",
  "quick-connect-fittings",
  "degassing-modules",
]);

export function getFittingCatalogueIndexMetadata(
  locale: CatalogueLocale,
  typeId?: FittingTypeSelectionId,
): Pick<Metadata, "alternates" | "robots"> {
  const canonical = getFittingCatalogueBrowseHref(locale, typeId);
  const translatedLocales = typeId && reviewedTranslatedTypes.has(typeId) ? fittingCategoryDetailPublicLocales : [];
  const indexable = locale === "zh" || locale === "en" || translatedLocales.some(language => language === locale);

  if (!indexable) {
    return { alternates: { canonical }, robots: { index: false, follow: true } };
  }

  return {
    alternates: {
      canonical,
      languages: {
        "zh-CN": getFittingCatalogueBrowseHref("zh", typeId),
        "en-US": getFittingCatalogueBrowseHref("en", typeId),
        ...Object.fromEntries(translatedLocales.map(language => [language, getFittingCatalogueBrowseHref(language, typeId)])),
      },
    },
  };
}
