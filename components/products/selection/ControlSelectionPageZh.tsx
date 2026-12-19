import { Suspense } from "react";
import type { Metadata } from "next";
import { getControlSelectionMetadata } from "@/lib/seo/control-selection-metadata";
import ProductPageSkeleton from "@/components/common/ProductPageSkeleton";
import ProductSelectionClient from "./ProductSelectionClient";
import { controlIntrosZh, controlOverviewHeadingZh, controlOverviewParagraphsZh } from "@/data/products/selection/control-selection.zh";
import "@/app/products/products.css";

export function getControlSelectionMetadataZh(productTypeId?: string): Metadata {
  const intro = productTypeId ? controlIntrosZh[productTypeId] : undefined;
  return getControlSelectionMetadata(
    "zh", productTypeId, (intro?.title || controlOverviewHeadingZh) + " | 恒永达",
    (intro?.paragraphs || controlOverviewParagraphsZh)[0],
  );
}

export default function ControlSelectionPageZh({ productTypeId }: { productTypeId?: string }) {
  return <Suspense fallback={<ProductPageSkeleton variant="selection" />}>
    <ProductSelectionClient locale="zh" initialCategoryId="control" initialProductTypeId={productTypeId} />
  </Suspense>;
}
