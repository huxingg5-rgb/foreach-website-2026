// Translated from the approved Chinese fittings copy, 2026-10-07.
// Existing product names remain primary; synonyms describe the same connection.
import copy from "./fitting-catalogue-introductions.locales.json";
import type { FittingIntroductionLocale, LocalizedFittingIntroduction } from "./fitting-introductions.locales";
import type { SelectionLocale } from "./product-selection.types";

export const fittingIntroductionLocales: Record<
  FittingIntroductionLocale,
  Partial<Record<string, LocalizedFittingIntroduction>>
> = copy;

const germanFittingGroups: Readonly<Record<string, Pick<LocalizedFittingIntroduction, "groups">>> = copy.de;

export function getGermanFittingIntroductionGroups(productTypeId: string) {
  return germanFittingGroups[productTypeId]?.groups;
}

export function getLocalizedFittingIntroduction(
  locale: SelectionLocale,
  productTypeId = "fittings",
) {
  return locale === "zh"
    ? undefined
    : fittingIntroductionLocales[locale][productTypeId];
}
