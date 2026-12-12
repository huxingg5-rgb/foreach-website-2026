import { Suspense } from "react";
import ProductPageSkeleton from "@/components/common/ProductPageSkeleton";
import FittingSeriesOverview from "@/components/products/detail/FittingSeriesOverview";
import FittingCatalogueDetail from "@/components/products/detail/FittingCatalogueDetail";
import QuickConnectCategoryDetail from "@/components/products/detail/QuickConnectCategoryDetail";
import HardTubeRingSeriesDetail, { isHardTubeRingSeries } from "@/components/products/detail/HardTubeRingSeriesDetail";
import HardTubeFittingRelatedArticles from "@/components/products/detail/HardTubeFittingRelatedArticles";
import TubingAssemblyDetailContent from "@/components/products/tubing-assemblies/TubingAssemblyDetailContent";
import { loadStandaloneFittingSelection } from "@/data/products/configurator/standalone-fitting-selection";
import { getHardTubeSeriesPresentation, getHardTubeSeriesSpecifications } from "@/data/products/configurator/hard-tube-series-configuration";
import { getHardTubeSeriesIntroduction } from "@/data/products/selection/hard-tube-series-detail-copy";
import { quickConnectCategoryDetailParagraphsEn } from "@/data/products/selection/quick-connect-category-detail-copy.en";
import { getEnglishFittingCatalogueParents, type getEnglishFittingCataloguePage } from "@/data/products/selection/fitting-catalogue.en";
import { getLocalizedFittingGroupOptions, localizeFittingCards } from "@/data/products/selection/fitting-catalogue.locales";
import type { CompleteFittingCatalogueLocale } from "@/lib/i18n/fitting-category-detail-paths";
import { isDraftLocale } from "@/lib/i18n/draft-languages";
import { getFittingGroupHref } from "@/data/products/selection/fitting-selection-paths";
import { getFittingSelectionRootBreadcrumbs } from "@/lib/seo/fitting-breadcrumbs";
import { getThreadToBarbedCataloguePhoto } from "@/data/products/selection/thread-to-barbed-catalogue-photos";
import ProductSelectionClient from "./ProductSelectionClient";
import ProductSelectionStructuredData from "./ProductSelectionStructuredData";

type Props = {
  page: NonNullable<ReturnType<typeof getEnglishFittingCataloguePage>>;
  path: string;
  localizedIntroduction?: { locale: string; paragraphs: readonly string[] };
  localizedBreadcrumbs?: { label: string; href?: string }[];
  localizedPage?: { locale: CompleteFittingCatalogueLocale; title: string };
};

export default async function EnglishFittingCataloguePage({ page, path, localizedIntroduction, localizedBreadcrumbs, localizedPage }: Props) {
  const locale = localizedPage?.locale ?? "en";
  const title = localizedPage?.title ?? page.title;
  const paragraphs = localizedPage && localizedIntroduction ? [...localizedIntroduction.paragraphs] : page.paragraphs;
  const intro = { title, paragraphs };
  const breadcrumbs = localizedBreadcrumbs ?? [
    ...getFittingSelectionRootBreadcrumbs("en"),
    ...getEnglishFittingCatalogueParents(page).map(({ href, label }) => ({ label, href: "/en" + href })),
    { label: page.hardTubeDetail ? `${page.hardTubeDetail.series} Series` : page.title },
  ];

  if (page.quickConnectCategory) {
    return (
      <QuickConnectCategoryDetail
        category={page.quickConnectCategory}
        locale="en"
        title={title}
        paragraphs={localizedIntroduction?.paragraphs ?? quickConnectCategoryDetailParagraphsEn[page.quickConnectCategory]}
        introductionLocale={localizedIntroduction?.locale}
        cover={page.quickConnectCover}
        breadcrumbs={breadcrumbs}
      />
    );
  }

  if (page.seriesOverviewImage) {
    const series = path.split("/").filter(Boolean).at(-1);
    if (series && isHardTubeRingSeries(series)) {
      return <HardTubeRingSeriesDetail series={series} locale={locale} title={title}
        image={localizedPage ? { ...page.seriesOverviewImage, alt: title } : page.seriesOverviewImage} paragraphs={paragraphs} breadcrumbs={breadcrumbs} />;
    }
    return (
      <FittingSeriesOverview
        locale={locale}
        title={title}
        image={localizedPage ? { ...page.seriesOverviewImage, alt: title } : page.seriesOverviewImage}
        paragraphs={paragraphs}
        breadcrumbs={breadcrumbs}
        afterContent={series ? <HardTubeFittingRelatedArticles model={series.toUpperCase()} locale={isDraftLocale(locale) ? "en" : locale} germanDraft={locale === "de"} contentLocale={locale === "it" || locale === "hi" ? locale : undefined} /> : undefined}
      />
    );
  }

  if (page.hardTubeDetail) {
    const [{ default: HardTubeDetailPage }, config] = await Promise.all([
      import("@/app/[locale]/products/fittings/hard-tube-fittings/[seriesSlug]/page"),
      loadStandaloneFittingSelection("hard-tube-series"),
    ]);
    const { series, modelSlug, models } = page.hardTubeDetail;
    const allowedModels = new Set(models);
    const seriesConfig = { ...config, options: config.options.filter(option => allowedModels.has(option.model)) };
    const isMiniatureRingFitting = series === "HFL6-U40" && page.parent?.href === getFittingGroupHref("hard-tube-fittings", "retaining-ring");
    return (
      <>
        <ProductSelectionStructuredData locale={locale} name={title} breadcrumbs={breadcrumbs} />
        <HardTubeDetailPage
          params={Promise.resolve({ locale, seriesSlug: modelSlug })}
          selectionContent={isMiniatureRingFitting ? <TubingAssemblyDetailContent family="retaining-ring-kits" section="selection" locale={locale} /> : undefined}
          fittingSelection={{
            title,
            description: paragraphs[0],
            localizedIntroduction,
            introductionParagraphs: getHardTubeSeriesIntroduction(series, "en"),
            hardTubeSeries: localizedPage ? getHardTubeSeriesPresentation(series, config, models, locale) : {
              series,
              config: seriesConfig,
              specifications: getHardTubeSeriesSpecifications(series, seriesConfig),
            },
            breadcrumbs,
          }}
        />
      </>
    );
  }

  if (page.fittingDetail) {
    const groupSlug = path.split("/").filter(Boolean).at(-1);
    const cataloguePhoto = page.type === "thread-to-barbed-fittings" && groupSlug
      ? getThreadToBarbedCataloguePhoto(`${page.type}/${groupSlug}`, locale)
      : undefined;
    return (
      <FittingCatalogueDetail
        locale={locale}
        modelHref={page.fittingDetail.modelHref}
        fittingSelection={{
          ...page.fittingDetail.selection,
          title,
          galleryCover: cataloguePhoto?.src ?? page.fittingDetail.selection.galleryCover,
          galleryCoverAlt: cataloguePhoto?.alt ?? (localizedPage ? title : page.fittingDetail.selection.galleryCoverAlt),
          introductionParagraphs: page.paragraphs,
          localizedIntroduction,
          breadcrumbs,
        }}
      />
    );
  }

  return (
    <Suspense fallback={<ProductPageSkeleton variant="selection" />}>
      <ProductSelectionClient
        key={path}
        locale={isDraftLocale(locale) ? "en" : locale}
        contentLocale={locale === "it" || locale === "hi" ? locale : undefined}
        initialCategoryId="fittings"
        initialProductTypeId={page.type}
        fittingCatalogue={localizedPage && page.catalogue ? localizeFittingCards(localizedPage.locale, page.catalogue, () => false) : page.catalogue}
        fittingCataloguePage={page.catalogue && page.type ? {
          intro, breadcrumbs, groupId: page.group, groupOptions: localizedPage && page.groupOptions
            ? getLocalizedFittingGroupOptions(localizedPage.locale, page.type, page.groupOptions) : page.groupOptions,
        } : undefined}
        productCollection={page.products ? { ...intro, breadcrumbs, products: page.products } : undefined}
      />
    </Suspense>
  );
}
