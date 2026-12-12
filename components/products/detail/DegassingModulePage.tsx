import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { degassingHero } from "@/data/products/detail/degassing-hero";
import { degassingModuleZh as product, degassingModuleSelectionZh } from "@/data/products/detail/degassing-module.zh";
import {
  getDegassingModuleCopy,
  getDegassingModuleLanguageAlternates,
  isDegassingModuleLocale,
  type DegassingModuleLocale,
} from "@/data/products/detail/degassing-module-locales";
import { DEGASSING_TYPE_DETAIL_PATH, FITTINGS_PATH, FITTING_SELECTION_PATH } from "@/data/products/selection/fitting-selection-paths";
import { buildProductSocialMetadata } from "@/lib/seo/product-social-metadata";
import { getCanonicalUrl } from "@/lib/seo/site-url";
import { fittingViewLabels } from "../selection/FittingViewSwitcher";
import { DegassingModuleSelection, DegassingModuleDelivery } from "./DegassingModuleContent";
import FittingRelatedResources from "./FittingRelatedResources";
import ProductDetailClient from "./ProductDetailClient";
import "@/app/products/products.css";

type View = "type" | "model";
type Locale = "zh" | DegassingModuleLocale;
export type DegassingLocaleProps = { params: Promise<{ locale: string }> };

export function getDegassingMetadata(locale: Locale, view: View): Metadata {
  const path = view === "type" ? DEGASSING_TYPE_DETAIL_PATH : product.href;
  const canonical = getCanonicalUrl(locale === "zh" ? path : `/${locale}${path}`);
  const hero = degassingHero[locale][view];
  const title = hero.title + (locale === "zh" ? " | 恒永达" : " | FOREACH");
  const copy = locale === "zh" ? undefined : getDegassingModuleCopy(locale);
  const main = view === "type" ? 2 : 0;
  const social = buildProductSocialMetadata({
    data: { mainImage: product.gallery[main].src, mainImageAlt: copy?.galleryAlts[main] ?? product.gallery[main].alt },
    title, description: hero.description, canonicalUrl: canonical,
  });
  const draft = locale === "de" || locale === "it" || locale === "hi";
  return {
    title: { absolute: title },
    description: hero.description,
    ...social,
    alternates: { canonical, languages: getDegassingModuleLanguageAlternates(path) },
    ...(draft ? {
      robots: { index: false, follow: true },
      openGraph: { ...social.openGraph, locale: locale === "it" ? "it_IT" : locale === "hi" ? "hi_IN" : "de_DE" },
    } : {}),
  };
}

export async function localizedDegassingMetadata({ params }: DegassingLocaleProps, view: View) {
  const { locale } = await params;
  return isDegassingModuleLocale(locale) ? getDegassingMetadata(locale, view) : {};
}

export async function LocalizedDegassingPage({ params, view }: DegassingLocaleProps & { view: View }) {
  const { locale } = await params;
  if (!isDegassingModuleLocale(locale)) notFound();
  return <DegassingModulePage locale={locale} view={view} />;
}

export default function DegassingModulePage({ locale, view }: { locale: Locale; view: View }) {
  const byType = view === "type";
  const prefix = locale === "zh" ? "" : `/${locale}`;
  const contentLocale = locale === "zh" ? "zh-CN" : locale;
  const copy = locale === "zh" ? undefined : getDegassingModuleCopy(locale);
  const hero = degassingHero[locale][view];
  const labels = fittingViewLabels[locale];
  const category = copy?.breadcrumbs[2] ?? "接头";
  const section = locale === "zh" ? (byType ? "接头按类型" : "接头全部型号")
    : locale === "en" ? (byType ? "Fittings by Type" : "All Fitting Models")
    : `${category} · ${byType ? labels.byType : labels.allModels}`;
  const gallery = product.gallery.map((photo, i) => ({ src: photo.src, alt: copy?.galleryAlts[i] ?? photo.alt }));
  const [main, ...more] = byType ? [gallery[2]] : gallery;
  const typeName = copy?.name ?? product.name;
  const modelRow = { label: copy?.modelLabel ?? "型号", value: product.model };
  const inputs = (copy?.selection ?? degassingModuleSelectionZh).inputs;
  const data = {
    __locale: locale === "it" ? "en" : locale,
    degassingDetailContent: true,
    isDegassingTypePage: byType,
    category: "fittings" as const,
    productTypeId: product.typeId,
    productTypeName: typeName,
    // The configuration and CAD request refer to one purchasable model in both views.
    detailHref: prefix + product.href,
    imageCard: product.cardImage.src,
    slug: product.slug,
    model: product.model,
    h1Title: hero.title,
    name: typeName,
    description: hero.description,
    advantages: [],
    commonApplications: [],
    mainImage: main.src,
    mainImageAlt: main.alt,
    additionalImages: more.map(photo => photo.src),
    additionalImageAlts: more.map(photo => photo.alt),
    showConfigurator: false,
    showDatasheetRequest: false,
    showDrawingRequest: false,
    show3DRequest: false,
    cadRequestAvailable: true,
    drawing2dUrl: product.drawing2dUrl,
    specSeriesKey: product.slug,
    breadcrumbs: [
      { label: copy?.breadcrumbs[0] ?? "首页", href: prefix + "/" },
      { label: copy?.breadcrumbs[1] ?? "产品中心", href: prefix + "/products/" },
      { label: section, href: prefix + (byType ? FITTING_SELECTION_PATH : FITTINGS_PATH) },
      { label: copy?.navName ?? product.name, href: prefix + (byType ? product.selectionListHref : product.modelListHref) },
      { label: byType ? hero.title : product.model },
    ],
    specs: byType ? [
      modelRow,
      ...inputs.rows.map(([label, value]) => ({ label, value })),
    ] : [
      modelRow,
      { label: copy?.typeLabel ?? "产品类型", value: typeName },
      ...(copy?.specificationGroups ?? product.specificationGroups).flatMap(group =>
        group.rows.map(([label, value]) => ({ label, value }))),
    ],
  };
  const localized = { title: hero.title, description: hero.description, imageAlt: main.alt, faqs: [] };
  const draft = locale === "it" || locale === "hi" ? { locale, copy: localized } as const : undefined;
  const articleLocale = contentLocale === "de" || contentLocale === "it" || contentLocale === "hi" ? "en" : contentLocale;
  return (
    <ProductDetailClient
      data={data}
      headingOverride={hero.title}
      germanDetail={locale === "de" ? localized : undefined}
      localizedDetail={draft}
      standaloneDetail={{
        introductionParagraphs: hero.paragraphs,
        modelLink: byType ? { label: degassingHero[locale].modelLink, href: data.detailHref } : undefined,
      }}
      customerCategoryMode="fitting-zh"
      afterContent={<FittingRelatedResources productTypeId={product.typeId} model={product.model} locale={articleLocale} germanDraft={locale === "de"} contentLocale={draft?.locale} />}
      customerCategoryContent={{
        selection: <DegassingModuleSelection locale={contentLocale} selectionOnly={byType} />,
        delivery: <DegassingModuleDelivery locale={contentLocale} />,
      }}
    />
  );
}
