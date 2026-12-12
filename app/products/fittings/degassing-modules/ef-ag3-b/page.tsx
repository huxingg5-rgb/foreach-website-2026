import type { Metadata } from "next";
import { getDegassingModuleLanguageAlternates } from "@/data/products/detail/degassing-module-locales";
import ProductDetailClient from "@/components/products/detail/ProductDetailClient";
import { localizeFittingCatalogueCardZh } from "@/data/products/selection/fitting-catalogue-card-copy.zh";
import { getFittingDetailHeroCopy } from "@/data/products/selection/fitting-detail-hero-copy";
import FittingRelatedResources from "@/components/products/detail/FittingRelatedResources";
import { DegassingModuleSelection, DegassingModuleDelivery } from "@/components/products/detail/DegassingModuleContent";
import { degassingModuleZh as product } from "@/data/products/detail/degassing-module.zh";
import type { ProductDetailPageData } from "@/data/products/detail/product-detail.types";
import { buildProductSocialMetadata } from "@/lib/seo/product-social-metadata";
import { getFittingSelectionRootBreadcrumbs } from "@/lib/seo/fitting-breadcrumbs";

import "../../../products.css";

const [mainImage, ...additionalImages] = product.gallery;
const catalogueCard = localizeFittingCatalogueCardZh(product.typeId, {
  name: product.name,
  description: product.typeDescription,
});

export const metadata: Metadata = {
  title: { absolute: `${product.title} | 恒永达` },
  description: product.description,
  ...buildProductSocialMetadata({
    data: { mainImage: mainImage.src, mainImageAlt: mainImage.alt },
    title: product.title,
    description: product.description,
    canonicalUrl: product.href,
  }),
  alternates: { canonical: product.href, languages: getDegassingModuleLanguageAlternates() },
};

const detail: ProductDetailPageData & {
  productTypeId: string;
  productTypeName: string;
  detailHref: string;
  imageCard: string;
  h1Title: string;
  description: string;
  mainImageAlt: string;
  drawing2dUrl: string;
} = {
  category: "fittings",
  productTypeId: product.typeId,
  productTypeName: product.name,
  detailHref: product.href,
  imageCard: product.cardImage.src,
  slug: product.slug,
  model: product.model,
  h1Title: product.heading,
  name: product.name,
  description: product.introduction,
  advantages: [],
  commonApplications: [],
  mainImage: mainImage.src,
  mainImageAlt: mainImage.alt,
  additionalImages: additionalImages.map(photo => photo.src),
  additionalImageAlts: additionalImages.map(photo => photo.alt),
  showConfigurator: false,
  showDatasheetRequest: false,
  showDrawingRequest: false,
  show3DRequest: false,
  cadRequestAvailable: true,
  drawing2dUrl: product.drawing2dUrl,
  specSeriesKey: product.slug,
  breadcrumbs: [
    ...getFittingSelectionRootBreadcrumbs("zh"),
    { label: product.name, href: product.selectionListHref },
    { label: product.model },
  ],
  specs: [
    { label: "型号", value: product.model },
    { label: "产品类型", value: product.name },
    ...product.specificationGroups.flatMap(group =>
      group.rows.map(([label, value]) => ({ label, value })),
    ),
  ],
};

export default function DegassingModulePage() {
  return (
    <ProductDetailClient
      data={detail}
      headingOverride={catalogueCard.name}
      standaloneDetail={{ introductionParagraphs: getFittingDetailHeroCopy("accessory:ef-ag3-b", "zh-CN") }}
      customerCategoryMode="fitting-zh"
      afterContent={<FittingRelatedResources productTypeId="degassing-modules" model={product.model} locale="zh-CN" />}
      customerCategoryContent={{
        selection: <DegassingModuleSelection locale="zh-CN" key="selection" />,
        delivery: <DegassingModuleDelivery key="delivery" locale="zh-CN" />,
      }}
    />
  );
}
