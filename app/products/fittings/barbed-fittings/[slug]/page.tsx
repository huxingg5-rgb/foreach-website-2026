import FittingLocalizedSelectionContent from "@/components/products/detail/FittingLocalizedSelectionContent";
import type {
  ComponentProps,
  ComponentType,
  ReactNode,
} from "react";

import type {
  Metadata,
} from "next";

import {
  notFound,
} from "next/navigation";

import ProductDetailClient, { type FittingSelectionPresentation } from "@/components/products/detail/ProductDetailClient";
import { BarbedFittingSelectionPanel } from "@/components/products/detail/BarbedFittingSelectionContent";
import { hasCompleteFittingCatalogue } from "@/lib/i18n/fitting-category-detail-paths";
import { getFittingDetailHeroCopy } from "@/data/products/selection/fitting-detail-hero-copy";
import { getBarbedSeriesSpecifications } from "@/data/products/configurator/barbed-series-specifications";
import { BBL_CATALOGUE_CARD_TITLE_ZH } from "@/data/products/selection/fitting-subgroups.zh";
import { loadStandaloneFittingSelection } from "@/data/products/configurator/standalone-fitting-selection";
import { fittingLocale } from "@/data/products/detail/fitting-ui.intl";
import QuickConnectDetailContent from "@/components/products/detail/QuickConnectDetailContent";
import FittingRelatedResources from "@/components/products/detail/FittingRelatedResources";
import type { TechnicalArticleLocale } from "@/data/resources/technical-articles/technical-articles.types";
import type { GermanProductDetailContent } from "@/data/products/detail/product-detail-content.de";
import { buildProductSocialMetadata } from "@/lib/seo/product-social-metadata";
import {
  connectPublishedFittingProduct,
} from "@/data/products/selection/connectPublishedFittingProduct";
import detailsJson from "@/data/products/generated/fittings/barbed-fittings/detail/index.json";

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
  params: Promise<{
    slug: string;
  }>;
};

const details =
  (detailsJson as DetailRecord[]).flatMap((detail) => {
    const connected =
      connectPublishedFittingProduct(detail);
    return connected ? [connected] : [];
  });

const ProductDetailView = ProductDetailClient as unknown as ComponentType<{
  data: Record<string, unknown>;
  fittingSelection?: FittingSelectionPresentation;
  barbedConfiguration?: ComponentProps<typeof ProductDetailClient>["barbedConfiguration"];
  standaloneDetail?: ComponentProps<typeof ProductDetailClient>["standaloneDetail"];
  afterContent?: ReactNode;
  germanDetail?: GermanProductDetailContent;
  localizedDetail?: ComponentProps<typeof ProductDetailClient>["localizedDetail"];
  headingOverride?: ComponentProps<typeof ProductDetailClient>["headingOverride"];
  customerCategoryMode?: "fitting-zh";
  customerCategoryContent?: Partial<Record<"selection" | "delivery", ReactNode>>;
}>;

export const dynamicParams =
  false;

function normalizeSegment(
  value: string
) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function findDetail(
  slug: string
) {
  const target =
    normalizeSegment(slug);

  return details.find(
    (item) =>
      normalizeSegment(
        item.slug
      ) === target
  );
}

export function generateStaticParams() {
  return details.map(
    (detail) => ({
      slug:
        detail.slug,
    })
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const {
    slug,
  } = await params;

  const detail =
    findDetail(slug);

  if (!detail) {
    return {};
  }

  return {
    title:
      detail.seo?.title ||
      detail.model + " " + (detail.name || detail.title || "倒刺接头") + " | Foreach Technology",

    description:
      detail.seo?.description ||
      detail.description,
    ...buildProductSocialMetadata({
      data: detail,
      title: detail.seo?.title || detail.model || detail.title || "Foreach Technology",
      description: detail.seo?.description || detail.description,
      canonicalUrl: `/products/fittings/barbed-fittings/${slug}/`,
    }),
  };
}

export default async function BarbedFittingDetailPage({
  params,
  renderLocale = "zh-CN",
  fittingSelection,
  germanDetail,
  localizedDetail,
}: PageProps) {
  const {
    slug,
  } = await params;

  const detail =
    findDetail(slug);

  if (!detail) {
    notFound();
  }

  const headingOverride = !fittingSelection && !germanDetail && (localizedDetail?.locale ?? renderLocale) === "zh-CN"
    && detail.slug === "bbl-16d-pp-n" ? BBL_CATALOGUE_CARD_TITLE_ZH : undefined;
  const contentLocale = localizedDetail?.locale ?? (germanDetail ? "de" : renderLocale);
  const useUpdatedDetail = contentLocale === "zh-CN" || contentLocale === "en";
  const scopedModels = fittingSelection?.selector?.models;
  const catalogueOptions = useUpdatedDetail || scopedModels?.length ? await loadStandaloneFittingSelection("barbed-fittings") : undefined;
  const allowedModels = scopedModels && new Set(scopedModels);
  const referenceOption = catalogueOptions?.options.find(option => option.model === detail.model);
  const options = catalogueOptions?.options.filter(option => allowedModels
    ? allowedModels.has(option.model)
    : useUpdatedDetail && referenceOption !== undefined &&
      option.attributes.family === referenceOption.attributes.family && option.attributes.ports === referenceOption.attributes.ports) ?? [];
  const reviewedTranslation = Boolean(fittingSelection?.localizedIntroduction) && hasCompleteFittingCatalogue(contentLocale);
  const series = (useUpdatedDetail ? referenceOption : reviewedTranslation ? options.find(option => option.model === detail.model) : undefined)?.attributes;
  const introductionParagraphs = series ? getFittingDetailHeroCopy(`barbed:${series.family}:${series.ports}`, contentLocale) : undefined;
  const barbedConfiguration = catalogueOptions && options.length ? {
    ...catalogueOptions,
    options,
    specifications: getBarbedSeriesSpecifications(options, reviewedTranslation ? contentLocale : fittingLocale(contentLocale)),
    introductionParagraphs,
  } : undefined;

  return (
    <ProductDetailView
      fittingSelection={fittingSelection}
      headingOverride={headingOverride}
      barbedConfiguration={barbedConfiguration}
      standaloneDetail={useUpdatedDetail && introductionParagraphs ? { introductionParagraphs } : undefined}
      germanDetail={germanDetail}
      localizedDetail={localizedDetail}
      customerCategoryMode="fitting-zh"
      customerCategoryContent={useUpdatedDetail ? {
        selection: <BarbedFittingSelectionPanel data={detail} locale={contentLocale} />,
      } : renderLocale === "zh-CN" ? {
        selection: <QuickConnectDetailContent data={{ ...detail, productTypeId: "barbed-fittings" }} section="selection" variant="standalone-fitting" />,
        delivery: <QuickConnectDetailContent data={{ ...detail, productTypeId: "barbed-fittings" }} section="delivery" variant="standalone-fitting" />,
      } : { selection: <FittingLocalizedSelectionContent data={{ ...detail, productTypeId: "barbed-fittings" }} locale={renderLocale} germanDraft={!!germanDetail} contentLocale={localizedDetail?.locale} /> }}
      data={detail}
      afterContent={<FittingRelatedResources productTypeId="barbed-fittings" model={detail.model} locale={renderLocale} germanDraft={!!germanDetail} contentLocale={localizedDetail?.locale} />}
    />
  );
}
