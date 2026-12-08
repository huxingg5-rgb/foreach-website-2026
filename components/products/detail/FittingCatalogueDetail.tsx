import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import type { FittingSelectionPresentation } from "./ProductDetailClient";
import ProductSelectionStructuredData from "@/components/products/selection/ProductSelectionStructuredData";
import { getGermanProductDetailContent } from "@/data/products/detail/product-detail-content.de";
import { getDraftFittingDetail } from "@/data/products/detail/fitting-draft-model-copy";
import type { CompleteFittingCatalogueLocale } from "@/lib/i18n/fitting-category-detail-paths";
import { isDraftLocale } from "@/lib/i18n/draft-languages";

type Props = {
  modelHref: string;
  locale?: "zh" | "en" | CompleteFittingCatalogueLocale;
  fittingSelection: FittingSelectionPresentation;
  selectionContent?: ReactNode;
};

async function renderModelDetail({ modelHref, locale, fittingSelection, selectionContent }: Props) {
  const [category, slug, model] = modelHref.split("/").filter(Boolean).slice(1);
  if (category !== "fittings" || !slug || !model) notFound();

  const renderLocale = !locale || locale === "zh" ? "zh-CN" : isDraftLocale(locale) ? "en" : locale;
  const germanDetail = locale === "de" ? getGermanProductDetailContent(`/en/products/${category}/${slug}/${model}/`) : undefined;
  const language = fittingSelection.localizedIntroduction?.locale;
  const draftLocale = language === "it" || language === "hi" ? language : undefined;
  const draftCopy = draftLocale && getDraftFittingDetail(draftLocale, [category, slug, model]);
  const localizedDetail = draftLocale && draftCopy ? { locale: draftLocale, copy: draftCopy } as const : undefined;
  const props = { params: Promise.resolve({ slug: model }), fittingSelection, renderLocale, germanDetail, localizedDetail } as const;
  switch (slug) {
    case "barbed-fittings": {
      const { default: Page } = await import("@/app/products/fittings/barbed-fittings/[slug]/page");
      return <Page {...props} />;
    }
    case "bulkhead-barbed-fittings": {
      const { default: Page } = await import("@/app/products/fittings/bulkhead-barbed-fittings/[slug]/page");
      return <Page {...props} />;
    }
    case "filters": {
      const { default: Page } = await import("@/app/products/fittings/filters/[slug]/page");
      return <Page {...props} />;
    }
    case "check-valves": {
      const { default: Page } = await import("@/app/products/fittings/check-valves/[slug]/page");
      return <Page {...props} />;
    }
    default: {
      const { default: Page } = await import("@/app/products/[category]/[slug]/[seriesSlug]/page");
      return <Page params={Promise.resolve({ category, slug, seriesSlug: model })} renderLocale={renderLocale} germanDetail={germanDetail} localizedDetail={localizedDetail} fittingSelection={fittingSelection} selectionContent={selectionContent} />;
    }
  }
}

export default async function FittingCatalogueDetail(props: Props) {
  const { title, breadcrumbs } = props.fittingSelection;
  const locale = props.locale ?? "zh";
  return (
    <>
      <ProductSelectionStructuredData locale={props.fittingSelection.localizedIntroduction?.locale ?? locale}
        usePublicPath={Boolean(props.fittingSelection.localizedIntroduction)}
        name={title ?? breadcrumbs.at(-1)?.label ?? (locale === "en" ? "Fitting selection" : "接头选型")} breadcrumbs={breadcrumbs} />
      {await renderModelDetail(props)}
    </>
  );
}
