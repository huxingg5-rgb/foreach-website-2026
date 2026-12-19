"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";
import { getProductDetailResourceCopy, type ProductDetailResourceCopyLocale } from "@/data/products/detail/product-detail-resources";
import ConfiguratorButton from "@/components/products/configurator/ConfiguratorButton";
import styles from "./ProductDetailActions.module.css";

export function ProductCadRequestButton({ locale, onClick, expanded, compact = false }: {
  locale: ProductDetailResourceCopyLocale;
  onClick: () => void;
  expanded?: boolean;
  compact?: boolean;
}) {
  const Button = compact ? ConfiguratorButton : ProductDetailActionButton;
  return <Button data-request-action="cad" aria-haspopup="dialog" aria-expanded={expanded} onClick={onClick}>
    {getProductDetailResourceCopy(locale).requestCad}
  </Button>;
}

/** Shared EA-style resource actions for every product detail template. */
export function ProductDetailActions({ children }: { children: ReactNode }) {
  return <div className={styles.actions} data-product-action-grid="true">{children}</div>;
}

export function ProductDetailActionButton({ className, ...props }: ComponentPropsWithRef<"button">) {
  return (
    <ConfiguratorButton
      {...props}
      className={[styles.actionButton, className].filter(Boolean).join(" ")}
      data-product-detail-action="true"
    />
  );
}
