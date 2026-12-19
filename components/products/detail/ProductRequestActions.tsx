"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import type { QuoteQuantityUnit } from "@/data/contact-cooperation/quick-quote";
import { resolveRequestConfiguration, type CadDrawingType, type ProductRequestSelection } from "@/data/products/detail/cad-request";
import type { ProductDatasheet, ProductDetailResourceCopyLocale } from "@/data/products/detail/product-detail-resources";
import { ProductDetailActions, ProductCadRequestButton } from "./ProductDetailActions";
import ProductResourceDownloads from "./ProductResourceDownloads";
import ProductQuickQuoteButton from "./ProductQuickQuoteButton";

const CadRequestModal = dynamic(() => import("./CadRequestModal"), { ssr: false });

type Props = {
  locale: ProductDetailResourceCopyLocale;
  productId: string;
  productType: string;
  productName?: string;
  productSeries?: string;
  selection: ProductRequestSelection;
  quantityUnit?: QuoteQuantityUnit;
  datasheet?: ProductDatasheet | null;
  includeChinese?: boolean;
  buttonLabels?: { download: string; quote: string };
  cad?: {
    id: string | null;
    onChange: (id: string | null) => void;
    onDrawingTypesChange?: (id: string, types: CadDrawingType[]) => void;
  };
  children?: ReactNode;
};

/** Each configurator supplies its own valid models. Both dialogs use the same selection. */
export default function ProductRequestActions({
  locale, productId, productType, productName, productSeries, selection, quantityUnit,
  datasheet, includeChinese, buttonLabels, cad, children,
}: Props) {
  return <>
    <ProductDetailActions>
      {cad && <ProductCadRequestButton locale={locale} expanded={cad.id !== null}
        onClick={() => cad.onChange(resolveRequestConfiguration(selection).id)} />}
      {locale !== "zh" && <ProductResourceDownloads buttonLabel={buttonLabels?.download} datasheet={datasheet ?? null} locale={locale} includeChinese={includeChinese} />}
      <ProductQuickQuoteButton buttonLabel={buttonLabels?.quote} key={locale + ":" + productId} locale={locale} productId={productId}
        productType={productType} productSeries={productSeries} selection={selection} quantityUnit={quantityUnit} />
      {children}
    </ProductDetailActions>
    {cad && cad.id !== null && <CadRequestModal
      locale={locale} productName={productName || productType} productType={productType}
      productSeries={productSeries || ""} productModel={selection.reference.model}
      configurations={selection.configurations} referenceConfiguration={selection.reference}
      initialConfigurationId={cad.id} onDrawingTypesChange={cad.onDrawingTypesChange} onClose={() => cad.onChange(null)}
    />}
  </>;
}
