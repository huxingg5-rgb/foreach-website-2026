import { isDraftLocale, languageDraftsEnabled } from "@/lib/i18n/draft-languages";
import { isFittingCategoryDetailPath, type FittingCategoryDetailLocale } from "@/lib/i18n/fitting-category-detail-paths";
import { getEnglishFittingCataloguePage } from "./fitting-catalogue.en";
import { fittingCategoryDetailCopyDe } from "./fitting-category-detail-copy.de";
import { fittingCategoryDetailCopyEs } from "./fitting-category-detail-copy.es";
import { fittingCategoryDetailCopyFr } from "./fitting-category-detail-copy.fr";
import { fittingCategoryDetailCopyHi } from "./fitting-category-detail-copy.hi";
import { fittingCategoryDetailCopyIt } from "./fitting-category-detail-copy.it";
import { fittingCategoryDetailCopyKo } from "./fitting-category-detail-copy.ko";
import { fittingCategoryDetailCopyRu } from "./fitting-category-detail-copy.ru";
import type { FittingCategoryDetailParagraphs } from "./fitting-category-detail-types";

const copy: Record<FittingCategoryDetailLocale, FittingCategoryDetailParagraphs> = {
  de: fittingCategoryDetailCopyDe,
  es: fittingCategoryDetailCopyEs,
  fr: fittingCategoryDetailCopyFr,
  hi: fittingCategoryDetailCopyHi,
  it: fittingCategoryDetailCopyIt,
  ko: fittingCategoryDetailCopyKo,
  ru: fittingCategoryDetailCopyRu,
};

function isCategoryDetailLocale(locale: string): locale is FittingCategoryDetailLocale {
  return Object.hasOwn(copy, locale) && (!isDraftLocale(locale) || languageDraftsEnabled);
}

export function getLocalizedFittingCategoryDetail(locale: string, segments: readonly string[]) {
  if (!isCategoryDetailLocale(locale) || !isFittingCategoryDetailPath(`/products/${segments.join("/")}/`)) return;

  const page = getEnglishFittingCataloguePage(segments);
  if (!page) return;

  const { quickConnectCategory, fittingDetail } = page;
  const luerCategory = fittingDetail?.selection.luerPair;
  const category = quickConnectCategory ?? luerCategory;
  const paragraphs = quickConnectCategory ? copy[locale].quickConnect[quickConnectCategory]
    : luerCategory ? copy[locale].luer[luerCategory] : undefined;

  if (category && paragraphs) return { page, category, localizedIntroduction: { locale, paragraphs } };
}
