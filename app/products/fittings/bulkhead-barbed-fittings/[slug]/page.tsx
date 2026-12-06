import FittingLocalizedSelectionContent from "@/components/products/detail/FittingLocalizedSelectionContent";
import type { GermanProductDetailContent } from "@/data/products/detail/product-detail-content.de";
import type { ComponentProps, ComponentType, ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProductDetailClient, { type FittingSelectionPresentation } from "@/components/products/detail/ProductDetailClient";
import { getRemainingFittingPresentation } from "@/data/products/selection/remaining-fitting-series-detail";
import QuickConnectDetailContent from "@/components/products/detail/QuickConnectDetailContent";
import { withRemainingFittingChineseData, withRemainingFittingProductSpecs } from "@/data/products/detail/remaining-fitting-detail.zh";
import FittingRelatedResources from "@/components/products/detail/FittingRelatedResources";
import type { TechnicalArticleLocale } from "@/data/resources/technical-articles/technical-articles.types";
import { buildProductSocialMetadata } from "@/lib/seo/product-social-metadata";
import {
  connectPublishedFittingProduct,
} from "@/data/products/selection/connectPublishedFittingProduct";
import detailsJson from "@/data/products/generated/fittings/bulkhead-barbed-fittings/detail/index.json";

import "../../../products.css";

type DetailRecord = {
  slug: string;
  model: string;
  name?: string;
  title?: string;
  description?: string;
  seo?: {
    title?: string;
    description?: string;
  };
  [key: string]: unknown;
};

type PageProps = {
  fittingSelection?: FittingSelectionPresentation;
  germanDetail?: GermanProductDetailContent;
  localizedDetail?: ComponentProps<typeof ProductDetailClient>["localizedDetail"];
  renderLocale?: TechnicalArticleLocale;
  params: Promise<{ slug: string }>;
};

const details =
  (detailsJson as DetailRecord[]).flatMap((detail) => {
    const connected =
      connectPublishedFittingProduct(detail);
    return connected ? [connected] : [];
  });

const ProductDetailView =
  ProductDetailClient as unknown as ComponentType<{ fittingSelection?: FittingSelectionPresentation; standaloneDetail?: ComponentProps<typeof ProductDetailClient>["standaloneDetail"]; data: Record<string, unknown>; afterContent?: ReactNode; germanDetail?: GermanProductDetailContent; localizedDetail?: ComponentProps<typeof ProductDetailClient>["localizedDetail"]; customerCategoryMode?: "fitting-zh"; customerCategoryContent?: Partial<Record<"selection" | "delivery", ReactNode>> }>;

export const dynamicParams = false;

function findDetail(slug: string) {
  const target = String(slug || "").trim().toLowerCase();

  return details.find(
    (item) =>
      String(item.slug || "").trim().toLowerCase() === target
  );
}

export function generateStaticParams() {
  return details.map((detail) => ({ slug: detail.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const detail = findDetail(slug);

  if (!detail) {
    return {};
  }

  return {
    title:
      detail.seo?.title ||
      `${detail.model} ${detail.name || detail.title || "穿板倒刺接头"} | Foreach Technology`,
    description:
      detail.seo?.description ||
      detail.description,
    ...buildProductSocialMetadata({
      data: detail,
      title: detail.seo?.title || detail.model || detail.title || "Foreach Technology",
      description: detail.seo?.description || detail.description,
      canonicalUrl: `/products/fittings/bulkhead-barbed-fittings/${slug}/`,
    }),
  };
}

export default async function BulkheadBarbedFittingDetailPage({
  params,
  renderLocale = "zh-CN",
  fittingSelection,
  germanDetail,
  localizedDetail,
}: PageProps) {
  const { slug } = await params;
  const detail = findDetail(slug);

  if (!detail) {
    notFound();
  }

  const standaloneDetail = fittingSelection
    ? await getRemainingFittingPresentation("bulkhead-barbed-fittings", detail.model,
        localizedDetail?.locale ?? (germanDetail ? "de" : renderLocale), fittingSelection.selector?.models)
    : undefined;
  return <ProductDetailView fittingSelection={fittingSelection} standaloneDetail={standaloneDetail} germanDetail={germanDetail} localizedDetail={localizedDetail} data={renderLocale === "zh-CN" ? withRemainingFittingChineseData({ ...detail, productTypeId: "bulkhead-barbed-fittings" }) : renderLocale === "en" ? withRemainingFittingProductSpecs({ ...detail, productTypeId: "bulkhead-barbed-fittings" }) : detail}
    customerCategoryMode="fitting-zh"
    customerCategoryContent={renderLocale === "zh-CN" ? {
      selection: <QuickConnectDetailContent data={{ ...detail, productTypeId: "bulkhead-barbed-fittings" }} section="selection" variant="standalone-fitting" />,
    } : { selection: <FittingLocalizedSelectionContent data={{ ...detail, productTypeId: "bulkhead-barbed-fittings" }} locale={renderLocale} germanDraft={!!germanDetail} contentLocale={localizedDetail?.locale} /> }}
    afterContent={<FittingRelatedResources productTypeId="bulkhead-barbed-fittings" model={detail.model} locale={renderLocale} germanDraft={!!germanDetail} contentLocale={localizedDetail?.locale} />} />;
}
