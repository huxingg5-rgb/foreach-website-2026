import type { FittingCatalogueType } from "@/components/products/selection/FittingCatalogueZh";
import type { CompleteFittingCatalogueLocale } from "@/lib/i18n/fitting-category-detail-paths";
import { getEnglishFittingCataloguePage } from "./fitting-catalogue.en";
import { getSpanishFittingCatalogueCopy } from "./fitting-catalogue-copy.es";
import { getFrenchFittingCatalogueCopy } from "./fitting-catalogue-copy.fr";
import { getKoreanFittingCatalogueCopy } from "./fitting-catalogue-copy.ko";
import { getRussianFittingCatalogueCopy } from "./fitting-catalogue-copy.ru";
import { getGermanFittingCatalogueCopy } from "./fitting-catalogue-copy.de";
import { getItalianFittingCatalogueCopy } from "./fitting-catalogue-copy.it";
import { getHindiFittingCatalogueCopy } from "./fitting-catalogue-copy.hi";
import { getFittingCatalogueCardTitle } from "./fitting-catalogue-card-titles";
import { getLocalizedFittingCategoryDetail } from "./fitting-category-detail-copy";
import { getFittingGroupHref } from "./fitting-selection-paths";
import { getThreadToBarbedCataloguePhotoAlt } from "./thread-to-barbed-catalogue-photos";
import { getQuickConnectCataloguePhotoAlt } from "./quick-connect-catalogue-photos";

const toSegments = (path: string) => path.split("/").filter(Boolean).slice(1);

const catalogueCopy = { es: getSpanishFittingCatalogueCopy, fr: getFrenchFittingCatalogueCopy, ko: getKoreanFittingCatalogueCopy, ru: getRussianFittingCatalogueCopy, de: getGermanFittingCatalogueCopy, it: getItalianFittingCatalogueCopy, hi: getHindiFittingCatalogueCopy };

export function getCompleteFittingPageCopy(locale: CompleteFittingCatalogueLocale, segments: readonly string[]): { title: string; paragraphs: string[]; cardTitle?: string; cardDescription?: string } | undefined {
  const category = getLocalizedFittingCategoryDetail(locale, segments);
  if (category) {
    return { title: getFittingCatalogueCardTitle(locale, category.category), paragraphs: [...category.localizedIntroduction.paragraphs] };
  }
  return catalogueCopy[locale](segments);
}

export function localizeFittingCards(locale: CompleteFittingCatalogueLocale, catalogue: readonly FittingCatalogueType[], hasLocalizedHref: (path: string) => boolean) {
  return catalogue.map(type => ({
    ...type,
    groups: type.groups.map(card => {
      if (!card.href?.startsWith("/en/")) return card;
      const path = card.href.slice(3);
      const segments = toSegments(path);
      const copy = getCompleteFittingPageCopy(locale, segments);
      const catalogueImage = card.catalogueImage && {
        ...card.catalogueImage,
        alt: getQuickConnectCataloguePhotoAlt(card.catalogueImage.src, locale) ?? copy?.cardTitle ?? copy?.title ?? card.catalogueImage.alt,
      };
      if (!copy) return { ...card, catalogueImage, nameLanguage: "en", descriptionLanguage: "en", hrefLanguage: "en" };
      const name = copy.cardTitle ?? copy.title;
      const hasTranslatedModel = segments.length === 3 && segments[1] !== "selection";
      const hasHref = hasTranslatedModel || hasLocalizedHref(path) || Boolean(getEnglishFittingCataloguePage(segments));
      return { ...card, name, nameLanguage: locale, description: copy.cardDescription ?? copy.paragraphs[0],
        descriptionLanguage: locale, href: hasHref ? `/${locale}${path}` : card.href, hrefLanguage: hasHref ? locale : "en",
        image: card.image && { ...card.image, alt: getThreadToBarbedCataloguePhotoAlt(card.image.src, locale) ?? name },
        catalogueImage };
    }),
  }));
}

export function getLocalizedFittingGroupOptions(locale: CompleteFittingCatalogueLocale, type: string, options: readonly { value: string; label: string }[]) {
  return options.map(option => ({ ...option,
    label: getCompleteFittingPageCopy(locale, toSegments(getFittingGroupHref(type, option.value)))?.title ?? option.label,
  }));
}
