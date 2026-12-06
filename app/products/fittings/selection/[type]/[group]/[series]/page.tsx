import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FittingCatalogueDetail from "@/components/products/detail/FittingCatalogueDetail";
import FittingSeriesOverview from "@/components/products/detail/FittingSeriesOverview";
import HardTubeRingSeriesDetail, { isHardTubeRingSeries } from "@/components/products/detail/HardTubeRingSeriesDetail";
import HardTubeFittingRelatedArticles from "@/components/products/detail/HardTubeFittingRelatedArticles";
import TubingAssemblyDetailContent from "@/components/products/tubing-assemblies/TubingAssemblyDetailContent";
import { getHardTubeSeriesPresentation } from "@/data/products/configurator/hard-tube-series-configuration";
import { loadStandaloneFittingSelection } from "@/data/products/configurator/standalone-fitting-selection";
import { getEnglishFittingCataloguePage } from "@/data/products/selection/fitting-catalogue.en";
import { getFittingSelectionRootBreadcrumbs, getFittingSelectionTypeBreadcrumbHref } from "@/lib/seo/fitting-breadcrumbs";
import {
  fittingSelectionTypes, getFittingGroupHref, getFittingGroupPage,
} from "@/data/products/selection/fitting-group-selection.zh";
import { getFittingSubgroups, isVisibleFittingSubgroup, toFittingSubgroupCard } from "@/data/products/selection/fitting-subgroups.zh";
import { getHardTubeSeriesIntroduction } from "@/data/products/selection/hard-tube-series-detail-copy";

type Params = { type: string; group: string; series: string };
type Props = { params: Promise<Params> };

export const dynamicParams = false;

export function generateStaticParams() {
  return fittingSelectionTypes.flatMap(type => type.groups.flatMap(group => {
    const page = getFittingGroupPage(type.id, group.slug);
    if (!page) return [];
    return getFittingSubgroups(page).flatMap(series => series.href
      ? [{ type: type.id, group: group.slug, series: series.slug }]
      : []);
  }));
}

function getSeriesPage({ type, group, series }: Params) {
  const page = getFittingGroupPage(type, group);
  if (!page) notFound();
  const card = getFittingSubgroups(page).find(item => item.slug === series);
  if (!card?.href) notFound();
  return { type: page.type, group: page.group, card, href: card.href };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type, group, series } = await params;
  const { card, href } = getSeriesPage({ type, group, series });
  const hasEnglishPage = getEnglishFittingCataloguePage(["fittings", "selection", type, group, series]);
  return {
    title: { absolute: `${card.name}系列 | 恒永达` },
    description: card.description,
    alternates: {
      canonical: href,
      languages: hasEnglishPage ? { "zh-CN": href, "en-US": "/en" + href } : undefined,
    },
  };
}

export default async function FittingSeriesDetailPage({ params }: Props) {
  const { type, group, card } = getSeriesPage(await params);
  const heading = isVisibleFittingSubgroup(card) ? toFittingSubgroupCard(type.id, group.slug, card).name : undefined;
  const breadcrumbs = [
    ...getFittingSelectionRootBreadcrumbs("zh"),
    { label: type.name, href: getFittingSelectionTypeBreadcrumbHref(type.id) },
    { label: group.name, href: getFittingGroupHref(type.id, group.slug) },
    { label: type.id === "hard-tube-fittings" ? card.slug.toUpperCase() : card.name },
  ];
  const introductionParagraphs = type.id === "hard-tube-fittings"
    ? getHardTubeSeriesIntroduction(card.slug, "zh") : undefined;
  const [representative] = card.models;

  if (!representative) {
    if (!card.image || !introductionParagraphs) notFound();
    if (type.id === "hard-tube-fittings" && isHardTubeRingSeries(card.slug)) {
      return <HardTubeRingSeriesDetail series={card.slug} locale="zh" title={card.name} heading={heading}
        image={card.image} paragraphs={introductionParagraphs} breadcrumbs={breadcrumbs} />;
    }
    return (
      <FittingSeriesOverview
        locale="zh"
        title={heading ?? card.name}
        image={card.image}
        paragraphs={introductionParagraphs}
        breadcrumbs={breadcrumbs}
        afterContent={type.id === "hard-tube-fittings" ? <HardTubeFittingRelatedArticles model={card.slug.toUpperCase()} locale="zh-CN" /> : undefined}
      />
    );
  }

  const models = card.models.map(model => model.name);
  const hardTubeSeries = type.id === "hard-tube-fittings"
    ? getHardTubeSeriesPresentation(card.slug.toUpperCase(), await loadStandaloneFittingSelection("hard-tube-series"), models, "zh")
    : undefined;
  const isMiniatureRingFitting = hardTubeSeries?.series === "HFL6-U40" && group.slug === "retaining-ring";

  return (
    <FittingCatalogueDetail modelHref={representative.href} fittingSelection={{
      title: card.name,
      heading,
      description: card.description,
      introductionParagraphs,
      galleryCover: "galleryCover" in card ? card.galleryCover : undefined,
      hardTubeSeries,
      selector: hardTubeSeries ? undefined : { productTypeId: group.selector ?? "hard-tube-series", models },
      breadcrumbs,
    }} selectionContent={isMiniatureRingFitting ? <TubingAssemblyDetailContent family="retaining-ring-kits" section="selection" /> : undefined} />
  );
}
