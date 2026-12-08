import RelatedResources from "@/components/common/related-resources/RelatedResources";
import FittingRelatedResources from "./FittingRelatedResources";
import type { FittingSelectionPresentation } from "./ProductDetailClient";
import { getFittingGroupHref } from "@/data/products/selection/fitting-selection-paths";
import { getFlangedFittingRelationKeys } from "@/data/products/selection/flanged-fitting-related-products";
import { isHardTubeGuideModel } from "@/data/resources/technical-articles/hard-tube-fittings-related-products";
import type { TechnicalArticleLocale } from "@/data/resources/technical-articles/technical-articles.types";

export default function HardTubeFittingRelatedArticles({ model, locale, germanDraft, contentLocale, fittingSelection }: {
  model: string;
  locale: TechnicalArticleLocale;
  germanDraft?: boolean;
  contentLocale?: "it" | "hi";
  fittingSelection?: FittingSelectionPresentation;
}) {
  if (locale === "zh-CN") {
    const family = model.split("-")[0].toLowerCase();
    const relationKeys = [
      ...getFlangedFittingRelationKeys(model),
      ...(["hn", "hn6", "hnf", "hnf6", "hsf6"].includes(family) ? [`series:${family}`] : []),
      ...(isHardTubeGuideModel(model) ? ["category:hard-tube-fittings"] : []),
    ];
    if (!relationKeys.length) return null;
    return <RelatedResources sourceType="product" sourceSlug={model.toLowerCase()} relationKeys={relationKeys} locale={locale} />;
  }
  const copyLocale = germanDraft ? "de" : contentLocale ?? locale;
  const ringGroupHref = `/${copyLocale}` + getFittingGroupHref("hard-tube-fittings", "retaining-ring");
  const isMiniatureRingPage = copyLocale !== "en" && model.startsWith("HFL6-U40-")
    && fittingSelection?.breadcrumbs.some(item => item.href === ringGroupHref);
  return <FittingRelatedResources
    productTypeId="hard-tube-fittings"
    model={isMiniatureRingPage ? "HFL6-U40" : model}
    locale={locale}
    germanDraft={germanDraft}
    contentLocale={contentLocale}
  />;
}
