import SitePageShell from "@/components/layout/SitePageShell";
import ProductSelectionStructuredData from "@/components/products/selection/ProductSelectionStructuredData";
import { getQuickConnectCategoryPairing } from "@/data/products/configurator/quick-connect-category-pairing";
import { getQuickConnectSupplementaryImageAlt, quickConnectSupplementaryImage } from "@/data/products/detail/quick-connect-gallery";
import type { QuickConnectCategory } from "@/data/products/selection/quick-connect-collections.zh";
import FittingDeliveryZh from "./FittingDeliveryZh";
import QuickConnectCategoryProductView from "./QuickConnectCategoryProductView";
import QuickConnectRelatedArticles from "./QuickConnectRelatedArticles";
import { getQuickConnectCategorySpecifications, getQuickConnectSelectionGuideSections } from "./QuickConnectSelectionGuide";

type Props = {
  category: QuickConnectCategory;
  locale: "zh-CN" | "en";
  title: string;
  paragraphs: readonly string[];
  introductionLocale?: string;
  cover?: { src: string; alt: string };
  breadcrumbs: { label: string; href?: string }[];
};

export default function QuickConnectCategoryDetail({ category, locale, title, paragraphs, introductionLocale, cover, breadcrumbs }: Props) {
  const language = locale === "en" ? "en" : "zh";
  const images = [
    ...(cover ? [cover] : []),
    { src: quickConnectSupplementaryImage, alt: getQuickConnectSupplementaryImageAlt(language) },
  ];

  return (
    <>
      <ProductSelectionStructuredData locale={introductionLocale ?? language} usePublicPath={Boolean(introductionLocale)} name={title} breadcrumbs={breadcrumbs} />
      <SitePageShell breadcrumbItems={breadcrumbs} breadcrumbAriaLabel={language === "zh" ? "面包屑导航" : "Breadcrumb"}>
        <QuickConnectCategoryProductView
          key={category}
          title={title}
          paragraphs={paragraphs}
          introductionLocale={introductionLocale}
          locale={locale}
          pairing={getQuickConnectCategoryPairing(category, locale)}
          images={images}
          specifications={getQuickConnectCategorySpecifications(category, locale)}
          selectionContent={getQuickConnectSelectionGuideSections(category, locale)}
          deliveryContent={<FittingDeliveryZh locale={language} />}
          afterContent={<QuickConnectRelatedArticles locale={locale} />}
        />
      </SitePageShell>
    </>
  );
}
