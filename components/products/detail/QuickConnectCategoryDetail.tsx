import SitePageShell from "@/components/layout/SitePageShell";
import ProductSelectionStructuredData from "@/components/products/selection/ProductSelectionStructuredData";
import { getQuickConnectCategoryPairing, type QuickConnectCategoryLocale } from "@/data/products/configurator/quick-connect-category-pairing";
import { getQuickConnectCategoryPhotos, getQuickConnectSupplementaryImageAlt, quickConnectSupplementaryImage } from "@/data/products/detail/quick-connect-gallery";
import { getFittingCatalogueCardTitle } from "@/data/products/selection/fitting-catalogue-card-titles";
import { getQuickConnectCollectionHref, type QuickConnectCategory } from "@/data/products/selection/quick-connect-collections.zh";
import { getQuickConnectCataloguePhoto } from "@/data/products/selection/quick-connect-catalogue-photos";
import { getByTypeFittingDetailBreadcrumbs } from "@/lib/seo/by-type-fitting-detail-breadcrumbs";
import FittingDeliveryZh from "./FittingDeliveryZh";
import QuickConnectCategoryProductView from "./QuickConnectCategoryProductView";
import QuickConnectRelatedArticles from "./QuickConnectRelatedArticles";
import { getQuickConnectCategorySpecifications, getQuickConnectSelectionGuideSections } from "./QuickConnectSelectionGuide";

type Props = {
  category: QuickConnectCategory;
  locale: QuickConnectCategoryLocale;
  title: string;
  paragraphs: readonly string[];
  introductionLocale?: string;
  cover?: { src: string; alt: string };
  breadcrumbs: { label: string; href?: string }[];
};

export default function QuickConnectCategoryDetail({ category, locale: sourceLocale, title: sourceTitle, paragraphs, introductionLocale, cover, breadcrumbs }: Props) {
  const locale: QuickConnectCategoryLocale = introductionLocale === "es" || introductionLocale === "fr" || introductionLocale === "ko" || introductionLocale === "ru" || introductionLocale === "de" || introductionLocale === "it" || introductionLocale === "hi" ? introductionLocale : sourceLocale;
  const language = locale === "zh-CN" ? "zh" : locale;
  const germanDraft = locale === "de";
  const italianDraft = locale === "it";
  const hindiDraft = locale === "hi";
  const draftContentLocale = italianDraft ? "it" : hindiDraft ? "hi" : undefined;
  const translated = locale !== "zh-CN" && locale !== "en";
  const title = translated ? getFittingCatalogueCardTitle(locale, category) : sourceTitle;
  const byTypeBreadcrumbs = translated ? null
    : getByTypeFittingDetailBreadcrumbs((language === "en" ? "/en" : "") + getQuickConnectCollectionHref(category));
  const breadcrumbItems = byTypeBreadcrumbs ?? breadcrumbs;
  const cataloguePhoto = getQuickConnectCataloguePhoto(category, language);
  const categoryPhotos = getQuickConnectCategoryPhotos(category, language);
  const categoryPhotosFirst = category === "valved" || category === "npt" || category === "elbow" || category === "bulkhead";
  const galleryImages = [
    ...(cataloguePhoto ? [cataloguePhoto] : []),
    ...(categoryPhotosFirst ? categoryPhotos : []),
    ...(cover ? [{ ...cover, alt: translated ? title : cover.alt }] : []),
    { src: quickConnectSupplementaryImage, alt: getQuickConnectSupplementaryImageAlt(language) },
    ...(!categoryPhotosFirst ? categoryPhotos : []),
  ];
  const images = category === "hose-barb" ? [...(cataloguePhoto ? [cataloguePhoto] : []), ...categoryPhotos] : galleryImages;

  return (
    <>
      <ProductSelectionStructuredData locale={introductionLocale ?? language} usePublicPath={Boolean(introductionLocale)} name={title} breadcrumbs={breadcrumbItems} />
      <SitePageShell breadcrumbItems={breadcrumbItems} breadcrumbAriaLabel={language === "zh" ? "面包屑导航" : language === "es" ? "Ruta de navegación" : language === "fr" ? "Fil d’Ariane" : language === "ko" ? "현재 위치" : language === "ru" ? "Навигационная цепочка" : germanDraft ? "Brotkrumennavigation" : italianDraft ? "Percorso di navigazione" : hindiDraft ? "नेविगेशन पथ" : "Breadcrumb"}
        compactBreadcrumb={byTypeBreadcrumbs ? { overflowLabel: language === "en" ? "Show earlier breadcrumb links" : "展开上级面包屑" } : undefined}>
        <QuickConnectCategoryProductView
          key={category}
          title={title}
          paragraphs={paragraphs}
          introductionLocale={introductionLocale}
          locale={locale}
          pairing={getQuickConnectCategoryPairing(category, locale)}
          images={images}
          specifications={getQuickConnectCategorySpecifications(category, locale)}
          selectionContent={getQuickConnectSelectionGuideSections(category, locale)}
          deliveryContent={<FittingDeliveryZh locale={germanDraft || italianDraft || hindiDraft ? "en" : language} germanDraft={germanDraft} contentLocale={draftContentLocale} />}
          afterContent={<QuickConnectRelatedArticles locale={germanDraft || italianDraft || hindiDraft ? "en" : locale} germanDraft={germanDraft} contentLocale={draftContentLocale} />}
        />
      </SitePageShell>
    </>
  );
}
