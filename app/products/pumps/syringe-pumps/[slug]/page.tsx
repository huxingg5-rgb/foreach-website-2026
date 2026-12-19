import { getHindiInstrumentPumpDetail } from "@/data/products/detail/instrument-pumps.hi";
import { Suspense, type ComponentProps } from "react";
import ProductSelectionClient from "@/components/products/selection/ProductSelectionClient";
import ProductPageSkeleton from "@/components/common/ProductPageSkeleton";
import { getSyringeSeriesIndex, syringeSeriesSlugs, syringeSeriesFilters } from "@/data/products/selection/syringe-pump-series";
import { getSyringeSeriesMetadata } from "@/services/products/getSyringeSeriesMetadata";
import "@/app/products/products.css";
import { getSyringePumpProductDetailData } from "@/services/products/adapters/getSyringePumpProductDetailData";
import { getItalianSyringeDetail } from "@/data/products/detail/syringe-pump-detail.it";
import { getGermanSyringeDetail } from "@/data/products/detail/syringe-pump-detail.de";
import { applyInstrumentFluidicsChineseCopy } from "@/data/products/detail/instrument-fluidics-copy.zh";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductDetailClient from "@/components/products/detail/ProductDetailClient";
import Hmd6DetailClient from "@/components/products/detail/Hmd6DetailClient";
import { getInstrumentProductSections } from "@/components/products/detail/InstrumentProductSections";
import syringePumpDetails from "@/data/products/generated/pumps/syringe-pumps/detail/index.json";
import { buildProductSocialMetadata } from "@/lib/seo/product-social-metadata";
import RelatedResources from "@/components/common/related-resources/RelatedResources";
import type { RelatedResourcesLocale } from "@/data/resources/related-resources/related-resources.intl";
import { getHmdProduct } from "@/data/products/selection/hmd-products";
import { getSyringePageCopy } from "@/data/products/selection/syringe-pump-page-copy";
import { getHmdVariantGallery } from "@/data/products/detail/syringe-pump-images";
import { getHmd6VariantIntroduction } from "@/data/products/detail/syringe-pump-introductions.locales";
import { syringeModelRoutes } from "@/data/products/selection/syringe-pump-routes";

type Detail = (typeof syringePumpDetails)[number];

export function generateStaticParams() {
  return syringeSeriesSlugs.map(slug => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const seriesIndex = getSyringeSeriesIndex(slug);
  if (seriesIndex >= 0) return getSyringeSeriesMetadata("zh", seriesIndex);
  const detail = (syringePumpDetails as Detail[]).find(
    (item) => item.slug === slug,
  );

  if (!detail) {
    return {};
  }

  const data = getSyringePumpProductDetailData(detail);
  const title = `${data.title} | Foreach Technology`;

  return {
    title,
    description: data.description,
    ...buildProductSocialMetadata({
      data,
      title,
      description: data.description,
      canonicalUrl: `/products/pumps/syringe-pumps/${slug}/`,
    }),
  };
}

export default async function SyringePumpDetailPage({
  params,
  renderLocale = "zh-CN",
  germanDraft = false,
  italianDraft = false,
  hindiDraft = false,
}: {
  params: Promise<{ slug: string }>;
  renderLocale?: RelatedResourcesLocale;
  germanDraft?: boolean;
  italianDraft?: boolean;
  hindiDraft?: boolean;
}) {
  const { slug } = await params;
  const seriesIndex = getSyringeSeriesIndex(slug);
  if (seriesIndex >= 0) return <Suspense fallback={<ProductPageSkeleton variant="selection" />}><ProductSelectionClient locale="zh" initialCategoryId="pumps" initialProductTypeId="syringe-pump" initialFilters={{ filter01: [syringeSeriesFilters[seriesIndex]] }} /></Suspense>;
  const hmd = getHmdProduct(slug);
  const detail = (syringePumpDetails as Detail[]).find((item) => item.slug === (hmd?.base ?? slug));

  if (!detail) {
    notFound();
  }

  const sourceData = applyInstrumentFluidicsChineseCopy(getSyringePumpProductDetailData(detail), "zh");
  const german = germanDraft ? getGermanSyringeDetail(sourceData) : undefined;
  const italian = italianDraft ? getItalianSyringeDetail(sourceData) : undefined;
  const hindi = hindiDraft ? getHindiInstrumentPumpDetail(sourceData, "syringe") : undefined;
  const locale = german ? "de" : italian ? "it" : hindi ? "hi" : renderLocale;
  const copy = getSyringePageCopy(slug, locale);
  const modelRoute = syringeModelRoutes.find(route => route.legacy === slug);
  const gallery = getHmdVariantGallery(slug);
  const localized = german?.data ?? italian?.data ?? hindi?.data ?? sourceData;
  const pageData = {
    ...localized,
    syringePage: copy && { heading: copy.heading, model: hmd?.family ?? modelRoute?.model.toUpperCase() },
    ...(hmd ? {
      hmdPageSlug: slug,
      hmdChannelRow: detail.specs.findIndex(row => row.label === "通道数"),
      hmdCapacityRow: detail.specs.findIndex(row => row.label === "量程（玻璃注射器）"),
    } : {}),
    ...(gallery ? { mainImage: gallery[0], additionalImages: gallery, imagePath: gallery[0], images: gallery, thumbnails: gallery } : {}),
  };
  const presentation = german?.presentation ?? italian?.presentation ?? hindi?.presentation;
  const pagePresentation = copy && presentation ? {
    ...presentation, title: copy.heading,
    description: getHmd6VariantIntroduction(slug, locale) ?? presentation.description,
  } : presentation;
  const DetailClient = modelRoute?.model === "hmd6" ? Hmd6DetailClient : ProductDetailClient;
  const relationKeys = [
    ...(modelRoute ? [`series:${hmd?.family.toLowerCase() ?? modelRoute.model}`] : []),
    "category:syringe-pumps",
  ];

  return (
    <DetailClient
      data={pageData as ComponentProps<typeof ProductDetailClient>["data"]}
      headingOverride={copy?.cardHeading}
      germanDetail={german ? pagePresentation : undefined}
      localizedDetail={pagePresentation && (italian || hindi) ? { locale: italian ? "it" : "hi", copy: pagePresentation } : undefined}
      {...getInstrumentProductSections(detail.slug, locale, hmd?.channels)}
      afterContent={
        <RelatedResources
          sourceType="product"
          sourceSlug={slug}
          relationKeys={relationKeys}
          locale={renderLocale}
          uiLocale={german ? "de" : italian ? "it" : hindi ? "hi" : undefined}
        />
      }
    />
  );
}
