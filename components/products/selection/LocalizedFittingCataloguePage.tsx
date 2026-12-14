import { Suspense } from "react";
import ProductPageSkeleton from "@/components/common/ProductPageSkeleton";
import { getDegassingModuleCopy } from "@/data/products/detail/degassing-module-locales";
import { getFittingCatalogueCardTitle } from "@/data/products/selection/fitting-catalogue-card-titles";
import { getLocalizedFittingCategoryDetail } from "@/data/products/selection/fitting-category-detail-copy";
import { getEnglishFittingCataloguePage } from "@/data/products/selection/fitting-catalogue.en";
import { getLocalizedFittingGroupOptions, getCompleteFittingPageCopy, localizeFittingCards } from "@/data/products/selection/fitting-catalogue.locales";
import { FITTING_SELECTION_PATH, FITTING_TYPE_SELECTION_IDS, type FittingTypeSelectionId } from "@/data/products/selection/fitting-selection-paths";
import {
  fittingIntroductionLocales,
  getGermanFittingIntroductionGroups,
  getLocalizedFittingIntroduction,
} from "@/data/products/selection/fitting-catalogue-introductions.locales";
import { hindiProductSelectionIntros } from "@/data/products/selection/product-selection.hi";
import { italianProductSelectionIntros } from "@/data/products/selection/product-selection.it";
import { hasCompleteFittingCatalogue, type FittingCategoryDetailLocale } from "@/lib/i18n/fitting-category-detail-paths";
import ProductSelectionClient from "./ProductSelectionClient";
import { getGermanProductCategoryContent } from "./product-selection-content.de";
import { getThreadToBarbedCataloguePhotoAlt } from "@/data/products/selection/thread-to-barbed-catalogue-photos";

export const fittingCatalogueRootSegments = ["fittings", "selection"];
export const localizedFittingCatalogueSegments = [
  fittingCatalogueRootSegments,
  ...FITTING_TYPE_SELECTION_IDS.map(typeId => [...fittingCatalogueRootSegments, typeId]),
];

export function getLocalizedFittingCatalogueIntro(locale: FittingCategoryDetailLocale, typeId = "fittings") {
  if (hasCompleteFittingCatalogue(locale)) {
    const segments = typeId === "fittings" ? fittingCatalogueRootSegments : [...fittingCatalogueRootSegments, typeId];
    const copy = getCompleteFittingPageCopy(locale, segments);
    if (copy) return { title: copy.title, paragraphs: copy.paragraphs };
  }
  const copy = locale === "de" ? getGermanProductCategoryContent("fittings", typeId === "fittings" ? undefined : typeId)
    : locale === "it" ? italianProductSelectionIntros[typeId]
      : locale === "hi" ? hindiProductSelectionIntros[typeId]
        : getLocalizedFittingIntroduction(locale, typeId);
  if (copy) return { title: copy.title, paragraphs: [...copy.paragraphs] };
}

export function getLocalizedFittingCatalogueBreadcrumbs(locale: FittingCategoryDetailLocale, typeId?: FittingTypeSelectionId) {
  const [home, products, fittings] = getDegassingModuleCopy(locale).breadcrumbs;
  const items: { label: string; href?: string }[] = [
    { label: home, href: `/${locale}/` },
    { label: products, href: `/${locale}/products/` },
    { label: fittings, href: typeId ? `/${locale}${FITTING_SELECTION_PATH}` : undefined },
  ];
  if (typeId) {
    const title = getLocalizedFittingCatalogueIntro(locale, typeId)?.title ?? fittingIntroductionLocales.en[typeId]?.title ?? typeId;
    items.push({ label: title });
  }
  return items;
}

type Props = {
  locale: FittingCategoryDetailLocale;
  typeId?: FittingTypeSelectionId;
  hasLocalizedHref: (path: string) => boolean;
};

export default function LocalizedFittingCataloguePage({ locale, typeId, hasLocalizedHref }: Props) {
  const catalogue = (getEnglishFittingCataloguePage(fittingCatalogueRootSegments)?.catalogue ?? [])
    .filter(type => !typeId || type.id === typeId);
  const localizedCatalogue = hasCompleteFittingCatalogue(locale) ? localizeFittingCards(locale, catalogue, hasLocalizedHref) : catalogue.map(type => ({
    ...type,
    groups: type.groups.map(card => {
      const englishPath = card.href?.startsWith("/en/") ? card.href.slice(3) : undefined;
      const segments = englishPath?.split("/").filter(Boolean).slice(1);
      const localizedDetail = segments && getLocalizedFittingCategoryDetail(locale, segments);
      const localHref = englishPath && (localizedDetail || hasLocalizedHref(englishPath)) ? `/${locale}${englishPath}` : undefined;

      // German group copy follows the existing English group order; match by slug
      // before using the corresponding German entry.
      const germanGroupIndex = locale === "de" && card.slug
        ? fittingIntroductionLocales.en[type.id]?.groups?.findIndex(group => group.slug === card.slug) ?? -1
        : -1;
      const germanGroup = germanGroupIndex >= 0 ? getGermanFittingIntroductionGroups(type.id)?.[germanGroupIndex] : undefined;
      const degasser = type.id === "degassing-modules" && segments ? getCompleteFittingPageCopy(locale, segments) : undefined;
      const categoryTitle = localizedDetail && getFittingCatalogueCardTitle(locale, localizedDetail.category);
      const name = categoryTitle ?? germanGroup?.title ?? degasser?.title;
      const description = germanGroup?.description ?? degasser?.paragraphs[0] ?? localizedDetail?.localizedIntroduction.paragraphs[0];

      return {
        ...card,
        name: name ?? card.name,
        nameLanguage: name ? locale : "en",
        description: description ?? card.description,
        descriptionLanguage: description ? locale : "en",
        href: localHref ?? card.href,
        hrefLanguage: localHref ? locale : card.href ? "en" : undefined,
        image: card.image && { ...card.image, alt: getThreadToBarbedCataloguePhotoAlt(card.image.src, locale) ?? name ?? card.image.alt },
        catalogueImage: type.id === "luer-fittings" && card.catalogueImage && name
          ? { ...card.catalogueImage, alt: name } : card.catalogueImage,
      };
    }),
  }));
  const groupOptions = hasCompleteFittingCatalogue(locale) && typeId
    ? getEnglishFittingCataloguePage([...fittingCatalogueRootSegments, typeId])?.groupOptions : undefined;
  const fittingCatalogueTypeIntros = Object.fromEntries(catalogue.map(({ id }) => [id, getLocalizedFittingCatalogueIntro(locale, id)]));

  return (
    <Suspense fallback={<ProductPageSkeleton variant="selection" />}>
      <ProductSelectionClient
        locale={locale === "de" || locale === "it" || locale === "hi" ? "en" : locale}
        contentLocale={locale === "it" || locale === "hi" ? locale : undefined}
        initialCategoryId="fittings"
        initialProductTypeId={typeId}
        fittingCatalogue={localizedCatalogue}
        fittingCatalogueRootIntro={getLocalizedFittingCatalogueIntro(locale)}
        fittingCatalogueRootBreadcrumbs={getLocalizedFittingCatalogueBreadcrumbs(locale)}
        fittingCatalogueTypeIntros={fittingCatalogueTypeIntros}
        fittingCataloguePage={typeId ? {
          intro: getLocalizedFittingCatalogueIntro(locale, typeId),
          breadcrumbs: getLocalizedFittingCatalogueBreadcrumbs(locale, typeId),
          groupOptions: groupOptions && hasCompleteFittingCatalogue(locale) ? getLocalizedFittingGroupOptions(locale, typeId, groupOptions) : undefined,
        } : undefined}
      />
    </Suspense>
  );
}
