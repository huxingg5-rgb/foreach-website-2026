import { getDegassingRelatedGuide } from "@/data/products/detail/degassing-related-guide";
import { getCouplingSealLifeCopy } from "@/data/resources/technical-articles/instrument-fluidics/coupling-seal-life-locales";
import { couplingPanelInstallationSlug, couplingSealLifeSlug } from "@/data/resources/technical-articles/technical-article-availability";
import { getHindiDraftLink } from "@/lib/i18n/draft-languages";
import { hindiHardTubeRelatedArticles } from "@/data/products/detail/hard-tube-related-articles.hi";
import { hindiProductDetailText } from "@/data/products/detail/product-detail.hi";
import { isFittingOverviewVideo } from "@/data/resources/installation-guide/fitting-video-relations";
import RelatedResources, { localizeHindiRelatedVideos } from "@/components/common/related-resources/RelatedResources";
import { getFittingResourceRelationKeys } from "@/data/products/selection/fitting-resource-relations";
import { getHindiTechnicalArticleEdition, getHindiTechnicalArticleFields } from "@/services/resources/technical-articles/getHindiTechnicalArticlesPageData";
import type { TechnicalArticleLocale } from "@/data/resources/technical-articles/technical-articles.types";
import { getRelatedResourcesData } from "@/services/resources/getRelatedResourcesData";
import RelatedResourcesLoader from "@/components/common/related-resources/RelatedResourcesLoader";

/** Resolve related resources in the product page’s language. */
export default function FittingRelatedResources({
  productTypeId,
  model,
  locale,
  germanDraft = false,
  contentLocale,
}: {
  productTypeId: string;
  model?: string;
  locale: TechnicalArticleLocale;
  germanDraft?: boolean;
  contentLocale?: "it" | "hi";
}) {
  const relationKeys = getFittingResourceRelationKeys(productTypeId, model);
  if (!relationKeys.length) return null;
  const resourceQuery = {
    sourceType: "product" as const,
    sourceSlug: model?.toLowerCase() ?? productTypeId,
    relationKeys,
    locale,
  };
  if (productTypeId === "degassing-modules") {
    const data = getRelatedResourcesData(resourceQuery);
    const draftLocale = germanDraft ? "de" : contentLocale;
    const guide = getDegassingRelatedGuide(locale, draftLocale);
    return <RelatedResourcesLoader
      {...data}
      articles={[guide]}
      standardSingleArticleCard
      products={locale === "zh-CN" ? [] : data.products}
      uiLocale={draftLocale}
    />;
  }
  if (locale === "zh-CN") {
    const data = getRelatedResourcesData(resourceQuery);
    const videos = data.videos.filter(video => isFittingOverviewVideo(video.id));
    return data.articles.length || videos.length
      ? <RelatedResourcesLoader {...data} videos={videos} products={[]} /> : null;
  }
  if (contentLocale === "hi") {
    const data = getRelatedResourcesData(resourceQuery);
    const articles = data.articles.map(article => {
      const link = getHindiDraftLink(article.href ?? "/en/resources/technical-articles/" + article.slug + "/");
      const sealLife = article.slug === couplingSealLifeSlug ? getCouplingSealLifeCopy("hi") : null;
      const hindiEdition = link.hrefLang === "hi" && (article.slug === couplingPanelInstallationSlug || productTypeId === "filters" || productTypeId === "check-valves")
        ? getHindiTechnicalArticleEdition(article.slug)
        : undefined;
      const localizedFields = hindiEdition ? getHindiTechnicalArticleFields(hindiEdition) : undefined;
      const copy = localizedFields
        ? {
            title: localizedFields.title, summary: localizedFields.summary,
            ...(article.slug === couplingPanelInstallationSlug && "coverImage" in localizedFields
              ? { coverImage: localizedFields.coverImage } : {}),
          }
        : sealLife
          ? { title: sealLife.metadata.title, summary: sealLife.deck }
          : hindiHardTubeRelatedArticles[article.slug];
      return { ...article, ...copy, href: link.href, contentLanguage: copy ? "hi" as const : "en" as const, destinationLanguage: link.hrefLang };
    });
    const products = data.products.map(product => {
      const link = getHindiDraftLink(product.href);
      return { ...product, title: hindiProductDetailText(product.title), imageAlt: hindiProductDetailText(product.imageAlt), href: link.href, destinationLanguage: link.hrefLang };
    });
    const videos = productTypeId === "quick-connect-fittings"
      ? localizeHindiRelatedVideos(data.videos)
      : data.videos.map(video => ({ ...video, title: hindiProductDetailText(video.title) }));
    if (!articles.length && !products.length && !videos.length) return null;
    return <RelatedResourcesLoader {...data} articles={articles} products={products} videos={videos} uiLocale="hi"
      videoLocale="hi" videoLibraryHref={getHindiDraftLink("/en/resources/installation-guide/").href} />;
  }
  return <RelatedResources
    {...resourceQuery}
    uiLocale={germanDraft ? "de" : contentLocale}
  />;
}
