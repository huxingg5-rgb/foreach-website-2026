import { installationHeadings } from "@/data/resources/technical-articles/topics/installation-headings";
import { publishedTranslationBuild } from "@/lib/i18n/published-translations";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PumpGuideBreadcrumb from "./PumpGuideBreadcrumb";
import news from "@/components/resources/news/NewsArticleClient.module.css";
import { getTopicCopy, type TopicLocale } from "@/data/resources/technical-articles/topics/topic-copy";
import { guideLabels } from "@/data/resources/technical-articles/topics/guide-labels";
import { pumpDirectoryCopy } from "@/data/resources/technical-articles/topics/pump-directory-copy";
import { getPumpDirectoryPath, getPumpGuides } from "@/data/resources/technical-articles/topics/guide-paths";
import { languageDraftsEnabled, isDraftLocale } from "@/lib/i18n/draft-languages";
import { SITE_ORIGIN } from "@/lib/seo/site-url";
import { publishedTranslations, guideAlternates } from "./topics/DiaphragmTopic";
import topicStyles from "./topics/DiaphragmTopic.module.css";
import editorial from "./articles/RplSelectionArticle.module.css";
import ArticleBackLink from "./GuideBackLink";
import { PumpGuideCards } from "./ArticleTopicIndex";
import PumpGuideIntroduction from "./PumpGuideIntroduction";
import styles from "./PumpGuideDirectory.module.css";

const translations = [...publishedTranslations, ...(languageDraftsEnabled ? ["de", "it", "hi"] as const : [])];
export type GuideParams = { params: Promise<{ locale: string }> };

export function guideParams() {
  return translations.map(locale => ({ locale }));
}

export async function guideLocale({ params }: GuideParams) {
  const { locale } = await params;
  return translations.find(code => code === locale) ?? notFound();
}

export function guideMetadata(locale: TopicLocale, installation = false): Metadata {
  const labels = guideLabels[locale];
  const title = installation && locale !== "zh-CN" ? installationHeadings[locale].seoTitle : labels.directoryTitle ?? labels.heading + " | FOREACH";
  const description = installation ? labels.summary : labels.directoryDescription ?? labels.overview;
  const canonical = SITE_ORIGIN + getPumpDirectoryPath(locale, installation);
  const draft = isDraftLocale(locale);
  const languages = Object.fromEntries(guideAlternates
    .map(code => [code, SITE_ORIGIN + getPumpDirectoryPath(code, installation)]));
  return {
    title: { absolute: title }, description,
    alternates: { canonical, languages: draft && !publishedTranslationBuild ? undefined : languages },
    robots: draft ? { index: false, follow: true } : undefined,
    openGraph: { title, description, type: "website", url: canonical },
  };
}

export default function PumpGuideDirectory({ locale }: { locale: TopicLocale }) {
  const { ui, index } = getTopicCopy(locale);
  const labels = guideLabels[locale];
  const list = (locale === "zh-CN" ? "" : "/" + locale) + "/resources/technical-articles/";
  const { heading, paragraphs } = pumpDirectoryCopy[locale];
  const schema = {
    "@context": "https://schema.org", "@type": "CollectionPage", name: heading,
    description: labels.directoryDescription ?? labels.overview, inLanguage: locale, url: SITE_ORIGIN + getPumpDirectoryPath(locale),
    hasPart: getPumpGuides(locale, index).map(({ title, href }) => ({
      "@type": "WebPage", name: title, url: SITE_ORIGIN + href,
    })),
  };
  return (
    <div className={editorial.pageSurface} data-locale={locale} lang={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <figure className={topicStyles.banner}>
        <Image
          src="/images/resources/technical-articles/topics/miniature-diaphragm-pumps-banner-2560x720-v3.webp"
          alt={ui.hero}
          width={2560}
          height={720}
          loading="eager"
          unoptimized
        />
        <figcaption className={topicStyles.bannerTitle}>FOREACH <span>{index.short}</span></figcaption>
      </figure>
      <PumpGuideBreadcrumb locale={locale} page="directory" />
      <main className={styles.directory}>
        <ArticleBackLink className={news.backLink} href={list}>&lt; {ui.back}</ArticleBackLink>
        <h1>{heading}</h1>
        <PumpGuideIntroduction key={locale} locale={locale}>
          {paragraphs.map(text => <p key={text}>{text}</p>)}
        </PumpGuideIntroduction>
        <div className={styles.grid}>
          <PumpGuideCards locale={locale} topic={index} />
        </div>
      </main>
    </div>
  );
}
