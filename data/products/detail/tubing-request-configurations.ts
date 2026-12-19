import type { ProductConfiguratorConfig, ProductConfiguratorVariant } from "@/components/products/configurator/product-variant-configurator.types";
import { formatConfiguratorValue } from "@/components/products/configurator/product-variant-configurator.engine";
import { localizeProductConfiguratorValue } from "@/components/products/configurator/product-variant-configurator.i18n";
import type { TubingConfigurations } from "../configurator/tubing-configurations";
import { normalizeFlangedChoice, validateFlangedChoice } from "../configurator/flanged-tubing";
import type { FlangedConfigurationStore } from "../configurator/flanged-tubing-configurations";
import { assemblyChoiceMatchesEntry } from "../configurator/tubing-assembly-entry";
import { localizedAssemblySummary } from "../configurator/tubing-assembly-presentation";
import type { ProductDetailResourceCopyLocale } from "./product-detail-resources";
import type { CadRequestConfiguration, ProductRequestSelection } from "./cad-request";
import { getSelectionWorkspaceCopy } from "./selection-workspace-copy";

export function tubingRequestRows(config: ProductConfiguratorConfig, variant: ProductConfiguratorVariant, locale: ProductDetailResourceCopyLocale) {
  const rows: CadRequestConfiguration["rows"] = [];
  for (const dimension of config.dimensions) {
    rows.push([dimension.label, localizeProductConfiguratorValue(formatConfiguratorValue(
      variant.attributes[dimension.key], dimension.unit, dimension.precision), locale)]);
  }
  for (const row of config.resultSummaryRows ?? []) {
    rows.push([row.label, localizeProductConfiguratorValue(formatConfiguratorValue(
      variant.result?.[row.key], row.unit, row.precision), locale)]);
  }
  return rows;
}

export function tubingRequestSelection(config: ProductConfiguratorConfig, collection: TubingConfigurations,
  reference: CadRequestConfiguration, locale: ProductDetailResourceCopyLocale): ProductRequestSelection {
  const { productCode } = getSelectionWorkspaceCopy(locale);
  const configurations = collection.configurations.flatMap(({ id, variantId }): CadRequestConfiguration[] => {
    const variant = config.variants.find(item => item.id === variantId);
    if (!variant) return [];
    return [{ id, model: variant.model, rows: [[productCode, variant.productCode], ...tubingRequestRows(config, variant, locale)] }];
  });
  return { reference, configurations, activeId: collection.activeId };
}

export function assemblyRequestSelection(store: FlangedConfigurationStore, entrySlug: string,
  reference: CadRequestConfiguration, locale: ProductDetailResourceCopyLocale): ProductRequestSelection {
  // The assembly store spans multiple materials and connection families.
  const configurations = store.configurations.flatMap(record => {
    const choice = normalizeFlangedChoice(record.choice);
    if (!assemblyChoiceMatchesEntry(choice, entrySlug) || validateFlangedChoice(choice)) return [];
    // Contact fields on an assembly drawing are private to that document.
    const summary = localizedAssemblySummary({ ...choice, contact: "", company: "" }, locale);
    const label = record.name + " · R" + record.revision;
    const rows: CadRequestConfiguration["rows"] = [[getSelectionWorkspaceCopy(locale).configuration(record.number), summary]];
    return [{ id: record.id, model: reference.model, label, rows, drawingTypes: record.drawingTypes }];
  });
  return { reference, configurations, activeId: store.activeId };
}
