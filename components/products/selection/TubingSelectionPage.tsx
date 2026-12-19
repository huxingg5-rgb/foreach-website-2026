import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductSelectionClient from "./ProductSelectionClient";
import ProductPageSkeleton from "@/components/common/ProductPageSkeleton";
import { getTubingSeriesMetadata } from "@/data/products/tubing/metadata";
import { isTubingMaterial } from "@/data/products/selection/tubing-selection-routes";
import "@/app/products/products.css";

export function getTubingSelectionMetadata(material: string, locale: string): Metadata {
  if (!isTubingMaterial(material)) notFound();
  return getTubingSeriesMetadata(locale, material) ?? notFound();
}

export default function TubingSelectionPage({ material, locale }: { material: string; locale: "zh" | "en" | "es" | "fr" | "ko" | "ru" }) {
  if (!isTubingMaterial(material)) notFound();
  return (
    <Suspense fallback={<ProductPageSkeleton variant="selection" />}>
      <ProductSelectionClient key={`${locale}:${material}`} locale={locale} initialCategoryId="tubing" initialProductTypeId={material} />
    </Suspense>
  );
}
