import { createEaPumpInquiryConfiguration, eaPumpInquiryRows, getEaPumpInquiryDefaults, getPistonInquirySeries } from "../configurator/ea-pump-inquiry";
import type { SavedEaPumpConfiguration } from "../configurator/ea-pump-inquiry-configurations";
import { getCadRequestCopy, type CadRequestConfiguration } from "./cad-request";
import type { ProductDetailResourceCopyLocale } from "./product-detail-resources";

/** Both requests use the same reference model, displayed parameters and saved quantity. */
export function getPistonRequestConfigurations(slug: string, saved: SavedEaPumpConfiguration[], locale: ProductDetailResourceCopyLocale) {
  const fallback = createEaPumpInquiryConfiguration(getEaPumpInquiryDefaults(slug));
  const series = getPistonInquirySeries(fallback.choice);
  const [model, ...rows] = eaPumpInquiryRows(fallback, locale);
  const reference: CadRequestConfiguration = { id: "reference", model: model[1], rows, productSeries: series };
  const configurations = saved.map(({ id, configuration, quantity, drawingTypes }): CadRequestConfiguration => {
    const [referenceModel, ...parameters] = eaPumpInquiryRows(configuration, locale);
    parameters.push([getCadRequestCopy(locale).quantity, String(quantity)]);
    return { id, model: referenceModel[1], productSeries: getPistonInquirySeries(configuration.choice), rows: parameters, drawingTypes };
  });
  return { series, reference, configurations };
}
