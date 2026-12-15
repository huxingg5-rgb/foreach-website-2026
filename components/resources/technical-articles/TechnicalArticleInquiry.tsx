import { commonHoseBarbSlug } from "@/data/resources/technical-articles/technical-article-availability";
import { getHoseBarbInquiry } from "@/data/resources/technical-articles/common-hose-barb-locales";
import type { ArticleInquiryLocale } from "@/data/resources/technical-articles/article-inquiry-copy";
import type {
  ClassifiedTechnicalArticleItem,
  TechnicalArticleTaxonomyPrimary,
} from "@/data/resources/technical-articles/technical-articles.types";
import ArticleInquiryForm from "./ArticleInquiryForm";

type Props = {
  article: ClassifiedTechnicalArticleItem;
  pageData: {
    locale: ArticleInquiryLocale;
    taxonomy: TechnicalArticleTaxonomyPrimary[];
  };
};

/** Resolve product context here so only the form's display and attribution fields reach the client. */
export default function TechnicalArticleInquiry({ article, pageData }: Props) {
  const { locale, taxonomy } = pageData;
  const hoseBarb = article.slug === commonHoseBarbSlug ? getHoseBarbInquiry(locale) : undefined;
  const productType = article.primaryCategory === "applications-solutions" || article.primaryCategory === "general-fluidics"
    ? undefined
    : taxonomy.find(group => group.key === article.primaryCategory)
        ?.children.find(child => child.key === article.secondaryCategory)?.label;

  return (
    <ArticleInquiryForm
      key={`${locale}/${article.slug}`}
      locale={locale}
      articleTitle={article.title}
      productType={productType}
      productName={hoseBarb?.productName}
      messagePlaceholder={hoseBarb?.messagePlaceholder}
    />
  );
}
