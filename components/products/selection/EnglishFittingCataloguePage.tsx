import { Suspense } from "react";
import ProductPageSkeleton from "@/components/common/ProductPageSkeleton";
import FittingSeriesOverview from "@/components/products/detail/FittingSeriesOverview";
import FittingCatalogueDetail from "@/components/products/detail/FittingCatalogueDetail";
import QuickConnectCategoryDetail from "@/components/products/detail/QuickConnectCategoryDetail";
import HardTubeRingSeriesDetail, { isHardTubeRingSeries } from "@/components/products/detail/HardTubeRingSeriesDetail";
import HardTubeFittingRelatedArticles from "@/components/products/detail/HardTubeFittingRelatedArticles";
import TubingAssemblyDetailContent from "@/components/products/tubing-assemblies/TubingAssemblyDetailContent";
import { loadStandaloneFittingSelection } from "@/data/products/configurator/standalone-fitting-selection";
import { getHardTubeSeriesSpecifications } from "@/data/products/configurator/hard-tube-series-configuration";
import { getHardTubeSeriesIntroduction } from "@/data/products/selection/hard-tube-series-detail-copy";
import { quickConnectCategoryDetailParagraphsEn } from "@/data/products/selection/quick-connect-category-detail-copy.en";
import { getEnglishFittingCatalogueParents, type getEnglishFittingCataloguePage } from "@/data/products/selection/fitting-catalogue.en";
import { getFittingGroupHref } from "@/data/products/selection/fitting-selection-paths";
import { getFittingSelectionRootBreadcrumbs } from "@/lib/seo/fitting-breadcrumbs";
import ProductSelectionClient from "./ProductSelectionClient";
import ProductSelectionStructuredData from "./ProductSelectionStructuredData";

type Props = {
  page: NonNullable<ReturnType<typeof getEnglishFittingCataloguePage>>;
  path: string;
  localizedIntroduction?: { locale: string; paragraphs: readonly string[] };
  localizedBreadcrumbs?: { label: string; href?: string }[];
};

export default async function EnglishFittingCataloguePage({ page, path, localizedIntroduction, localizedBreadcrumbs }: Props) {
  const intro = { title: page.title, paragraphs: page.paragraphs };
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
        title={page.title}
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
      return <HardTubeRingSeriesDetail series={series} locale="en" title={page.title}
        image={page.seriesOverviewImage} paragraphs={page.paragraphs} breadcrumbs={breadcrumbs} />;
    }
    return (
      <FittingSeriesOverview
        locale="en"
        title={page.title}
        image={page.seriesOverviewImage}
        paragraphs={page.paragraphs}
        breadcrumbs={breadcrumbs}
        afterContent={series ? <HardTubeFittingRelatedArticles model={series.toUpperCase()} locale="en" /> : undefined}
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
        <ProductSelectionStructuredData locale="en" name={page.title} breadcrumbs={breadcrumbs} />
        <HardTubeDetailPage
          params={Promise.resolve({ locale: "en", seriesSlug: modelSlug })}
          selectionContent={isMiniatureRingFitting ? <TubingAssemblyDetailContent family="retaining-ring-kits" section="selection" locale="en" /> : undefined}
          fittingSelection={{
            title: page.title,
            description: page.paragraphs[0],
            introductionParagraphs: getHardTubeSeriesIntroduction(series, "en"),
            hardTubeSeries: {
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
    return (
      <FittingCatalogueDetail
        locale="en"
        modelHref={page.fittingDetail.modelHref}
        fittingSelection={{
          ...page.fittingDetail.selection,
          title: page.title,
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
        locale="en"
        initialCategoryId="fittings"
        initialProductTypeId={page.type}
        fittingCatalogue={page.catalogue}
        fittingCataloguePage={page.catalogue && page.type ? {
          intro, breadcrumbs, groupId: page.group, groupOptions: page.groupOptions,
        } : undefined}
        productCollection={page.products ? { ...intro, breadcrumbs, products: page.products } : undefined}
      />
    </Suspense>
  );
}
