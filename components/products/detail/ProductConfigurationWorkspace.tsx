"use client";

import { type CadDrawingType } from "@/data/products/detail/drawing-requirements";
import type { ProductConfiguratorConfig, ProductConfiguratorVariant } from "@/components/products/configurator/product-variant-configurator.types";
import { getSelectionWorkspaceCopy, getSelectionWorkspacePresentation } from "@/data/products/detail/selection-workspace-copy";
import type { ProductDetailResourceCopyLocale } from "@/data/products/detail/product-detail-resources";
import { variantCadConfiguration } from "@/data/products/detail/cad-request";
import DetailSelectionWorkspace from "./DetailSelectionWorkspace";

type Props = {
  locale: ProductDetailResourceCopyLocale; drawingTypes?: Record<string, CadDrawingType[]>; config: ProductConfiguratorConfig; savedIds: string[]; activeId: string | null;
  onRequestCad?: (id: string) => void;
  onSelect: (id: string) => void; onNew: () => void; onEdit: (variant: ProductConfiguratorVariant) => void;
  onDelete: (id: string) => void; onAdd: (variant: ProductConfiguratorVariant) => void;
  isAdded: (variant: ProductConfiguratorVariant) => boolean;
  onDrawing?: (variant: ProductConfiguratorVariant) => void; drawingLabel?: string;
};

export default function ProductConfigurationWorkspace({ locale, drawingTypes, config, savedIds, onRequestCad, onSelect, onNew, onEdit, onDelete, onAdd, isAdded, onDrawing, drawingLabel }: Props) {
  const copy = getSelectionWorkspaceCopy(locale), fixed = config.variants.length === 1;
  const variant = (id: string) => config.variants.find(item => item.id === id)!;
  const saved = savedIds.map(id => config.variants.find(item => item.id === id)).filter((item): item is ProductConfiguratorVariant => Boolean(item));
  const configurations = saved.map(item => ({ ...variantCadConfiguration(config, item, locale), drawingTypes: drawingTypes?.[item.id] || [] }));
  const presentation = getSelectionWorkspacePresentation(locale, fixed ? onRequestCad ? "support" : "model" : "configuration", config.productName);
  return <DetailSelectionWorkspace locale={locale} title={presentation.title} configurations={configurations}
    helperText={!saved.length || fixed ? presentation.description : undefined}
    fixed={fixed} onSelect={onSelect} onRequestCad={onRequestCad} onNew={!fixed || !saved.length ? onNew : undefined} newLabel={fixed ? copy.view : copy.add}
    onEdit={id => onEdit(variant(id))} onDelete={onDelete} onAdd={id => onAdd(variant(id))}
    isAdded={id => isAdded(variant(id))} onDrawing={onDrawing ? id => onDrawing(variant(id)) : undefined} drawingLabel={drawingLabel} />;
}
