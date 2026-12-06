import type { HardTubeAccessory } from "../configurator/hard-tube-accessories";
import type { StandaloneFittingOption } from "../configurator/standalone-fitting-selection";
import importedDrawings from "../generated/fittings/hard-tube-fittings/drawing-manifest.json";
import { getFittingDrawingHref } from "./fitting-drawing-assets";
import { getHardTubeFittingCadAssets } from "./hard-tube-fitting-cad-assets";
import { hardTubeFittingCadCatalog as cadManifest } from "./hard-tube-fitting-cad-catalog";
import { getCl1Kit, getCl1MatingFittings, getHsf6Part } from "../configurator/hard-tube-ring-series";
import { assemblyRingDrawingRoot, miniatureRingFittingCadSlug, miniatureRingFittingModel, miniatureRingKitCode } from "../configurator/tubing-assembly-ring-specifications";
import { getStandaloneFittingCadAssets } from "./standalone-fitting-cad-assets";

type CadAsset = ReturnType<typeof getHardTubeFittingCadAssets>;
type DrawingFallback = { drawingUrl?: string; drawingIsFamily?: boolean };

const { products, accessories, geometries } = cadManifest;

function findImportedDrawing(option: StandaloneFittingOption): DrawingFallback | undefined {
  const drawing = importedDrawings.find(record =>
    (record.confidence === 1000 || record.matchRule.includes("系列"))
    && record.matchedModels.includes(option.model)
    && record.matchedProductCodes.includes(option.productCode));
  if (drawing) return { drawingUrl: drawing.publicUrl, drawingIsFamily: drawing.matchRule.includes("系列") };
}

export function getHardTubeSeriesPreviewAssets(
  option: StandaloneFittingOption,
  accessory?: Pick<HardTubeAccessory, "productCode" | "model">,
  fallback?: DrawingFallback,
): {
  fittingDrawingUrl?: string;
  fittingDrawingIsFamily?: boolean;
  accessoryDrawingUrl?: string;
  cad?: CadAsset;
  cadAccessoryCode: string;
} {
  const slug = option.model.toLowerCase();
  // PU and PUT are registered in both catalogues. Reuse the standalone asset only
  // when both the published model and product code agree.
  const alternateAsset = getStandaloneFittingCadAssets("female-thread-adapters", slug);
  const standalone = alternateAsset?.model === option.model && alternateAsset.productCode === option.productCode
    ? alternateAsset : undefined;
  const ring = getHsf6Part(option.model, option.productCode);
  const exactDrawing = (ring && assemblyRingDrawingRoot + ring.drawingFile)
    || getFittingDrawingHref("hard-tube-fittings", slug)
    || (standalone && (getFittingDrawingHref("female-thread-adapters", slug) || standalone.drawingPdfUrl));
  const imported = findImportedDrawing(option);
  const supplementalDrawing = imported?.drawingIsFamily === false ? imported
    : fallback?.drawingIsFamily === false ? fallback : imported ?? fallback;
  const fittingDrawingUrl = exactDrawing || supplementalDrawing?.drawingUrl || undefined;

  const cadSlug = option.model === miniatureRingFittingModel && accessory?.productCode === miniatureRingKitCode
    && getCl1Kit(accessory.model, accessory.productCode) ? miniatureRingFittingCadSlug : slug;
  const nativeProduct = products[cadSlug];
  // A provisional entry can point to a different thread. The series preview
  // must show only geometry verified for the actual selected fitting.
  const nativeCad = nativeProduct?.provisionalGeometry || (nativeProduct?.productCode && nativeProduct.productCode !== option.productCode)
    ? undefined : getHardTubeFittingCadAssets(cadSlug);
  // The standalone HFL6 body does not represent the ring assembly. Keep the verified 2D drawings until the assembly viewer is available.
  const cad = cadSlug === miniatureRingFittingCadSlug ? undefined
    : nativeCad?.model === option.model ? nativeCad
    : standalone && { ...standalone, fittingProduct: slug };

  const accessoryAsset = accessory && accessories[accessory.productCode];
  const cadAccessoryCode = nativeCad && accessory && accessoryAsset?.model === accessory.model
    && nativeProduct?.accessoryCodes.includes(accessory.productCode)
    && geometries[accessoryAsset.geometryId]?.model3dUrl ? accessory.productCode : "none";

  return {
    fittingDrawingUrl,
    fittingDrawingIsFamily: fittingDrawingUrl ? !exactDrawing && supplementalDrawing?.drawingIsFamily === true : undefined,
    accessoryDrawingUrl: accessory ? getFittingDrawingHref("hard-tube-fittings", accessory.model) || undefined : undefined,
    cad,
    cadAccessoryCode,
  };
}

export function getHardTubeSeriesSelectionAssets(option: StandaloneFittingOption,
  accessory?: Pick<HardTubeAccessory, "productCode" | "model">, matingFitting?: StandaloneFittingOption) {
  const primary = getHardTubeSeriesPreviewAssets(option, accessory);
  if (!matingFitting || !getCl1MatingFittings(option).some(fitting =>
    fitting.model === matingFitting.model && fitting.productCode === matingFitting.productCode)) return primary;
  const fitting = getHardTubeSeriesPreviewAssets(matingFitting, getCl1Kit(option.model, option.productCode));
  return {
    ...primary,
    accessoryDrawingUrl: fitting.fittingDrawingUrl,
    cad: fitting.cad,
    cadAccessoryCode: fitting.cadAccessoryCode,
  };
}

export function getHardTubeSeriesCadProps(assets: ReturnType<typeof getHardTubeSeriesPreviewAssets>, locale: string) {
  const { cad, cadAccessoryCode } = assets;
  if (!cad) return undefined;
  return {
    modelId: cad.viewerId,
    title: cad.model,
    locale,
    productFamily: "fitting" as const,
    fittingProduct: cad.fittingProduct,
    fittingFinish: cad.fittingFinish,
    fittingAccessory: cadAccessoryCode,
    lockFittingAccessory: true,
    drawingUrl: assets.fittingDrawingUrl,
  };
}
