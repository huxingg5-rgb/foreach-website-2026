import Image from "next/image";
import Link from "next/link";
import ArticleBackLink from "../ArticleBackLink";
import { formatNewsDate } from "@/data/resources/news/news-date";
import type { ComponentProps, ReactNode } from "react";
import ResourceSupportCta from "@/components/resources/ResourceSupportCta";
import { NewsArticlePager } from "@/components/resources/news/NewsArticleClient";
import newsStyles from "@/components/resources/news/NewsArticleClient.module.css";
import type { TechnicalArticleLocale } from "@/data/resources/technical-articles/technical-articles.types";
import { articleCoverProducts } from "@/data/resources/technical-articles/article-cover-products";
import type { ArticleRelatedProduct } from "@/services/resources/technical-articles/getArticleRelatedProducts";
import LegacyTechnicalArticleContents from "./LegacyTechnicalArticleContents";
import editorial from "./RplSelectionArticle.module.css";
import styles from "./TechnicalArticleBody.module.css";

type PagerItem = ComponentProps<typeof NewsArticlePager>["previousArticle"];

const coverProductLinkText = {
  "zh-CN": "点击查看该产品详情",
  en: "View product details",
  es: "Ver detalles del producto",
  fr: "Voir la fiche produit",
  ko: "제품 상세 보기",
  ru: "Подробнее о продукте",
  de: "Produktdetails ansehen",
  it: "Vedi dettagli del prodotto",
  hi: "उत्पाद का विवरण देखें",
};

/** Keep the original body and footer data; only replace the legacy news layout. */
export default function LegacyTechnicalArticleLayout({
  articleId, locale, article, pageData, previousArticle, nextArticle, showPager = true, children, afterContent, relatedProducts, inquiryForm, coverProducts,
}: {
  articleId: string;
  locale: TechnicalArticleLocale | "de" | "it" | "hi";
  article: { title: string; date: string; summary?: string; summaryParagraphs?: readonly string[]; coverImage?: string; coverAlt?: string };
  pageData: {
    listHref: string;
    backText: string;
    bottomBanner: { title: string; description: string; actions?: { label: string; href: string }[] };
  };
  previousArticle?: PagerItem;
  nextArticle?: PagerItem;
  showPager?: boolean;
  children: ReactNode;
  afterContent?: ReactNode;
  relatedProducts?: ReactNode;
  inquiryForm?: ReactNode;
  coverProducts?: readonly ArticleRelatedProduct[];
}) {
  const primary = pageData.bottomBanner.actions?.[0];
  const title = <h1>{article.title}</h1>;
  const fallbackContact = { "zh-CN": "联系我们", en: "Contact Us", es: "Contactar", fr: "Nous contacter", ko: "문의하기", ru: "Связаться", de: "Kontakt aufnehmen", it: "Contattaci", hi: "हमसे संपर्क करें" }[locale];
  return <>
    <div className={`${newsStyles.page} ${editorial.backNav}`}>
      <ArticleBackLink className={newsStyles.backLink} href={pageData.listHref}>{`< ${pageData.backText}`}</ArticleBackLink>
    </div>
    <main className={`${editorial.root} ${styles.root}`} id={`${articleId}-article`} data-editorial-article data-legacy-editorial>
      <article className={editorial.layout} data-has-related-products={relatedProducts || inquiryForm ? true : undefined}>
        <header className={editorial.header} data-article-header>
          {locale === "zh-CN" && articleId === "dpl60-liquid-diaphragm-pump-selection-guide"
            ? <div className={styles.coverTitle}>{title}</div>
            : title}
          <time className={editorial.date} dateTime={article.date}>{formatNewsDate(article.date, locale)}</time>
          <div className={`${editorial.meta} ${editorial.metaWithoutShare}`} aria-hidden="true"><span className={editorial.rule} /></div>
          <div className={editorial.intro}>
            {article.summaryParagraphs
              ? article.summaryParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)
              : article.summary ? <p>{article.summary}</p> : null}
            {coverProducts?.length ? (
              <figure className={styles.coverProducts}>
                {coverProducts.map(product => {
                  const info = articleCoverProducts[product.id];
                  const caption = info?.captions[locale];
                  return (
                    <Link key={product.id} href={product.href}>
                      <Image src={product.imageSrc} alt={product.imageAlt || product.title}
                        width={1500} height={1500} priority sizes="(max-width: 640px) 46vw, 300px" />
                      <strong className={styles.coverProductName}>
                        {info && caption ? <><span>{info.model}</span> {caption.name}</> : product.title}
                      </strong>
                      <span className={styles.coverProductDetail}>{caption?.detail}</span>
                      <span className={styles.coverProductLink}>{coverProductLinkText[locale]}</span>
                    </Link>
                  );
                })}
              </figure>
            ) : article.coverImage ? <figure className={`${newsStyles.cover} ${styles.cover}`}>
              <Image src={article.coverImage} alt={article.coverAlt ?? article.title} fill priority sizes="(max-width: 900px) 100vw, 800px" />
            </figure> : null}
          </div>
        </header>
        <aside className={editorial.sidebar} data-article-sidebar>
          <LegacyTechnicalArticleContents articleId={articleId} locale={locale} responsive={Boolean(inquiryForm)} />
        </aside>
        <div className={`${editorial.body} ${styles.body}`} data-article-body>{children}</div>
        {inquiryForm ?? relatedProducts}
      </article>
    </main>
    <div className={newsStyles.page} data-legacy-article-footer>
      {afterContent}
      {showPager && <NewsArticlePager locale={locale} previousArticle={previousArticle} nextArticle={nextArticle} contentType="article" />}
      <section className={newsStyles.supportSection}>
        <ResourceSupportCta title={pageData.bottomBanner.title} description={pageData.bottomBanner.description}
          actions={pageData.bottomBanner.actions ?? []} buttonText={primary?.label ?? fallbackContact}
          href={primary?.href ?? `${locale === "zh-CN" ? "" : `/${locale}`}/contact`} />
      </section>
    </div>
  </>;
}
