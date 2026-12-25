import { InstallationChapters, InstallationIntro } from "./topics/InstallationGuideIntl";
import news from "@/components/resources/news/NewsArticleClient.module.css";
import { installationHeadings } from "@/data/resources/technical-articles/topics/installation-headings";
import { getPumpDirectoryPath } from "@/data/resources/technical-articles/topics/guide-paths";
import { getTopicCopy, type TopicLocale } from "@/data/resources/technical-articles/topics/topic-copy";
import ArticleBackLink from "./GuideBackLink";
import ArticleInquiryForm from "./ArticleInquiryForm";
import PumpGuideBreadcrumb from "./PumpGuideBreadcrumb";
import { PumpGuideBanner } from "./topics/TopicElements";
import { TopicContents } from "./topics/TopicNavigation";
import editorial from "./articles/RplSelectionArticle.module.css";
import styles from "./topics/DiaphragmTopic.module.css";

export default function PumpInstallationGuide({ locale }: { locale: Exclude<TopicLocale, "zh-CN"> }) {
  const { ui } = getTopicCopy(locale);
  const { h1, toc } = installationHeadings[locale];
  return (
    <div className={editorial.pageSurface} lang={locale} data-locale={locale}>
      <PumpGuideBanner locale={locale} />
      <PumpGuideBreadcrumb locale={locale} page="installation" />
      <div className={news.page + " " + editorial.backNav}>
        <ArticleBackLink className={news.backLink} href={getPumpDirectoryPath(locale)}>&lt; {ui.back}</ArticleBackLink>
      </div>
      <main className={editorial.root + " " + styles.topic} data-editorial-article>
        <article className={editorial.layout} aria-labelledby="installation-heading" data-has-related-products>
          <header className={editorial.header + " " + styles.introHeader} data-article-header>
            <h1 id="installation-heading">{h1}</h1>
            <div className={editorial.meta + " " + editorial.metaWithoutShare} aria-hidden="true">
              <span className={editorial.rule} />
            </div>
            <div><InstallationIntro locale={locale} /></div>
          </header>
          <aside className={editorial.sidebar} data-article-sidebar>
            <TopicContents label={ui.toc} chapters={toc} />
          </aside>
          <div className={editorial.body + " " + styles.body} data-article-body>
            <InstallationChapters locale={locale} />
          </div>
          <ArticleInquiryForm locale={locale} articleTitle={h1} productType={ui.pump} />
        </article>
      </main>
    </div>
  );
}
