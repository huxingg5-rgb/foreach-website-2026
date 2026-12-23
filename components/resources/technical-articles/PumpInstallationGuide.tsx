import news from "@/components/resources/news/NewsArticleClient.module.css";
import { getTopicPath } from "@/data/resources/technical-articles/topics/diaphragm-pump";
import { guideLabels } from "@/data/resources/technical-articles/topics/guide-labels";
import { getPumpDirectoryPath } from "@/data/resources/technical-articles/topics/guide-paths";
import { getTopicCopy, type TopicLocale } from "@/data/resources/technical-articles/topics/topic-copy";
import ArticleBackLink from "./GuideBackLink";
import ArticleInquiryForm from "./ArticleInquiryForm";
import PumpGuideBreadcrumb from "./PumpGuideBreadcrumb";
import { ArticleLink, Chapter, RelatedVideos } from "./topics/TopicElements";
import { TopicContents } from "./topics/TopicNavigation";
import editorial from "./articles/RplSelectionArticle.module.css";
import styles from "./topics/DiaphragmTopic.module.css";
import directory from "./PumpGuideDirectory.module.css";

// Reuse the reviewed passages. Only the link destinations and section order belong to this directory.
function passage(locale: TopicLocale, text: string, slug?: string) {
  return text.split(/(<strong>.*?<\/strong>|<a>.*?<\/a>)/g).map((part, i) => {
    if (part.startsWith("<strong>")) return <strong key={i}>{part.slice(8, -9)}</strong>;
    if (!part.startsWith("<a>")) return part;
    const label = part.slice(3, -4);
    return slug ? <ArticleLink key={i} locale={locale} slug={slug}>{label}</ArticleLink>
      : <a key={i} href={getTopicPath(locale) + "#models"}>{label}</a>;
  });
}

export default function PumpInstallationGuide({ locale }: { locale: TopicLocale }) {
  const { ui, body: t } = getTopicCopy(locale);
  const { installation, steps, summary } = guideLabels[locale];
  return (
    <div className={directory.surface + " " + editorial.pageSurface} lang={locale} data-locale={locale}>
      <PumpGuideBreadcrumb locale={locale} page="installation" />
      <div className={news.page + " " + editorial.backNav}>
        <ArticleBackLink className={news.backLink} href={getPumpDirectoryPath(locale)}>&lt; {ui.back}</ArticleBackLink>
      </div>
      <main className={editorial.root + " " + styles.topic} data-editorial-article>
        <article className={editorial.layout} aria-labelledby="installation-heading" data-has-related-products>
          <header className={editorial.header + " " + styles.introHeader} data-article-header>
            <h1 id="installation-heading">{installation}</h1>
            <div className={editorial.meta + " " + editorial.metaWithoutShare} aria-hidden="true">
              <span className={editorial.rule} />
            </div>
            <div><p>{summary}</p></div>
          </header>
          <aside className={editorial.sidebar} data-article-sidebar>
            <TopicContents label={ui.toc} chapters={steps} />
          </aside>
          <div className={editorial.body + " " + styles.body} data-article-body>
            <Chapter locale={locale} n={1} title={steps[0]} readings={[]}>
              <p>{passage(locale, t.s7_1_1)}</p>
            </Chapter>
            <Chapter locale={locale} n={2} title={steps[1]} readings={["miniature-diaphragm-pump-noise-vibration-reduction"]}>
              <p>{t.s5_1_1}</p>
            </Chapter>
            <Chapter locale={locale} n={3} title={steps[2]} readings={locale === "zh-CN" ? ["dpl30h-hard-tube-installation"] : []}>
              <p>{passage(locale, t.s5_2_1, "tube-inner-diameter-affects-diaphragm-pump-flow")}</p>
              <p>{passage(locale, t.s5_2_2, "dpl30h-high-pressure-liquid-diaphragm-pump-selection-guide")}</p>
              <RelatedVideos locale={locale} id="installation-videos" />
            </Chapter>
            <Chapter locale={locale} n={4} title={steps[3]} readings={["brushless-diaphragm-pump-2-wire-vs-5-wire"]}>
              <p>{t.s5_3_1}</p>
              <p>{t.s5_3_2}</p>
              <RelatedVideos locale={locale} id="control-videos" />
            </Chapter>
            <Chapter locale={locale} n={5} title={steps[4]} readings={[]}>
              <p>{passage(locale, t.s3_4_1, "self-priming-miniature-liquid-diaphragm-pump-selection")}</p>
              <p>{passage(locale, t.s3_4_4)}</p>
            </Chapter>
            <Chapter locale={locale} n={6} title={steps[5]} readings={["300-ml-min-micro-liquid-diaphragm-pump-motor-runs-no-flow"]}>
              <ul>
                <li>{passage(locale, t.s6_1_2)}</li>
                <li>{passage(locale, t.s6_1_3, "diaphragm-pump-flow-drop-reservoir-venting")}</li>
                <li>{passage(locale, t.s6_1_4)}</li>
              </ul>
            </Chapter>
          </div>
          <ArticleInquiryForm locale={locale} articleTitle={installation} productType={ui.pump} />
        </article>
      </main>
    </div>
  );
}
