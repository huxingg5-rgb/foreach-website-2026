import type { Metadata } from "next";
import QuickConnectCategoryDetail from "@/components/products/detail/QuickConnectCategoryDetail";
import { fittingSelectionTypes, getFittingSelectionImage, getFittingTypeCatalogue } from "@/data/products/selection/fitting-group-selection.zh";
import { quickConnectCategoryDetailCopyZh } from "@/data/products/selection/quick-connect-category-detail-copy.zh";
import {
  getQuickConnectCollectionHref,
  type QuickConnectCategory,
} from "@/data/products/selection/quick-connect-collections.zh";
import { getFittingSelectionRootBreadcrumbs } from "@/lib/seo/fitting-breadcrumbs";

export function getQuickConnectCollectionMetadata(slug: QuickConnectCategory): Metadata {
  const { title, paragraphs } = quickConnectCategoryDetailCopyZh[slug];
  const canonical = getQuickConnectCollectionHref(slug);
  const description = paragraphs[0];
  return {
    title: { absolute: `${title} | 恒永达` },
    description,
    alternates: { canonical },
    openGraph: { type: "website", title, description, url: canonical, locale: "zh_CN", siteName: "恒永达" },
    twitter: { card: "summary", title, description },
  };
}

const quickConnectType = fittingSelectionTypes.find(type => type.id === "quick-connect-fittings")!;
const categoryCards = getFittingTypeCatalogue(quickConnectType).groups;

export default function QuickConnectCollectionZh({ slug }: { slug: QuickConnectCategory }) {
  const { title, paragraphs } = quickConnectCategoryDetailCopyZh[slug];
  const cover = categoryCards.find(card => card.slug === slug)?.image ??
    (slug === "overview" ? getFittingSelectionImage("quick-connect-fittings") : undefined);
  const breadcrumbs = [
    ...getFittingSelectionRootBreadcrumbs("zh"),
    { label: title },
  ];

  return (
    <QuickConnectCategoryDetail
      category={slug}
      locale="zh-CN"
      title={title}
      paragraphs={paragraphs}
      cover={cover}
      breadcrumbs={breadcrumbs}
    />
  );
}
