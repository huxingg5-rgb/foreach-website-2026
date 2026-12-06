import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FittingCatalogueDetail from "@/components/products/detail/FittingCatalogueDetail";
import FittingSeriesOverview from "@/components/products/detail/FittingSeriesOverview";
import HardTubeRingSeriesDetail, { isHardTubeRingSeries } from "@/components/products/detail/HardTubeRingSeriesDetail";
import HardTubeFittingRelatedArticles from "@/components/products/detail/HardTubeFittingRelatedArticles";
import TubingAssemblyDetailContent from "@/components/products/tubing-assemblies/TubingAssemblyDetailContent";
import { getEnglishFittingCataloguePage } from "@/data/products/selection/fitting-catalogue.en";
import { getFittingSelectionRootBreadcrumbs, getFittingSelectionTypeBreadcrumbHref } from "@/lib/seo/fitting-breadcrumbs";
import {
  fittingSelectionTypes, getFittingGroupHref, getFittingGroupPage,
} from "@/data/products/selection/fitting-group-selection.zh";
import { getFittingSubgroups } from "@/data/products/selection/fitting-subgroups.zh";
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
      return <HardTubeRingSeriesDetail series={card.slug} locale="zh" title={card.name}
        image={card.image} paragraphs={introductionParagraphs} breadcrumbs={breadcrumbs} />;
    }
    return (
      <FittingSeriesOverview
        locale="zh"
        title={card.name}
        image={card.image}
        paragraphs={introductionParagraphs}
        breadcrumbs={breadcrumbs}
        afterContent={type.id === "hard-tube-fittings" ? <HardTubeFittingRelatedArticles model={card.slug.toUpperCase()} locale="zh-CN" /> : undefined}
      />
    );
  }

  const productTypeId = group.slug === "flat-bottom" ? "flat-bottom-fittings" : group.selector ?? "hard-tube-series";
  const isMiniatureRingFitting = type.id === "hard-tube-fittings" && group.slug === "retaining-ring" && card.slug === "hfl6-u40";

  return (
    <FittingCatalogueDetail modelHref={representative.href} fittingSelection={{
      title: card.name,
      description: card.description,
      introductionParagraphs,
      galleryCover: "galleryCover" in card ? card.galleryCover : undefined,
      selector: {
        productTypeId,
        models: card.models.map(model => model.name),
        dialogCopy: isMiniatureRingFitting ? {
          title: "HFL6-U40 微型卡环接头选型",
          description: "请核对端口螺纹和硬管外径。此接头采用 6-40 UNF 螺纹，适配外径 1.6 mm 的硬管。",
          notice: "加入清单后可调整数量。卡环套件请另选 CL-1X-16。",
        } : undefined,
      },
      breadcrumbs,
    }} selectionContent={isMiniatureRingFitting ? <TubingAssemblyDetailContent family="retaining-ring-kits" section="selection" /> : undefined} />
  );
}
