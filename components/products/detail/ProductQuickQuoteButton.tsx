"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { trackBeginInquiry } from "@/lib/analytics/track-event";
import type { ProductDetailResourceCopyLocale } from "@/data/products/detail/product-detail-resources";
import { getQuickQuoteCopy, type QuoteQuantityUnit } from "@/data/contact-cooperation/quick-quote";
import { resolveRequestConfiguration, type ProductRequestSelection } from "@/data/products/detail/cad-request";
import { ProductDetailActionButton } from "./ProductDetailActions";
import styles from "./ProductDetailActions.module.css";

const GeneralContactInquiryModal = dynamic(() => import("@/components/contact/GeneralContactInquiryModal"), { ssr: false });

type Props = {
  locale: ProductDetailResourceCopyLocale;
  productType: string;
  productId: string;
  productSeries?: string;
  selection: ProductRequestSelection;
  quantityUnit?: QuoteQuantityUnit;
  buttonLabel?: string;
};

export default function ProductQuickQuoteButton({ locale: language, productType, productId, productSeries, selection, quantityUnit, buttonLabel }: Props) {
  const [session, setSession] = useState<"open" | "draft" | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const locale = language === "zh" ? "zh-CN" : language;
  const configuration = resolveRequestConfiguration({ ...selection, activeId: session ? selectedId : selection.activeId });
  const quote = getQuickQuoteCopy(locale, configuration.model, configuration.productType || productType, quantityUnit);
  const sourceSection = "product_quick_quote";

  return <>
    <ProductDetailActionButton
      className={styles.quickQuote}
      data-request-action="quote"
      title={buttonLabel ? quote.title : undefined}
      aria-haspopup="dialog"
      aria-expanded={session === "open"}
      onClick={() => {
        if (!session) trackBeginInquiry({
          formId: "contact_inquiry_form", formType: "general_inquiry", sourceSection, productId, locale,
        });
        setSelectedId(selection.activeId);
        setSession("open");
      }}
    >
      {buttonLabel ?? quote.title}
    </ProductDetailActionButton>
    {session && <GeneralContactInquiryModal
      locale={locale}
      quickQuote={{ ...quote, configuration: { ...configuration, productSeries: configuration.productSeries || productSeries },
        configurations: selection.configurations, locale: language, onSelect: setSelectedId }}
      analyticsSourceSection={sourceSection}
      isOpen={session === "open"}
      onClose={() => setSession("draft")}
      onComplete={() => setSession(null)}
    />}
  </>;
}
