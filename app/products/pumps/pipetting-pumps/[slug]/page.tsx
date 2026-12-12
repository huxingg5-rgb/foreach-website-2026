import { getSmtp4Gallery } from "@/data/products/detail/pipetting-pump-introductions.locales";
import { getHindiInstrumentPumpDetail } from "@/data/products/detail/instrument-pumps.hi";
import { getPipettingSeriesSlug, getPipettingSeriesKey } from "@/data/products/selection/pipetting-pump-routes";
import { getItalianPipettingDetail } from "@/data/products/detail/pipetting-pump-detail.it";
import { getGermanPipettingDetail } from "@/data/products/detail/pipetting-pump-detail.de";
import { applyInstrumentFluidicsChineseCopy } from "@/data/products/detail/instrument-fluidics-copy.zh";
import { Suspense } from "react";
import ProductSelectionClient from "@/components/products/selection/ProductSelectionClient";
import ProductPageSkeleton from "@/components/common/ProductPageSkeleton";
import { pipettingSeriesSlugs, pipettingSeriesFilters, isPipettingPageKey } from "@/data/products/selection/pipetting-pump-seo";
import { getPipettingMetadata } from "@/services/products/getPipettingMetadata";
import "@/app/products/products.css";
import { notFound } from "next/navigation";
import type { ComponentProps } from "react";
import type { Metadata } from "next";
import ProductDetailClient from "@/components/products/detail/ProductDetailClient";
import { getInstrumentProductSections } from "@/components/products/detail/InstrumentProductSections";
import RelatedResources from "@/components/common/related-resources/RelatedResources";
import type { RelatedResourcesLocale } from "@/data/resources/related-resources/related-resources.intl";
import { buildProductSocialMetadata } from "@/lib/seo/product-social-metadata";

import detailsJson from "@/data/products/generated/pumps/pipetting-pumps/detail/index.json";

export const dynamicParams = false;

type PageParams = {
  slug: string;
};

type PageProps = {
  params: Promise<PageParams>;
  renderLocale?: RelatedResourcesLocale;
  germanDraft?: boolean;
  italianDraft?: boolean;
  hindiDraft?: boolean;
};

type SpecItem = {
  label?: string;
  name?: string;
  title?: string;
  value?: string;
  content?: string;
};

type FaqItem = {
  question?: string;
  answer?: string;
};

type DetailRecord = {
  slug: string;
  model: string;
  name?: string;
  title?: string;
  description?: string;
  category?: string;
  productId?: string;
  productCode?: string;
  productTypeId?: string;
  productTypeSlug?: string;
  seriesId?: string;
  seriesSlug?: string;
  advantages?: string[];
  commonApplications?: string[];
  modelDisplay?: string;
  displayModel?: string;
  foreachModel?: string;
  mainImage?: string;
  imageCard?: string;
  image?: string;
  heroImage?: string;
  additionalImages?: string[];
  additionalImageAlts?: string[];
  showConfigurator?: boolean;
  showDatasheetRequest?: boolean;
  showDrawingRequest?: boolean;
  show3DRequest?: boolean;
  detailHref?: string;
  selectionHref?: string;
  specSeriesKey?: string;
  model3dUrl?: string;
  drawing2dUrl?: string;
  drawingPdfUrl?: string;
  resources?: {
    model3dUrl?: string;
    drawing2dUrl?: string;
  };
  specs?: SpecItem[];
  specifications?: SpecItem[];
  specificationGroups?: Array<{
    title: string;
    items: SpecItem[];
  }>;
  faqs?: FaqItem[];
  seo?: {
    title?: string;
    description?: string;
  };
};

const details = detailsJson as DetailRecord[];

function getText(value: unknown) {
  return String(value || "").trim();
}

function normalizeSlug(value: unknown) {
  const parts = getText(value).split("/").filter(Boolean);
  return parts.length > 0 ? parts[parts.length - 1] : "";
}

function findDetail(slug: string) {
  const targetSlug = normalizeSlug(slug);

  return details.find((item) => {
    return normalizeSlug(item.slug) === targetSlug;
  });
}

function normalizeSpecs(detail: DetailRecord) {
  const specs = Array.isArray(detail.specs)
    ? detail.specs
    : Array.isArray(detail.specifications)
      ? detail.specifications
      : [];

  return specs
    .map((item) => {
      const label = getText(item.label || item.name || item.title);
      const value = getText(item.value || item.content);

      return {
        label,
        name: label,
        title: label,
        value,
        content: value,
      };
    })
    .filter((item) => item.label && item.value);
}

function normalizeFaqs(detail: DetailRecord) {
  const faqs = Array.isArray(detail.faqs) ? detail.faqs : [];

  return faqs
    .map((item) => ({
      question: getText(item.question),
      answer: getText(item.answer),
    }))
    .filter((item) => item.question && item.answer);
}

function toClientData(detail: DetailRecord) {
  const specs = normalizeSpecs(detail);
  const faqs = normalizeFaqs(detail);
  const mainImage = detail.mainImage || detail.image || detail.heroImage || "";

  return {
    ...detail,
    category: "pumps",
    slug: detail.slug,
    productId: detail.productId || `pipetting-${detail.slug}`,
    model: detail.model,
    name: detail.name || detail.title || detail.model,
    title: detail.title || detail.model,
    description: detail.description || "",
    advantages: Array.isArray(detail.advantages) ? detail.advantages : [],
    commonApplications: Array.isArray(detail.commonApplications)
      ? detail.commonApplications
      : [],
    additionalImages: Array.isArray(detail.additionalImages)
      ? detail.additionalImages
      : [],
    mainImage,
    image: mainImage,
    heroImage: mainImage,
    imageCard: detail.imageCard || mainImage,
    showConfigurator: Boolean(detail.showConfigurator),
    showDatasheetRequest: Boolean(detail.showDatasheetRequest),
    showDrawingRequest: Boolean(detail.showDrawingRequest),
    specSeriesKey: detail.specSeriesKey || detail.slug,
    specs,
    specifications: specs,
    specificationGroups: [
      {
        title: "技术参数",
        items: specs,
      },
    ],
    faqs,
    detailHref: detail.detailHref || `/products/pumps/pipetting-pumps/${detail.slug}`,
    href: detail.detailHref || `/products/pumps/pipetting-pumps/${detail.slug}`,
    selectionHref: detail.selectionHref || "/products/pumps/pipetting-pumps",
    modelDisplay: detail.modelDisplay || detail.model,
    displayModel: detail.displayModel || detail.model,
    foreachModel: detail.foreachModel || detail.model,
    productCode: detail.productCode || detail.modelDisplay || detail.displayModel || detail.model,
    model3dUrl: detail.model3dUrl || detail.resources?.model3dUrl || "",
    drawing2dUrl: detail.drawing2dUrl || detail.resources?.drawing2dUrl || "",
    drawingPdfUrl: detail.drawingPdfUrl || detail.drawing2dUrl || detail.resources?.drawing2dUrl || "",

    show3DRequest: false,
    resources: {
      model3dUrl: detail.model3dUrl || detail.resources?.model3dUrl || "",
      drawing2dUrl: detail.drawing2dUrl || detail.resources?.drawing2dUrl || "",
    },
  };
}

export function generateStaticParams() {
  return pipettingSeriesSlugs.map(key => ({slug: getPipettingSeriesSlug(key)}));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const seriesKey = getPipettingSeriesKey(slug);
  if (seriesKey) return getPipettingMetadata("zh", seriesKey);
  const detail = findDetail(slug);

  if (!detail) {
    return {};
  }

  return {
    title: detail.seo?.title || `${detail.model} | Foreach Technology`,
    description: detail.seo?.description || detail.description || "",
    ...buildProductSocialMetadata({
      data: detail,
      title: detail.seo?.title || `${detail.model} | Foreach Technology`,
      description: detail.seo?.description || detail.description || "",
      canonicalUrl: `/products/pumps/pipetting-pumps/${slug}/`,
    }),
  };
}

export default async function PipettingPumpDetailPage({ params, renderLocale = "zh-CN", germanDraft = false, italianDraft = false, hindiDraft = false }: PageProps) {
  const { slug } = await params;
  const seriesIndex = pipettingSeriesSlugs.indexOf(getPipettingSeriesKey(slug)!);
  if (seriesIndex >= 0) {
    return <Suspense fallback={<ProductPageSkeleton variant="selection" />}>
      <ProductSelectionClient locale="zh" initialCategoryId="pumps" initialProductTypeId="pipette-pump" initialFilters={{filter01: [pipettingSeriesFilters[seriesIndex]]}} />
    </Suspense>;
  }
  const detail = findDetail(slug);

  if (!detail) {
    notFound();
  }

  const series = detail.slug.split("-")[0];
  const sourceData = applyInstrumentFluidicsChineseCopy(toClientData(detail), "zh");
  const german = germanDraft ? getGermanPipettingDetail(sourceData) : undefined;
  const italian = italianDraft ? getItalianPipettingDetail(sourceData) : undefined;
  const hindi = hindiDraft ? getHindiInstrumentPumpDetail(sourceData, "pipetting") : undefined;
  const renderedData = german?.data ?? italian?.data ?? hindi?.data ?? sourceData;
  return (
    <ProductDetailClient
      data={{
        ...renderedData,
        ...getSmtp4Gallery(detail.slug, german ? "de" : italian ? "it" : hindi ? "hi" : renderLocale, renderedData.additionalImages, renderedData.additionalImageAlts),
      } as ComponentProps<typeof ProductDetailClient>["data"]}
      germanDetail={german?.presentation}
      localizedDetail={italian ? { locale: "it", copy: italian.presentation } : hindi ? { locale: "hi", copy: hindi.presentation } : undefined}
      {...getInstrumentProductSections(detail.slug, german ? "de" : italian ? "it" : hindi ? "hi" : renderLocale)}
      afterContent={
        <RelatedResources
          sourceType="product"
          sourceId={detail.productId}
          sourceSlug={detail.slug}
          relationKeys={[`series:${series}`]}
          locale={renderLocale}
          uiLocale={german ? "de" : italian ? "it" : hindi ? "hi" : undefined}
        />
      }
    />
  );
}
