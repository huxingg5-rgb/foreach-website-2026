import type { Metadata } from "next";
import Image from "next/image";
import PumpGuideBreadcrumb from "../PumpGuideBreadcrumb";
import { getPumpDirectoryPath } from "@/data/resources/technical-articles/topics/guide-paths";
import news from "@/components/resources/news/NewsArticleClient.module.css";
import ArticleBackLink from "@/components/resources/technical-articles/GuideBackLink";
import ArticleInquiryForm from "@/components/resources/technical-articles/ArticleInquiryForm";
import editorial from "@/components/resources/technical-articles/articles/RplSelectionArticle.module.css";
import DiaphragmChapters from "@/components/resources/technical-articles/topics/DiaphragmChapters";
import { PumpIntroduction } from "@/components/resources/technical-articles/topics/TopicElements";
import { TopicContents } from "@/components/resources/technical-articles/topics/TopicNavigation";
import styles from "@/components/resources/technical-articles/topics/DiaphragmTopic.module.css";
import { getTopicPath } from "@/data/resources/technical-articles/topics/diaphragm-pump";
import { getTopicCopy, type TopicLocale } from "@/data/resources/technical-articles/topics/topic-copy";
import { SITE_ORIGIN } from "@/lib/seo/site-url";
import { isDraftLocale } from "@/lib/i18n/draft-languages";

export const publishedTranslations = ["en", "es", "fr", "ko", "ru"] as const;
const ogLocales = {
  "zh-CN": "zh_CN", en: "en_US", es: "es_ES", fr: "fr_FR", ru: "ru_RU",
  ko: "ko_KR", de: "de_DE", it: "it_IT", hi: "hi_IN",
};

export function topicMetadata(locale: TopicLocale): Metadata {
  const { title, description } = getTopicCopy(locale).index;
  const canonical = SITE_ORIGIN + getTopicPath(locale);
  const draft = isDraftLocale(locale);
  const languages = Object.fromEntries(["zh-CN", ...publishedTranslations, "x-default"].map(lang => [
    lang, SITE_ORIGIN + getTopicPath(lang === "x-default" ? "zh-CN" : lang),
  ]));
  return {
    title: { absolute: title }, description,
    alternates: { canonical, languages: draft ? undefined : languages },
    robots: draft ? { index: false, follow: true } : undefined,
    openGraph: { title, description, type: "website", locale: ogLocales[locale], url: canonical },
  };
}

export default function DiaphragmTopic({ locale }: { locale: TopicLocale }) {
  const { index, ui } = getTopicCopy(locale);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: index.title,
    description: index.description,
    inLanguage: locale,
    url: SITE_ORIGIN + getTopicPath(locale),
  };

  return (
    <div className={editorial.pageSurface} data-locale={locale} lang={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <figure className={styles.banner}>
        <Image
          src="/images/resources/technical-articles/topics/miniature-diaphragm-pumps-banner-2560x720-v3.webp"
          alt={ui.hero}
          width={2560}
          height={720}
          loading="eager"
          unoptimized
        />
        <figcaption className={styles.bannerTitle}>FOREACH <span>{index.short}</span></figcaption>
      </figure>
      <PumpGuideBreadcrumb locale={locale} page="selection" />
      <div className={`${news.page} ${editorial.backNav}`}>
        <ArticleBackLink className={news.backLink} href={getPumpDirectoryPath(locale)}>&lt; {ui.back}</ArticleBackLink>
      </div>
      <main className={`${editorial.root} ${styles.topic}`} data-editorial-article>
        <article className={editorial.layout} aria-labelledby="topic-heading" data-has-related-products>
          <header className={`${editorial.header} ${styles.introHeader}`} data-article-header>
            <h1 id="topic-heading">{index.title}</h1>
            <div className={`${editorial.meta} ${editorial.metaWithoutShare}`} aria-hidden="true">
              <span className={editorial.rule} />
            </div>
            <PumpIntroduction locale={locale} />
          </header>
          <aside className={editorial.sidebar} data-article-sidebar><TopicContents label={ui.toc} chapters={index.contents} /></aside>
          <div className={`${editorial.body} ${styles.body}`} data-article-body>
            <DiaphragmChapters locale={locale} />
          </div>
          <ArticleInquiryForm locale={locale} articleTitle={index.title} productType={ui.pump} />
        </article>
      </main>
    </div>
  );
}
