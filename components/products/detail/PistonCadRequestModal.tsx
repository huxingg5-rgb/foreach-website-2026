"use client";

import type { CadDrawingType } from "@/data/products/detail/drawing-requirements";
import CadRequestModal from "./CadRequestModal";
import { getPistonRequestConfigurations } from "@/data/products/detail/piston-request-configurations";
import type { SavedEaPumpConfiguration } from "@/data/products/configurator/ea-pump-inquiry-configurations";
import type { ProductDetailResourceCopyLocale, ProductDetailResourceLocale } from "@/data/products/detail/product-detail-resources";

type Props = {
  locale: ProductDetailResourceLocale; copyLocale?: ProductDetailResourceCopyLocale; productSlug: string;
  savedConfigurations: SavedEaPumpConfiguration[]; initialConfigurationId: string | null; onDrawingTypesChange?: (id: string, value: CadDrawingType[]) => void; onClose: () => void;
};
export default function PistonCadRequestModal({ locale, copyLocale = locale, productSlug, savedConfigurations, initialConfigurationId, onDrawingTypesChange, onClose }: Props) {
  const { series, configurations, reference } = getPistonRequestConfigurations(productSlug, savedConfigurations, copyLocale);
  return <CadRequestModal locale={copyLocale} productName={series} productSeries={series}
    productModel={reference.model} referenceConfiguration={reference}
    configurations={configurations} initialConfigurationId={initialConfigurationId} onDrawingTypesChange={onDrawingTypesChange} onClose={onClose} />;
}
