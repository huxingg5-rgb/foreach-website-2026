import { samplingProbeSectionIds, samplingProbeSelectionSlug, tubingAssemblyConfiguratorSlug } from "@/data/resources/technical-articles/technical-article-availability";
import { samplingProbeMentions } from "@/data/resources/technical-articles/sampling-probe-selection-locales";
import Link from "next/link";
import { getFittingAssemblyLinks, withFittingArticleLinks } from "@/data/resources/technical-articles/fitting-article-relations";
import { getTubingAssemblySelectionContent } from "@/data/products/tubing-assemblies/localized";
import { couplingSealLifeSlug, pipettingPumpVolumeErrorSlug } from "@/data/resources/technical-articles/technical-article-availability";
import { getPipettingPumpVolumeErrorDraftProductAlt } from "@/data/resources/technical-articles/pipetting-pump-volume-error-locales";
import { getInstrumentFluidicsArticle } from "@/data/resources/technical-articles/instrument-fluidics-articles.article";
import { getTubingMaterialArticle } from "@/data/resources/technical-articles/ptfe-tubing.article";
import RelatedProducts from "@/components/common/related-resources/RelatedProducts";
import { getConnectorSelectionArticle } from "@/data/resources/technical-articles/connector-selection-articles.article";
import ArticleRelatedProducts from "./ArticleRelatedProducts";
import FemaleThreadOverviewVideo from "./articles/FemaleThreadOverviewVideo";
import TubingAssemblyArticleConfigurator from "./articles/TubingAssemblyArticleConfigurator";
import { representativeModelsTitle } from "@/data/resources/technical-articles/fitting-selection-locales/panel-fitting-cards";
import { getArticleRelatedProducts } from "@/services/resources/technical-articles/getArticleRelatedProducts";
import { getArticleFooterResources } from "@/services/resources/technical-articles/getArticleFooterResources";
import { getCompressionRingFittingCopy, getCompressionRingFittingNavigation, compressionRingFittingSlug } from "@/data/resources/technical-articles/what-is-a-compression-ring-fitting.zh";
import { getFerruleFittingCopy, getFerruleFittingNavigation, ferruleFittingSlug } from "@/data/resources/technical-articles/what-is-a-ferrule-fitting.zh";
import { getLuerFittingCopy, getLuerFittingNavigation, luerFittingSlug } from "@/data/resources/technical-articles/what-is-a-luer-fitting.zh";
import { getBarbedFittingCopy, getBarbedFittingNavigation, getBarbedFittingSubject, barbedFittingSlug, getBarbedFittingRelatedProducts } from "@/data/resources/technical-articles/what-is-a-barbed-fitting.zh";
import {
  getHardTubeFittingsCopy,
  getHardTubeFittingsNavigation,
  hardTubeFittingsSlug,
} from "@/data/resources/technical-articles/hard-tube-fittings-selection.zh";
import ResourceSupportCta from "@/components/resources/ResourceSupportCta";
import hardTubeFittingsStyles from "./articles/HardTubeFittingsArticle.module.css";
import {
  getFlangedTubingCopy,
  getFlangedTubingNavigation,
  flangedTubingRelatedIntro,
  flangedTubingAssembliesSlug,
} from "@/data/resources/technical-articles/flanged-tubing-assemblies-selection.article";
import {
  getPipettingBasicsCopy,
  getPipettingBasicsNavigation,
  getPipettingBasicsWorkflows,
  getPipettingBasicsSubject,
  pipettingBasicsSlug,
  pipettingBasicsSources,
} from "@/data/resources/technical-articles/what-is-pipetting.article";
import {
  getProgrammableSyringeCopy,
  getProgrammableSyringeNavigation,
  getProgrammableSyringeSources,
  programmableSyringePumpSlug,
} from "@/data/resources/technical-articles/programmable-syringe-pump.article";
import {
  getProgrammablePipettingCopy,
  getProgrammablePipettingNavigation,
  getProgrammablePipettingSources,
  programmablePipettingPumpSlug,
} from "@/data/resources/technical-articles/programmable-pipetting-pump.article";
import {
  getPumpApplicationArticleCopy,
  getPumpApplicationChildArticles,
} from "@/data/resources/technical-articles/pump-application-articles.article";
import { getPumpDiagnosticsArticleCopy } from "@/data/resources/technical-articles/pump-diagnostics-articles.article";
import {
  getRplSelectionArticleCopy,
  getRplSelectionFaqItems,
} from "@/data/resources/technical-articles/rpl-valveless-metering-pump-selection.article";
import {
  getMeteringPumpAccuracyRepeatabilityCopy,
  getMeteringPumpAccuracyRepeatabilityNavigation,
  getMeteringPumpAccuracyRepeatabilitySubject,
  meteringPumpAccuracyRepeatabilitySlug,
  meteringPumpAccuracyRepeatabilitySourceHrefs,
} from "@/data/resources/technical-articles/metering-pump-accuracy-repeatability.article";
import {
  getValvelessMeteringPumpOverviewCopy,
  getValvelessMeteringPumpOverviewNavigation,
} from "@/data/resources/technical-articles/what-is-a-valveless-metering-pump.article";
import {
  getPistonPumpRplStyleArticleCopy,
  getPistonPumpRplStyleNavigation,
} from "@/data/resources/technical-articles/piston-pump-rpl-style-articles.zh";
import RplSelectionArticle from "./articles/RplSelectionArticle";
import rplArticleStyles from "./articles/RplSelectionArticle.module.css";
import articleBodyStyles from "./articles/TechnicalArticleBody.module.css";
import valveArticleStyles from "./articles/ValveEngineeringArticle.module.css";
import { getValveEngineeringArticle } from "@/data/resources/technical-articles/valve-engineering-articles.article";
import PipettingBasicsLead from "./articles/PipettingBasicsLead";
import pipettingBasicsStyles from "./articles/PipettingBasicsLead.module.css";
import { rplSelectionArticleSlug } from "@/data/resources/technical-articles/rpl-selection-links";
import { getRplSelectionSourceHrefs } from "@/data/resources/technical-articles/rpl-selection-sources";
import { getCanonicalUrl } from "@/lib/seo/site-url";
import { getSiteIdentity, SITE_ORGANIZATION_ID, SITE_WEBSITE_ID } from "@/lib/seo/site-identity";
import { PISTON_APPLICATION_GUIDES } from "@/data/applications/analytical-documents/piston-link-network";
/* =========================================================
   TechnicalArticleDetail.tsx
   恒永达官网｜技术文章详情页适配组件

   说明：
   1. 技术文章仍然保留自己的栏目和 URL
   2. 旧文章保留原正文渲染，使用技术文章专用的新版布局和样式
   3. 已采用 RPL 新版模板的文章保持原有呈现
   4. 面包屑只显示栏目层级，不显示完整文章标题
========================================================= */

import type { ComponentType, ReactNode } from "react";
import type { EngineeringArticleBlock } from "@/data/resources/technical-articles/diaphragm-pump-engineering-article.types";
import LegacyMotionControlArticle from "./articles/LegacyMotionControlArticle";
import { legacyMotionArticles } from "@/data/resources/technical-articles/legacy-motion-control-articles.zh";

import SiteBreadcrumb from "@/components/common/SiteBreadcrumb";
import {
  NewsArticlePager,
} from "@/components/resources/news/NewsArticleClient";
import LegacyTechnicalArticleLayout from "./articles/LegacyTechnicalArticleLayout";
import newsArticleStyles from "@/components/resources/news/NewsArticleClient.module.css";
import RelatedResourcesLoader from "@/components/common/related-resources/RelatedResourcesLoader";
import { localizeItalianRelatedVideos } from "@/components/common/related-resources/RelatedResources";
import { italianDiaphragmText } from "@/data/products/detail/diaphragm-pump-content.it";
import BrushlessDiaphragmPumpWiringArticle from "@/components/resources/technical-articles/articles/BrushlessDiaphragmPumpWiringArticle";
import CvKvMicrofluidicsArticle from "@/components/resources/technical-articles/articles/CvKvMicrofluidicsArticle";
import DiaphragmPumpEngineeringArticle, {
  EngineeringArticleContent,
} from "@/components/resources/technical-articles/articles/DiaphragmPumpEngineeringArticle";
import Dpl30LiquidDiaphragmPumpArticle, { Dpgl800ArticleContent, Dpl30hArticleContent, Dpl60ArticleContent, StandardDiaphragmArticleContent } from "@/components/resources/technical-articles/articles/Dpl30LiquidDiaphragmPumpArticle";
import PistonPumpLocalizedArticle from "@/components/resources/technical-articles/articles/PistonPumpLocalizedArticle";
import PistonPumpAccuracyArticle, {
  pistonPumpAccuracyArticleCtaZh,
  pistonPumpAccuracyArticleFaqZh,
  pistonPumpAccuracyArticleSlug,
} from "@/components/resources/technical-articles/articles/PistonPumpAccuracyArticle";
import PistonPumpHeadMaterialArticle, {
  pistonPumpHeadMaterialArticleCtaZh,
  pistonPumpHeadMaterialArticleFaqZh,
  pistonPumpHeadMaterialArticleSlug,
} from "@/components/resources/technical-articles/articles/PistonPumpHeadMaterialArticle";
import PrecisionPistonPumpArticle, {
  precisionPistonPumpArticleCtaZh,
  precisionPistonPumpArticleFaqZh,
  precisionPistonPumpArticleSlug,
} from "@/components/resources/technical-articles/articles/PrecisionPistonPumpArticle";
import {
  brushlessWiringArticleSlug,
  getBrushlessWiringArticleCopy,
  getBrushlessWiringArticleFaq,
} from "@/data/resources/technical-articles/brushless-diaphragm-pump-2-wire-vs-5-wire.article";
import { getDpl30ArticleFaq } from "@/data/resources/technical-articles/dpl30-liquid-diaphragm-pump.article";
import {
  brushedVsBrushlessDiaphragmPumpMotorLifeSlug,
  diaphragmPumpFlowPressureCurveSlug,
  getDiaphragmPumpEngineeringArticleCopy,
  getDiaphragmPumpEngineeringArticleFaq,
  isDiaphragmPumpEngineeringArticleSlug,
  lifeScienceInstrumentDpl60SelectionSlug,
  microDiaphragmPumpContinuousDutyLifeSlug,
} from "@/data/resources/technical-articles/diaphragm-pump-engineering-articles.article";
import {
  dpl60ArticleSlug,
  dpl60StandardModels,
  getDpl60ArticleFaq,
  getDpl60ArticleCopy,
} from "@/data/resources/technical-articles/dpl60-liquid-diaphragm-pump.article";
import { dpgl800StandardModels } from "@/data/resources/technical-articles/dpgl800-gas-liquid-diaphragm-pump.article";
import { dpl30hStandardModels } from "@/data/resources/technical-articles/dpl30h-high-pressure-liquid-diaphragm-pump.article";
import {
  getPistonPumpArticleCopy,
  isPistonPumpArticleSlug,
} from "@/data/resources/technical-articles/piston-pump-articles.article";
import { getTechnicalArticleCategoryPath } from "@/data/resources/technical-articles/technical-article-taxonomy";
import { getProductDetailTitleOverride } from "@/data/products/detail/product-detail-title-overrides";
import { getLocalizedInternalHref } from "@/lib/seo/site-url";

import type {
  ClassifiedTechnicalArticleItem,
  TechnicalArticlesPageData,
} from "@/data/resources/technical-articles/technical-articles.types";
import ItalianSpecializedSelectionArticle, { isSpecializedFittingArticle } from "./articles/ItalianSpecializedSelectionArticle";
import type { HindiTechnicalArticlesPageData } from "@/services/resources/technical-articles/getHindiTechnicalArticlesPageData";
import type { ItalianTechnicalArticleEdition, ItalianTechnicalArticlesPageData } from "@/services/resources/technical-articles/getItalianTechnicalArticlesPageData";
import { getItalianDraftLink, italianEnglishFallbackSuffix } from "@/lib/i18n/draft-languages";
import type { GermanTechnicalArticlesPageData } from "@/services/resources/technical-articles/getGermanTechnicalArticlesPageData";
import type { GermanTechnicalArticleEdition } from "@/services/resources/technical-articles/getGermanTechnicalArticleCopy";
import { getGermanArticleContentLink, getGermanArticleDestination } from "@/lib/i18n/german-article-link";
import { getGermanArticleRelatedResources } from "@/services/resources/technical-articles/getGermanArticleRelatedResources";

type SupportedLocale = "zh-CN" | "en" | "es" | "fr" | "ko" | "ru";

export type TechnicalArticlePagerItem = {
  title: string;
  href: string;
  date?: string;
};

interface TechnicalArticleDetailProps {
  pageData: TechnicalArticlesPageData;
  article: ClassifiedTechnicalArticleItem;
  previousArticle: TechnicalArticlePagerItem | null;
  nextArticle: TechnicalArticlePagerItem | null;
}

type SharedComponentProps = Record<string, unknown>;

type TechnicalArticleFaqItem = {
  question: string;
  answer: string;
};

type TechnicalArticleSubject = {
  about: readonly string[];
  mentions: readonly string[];
};

const BreadcrumbComponent =
  SiteBreadcrumb as ComponentType<SharedComponentProps>;

const TECHNICAL_ARTICLE_SITE_ORIGIN = "https://www.foreachtek.com";

function toAbsoluteTechnicalArticleUrl(value: string) {
  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  return `${TECHNICAL_ARTICLE_SITE_ORIGIN}${value.startsWith("/") ? value : `/${value}`}`;
}

function getTechnicalArticleCanonicalUrl(
  locale: SupportedLocale | "de" | "it" | "hi",
  slug: string,
) {
  const localePrefix = locale === "zh-CN" ? "" : `/${locale}`;

  return `${TECHNICAL_ARTICLE_SITE_ORIGIN}${localePrefix}/resources/technical-articles/${slug}/`;
}

export function buildTechnicalArticleStructuredData(
  pageData: TechnicalArticlesPageData | GermanTechnicalArticlesPageData | ItalianTechnicalArticlesPageData | HindiTechnicalArticlesPageData,
  article: ClassifiedTechnicalArticleItem,
  locale: SupportedLocale | "de" | "it" | "hi",
  faqItems: readonly TechnicalArticleFaqItem[] = [],
  subject?: TechnicalArticleSubject,
  articleType: "Article" | "TechArticle" = "Article",
  draftCitations?: readonly string[],
) {
  const canonicalUrl = getTechnicalArticleCanonicalUrl(locale, article.slug);
  const organizationId = SITE_ORGANIZATION_ID;
  const websiteId = SITE_WEBSITE_ID;
  const webpageId = canonicalUrl;
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;
  const articleId = `${canonicalUrl}#article`;
  const description = String(
    article.seoDescription ?? article.summary ?? "",
  ).trim();
  const draftLanguage = locale === "de" || locale === "it" || locale === "hi";
  const group = draftLanguage ? pageData.taxonomy.find((item) => item.key === article.primaryCategory) : undefined;
  const categoryLabel = draftLanguage
    ? [group?.label, group?.children.find((item) => item.key === article.secondaryCategory)?.label].filter(Boolean).join(" / ")
    : getTechnicalArticleCategoryPath(locale as SupportedLocale, article);
  const rplSources =
    !draftLanguage && article.slug === rplSelectionArticleSlug
      ? getRplSelectionSourceHrefs(locale as SupportedLocale)
      : null;
  const articleCitations = draftCitations?.length
    ? draftCitations.map(toAbsoluteTechnicalArticleUrl)
    : rplSources
    ? [
        getCanonicalUrl(rplSources.product),
        getCanonicalUrl(rplSources.datasheet),
      ]
    : article.slug === meteringPumpAccuracyRepeatabilitySlug
      ? [...meteringPumpAccuracyRepeatabilitySourceHrefs]
      : article.slug === pipettingBasicsSlug
        ? [...pipettingBasicsSources]
      : !draftLanguage && article.slug === programmableSyringePumpSlug
        ? getProgrammableSyringeSources(locale as SupportedLocale).map(href => href.startsWith("/") ? getCanonicalUrl(href) : href)
      : !draftLanguage && article.slug === programmablePipettingPumpSlug
        ? getProgrammablePipettingSources(locale as SupportedLocale).map(href => href.startsWith("/") ? getCanonicalUrl(href) : href)
      : [];
  // Breadcrumb destinations use the same canonical URL policy as page metadata.
  const structuredUrl = getCanonicalUrl;
  const breadcrumbItems = pageData.breadcrumbs.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.label,
    ...(item.href
      ? { item: structuredUrl(item.href) }
      : index === pageData.breadcrumbs.length - 1
        ? { item: structuredUrl(getArticleListHref(locale)) }
        : {}),
  }));

  breadcrumbItems.push({
    "@type": "ListItem",
    position: breadcrumbItems.length + 1,
    name: article.title,
    item: canonicalUrl,
  });

  const articleData: Record<string, unknown> = {
    "@type": articleType,
    "@id": articleId,
    url: canonicalUrl,
    headline: article.title,
    ...(description ? { description } : {}),
    ...(article.coverImage
      ? { image: toAbsoluteTechnicalArticleUrl(article.coverImage) }
      : {}),
    ...(article.date ? { datePublished: article.date } : {}),
    ...((article.dateModified || article.date)
      ? { dateModified: article.dateModified || article.date }
      : {}),
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": webpageId,
    },
    inLanguage: locale === "de" ? "de-DE" : locale === "hi" ? "hi-IN" : locale,
    articleSection: categoryLabel,
    isAccessibleForFree: true,
    ...(articleCitations.length > 0 ? { citation: articleCitations } : {}),
    ...(subject?.about.length
      ? {
          about: subject.about.map((name) => ({
            "@type": "Thing",
            name,
          })),
        }
      : {}),
    ...(subject?.mentions.length
      ? {
          mentions: subject.mentions.map((name) => ({
            "@type": "Thing",
            name,
          })),
        }
      : {}),
  };

  const graph: Record<string, unknown>[] = [
    ...getSiteIdentity(locale)["@graph"],
    {
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: breadcrumbItems,
    },
    {
      "@type": "WebPage",
      "@id": webpageId,
      url: canonicalUrl,
      name: article.title,
      ...(description ? { description } : {}),
      inLanguage: locale === "de" ? "de-DE" : locale === "hi" ? "hi-IN" : locale,
      isPartOf: { "@id": websiteId },
      publisher: { "@id": organizationId },
      breadcrumb: { "@id": breadcrumbId },
      mainEntity: { "@id": articleId },
    },
    articleData,
  ];

  if (faqItems.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      isPartOf: { "@id": webpageId },
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

function normalizeLocale(locale: string): SupportedLocale {
  if (
    locale === "en" ||
    locale === "es" ||
    locale === "fr" ||
    locale === "ko" ||
    locale === "ru"
  ) {
    return locale;
  }

  return "zh-CN";
}

function getArticleListHref(locale: SupportedLocale | "de" | "it" | "hi") {
  if (locale === "zh-CN") {
    return "/resources/technical-articles";
  }

  return `/${locale}/resources/technical-articles`;
}

function GermanSelectionArticle({
  article,
  edition,
  pageData,
  breadcrumb,
  structuredData,
  sidebar,
  footer,
  previousArticle,
  nextArticle,
}: {
  article: ClassifiedTechnicalArticleItem;
  edition: Extract<GermanTechnicalArticleEdition, { kind: "selection" }>;
  pageData: GermanTechnicalArticlesPageData;
  breadcrumb: ReactNode;
  structuredData: ReturnType<typeof buildTechnicalArticleStructuredData>;
  sidebar: ReturnType<typeof getGermanArticleRelatedResources>["sidebar"];
  footer: ReturnType<typeof getGermanArticleRelatedResources>["footer"];
  previousArticle: TechnicalArticlePagerItem | null;
  nextArticle: TechnicalArticlePagerItem | null;
}) {
  const isValve = edition.family === "valve";
  const isPipetting = edition.family === "pipetting";
  const isFittingLayout = edition.family === "connector" || edition.family === "instrument" || edition.family === "tubing";
  const splitFooter = edition.family === "instrument" || edition.family === "tubing" || article.slug === "what-is-a-solenoid-valve";
  const sourceCopy = isFittingLayout ? withFittingArticleLinks(
    edition.copy, article.slug, "en", edition.navigation ?? [], pageData.articles, edition.assemblyLinks,
  ) : edition.copy;
  const resolveBlock = (block: EngineeringArticleBlock): EngineeringArticleBlock => {
    if (block.type === "links") {
      return { ...block, items: block.items.map((item) => ({ ...item, ...getGermanArticleContentLink(item.href, item.label) })) };
    }
    if (block.type === "figure") {
      const caption = block.captionHref ? getGermanArticleContentLink(block.captionHref, block.caption) : null;
      return {
        ...block,
        ...(caption ? { captionHref: caption.href, captionHrefLang: caption.hrefLang, caption: caption.label } : {}),
        ...(block.link ? { link: { ...block.link, ...getGermanArticleContentLink(block.link.href, block.link.label) } } : {}),
      };
    }
    return block;
  };
  const copy = {
    ...sourceCopy,
    leadBlocks: sourceCopy.leadBlocks.map(resolveBlock),
    sections: sourceCopy.sections.map((section) => ({ ...section, blocks: section.blocks.map(resolveBlock) })),
  };
  const products = getGermanArticleContentLink(getLocalizedInternalHref(copy.cta.productsHref ?? "/products/", "en"), copy.cta.productsLabel);
  const useRepresentativeTitle = ["what-is-a-bulkhead-barbed-fitting", "female-thread-adapters-selection-guide"].includes(article.slug);
  const relatedProducts = sidebar.length ? (
    <ArticleRelatedProducts products={sidebar} locale="de" title={useRepresentativeTitle ? "Beispielmodelle" : undefined} />
  ) : null;

  return (
    <div className={`newsArticleDetailPage ${rplArticleStyles.pageSurface}`} data-locale="de" data-article-slug={article.slug} lang="de">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <div className="newsArticleBreadcrumbShell">{breadcrumb}</div>
      <RplSelectionArticle
        relatedProducts={relatedProducts}
        copy={copy}
        className={isPipetting ? pipettingBasicsStyles.article : isValve ? valveArticleStyles.article : isFittingLayout ? hardTubeFittingsStyles.article : undefined}
        date={article.date}
        locale="de"
        listHref={getArticleListHref("de")}
        backText="Zurück"
        articleId={article.slug}
        sectionNavigation={edition.navigation}
        modelLinks={new Map(edition.modelLinks?.map(({ name, href }) => [name, getGermanArticleDestination(href).href]))}
        leadContent={edition.workflows ? <PipettingBasicsLead blocks={copy.leadBlocks} workflows={edition.workflows} /> : undefined}
        afterLeadContent={article.slug === tubingAssemblyConfiguratorSlug ? (
          <TubingAssemblyArticleConfigurator key="de" locale="de" />
        ) : article.slug === "female-thread-adapters-selection-guide" ? <FemaleThreadOverviewVideo locale="de" /> : undefined}
        faq={edition.faq && !isPipetting && article.slug !== rplSelectionArticleSlug ? { id: "faq", label: copy.faqTitle, items: edition.faq } : undefined}
      />
      <div className={newsArticleStyles.page} data-rpl-article-footer>
        <div className={edition.family === "connector" && !edition.footerIntro ? hardTubeFittingsStyles.relatedProducts : undefined}
          data-flanged-related-products={Boolean(edition.footerIntro) || undefined}>
          {edition.footerIntro ? <p className={hardTubeFittingsStyles.relatedIntro}>{edition.footerIntro}</p> : null}
          {splitFooter ? (
            <>
              <RelatedProducts locale={footer.locale} uiLocale={footer.uiLocale} products={footer.products} />
              {footer.videos.length > 0 && <RelatedResourcesLoader {...footer} products={[]} articles={[]} />}
            </>
          ) : <RelatedResourcesLoader {...footer} />}
        </div>
        <NewsArticlePager locale="de" previousArticle={previousArticle} nextArticle={nextArticle} contentType="article" />
        {isFittingLayout && (
          <section className={newsArticleStyles.supportSection}>
            <ResourceSupportCta title={copy.cta.title} description={copy.cta.description}
              buttonText={copy.cta.contactLabel} href="/de/contact/"
              actions={[{ label: copy.cta.contactLabel, href: "/de/contact/" }, products]} />
          </section>
        )}
      </div>
    </div>
  );
}

function Dpl60ApplicationGuides({ locale, articles }: {
  locale: "de" | "it";
  articles: readonly Pick<ClassifiedTechnicalArticleItem, "slug" | "title">[];
}) {
  const children = getPumpApplicationChildArticles(dpl60ArticleSlug, "en");
  return (
    <section className={articleBodyStyles.contentBlock}>
      <h2>{locale === "de" ? "Verwandte Anwendungsfragen" : "Guide applicative correlate"}</h2>
      <ul>
        {children.map(child => {
          const href = `/en/resources/technical-articles/${child.slug}/`;
          const target = locale === "de" ? getGermanArticleDestination(href) : getItalianDraftLink(href);
          const title = articles.find(item => item.slug === child.slug)?.title ?? child.title;
          return <li key={child.slug}><Link href={target.href}>{title}</Link></li>;
        })}
      </ul>
    </section>
  );
}

export function GermanTechnicalArticleDetail({ pageData, article, edition, previousArticle, nextArticle }: {
  pageData: GermanTechnicalArticlesPageData;
  article: ClassifiedTechnicalArticleItem;
  edition: GermanTechnicalArticleEdition;
  previousArticle: TechnicalArticlePagerItem | null;
  nextArticle: TechnicalArticlePagerItem | null;
}) {
  const listHref = getArticleListHref("de");
  const breadcrumbs = pageData.breadcrumbs.map((item) => item.href ? item : { ...item, href: listHref });
  const faq = edition.kind === "piston" ? edition.copy.faq
    : edition.kind === "selection" ? edition.faq ?? edition.copy.faqItems
    : edition.kind === "engineering" || edition.kind === "brushless-wiring" ? edition.copy.faqItems
    : edition.kind === "standard-diaphragm" ? edition.faq.items : [];
  const isSamplingProbeGuide = article.slug === samplingProbeSelectionSlug;
  const subject = edition.kind === "piston" ? edition.copy.subject : edition.kind === "selection" ? edition.subject : edition.kind === "standard-diaphragm"
    ? {
      about: [edition.series === "dpl60" ? "DPL60 Membranpumpe für Flüssigkeiten" : "DPL30 Membranpumpe für Flüssigkeiten"],
      mentions: edition.series === "dpl60" ? dpl60StandardModels.map((item) => item.model) : DPL30_MENTIONED_MODELS,
    }
    : edition.kind === "dpgl800"
    ? { about: ["DPGL800 Membranpumpe für Gas und Flüssigkeit"], mentions: dpgl800StandardModels.map((item) => item.model) }
    : edition.kind === "dpl30h"
    ? { about: ["DPL30H Hochdruck-Membranpumpe für Flüssigkeiten"], mentions: dpl30hStandardModels.map((item) => item.model) }
    : isSamplingProbeGuide
    ? { about: [article.title], mentions: samplingProbeMentions.de }
    : undefined;
  const structuredData = buildTechnicalArticleStructuredData(pageData, article, "de", faq, subject, "TechArticle");
  const { sidebar, footer } = getGermanArticleRelatedResources(article);
  if (edition.kind === "selection") {
    return <GermanSelectionArticle article={article} edition={edition} pageData={pageData}
      breadcrumb={<BreadcrumbComponent items={breadcrumbs} breadcrumbs={breadcrumbs} breadcrumbItems={breadcrumbs} />}
      structuredData={structuredData} sidebar={sidebar} footer={footer} previousArticle={previousArticle} nextArticle={nextArticle} />;
  }
  const applicationCoverImage = edition.kind === "engineering"
    ? getPumpApplicationArticleCopy(article.slug, "en")?.metadata.coverImage
    : undefined;
  let bottomBanner = pageData.bottomBanner;
  if (edition.kind === "engineering" || edition.kind === "piston" || edition.kind === "brushless-wiring") {
    const { cta } = edition.copy;
    const ctaPath = edition.kind === "piston" ? "/products/pumps/piston-pump/"
      : edition.kind === "engineering" ? edition.copy.cta.productsHref ?? "/products/"
      : "/products/";
    const destination = getGermanArticleDestination(getLocalizedInternalHref(ctaPath, "en"));
    bottomBanner = {
      title: cta.title,
      description: cta.description,
      actions: [
        { label: cta.contactLabel, href: "/de/contact/" },
        { label: cta.productsLabel + (destination.destinationLanguage === "en" ? " (Englisch)" : ""), href: destination.href },
      ],
    };
  }
  return (
    <div className={`newsArticleDetailPage ${rplArticleStyles.pageSurface}`} data-locale="de" data-article-slug={article.slug} lang="de">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <div className="newsArticleBreadcrumbShell">
        <BreadcrumbComponent items={breadcrumbs} breadcrumbs={breadcrumbs} breadcrumbItems={breadcrumbs} />
      </div>
      <LegacyTechnicalArticleLayout
        articleId={article.slug}
        locale="de"
        coverProducts={edition.kind === "standard-diaphragm" && edition.series === "dpl60" ? sidebar : undefined}
        article={{
          summaryParagraphs: edition.kind === "standard-diaphragm" && edition.series === "dpl60" ? [edition.copy.introduction, edition.copy.summary] : undefined,
          title: article.title,
          date: article.date,
          summary: (edition.kind === "engineering" && edition.showSummary) || edition.kind === "brushless-wiring" ? edition.copy.deck : undefined,
          coverImage: article.slug === precisionPistonPumpArticleSlug || edition.kind === "dpl30h" || edition.kind === "dpgl800" || edition.kind === "standard-diaphragm" ? article.coverImage : applicationCoverImage,
          coverAlt: article.coverAlt,
        }}
        pageData={{
          listHref,
          backText: "Zurück",
          bottomBanner,
        }}
        previousArticle={previousArticle}
        nextArticle={nextArticle}
        relatedProducts={<ArticleRelatedProducts products={sidebar} locale="de" />}
        afterContent={<RelatedResourcesLoader {...footer} />}
      >
        {edition.kind === "piston"
          ? <PistonPumpLocalizedArticle copy={edition.copy} locale="de" />
          : edition.kind === "brushless-wiring" ? <BrushlessDiaphragmPumpWiringArticle copy={edition.copy} locale="de" />
          : edition.kind === "cv-kv" ? <CvKvMicrofluidicsArticle locale="de" />
          : edition.kind === "dpgl800" ? <Dpgl800ArticleContent copy={edition.copy} localePrefix="/de" />
          : edition.kind === "dpl30h" ? <Dpl30hArticleContent copy={edition.copy} localePrefix="/de" />
          : edition.kind === "standard-diaphragm" && edition.series === "dpl60" ? (
            <>
              <Dpl60ArticleContent copy={edition.copy} locale="de" />
              <Dpl60ApplicationGuides locale="de" articles={pageData.articles} />
            </>
          )
          : edition.kind === "standard-diaphragm" ? <StandardDiaphragmArticleContent copy={edition.copy} faqCopy={edition.faq} localePrefix="/de" />
          : <EngineeringArticleContent copy={edition.copy} locale="de"
              sectionIds={isSamplingProbeGuide ? samplingProbeSectionIds : undefined}
              useShortTocLabels={isSamplingProbeGuide} />}
        {article.secondaryCategory === "plunger-pumps" ? (
          <section className={article.slug === precisionPistonPumpArticleSlug ? undefined : "technicalArticleClusterLinks"} data-piston-application-guide-links="true">
            <h2>Anwendungen von Kolbenpumpen in Analysengeräten</h2>
            <ul>
              {PISTON_APPLICATION_GUIDES.map((guide, index) => {
                const destination = getGermanArticleDestination(guide.href);
                const label = [
                  "Kolbenpumpenanwendungen im Überblick",
                  "Proben ansaugen und übertragen",
                  "Reagenzien und Standards dosieren",
                  "Verdünnen, Aufstocken und proportionieren",
                  "Titriermittel schrittweise dosieren",
                ][index];
                return <li key={guide.href}><Link href={destination.href} hrefLang={destination.destinationLanguage}>
                  {label}{destination.destinationLanguage === "en" ? " (Englisch)" : null}
                </Link></li>;
              })}
            </ul>
          </section>
        ) : null}
      </LegacyTechnicalArticleLayout>
    </div>
  );
}

const italianArticleCardTitles: Readonly<Record<string, string>> = {
  "300 mL/min Brushed Micro Liquid Diaphragm Pump for OEM Instruments": "Pompa a membrana miniaturizzata per liquidi da 300 mL/min, a spazzole, per strumenti OEM",
  "600 mL/min Brushed Liquid Diaphragm Pump | Custom OEM Options": "Pompa a membrana per liquidi da 600 mL/min, a spazzole, con opzioni OEM",
  "600 kPa Brushed High-Pressure Liquid Diaphragm Pump for OEM Systems": "Pompa a membrana per liquidi ad alta pressione da 600 kPa, a spazzole, per sistemi OEM",
  "HLD3 Rotary Valve Syringe Pump": "Pompa a siringa HLD3 con valvola rotativa",
  "HLD6 Rotary Valve Syringe Pump": "Pompa a siringa HLD6 con valvola rotativa",
  "HMD3 Solenoid Valve Syringe Pump": "Pompa a siringa HMD3 con elettrovalvola",
  "HMD6 Solenoid Valve Syringe Pump": "Pompa a siringa HMD6 con elettrovalvola",
  "SV10 Series Solenoid Valve": "Elettrovalvola della serie SV10",
  "MRV3 Ceramic Multi-channel Rotary Valve": "Valvola rotativa multicanale in ceramica MRV3",
  "FEP Flanged Tubing Assembly": "Gruppo tubo flangiato in FEP",
  "PTFE Flanged Tubing Assembly": "Gruppo tubo flangiato in PTFE",
  "PFA Flanged Tubing Assembly": "Gruppo tubo flangiato in PFA",
  "Black PTFE Flanged Tubing Assembly": "Gruppo tubo flangiato in PTFE nero",
  "FEP Compression-Ring Tubing Assembly": "Gruppo tubo in FEP con anello di compressione",
  "PTFE Compression-Ring Tubing Assembly": "Gruppo tubo in PTFE con anello di compressione",
  "PFA Compression-Ring Tubing Assembly": "Gruppo tubo in PFA con anello di compressione",
  "Black PTFE Compression-Ring Tubing Assembly": "Gruppo tubo in PTFE nero con anello di compressione",
  "DPL30H-BS Brushless High-Pressure Miniature Liquid Diaphragm Pump": "Pompa a membrana miniaturizzata per liquidi DPL30H-BS, brushless, ad alta pressione",
  "DPL60-DB Miniature Liquid Diaphragm Pump": "Pompa a membrana miniaturizzata per liquidi DPL60-DB",
};

export function ItalianTechnicalArticleDetail({
  pageData, article, edition, previousArticle, nextArticle,
}: {
  pageData: ItalianTechnicalArticlesPageData;
  article: ClassifiedTechnicalArticleItem;
  edition: ItalianTechnicalArticleEdition;
  previousArticle: TechnicalArticlePagerItem | null;
  nextArticle: TechnicalArticlePagerItem | null;
}) {
  const listHref = getArticleListHref("it");
  const breadcrumbs = pageData.breadcrumbs.map(item => item.href ? item : { ...item, href: listHref });
  const dedicatedPump = edition.kind === "dpl30h" || edition.kind === "dpgl800" || edition.kind === "standard-diaphragm" || edition.kind === "dpl60";
  const faq = edition.kind === "cv-kv" ? [] : edition.kind === "piston" ? edition.copy.faq
    : edition.kind === "selection" ? edition.schemaFaq ?? edition.copy.faqItems
    : edition.kind === "dpl60" ? edition.copy.faq.items
    : edition.kind === "standard-diaphragm" ? edition.faq.items
    : dedicatedPump ? [] : edition.copy.faqItems;
  const selection = edition.kind === "selection" ? edition : undefined;
  const subject = edition.kind === "dpl60" ? { about: ["DPL60 pompa a membrana per liquidi"], mentions: dpl60StandardModels.map(item => item.model) }
    : edition.kind === "engineering" ? undefined : edition.kind === "selection"
    ? edition.subject ?? (edition.copy.subjectAbout ? { about: edition.copy.subjectAbout, mentions: [] } : undefined)
    : edition.kind === "piston" ? edition.copy.subject : undefined;
  const structuredData = buildTechnicalArticleStructuredData(
    pageData, article, "it", faq, subject, "TechArticle", edition.kind === "selection" ? edition.sources : undefined,
  );
  const baseline = getArticleFooterResources(article, "en");
  const localizeProduct = <T extends { id: string; href: string; title: string; imageAlt: string },>(item: T) => {
    const destination = getItalianDraftLink(item.href);
    const title = italianArticleCardTitles[item.title] ?? italianDiaphragmText(item.title);
    const translatedAlt = italianDiaphragmText(item.imageAlt).replace(/^FOREACH (\S+) diaphragm pump product photo$/, "Foto della pompa a membrana FOREACH $1");
    const imageAlt = article.slug === couplingSealLifeSlug ? `Innesto rapido FOREACH ${item.title}`
      : article.slug === pipettingPumpVolumeErrorSlug ? getPipettingPumpVolumeErrorDraftProductAlt("it", item.title)
      : translatedAlt === item.imageAlt && title !== item.title ? title : translatedAlt;
    return { ...item, title, imageAlt, href: destination.href, destinationLanguage: destination.hrefLang };
  };
  const articles = new Map(pageData.articles.map(item => [item.slug, item]));
  const related = {
    ...baseline,
    uiLocale: "it" as const,
    videoLocale: "it" as const,
    videos: localizeItalianRelatedVideos(baseline.videos),
    products: (selection?.footerProducts ?? baseline.products).map(item => {
      const label = selection?.copy.relatedProductLabel;
      return localizeProduct(label ? { ...item, imageAlt: `FOREACH ${item.title} ${label}` } : item);
    }),
    articles: baseline.articles.map(item => {
      const target = articles.get(item.slug);
      const href = getItalianDraftLink("/en/resources/technical-articles/" + item.slug + "/");
      const native = target && href.hrefLang === "it";
      return {
        ...item, ...(native ? { title: target.title, summary: target.summary } : {}),
        href: href.href,
        destinationLanguage: href.hrefLang,
        contentLanguage: native ? "it" as const : "en" as const,
      };
    }),
  };
  const barbedTitles = selection?.copy.relatedProductTitles;
  const sidebarSource = selection?.sidebarProducts
    ?? (article.slug === couplingSealLifeSlug || article.slug === pipettingPumpVolumeErrorSlug
      ? getInstrumentFluidicsArticle(article.slug, "en")?.sidebarProducts : undefined)
    ?? (article.slug === barbedFittingSlug
    ? getBarbedFittingRelatedProducts("en").products
    : getArticleRelatedProducts(article, "en"));
  const sidebar = sidebarSource.map(item => {
    const barbedTitle = item.id === "barbed-equal-tee-pa" ? barbedTitles?.tee
      : item.id === "barbed-equal-elbow-pa" ? barbedTitles?.elbow : undefined;
    if (barbedTitle) return localizeProduct({ ...item, title: barbedTitle, imageAlt: `FOREACH ${barbedTitle}` });
    if (article.slug === luerFittingSlug) return localizeProduct({
      ...item,
      imageAlt: item.title === "LPS-32-PP-U"
        ? "Raccordi Luer colorati con ghiera di bloccaggio blu al centro"
        : "Luer maschio LPR-32-PP-Y con ghiera girevole gialla e vista in sezione",
    });
    const label = selection?.copy.relatedProductLabel;
    return localizeProduct(label ? { ...item, imageAlt: `FOREACH ${item.title} ${label}` } : item);
  });
  const representativeModels = ["what-is-a-bulkhead-barbed-fitting", "female-thread-adapters-selection-guide"].includes(article.slug);
  const relatedProducts = sidebar.length ? (
    <ArticleRelatedProducts products={sidebar} locale="it" title={representativeModels ? "Modelli rappresentativi" : undefined} />
  ) : null;
  const relatedFooter = <RelatedResourcesLoader {...related} />;
  if (edition.kind === "selection") {
    const copy = isSpecializedFittingArticle(article.slug)
      ? withFittingArticleLinks(edition.copy, article.slug, "en", edition.navigation ?? [], pageData.articles,
          getFittingAssemblyLinks(article.slug, getTubingAssemblySelectionContent("en")))
      : edition.copy;
    const productFooter = edition.family === "tubing" || edition.family === "instrument" || article.slug === "what-is-a-solenoid-valve";
    const footer = productFooter ? (
      <>
        <RelatedProducts locale={related.locale} uiLocale={related.uiLocale} products={related.products} />
        {related.videos.length > 0 && <RelatedResourcesLoader {...related} products={[]} articles={[]} />}
      </>
    ) : relatedFooter;
    return (
      <ItalianSpecializedSelectionArticle
        article={article}
        copy={copy}
        navigation={edition.navigation}
        family={edition.family}
        workflows={edition.workflows}
        modelLinks={edition.modelLinks}
        footerIntro={edition.footerIntro}
        breadcrumb={<BreadcrumbComponent items={breadcrumbs} breadcrumbs={breadcrumbs} breadcrumbItems={breadcrumbs} />}
        structuredData={structuredData}
        relatedProducts={relatedProducts}
        footer={footer}
        pager={<NewsArticlePager locale="it" previousArticle={previousArticle} nextArticle={nextArticle} contentType="article" />}
      />
    );
  }
  const contact = getItalianDraftLink("/en/contact/");
  const productsHref = edition.kind === "piston" ? "/products/pumps/piston-pump/"
    : edition.kind === "engineering" ? edition.copy.cta.productsHref ?? "/products/" : "/products/";
  const products = getItalianDraftLink(getLocalizedInternalHref(productsHref, "en"));
  const cta = dedicatedPump || edition.kind === "cv-kv" ? undefined : edition.copy.cta;
  const samplingProbeGuide = article.slug === samplingProbeSelectionSlug;
  const sectionIds = samplingProbeGuide ? samplingProbeSectionIds
    : article.slug === "quick-disconnect-coupling-flow-pressure-drop" ? getInstrumentFluidicsArticle(article.slug, "en")?.anchors
    : undefined;
  const usesApplicationLayout = edition.kind === "engineering" && (
    getPumpApplicationArticleCopy(article.slug, "en") !== null || getPumpDiagnosticsArticleCopy(article.slug, "en") !== null
  );
  return (
    <div className={"newsArticleDetailPage " + rplArticleStyles.pageSurface} data-locale="it" data-article-slug={article.slug} lang="it">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <div className="newsArticleBreadcrumbShell">
        <BreadcrumbComponent items={breadcrumbs} breadcrumbs={breadcrumbs} breadcrumbItems={breadcrumbs} />
      </div>
      <LegacyTechnicalArticleLayout
        articleId={article.slug}
        locale="it"
        coverProducts={edition.kind === "dpl60" ? sidebar : undefined}
        article={{
          summaryParagraphs: edition.kind === "dpl60" ? [edition.copy.introduction, edition.copy.summary] : undefined,
          title: article.title, date: article.date,
          summary: edition.kind === "cv-kv" || edition.kind === "brushless-wiring" ||
            (edition.kind === "engineering" && !usesApplicationLayout) ? article.summary : undefined,
          coverImage: article.slug === precisionPistonPumpArticleSlug || dedicatedPump || samplingProbeGuide ? article.coverImage : undefined,
          coverAlt: dedicatedPump || samplingProbeGuide ? article.coverAlt ?? article.title : undefined }}
        pageData={{
          listHref,
          backText: "Indietro",
          bottomBanner: cta ? {
            title: cta.title,
            description: cta.description,
            actions: [
              { label: cta.contactLabel, href: contact.href },
              { label: cta.productsLabel + (products.hrefLang === "en" ? italianEnglishFallbackSuffix : ""), href: products.href },
            ],
          } : pageData.bottomBanner,
        }}
        previousArticle={previousArticle}
        nextArticle={nextArticle}
        relatedProducts={relatedProducts}
        afterContent={relatedFooter}
      >
        {edition.kind === "piston" ? <PistonPumpLocalizedArticle copy={edition.copy} locale="it" />
          : edition.kind === "brushless-wiring" ? <BrushlessDiaphragmPumpWiringArticle copy={edition.copy} locale="it" />
          : edition.kind === "dpl30h" ? <Dpl30hArticleContent copy={edition.copy} localePrefix="/it" />
          : edition.kind === "dpgl800" ? <Dpgl800ArticleContent copy={edition.copy} localePrefix="/it" />
          : edition.kind === "dpl60" ? (
            <>
              <Dpl60ArticleContent copy={edition.copy} locale="it" />
              <Dpl60ApplicationGuides locale="it" articles={pageData.articles} />
            </>
          )
          : edition.kind === "standard-diaphragm" ? <StandardDiaphragmArticleContent copy={edition.copy} faqCopy={edition.faq} localePrefix="/it" />
          : edition.kind === "cv-kv" ? <CvKvMicrofluidicsArticle locale="it" />
          : <EngineeringArticleContent copy={edition.copy} locale="it"
              sectionIds={sectionIds}
              useShortTocLabels={samplingProbeGuide} />}
        {article.secondaryCategory === "plunger-pumps" ? (
          <section className={article.slug === precisionPistonPumpArticleSlug ? undefined : "technicalArticleClusterLinks"} data-piston-application-guide-links="true">
            <h2>Applicazioni delle pompe a pistone negli strumenti analitici</h2>
            <ul>
              {PISTON_APPLICATION_GUIDES.map((guide, index) => {
                const destination = getItalianDraftLink(guide.href);
                const label = [
                  "Panoramica delle applicazioni delle pompe a pistone",
                  "Aspirazione e trasferimento dei campioni",
                  "Dosaggio di reagenti e standard",
                  "Diluizione, aggiunta e dosaggio in proporzione",
                  "Dosaggio incrementale del titolante",
                ][index];
                return <li key={guide.href}><Link {...destination}>
                  {label}{destination.hrefLang === "en" ? italianEnglishFallbackSuffix : null}
                </Link></li>;
              })}
            </ul>
          </section>
        ) : null}
      </LegacyTechnicalArticleLayout>
    </div>
  );
}

function getBackText(locale: SupportedLocale) {
  if (locale === "en") return "Back";
  if (locale === "es") return "Volver";
  if (locale === "fr") return "Retour";
  if (locale === "ko") return "뒤로";
  if (locale === "ru") return "Назад";
  return "返回";
}

const DPL30_MENTIONED_MODELS = [
  "DPL30-24DB-EP/PS",
  "DPL30-24BB-EP/PS",
] as const;

const DIAPHRAGM_SERIES_SLUGS = {
  dpl30: "dpl30-liquid-diaphragm-pump",
  dpl30h: "dpl30h-liquid-diaphragm-pump",
  dpl60: "dpl60-liquid-diaphragm-pump",
  dpgl800: "dpgl800-gas-liquid-diaphragm-pump",
} as const;

const DIAPHRAGM_SERIES_ZH_NAMES = {
  dpl30: "DPL30 液体隔膜泵",
  dpl30h: "DPL30H 高压液体隔膜泵",
  dpl60: "DPL60 液体隔膜泵",
  dpgl800: "DPGL800 气液混合隔膜泵",
} as const;

const ENGINEERING_ARTICLE_TOPIC_LABELS: Record<
  SupportedLocale,
  {
    flowPressure: readonly string[];
    continuousDuty: readonly string[];
    motorLife: readonly string[];
    lifeScience: readonly string[];
  }
> = {
  "zh-CN": {
    flowPressure: ["流量—压力曲线", "泵曲线", "系统曲线", "工作点"],
    continuousDuty: ["有刷直流电机", "无刷直流电机", "连续运行", "B10寿命"],
    motorLife: [
      "有刷电机",
      "无刷电机",
      "机械换向",
      "电子换向",
      "3000小时",
      "10000小时",
      "电刷磨损",
    ],
    lifeScience: ["生命科学仪器", "清洗液路", "废液液路", "自吸", "气液混合"],
  },
  en: {
    flowPressure: [
      "flow-pressure curve",
      "pump curve",
      "system curve",
      "operating point",
    ],
    continuousDuty: [
      "brushed DC motor",
      "brushless DC motor",
      "continuous duty",
      "B10 life",
    ],
    motorLife: [
      "brushed motor",
      "brushless motor",
      "mechanical commutation",
      "electronic commutation",
      "3,000 operating hours",
      "10,000 operating hours",
      "brush wear",
    ],
    lifeScience: [
      "life-science instrument",
      "washing fluid path",
      "waste-fluid path",
      "self-priming",
      "gas-liquid mixture",
    ],
  },
  es: {
    flowPressure: [
      "curva caudal-presión",
      "curva de bomba",
      "curva del sistema",
      "punto de trabajo",
    ],
    continuousDuty: [
      "motor CC con escobillas",
      "motor CC sin escobillas",
      "servicio continuo",
      "vida B10",
    ],
    motorLife: [
      "motor con escobillas",
      "motor sin escobillas",
      "conmutación mecánica",
      "conmutación electrónica",
      "3000 horas de funcionamiento",
      "10 000 horas de funcionamiento",
      "desgaste de escobillas",
    ],
    lifeScience: [
      "instrumento de ciencias de la vida",
      "circuito de lavado",
      "circuito de residuos",
      "autocebado",
      "mezcla gas-líquido",
    ],
  },
  fr: {
    flowPressure: [
      "courbe débit-pression",
      "courbe de pompe",
      "courbe système",
      "point de fonctionnement",
    ],
    continuousDuty: [
      "moteur CC à balais",
      "moteur CC sans balais",
      "service continu",
      "durée de vie B10",
    ],
    motorLife: [
      "moteur à balais",
      "moteur sans balais",
      "commutation mécanique",
      "commutation électronique",
      "3 000 heures de fonctionnement",
      "10 000 heures de fonctionnement",
      "usure des balais",
    ],
    lifeScience: [
      "instrument de sciences de la vie",
      "circuit de lavage",
      "circuit d'effluents",
      "auto-amorçage",
      "mélange gaz-liquide",
    ],
  },
  ko: {
    flowPressure: ["유량-압력 곡선", "펌프 곡선", "시스템 곡선", "작동점"],
    continuousDuty: [
      "브러시 DC 모터",
      "브러시리스 DC 모터",
      "연속 운전",
      "B10 수명",
    ],
    motorLife: [
      "브러시 모터",
      "브러시리스 모터",
      "기계식 정류",
      "전자식 정류",
      "3,000시간 운전",
      "10,000시간 운전",
      "브러시 마모",
    ],
    lifeScience: [
      "생명과학 장비",
      "세척 유로",
      "폐액 유로",
      "자흡",
      "기액 혼합",
    ],
  },
  ru: {
    flowPressure: [
      "расходно-напорная характеристика",
      "характеристика насоса",
      "кривая системы",
      "рабочая точка",
    ],
    continuousDuty: [
      "щёточный двигатель постоянного тока",
      "бесщёточный двигатель постоянного тока",
      "непрерывный режим",
      "ресурс B10",
    ],
    motorLife: [
      "щёточный двигатель",
      "бесщёточный двигатель",
      "механическая коммутация",
      "электронная коммутация",
      "3000 часов работы",
      "10 000 часов работы",
      "износ щёток",
    ],
    lifeScience: [
      "лабораторное оборудование",
      "контур промывки",
      "контур отходов",
      "самовсасывание",
      "газожидкостная смесь",
    ],
  },
};

type DiaphragmSeriesKey = keyof typeof DIAPHRAGM_SERIES_SLUGS;

function getDiaphragmSeriesSchemaName(
  series: DiaphragmSeriesKey,
  locale: SupportedLocale,
) {
  if (locale === "zh-CN") {
    return DIAPHRAGM_SERIES_ZH_NAMES[series];
  }

  return (
    getProductDetailTitleOverride(
      { slug: DIAPHRAGM_SERIES_SLUGS[series] },
      locale,
    ) || DIAPHRAGM_SERIES_ZH_NAMES[series]
  );
}

export default function TechnicalArticleDetail({
  pageData,
  article,
  previousArticle,
  nextArticle,
}: TechnicalArticleDetailProps) {
  const locale = normalizeLocale(pageData.locale);
  const instrumentFluidicsArticle = getInstrumentFluidicsArticle(article.slug, locale);
  const tubingMaterialArticle = getTubingMaterialArticle(article.slug, locale);
  const connectorArticle = getConnectorSelectionArticle(article.slug, locale)
    ?? instrumentFluidicsArticle
    ?? tubingMaterialArticle;
  const isHardTubeFittingsArticle = article.slug === hardTubeFittingsSlug;
  const isFerruleFittingArticle = article.slug === ferruleFittingSlug;
  const isLuerFittingArticle = article.slug === luerFittingSlug;
  const isBarbedFittingArticle = article.slug === barbedFittingSlug;
  const isCompressionRingFittingArticle = article.slug === compressionRingFittingSlug;
  const isFlangedTubingAssembliesArticle = article.slug === flangedTubingAssembliesSlug;
  const listHref = getArticleListHref(locale);
  const valveArticle = getValveEngineeringArticle(article.slug, locale);
  const pipettingBasicsCopy = getPipettingBasicsCopy(article.slug, locale);
  const programmableSyringeCopy = getProgrammableSyringeCopy(article.slug, locale);
  const programmablePipettingCopy = getProgrammablePipettingCopy(article.slug, locale);
  const meteringPumpAccuracyRepeatabilityCopy =
    getMeteringPumpAccuracyRepeatabilityCopy(article.slug, locale);
  const rplSelectionCopy = getRplSelectionArticleCopy(article.slug, locale);
  const pistonPumpRplStyleCopy = getPistonPumpRplStyleArticleCopy(
    article.slug,
    locale,
  );
  const pumpDiagnosticsCopy = getPumpDiagnosticsArticleCopy(
    article.slug,
    locale,
  );
  const valvelessMeteringPumpOverviewCopy =
    getValvelessMeteringPumpOverviewCopy(article.slug, locale);
  // Both batches share the existing engineering body, CTA and FAQ schema renderer.
  const pumpApplicationCopy =
    getPumpApplicationArticleCopy(article.slug, locale) ?? pumpDiagnosticsCopy;
  const applicationChildArticles = getPumpApplicationChildArticles(
    article.slug,
    locale,
  );
  const isPistonPumpArticle = isPistonPumpArticleSlug(article.slug);
  const isEnglishPistonLinkNetworkArticle =
    locale === "en" && article.secondaryCategory === "plunger-pumps";
  const pistonPumpArticleCopy = getPistonPumpArticleCopy(article.slug, locale);
  const isLocalizedPistonPumpArticle = pistonPumpArticleCopy !== null;
  const isLegacyMotionArticle =
    locale === "zh-CN" &&
    legacyMotionArticles.some((item) => item.slug === article.slug);
  const isDpl30Article =
    article.slug === "dpl30-liquid-diaphragm-pump-selection-guide";
  const isDpl60Article =
    article.slug === dpl60ArticleSlug;
  const isDpgl800Article =
    article.slug === "dpgl800-gas-liquid-diaphragm-pump-selection-guide";
  const isDpl30hArticle =
    article.slug ===
    "dpl30h-high-pressure-liquid-diaphragm-pump-selection-guide";
  const isBrushlessWiringArticle = article.slug === brushlessWiringArticleSlug;
  const isPrecisionPistonPumpArticle =
    locale === "zh-CN" && article.slug === precisionPistonPumpArticleSlug;
  const isPistonPumpAccuracyArticle =
    locale === "zh-CN" && article.slug === pistonPumpAccuracyArticleSlug;
  const isPistonPumpHeadMaterialArticle =
    locale === "zh-CN" && article.slug === pistonPumpHeadMaterialArticleSlug;
  const diaphragmPumpEngineeringArticleSlug =
    isDiaphragmPumpEngineeringArticleSlug(article.slug) ? article.slug : null;
  const isDiaphragmPumpEngineeringArticle =
    diaphragmPumpEngineeringArticleSlug !== null;
  const isDedicatedPumpArticle =
    isDpl30Article || isDpl30hArticle || isDpl60Article || isDpgl800Article;
  const brushlessWiringCopy = isBrushlessWiringArticle
    ? getBrushlessWiringArticleCopy(locale)
    : null;
  const diaphragmPumpEngineeringCopy = diaphragmPumpEngineeringArticleSlug
    ? getDiaphragmPumpEngineeringArticleCopy(
        diaphragmPumpEngineeringArticleSlug,
        locale,
      )
    : null;
  const localePrefix = locale === "zh-CN" ? "" : `/${locale}`;

  const breadcrumbItems = pageData.breadcrumbs.map((item, index) => {
    const isLastItem = index === pageData.breadcrumbs.length - 1;

    if (isLastItem) {
      return {
        ...item,
        href: listHref,
      };
    }

    return item;
  });

  const breadcrumbData = {
    items: breadcrumbItems,
    breadcrumbs: breadcrumbItems,
    breadcrumbItems,
  };

  const adaptedArticle = {
    category: getTechnicalArticleCategoryPath(locale, article),
    title: article.title,
    date: article.date,
    summaryParagraphs: isDpl60Article
      ? [getDpl60ArticleCopy(locale).introduction, article.summary]
      : undefined,
    // DPL30 的 summary 供列表和关联卡片自动读取正文首段；
    // 详情页正文已经从同一首段开始，因此此处不重复显示摘要。
    summary:
      pumpApplicationCopy !== null ||
      isDedicatedPumpArticle ||
      isPrecisionPistonPumpArticle ||
      isPistonPumpAccuracyArticle ||
      isPistonPumpHeadMaterialArticle ||
      isLocalizedPistonPumpArticle
        ? ""
        : article.summary,
    // The new wiring article uses both confirmed photos inside the body. Keep
    // the 2-wire photo for list cards and structured data without repeating it
    // as an oversized detail-page cover.
    coverImage:
      article.slug === precisionPistonPumpArticleSlug ? article.coverImage :
      pumpDiagnosticsCopy !== null ||
      isLegacyMotionArticle ||
      isPistonPumpHeadMaterialArticle ||
      isLocalizedPistonPumpArticle ||
      isBrushlessWiringArticle ||
      isDiaphragmPumpEngineeringArticle
        ? undefined
        : article.coverImage,
    coverAlt: article.coverAlt ?? article.title,
    content: article.content.map((block) => ({
      title: block.title,
      content: block.content,
    })),
  };

  const adaptedPageData = {
    listHref,
    backText: getBackText(locale),
    bottomBanner: pumpApplicationCopy
      ? {
          title: pumpApplicationCopy.cta.title,
          description: pumpApplicationCopy.cta.description,
          actions: [
            {
              label: pumpApplicationCopy.cta.contactLabel,
              href: `${localePrefix}/contact/`,
            },
            {
              label: pumpApplicationCopy.cta.productsLabel,
              href: getLocalizedInternalHref(
                pumpApplicationCopy.cta.productsHref ?? "/products/",
                locale,
              ),
            },
          ],
        }
      : isPistonPumpHeadMaterialArticle
        ? {
            title: pistonPumpHeadMaterialArticleCtaZh.title,
            description: pistonPumpHeadMaterialArticleCtaZh.description,
            actions: [
              {
                label: pistonPumpHeadMaterialArticleCtaZh.contactLabel,
                href: "/contact",
              },
              {
                label: pistonPumpHeadMaterialArticleCtaZh.productsLabel,
                href: pistonPumpHeadMaterialArticleCtaZh.productsHref,
              },
            ],
          }
        : isPistonPumpAccuracyArticle
          ? {
              title: pistonPumpAccuracyArticleCtaZh.title,
              description: pistonPumpAccuracyArticleCtaZh.description,
              actions: [
                {
                  label: pistonPumpAccuracyArticleCtaZh.contactLabel,
                  href: "/contact",
                },
                {
                  label: pistonPumpAccuracyArticleCtaZh.productsLabel,
                  href: pistonPumpAccuracyArticleCtaZh.productsHref,
                },
              ],
            }
          : isPrecisionPistonPumpArticle
            ? {
                title: precisionPistonPumpArticleCtaZh.title,
                description: precisionPistonPumpArticleCtaZh.description,
                actions: [
                  {
                    label: precisionPistonPumpArticleCtaZh.contactLabel,
                    href: "/contact",
                  },
                  {
                    label: precisionPistonPumpArticleCtaZh.productsLabel,
                    href: precisionPistonPumpArticleCtaZh.productsHref,
                  },
                ],
              }
            : pistonPumpArticleCopy
              ? {
                  title: pistonPumpArticleCopy.cta.title,
                  description: pistonPumpArticleCopy.cta.description,
                  actions: [
                    {
                      label: pistonPumpArticleCopy.cta.contactLabel,
                      href: `${localePrefix}/contact`,
                    },
                    {
                      label: pistonPumpArticleCopy.cta.productsLabel,
                      href: getLocalizedInternalHref(
                        "/products/pumps/piston-pump/",
                        locale,
                      ),
                    },
                  ],
                }
              : diaphragmPumpEngineeringCopy
                ? {
                    title: diaphragmPumpEngineeringCopy.cta.title,
                    description: diaphragmPumpEngineeringCopy.cta.description,
                    actions: [
                      {
                        label: diaphragmPumpEngineeringCopy.cta.contactLabel,
                        href: `${localePrefix}/contact`,
                      },
                      {
                        label: diaphragmPumpEngineeringCopy.cta.productsLabel,
                        href: getLocalizedInternalHref(
                          diaphragmPumpEngineeringCopy.cta.productsHref ??
                            "/products/pumps/miniature-diaphragm-pumps/",
                          locale,
                        ),
                      },
                    ],
                  }
                : brushlessWiringCopy
                  ? {
                      title: brushlessWiringCopy.cta.title,
                      description: brushlessWiringCopy.cta.description,
                      actions: [
                        {
                          label: brushlessWiringCopy.cta.contactLabel,
                          href: `${localePrefix}/contact`,
                        },
                        {
                          label: brushlessWiringCopy.cta.productsLabel,
                          href: `${localePrefix}/products`,
                        },
                      ],
                    }
                  : pageData.bottomBanner,
  };

  const articleBody = pumpApplicationCopy ? (
    <EngineeringArticleContent copy={pumpApplicationCopy} locale={locale} />
  ) : isLegacyMotionArticle ? (
    <LegacyMotionControlArticle slug={article.slug} />
  ) : pistonPumpArticleCopy ? (
    <PistonPumpLocalizedArticle copy={pistonPumpArticleCopy} locale={locale} />
  ) : isPistonPumpHeadMaterialArticle ? (
    <PistonPumpHeadMaterialArticle />
  ) : isPistonPumpAccuracyArticle ? (
    <PistonPumpAccuracyArticle />
  ) : isPrecisionPistonPumpArticle ? (
    <PrecisionPistonPumpArticle />
  ) : diaphragmPumpEngineeringArticleSlug ? (
    <DiaphragmPumpEngineeringArticle
      articleSlug={diaphragmPumpEngineeringArticleSlug}
      locale={locale}
    />
  ) : isBrushlessWiringArticle ? (
    <BrushlessDiaphragmPumpWiringArticle locale={locale} />
  ) : article.slug === "cv-kv-correction-for-microfluidics" ? (
    <CvKvMicrofluidicsArticle locale={locale} />
  ) : isDedicatedPumpArticle ? (
    <Dpl30LiquidDiaphragmPumpArticle
      locale={locale}
      articleSeries={
        isDpgl800Article
          ? "dpgl800"
          : isDpl30hArticle
            ? "dpl30h"
            : isDpl60Article
              ? "dpl60"
              : "dpl30"
      }
    />
  ) : null;

  const structuredDataSubject: TechnicalArticleSubject | undefined =
    connectorArticle ? connectorArticle.subject : isBarbedFittingArticle ? getBarbedFittingSubject(locale) : valveArticle ? valveArticle.subject : pipettingBasicsCopy
      ? getPipettingBasicsSubject(locale)
      : meteringPumpAccuracyRepeatabilityCopy
      ? getMeteringPumpAccuracyRepeatabilitySubject(locale)
      : pistonPumpArticleCopy
        ? {
            about: [...pistonPumpArticleCopy.subject.about],
            mentions: [...pistonPumpArticleCopy.subject.mentions],
          }
        : isPistonPumpHeadMaterialArticle
          ? {
              about: [
                "柱塞泵泵头材料",
                "柱塞泵材料选择",
                "接液材料兼容性",
                "PMMA泵头",
                "PEEK泵头",
              ],
              mentions: [
                "PCTG",
                "PMMA",
                "PPS",
                "PVDF",
                "PP",
                "PTFE",
                "PEEK",
                "POM",
                "PSU",
                "Foreach EA-500-PMMA",
                "Foreach EA-500-PEEK",
              ],
            }
          : isPistonPumpAccuracyArticle
            ? {
                about: [
                  "柱塞泵准确性",
                  "柱塞泵重复性",
                  "柱塞泵分辨率",
                  "小体积分液",
                ],
                mentions: [
                  "Foreach EA精密柱塞泵",
                  "Foreach SM微型柱塞泵",
                  "Foreach TM超微型柱塞泵",
                  "最小可靠分液量",
                  "液体处理验证",
                ],
              }
            : isPrecisionPistonPumpArticle
              ? {
                  about: [
                    "精密柱塞泵",
                    "Foreach EA精密柱塞泵",
                    "Foreach SM微型柱塞泵",
                    "Foreach TM超微型柱塞泵",
                  ],
                  mentions: [
                    "柱塞泵工作原理",
                    "容积式分液",
                    "体外诊断",
                    "实验室自动化",
                    "液体处理",
                  ],
                }
              : isDpl30Article
                ? {
                    about: [getDiaphragmSeriesSchemaName("dpl30", locale)],
                    mentions: DPL30_MENTIONED_MODELS,
                  }
                : isDpl30hArticle
                  ? {
                      about: [getDiaphragmSeriesSchemaName("dpl30h", locale)],
                      mentions: dpl30hStandardModels.map((item) => item.model),
                    }
                  : isDpl60Article
                    ? {
                        about: [getDiaphragmSeriesSchemaName("dpl60", locale)],
                        mentions: dpl60StandardModels.map((item) => item.model),
                      }
                    : isDpgl800Article
                      ? {
                          about: [
                            getDiaphragmSeriesSchemaName("dpgl800", locale),
                          ],
                          mentions: dpgl800StandardModels.map(
                            (item) => item.model,
                          ),
                        }
                      : isBrushlessWiringArticle
                        ? {
                            about: (
                              ["dpl30", "dpl60", "dpl30h", "dpgl800"] as const
                            ).map((series) =>
                              getDiaphragmSeriesSchemaName(series, locale),
                            ),
                            mentions: (
                              ["dpl30", "dpl60", "dpl30h", "dpgl800"] as const
                            ).map((series) =>
                              getDiaphragmSeriesSchemaName(series, locale),
                            ),
                          }
                        : article.slug === diaphragmPumpFlowPressureCurveSlug
                          ? {
                              about: (
                                ["dpl30", "dpl60", "dpl30h"] as const
                              ).map((series) =>
                                getDiaphragmSeriesSchemaName(series, locale),
                              ),
                              mentions: [
                                ...ENGINEERING_ARTICLE_TOPIC_LABELS[locale]
                                  .flowPressure,
                              ],
                            }
                          : article.slug ===
                              microDiaphragmPumpContinuousDutyLifeSlug
                            ? {
                                about: (["dpl30", "dpl60"] as const).map(
                                  (series) =>
                                    getDiaphragmSeriesSchemaName(
                                      series,
                                      locale,
                                    ),
                                ),
                                mentions: [
                                  ...ENGINEERING_ARTICLE_TOPIC_LABELS[locale]
                                    .continuousDuty,
                                ],
                              }
                            : article.slug ===
                                brushedVsBrushlessDiaphragmPumpMotorLifeSlug
                              ? {
                                  about: (["dpl30", "dpl60"] as const).map(
                                    (series) =>
                                      getDiaphragmSeriesSchemaName(
                                        series,
                                        locale,
                                      ),
                                  ),
                                  mentions: [
                                    ...ENGINEERING_ARTICLE_TOPIC_LABELS[locale]
                                      .motorLife,
                                  ],
                                }
                              : article.slug ===
                                  lifeScienceInstrumentDpl60SelectionSlug
                                ? {
                                    about: [
                                      getDiaphragmSeriesSchemaName(
                                        "dpl60",
                                        locale,
                                      ),
                                    ],
                                    mentions: [
                                      ...ENGINEERING_ARTICLE_TOPIC_LABELS[
                                        locale
                                      ].lifeScience,
                                    ],
                                  }
                                : undefined;

  const structuredDataFaqItems = connectorArticle
    ? [...connectorArticle.copy.faqItems]
    : isBarbedFittingArticle
    ? [...getBarbedFittingCopy(locale).faqItems]
    : isLuerFittingArticle
    ? [...getLuerFittingCopy(locale).faqItems]
    : isCompressionRingFittingArticle
    ? [...getCompressionRingFittingCopy(locale).faqItems]
    : isFerruleFittingArticle
    ? [...getFerruleFittingCopy(locale).faqItems]
    : isHardTubeFittingsArticle
    ? [...getHardTubeFittingsCopy(locale).faqItems]
    : isFlangedTubingAssembliesArticle
    ? [...getFlangedTubingCopy(locale).faqItems]
    : valveArticle
    ? [...valveArticle.copy.faqItems]
    : programmableSyringeCopy
    ? [...programmableSyringeCopy.faqItems]
    : programmablePipettingCopy
    ? [...programmablePipettingCopy.faqItems]
    : meteringPumpAccuracyRepeatabilityCopy
    ? [...meteringPumpAccuracyRepeatabilityCopy.faqItems]
    : pistonPumpRplStyleCopy
      ? [...pistonPumpRplStyleCopy.faqItems]
      : rplSelectionCopy
        ? getRplSelectionFaqItems(locale)
        : valvelessMeteringPumpOverviewCopy
          ? [...valvelessMeteringPumpOverviewCopy.faqItems]
          : pumpApplicationCopy
            ? [...pumpApplicationCopy.faqItems]
            : pistonPumpArticleCopy?.faq
              ? [...pistonPumpArticleCopy.faq]
              : isPistonPumpHeadMaterialArticle
                ? pistonPumpHeadMaterialArticleFaqZh
                : isPistonPumpAccuracyArticle
                  ? pistonPumpAccuracyArticleFaqZh
                  : isPrecisionPistonPumpArticle
                    ? precisionPistonPumpArticleFaqZh
                    : isDpl30Article
                      ? getDpl30ArticleFaq(locale)
                      : isDpl60Article
                        ? getDpl60ArticleFaq(locale)
                        : isBrushlessWiringArticle
                          ? getBrushlessWiringArticleFaq(locale)
                          : isDiaphragmPumpEngineeringArticle
                            ? getDiaphragmPumpEngineeringArticleFaq(
                                article.slug,
                                locale,
                              )
                            : [];

  const structuredData = buildTechnicalArticleStructuredData(
    pageData,
    article,
    locale,
    structuredDataFaqItems,
    structuredDataSubject,
    connectorArticle !== null || isBarbedFittingArticle || isLuerFittingArticle || isCompressionRingFittingArticle || isFerruleFittingArticle || isHardTubeFittingsArticle || isFlangedTubingAssembliesArticle || valveArticle !== null || pipettingBasicsCopy !== null ||
      programmableSyringeCopy !== null ||
      programmablePipettingCopy !== null ||
      meteringPumpAccuracyRepeatabilityCopy !== null ||
      rplSelectionCopy !== null ||
      valvelessMeteringPumpOverviewCopy !== null ||
      pistonPumpRplStyleCopy !== null ||
      pumpApplicationCopy !== null ||
      isPistonPumpHeadMaterialArticle ||
      isPistonPumpAccuracyArticle ||
      isPrecisionPistonPumpArticle ||
      isPistonPumpArticle ||
      isDedicatedPumpArticle ||
      isBrushlessWiringArticle ||
      isDiaphragmPumpEngineeringArticle
      ? "TechArticle"
      : "Article",
  );

  const sidebarProducts = connectorArticle
    ? connectorArticle.sidebarProducts
    : isBarbedFittingArticle
    ? getBarbedFittingRelatedProducts(locale).products
    : getArticleRelatedProducts(article, locale);
  const relatedProductsSidebar = sidebarProducts.length
    ? <ArticleRelatedProducts products={sidebarProducts} locale={locale}
        title={["what-is-a-bulkhead-barbed-fitting", "female-thread-adapters-selection-guide"].includes(article.slug) ? representativeModelsTitle[locale] : undefined} /> : null;
  const footerResources = getArticleFooterResources(article, locale);

  if (connectorArticle || isBarbedFittingArticle || isLuerFittingArticle || isCompressionRingFittingArticle || isFerruleFittingArticle || isHardTubeFittingsArticle || isFlangedTubingAssembliesArticle) {
    const sourceCopy = connectorArticle ? connectorArticle.copy : isBarbedFittingArticle ? getBarbedFittingCopy(locale) : isLuerFittingArticle ? getLuerFittingCopy(locale) : isCompressionRingFittingArticle ? getCompressionRingFittingCopy(locale) : isFerruleFittingArticle ? getFerruleFittingCopy(locale) : isFlangedTubingAssembliesArticle ? getFlangedTubingCopy(locale) : getHardTubeFittingsCopy(locale);
    const navigation = connectorArticle ? connectorArticle.navigation : isBarbedFittingArticle ? getBarbedFittingNavigation(locale) : isLuerFittingArticle ? getLuerFittingNavigation(locale) : isCompressionRingFittingArticle ? getCompressionRingFittingNavigation(locale) : isFerruleFittingArticle ? getFerruleFittingNavigation(locale) : isFlangedTubingAssembliesArticle ? getFlangedTubingNavigation(locale) : getHardTubeFittingsNavigation(locale);
    const assemblyLinks = isHardTubeFittingsArticle || isFlangedTubingAssembliesArticle || isFerruleFittingArticle || isCompressionRingFittingArticle
      ? getFittingAssemblyLinks(article.slug, getTubingAssemblySelectionContent(locale)) : [];
    const copy = withFittingArticleLinks(sourceCopy, article.slug, locale, navigation, pageData.articles, assemblyLinks);
    return (
      <div className={`newsArticleDetailPage ${rplArticleStyles.pageSurface}`}
        data-locale={locale} data-article-slug={article.slug} lang={locale}>
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <div className="newsArticleBreadcrumbShell"><BreadcrumbComponent {...breadcrumbData} /></div>
        <RplSelectionArticle relatedProducts={relatedProductsSidebar} copy={copy} className={hardTubeFittingsStyles.article}
          date={article.date} locale={locale} listHref={listHref} backText={getBackText(locale)}
          articleId={article.slug} sectionNavigation={navigation} modelLinks={new Map()}
          afterLeadContent={article.slug === tubingAssemblyConfiguratorSlug
            ? <TubingAssemblyArticleConfigurator key={locale} locale={locale} />
            : article.slug === "female-thread-adapters-selection-guide" && locale !== "zh-CN"
              ? <FemaleThreadOverviewVideo locale={locale} /> : undefined}
          faq={{ id: "faq", label: copy.faqTitle, items: copy.faqItems }} />
        <div className={newsArticleStyles.page} data-rpl-article-footer>
          <div className={isFlangedTubingAssembliesArticle || instrumentFluidicsArticle || tubingMaterialArticle ? undefined : hardTubeFittingsStyles.relatedProducts}
            data-flanged-related-products={isFlangedTubingAssembliesArticle || undefined}>
            {isFlangedTubingAssembliesArticle && <p className={hardTubeFittingsStyles.relatedIntro}>{flangedTubingRelatedIntro[locale]}</p>}
            {instrumentFluidicsArticle || tubingMaterialArticle
              ? <>
                  <RelatedProducts locale={locale} products={footerResources.products} />
                  {footerResources.videos.length > 0 && <RelatedResourcesLoader {...footerResources} products={[]} articles={[]} />}
                </>
              : <RelatedResourcesLoader {...footerResources} />}
          </div>
          <NewsArticlePager locale={locale} previousArticle={previousArticle} nextArticle={nextArticle} contentType="article" />
          <section className={newsArticleStyles.supportSection}>
            <ResourceSupportCta title={copy.cta.title} description={copy.cta.description}
              buttonText={copy.cta.contactLabel} href={locale === "zh-CN" ? "/contact/" : `/${locale}/contact/`}
              actions={[
                { label: copy.cta.contactLabel, href: locale === "zh-CN" ? "/contact/" : `/${locale}/contact/` },
                { label: copy.cta.productsLabel, href: copy.cta.productsHref! },
              ]} />
          </section>
        </div>
      </div>
    );
  }

  if (valveArticle) {
    return (
      <div className={`newsArticleDetailPage ${rplArticleStyles.pageSurface}`}
        data-locale={locale} data-article-slug={article.slug} lang={locale}>
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <div className="newsArticleBreadcrumbShell"><BreadcrumbComponent {...breadcrumbData} /></div>
        <RplSelectionArticle relatedProducts={relatedProductsSidebar} copy={valveArticle.copy} className={valveArticleStyles.article}
          date={article.date} locale={locale} listHref={listHref} backText={getBackText(locale)}
          articleId={article.slug} sectionNavigation={valveArticle.navigation} modelLinks={new Map()}
          faq={{ id: "faq", label: valveArticle.copy.faqTitle, items: valveArticle.copy.faqItems }} />
        <div className={newsArticleStyles.page} data-rpl-article-footer>
          {article.slug === "what-is-a-solenoid-valve"
            ? <>
                  <RelatedProducts locale={locale} products={footerResources.products} />
                  {footerResources.videos.length > 0 && <RelatedResourcesLoader {...footerResources} products={[]} articles={[]} />}
                </>
            : <RelatedResourcesLoader {...footerResources} />}
          <NewsArticlePager locale={locale} previousArticle={previousArticle} nextArticle={nextArticle} contentType="article" />
        </div>
      </div>
    );
  }

  if (pipettingBasicsCopy) {
    return (
      <div
        className={`newsArticleDetailPage ${rplArticleStyles.pageSurface}`}
        data-locale={locale}
        data-article-slug={article.slug}
        lang={locale}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <div className="newsArticleBreadcrumbShell">
          <BreadcrumbComponent {...breadcrumbData} />
        </div>
        <RplSelectionArticle relatedProducts={relatedProductsSidebar}
          copy={pipettingBasicsCopy}
          className={pipettingBasicsStyles.article}
          leadContent={<PipettingBasicsLead blocks={pipettingBasicsCopy.leadBlocks} workflows={getPipettingBasicsWorkflows(locale)} />}
          date={article.date}
          locale={locale}
          listHref={listHref}
          backText={getBackText(locale)}
          articleId={article.slug}
          sectionNavigation={getPipettingBasicsNavigation(locale)}
          modelLinks={new Map()}
        />
        <div className={newsArticleStyles.page} data-rpl-article-footer>
          <RelatedResourcesLoader {...footerResources} />
          <NewsArticlePager locale={locale} previousArticle={previousArticle} nextArticle={nextArticle} contentType="article" />
        </div>
      </div>
    );
  }

  if (programmableSyringeCopy) {
    return (
      <div
        className={`newsArticleDetailPage ${rplArticleStyles.pageSurface}`}
        data-locale={locale}
        data-article-slug={article.slug}
        lang={locale}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <div className="newsArticleBreadcrumbShell">
          <BreadcrumbComponent {...breadcrumbData} />
        </div>
        <RplSelectionArticle relatedProducts={relatedProductsSidebar}
          copy={programmableSyringeCopy}
          date={article.date}
          locale={locale}
          listHref={listHref}
          backText={getBackText(locale)}
          articleId={article.slug}
          sectionNavigation={getProgrammableSyringeNavigation(locale)}
          modelLinks={new Map()}
          faq={{ id: "faq", label: programmableSyringeCopy.faqTitle, items: programmableSyringeCopy.faqItems }}
        />
        <div className={newsArticleStyles.page} data-rpl-article-footer>
          <RelatedResourcesLoader {...footerResources} />
          <NewsArticlePager locale={locale} previousArticle={previousArticle} nextArticle={nextArticle} contentType="article" />
        </div>
      </div>
    );
  }

  if (programmablePipettingCopy) {
    return (
      <div
        className={`newsArticleDetailPage ${rplArticleStyles.pageSurface}`}
        data-locale={locale}
        data-article-slug={article.slug}
        lang={locale}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <div className="newsArticleBreadcrumbShell">
          <BreadcrumbComponent {...breadcrumbData} />
        </div>
        <RplSelectionArticle relatedProducts={relatedProductsSidebar}
          copy={programmablePipettingCopy}
          date={article.date}
          locale={locale}
          listHref={listHref}
          backText={getBackText(locale)}
          articleId={article.slug}
          sectionNavigation={getProgrammablePipettingNavigation(locale)}
          modelLinks={new Map()}
          faq={{ id: "faq", label: programmablePipettingCopy.faqTitle, items: programmablePipettingCopy.faqItems }}
        />
        <div className={newsArticleStyles.page} data-rpl-article-footer>
          <RelatedResourcesLoader {...footerResources} />
          <NewsArticlePager locale={locale} previousArticle={previousArticle} nextArticle={nextArticle} contentType="article" />
        </div>
      </div>
    );
  }

  if (meteringPumpAccuracyRepeatabilityCopy) {
    return (
      <div
        className={`newsArticleDetailPage ${rplArticleStyles.pageSurface}`}
        data-locale={locale}
        data-article-slug={article.slug}
        lang={locale}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <div className="newsArticleBreadcrumbShell">
          <BreadcrumbComponent {...breadcrumbData} />
        </div>
        <RplSelectionArticle relatedProducts={relatedProductsSidebar}
          copy={meteringPumpAccuracyRepeatabilityCopy}
          date={article.date}
          locale={locale}
          listHref={listHref}
          backText={getBackText(locale)}
          articleId={article.slug}
          sectionNavigation={getMeteringPumpAccuracyRepeatabilityNavigation(
            locale,
          )}
          faq={{
            id: "faq",
            label: meteringPumpAccuracyRepeatabilityCopy.faqTitle,
            items: meteringPumpAccuracyRepeatabilityCopy.faqItems,
          }}
        />
        <div className={newsArticleStyles.page} data-rpl-article-footer>
          <RelatedResourcesLoader {...footerResources} />
          <NewsArticlePager
            locale={locale}
            previousArticle={previousArticle}
            nextArticle={nextArticle}
            contentType="article"
          />
        </div>
      </div>
    );
  }

  if (rplSelectionCopy) {
    return (
      <div
        className={`newsArticleDetailPage ${rplArticleStyles.pageSurface}`}
        data-locale={locale}
        data-article-slug={article.slug}
        lang={locale}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <div className="newsArticleBreadcrumbShell">
          <BreadcrumbComponent {...breadcrumbData} />
        </div>
        <RplSelectionArticle relatedProducts={relatedProductsSidebar}
          copy={rplSelectionCopy}
          date={article.date}
          locale={locale}
          listHref={listHref}
          backText={getBackText(locale)}
        />
        <div className={newsArticleStyles.page} data-rpl-article-footer>
          <RelatedResourcesLoader {...footerResources} />
          <NewsArticlePager
            locale={locale}
            previousArticle={previousArticle}
            nextArticle={nextArticle}
            contentType="article"
          />
        </div>
      </div>
    );
  }

  if (valvelessMeteringPumpOverviewCopy) {
    return (
      <div
        className={`newsArticleDetailPage ${rplArticleStyles.pageSurface}`}
        data-locale={locale}
        data-article-slug={article.slug}
        lang={locale}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <div className="newsArticleBreadcrumbShell">
          <BreadcrumbComponent {...breadcrumbData} />
        </div>
        <RplSelectionArticle relatedProducts={relatedProductsSidebar}
          copy={valvelessMeteringPumpOverviewCopy}
          date={article.date}
          locale={locale}
          listHref={listHref}
          backText={getBackText(locale)}
          articleId={article.slug}
          sectionNavigation={getValvelessMeteringPumpOverviewNavigation(locale)}
          faq={{
            id: "faq",
            label: valvelessMeteringPumpOverviewCopy.faqTitle,
            items: valvelessMeteringPumpOverviewCopy.faqItems,
          }}
        />
        <div className={newsArticleStyles.page} data-rpl-article-footer>
          <RelatedResourcesLoader {...footerResources} />
          <NewsArticlePager
            locale={locale}
            previousArticle={previousArticle}
            nextArticle={nextArticle}
            contentType="article"
          />
        </div>
      </div>
    );
  }

  if (pistonPumpRplStyleCopy) {
    return (
      <div
        className={`newsArticleDetailPage ${rplArticleStyles.pageSurface}`}
        data-locale={locale}
        data-article-slug={article.slug}
        lang={locale}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <div className="newsArticleBreadcrumbShell">
          <BreadcrumbComponent {...breadcrumbData} />
        </div>
        <RplSelectionArticle relatedProducts={relatedProductsSidebar}
          copy={pistonPumpRplStyleCopy}
          date={article.date}
          locale={locale}
          listHref={listHref}
          backText={getBackText(locale)}
          articleId={article.slug}
          sectionNavigation={getPistonPumpRplStyleNavigation(article.slug)}
          faq={{
            id: "faq",
            label: pistonPumpRplStyleCopy.faqTitle,
            items: pistonPumpRplStyleCopy.faqItems,
          }}
        />
        <div className={newsArticleStyles.page} data-rpl-article-footer>
          <RelatedResourcesLoader {...footerResources} />
          <NewsArticlePager
            locale={locale}
            previousArticle={previousArticle}
            nextArticle={nextArticle}
            contentType="article"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`newsArticleDetailPage ${rplArticleStyles.pageSurface}`}
      data-locale={locale}
      data-article-slug={article.slug}
      lang={locale}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="newsArticleBreadcrumbShell">
        <BreadcrumbComponent {...breadcrumbData} />
      </div>

      <LegacyTechnicalArticleLayout relatedProducts={relatedProductsSidebar}
        coverProducts={isDpl60Article ? sidebarProducts : undefined}
        articleId={article.slug}
        locale={locale}
        article={adaptedArticle}
        pageData={adaptedPageData}
        previousArticle={previousArticle}
        nextArticle={nextArticle}
        afterContent={
          <RelatedResourcesLoader {...footerResources} />
        }
      >
        {articleBody}
        {applicationChildArticles.length > 0 ? (
          <section className={isDpl60Article ? articleBodyStyles.contentBlock : "technicalArticleClusterLinks"}>
            <h2>
              {
                {
                  "zh-CN": "相关应用问题",
                  en: "Related application guides",
                  es: "Guías de aplicación relacionadas",
                  fr: "Guides d’application associés",
                  ko: "관련 적용 가이드",
                  ru: "Руководства по связанным задачам",
                }[locale]
              }
            </h2>
            <ul>
              {applicationChildArticles.map((child) => (
                <li key={child.slug}>
                  <Link
                    href={getLocalizedInternalHref(
                      `/resources/technical-articles/${child.slug}/`,
                      locale,
                    )}
                  >
                    {child.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {isEnglishPistonLinkNetworkArticle ? (
          <section
            className={article.slug === precisionPistonPumpArticleSlug ? undefined : "technicalArticleClusterLinks"}
            data-piston-application-guide-links="true"
          >
            <h2>Related analytical-instrument application guides</h2>
            <ul>
              {PISTON_APPLICATION_GUIDES.map((guide) => (
                <li key={guide.href}>
                  <Link href={guide.href}>{guide.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </LegacyTechnicalArticleLayout>
    </div>
  );
}
