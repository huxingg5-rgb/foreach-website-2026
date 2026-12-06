import base from "./hard-tube-fitting-cad-manifest.json";
import assemblyCad from "../configurator/tubing-assembly-cad-imports.json";
import kits from "../configurator/tubing-assembly-ring-kits.json";
import { assemblyRingSpecifications, miniatureRingFittingCadSlug, miniatureRingFittingCode, miniatureRingFittingModel, miniatureRingKitCode } from "../configurator/tubing-assembly-ring-specifications";
import type { FittingCadFinish } from "./flat-bottom-fitting-cad-assets";

type CatalogProduct = {
  model: string;
  viewerId: string;
  finish: FittingCadFinish;
  accessoryCodes: string[];
  defaultAccessoryCode: string;
  productCode?: string;
  provisionalGeometry?: boolean;
};
type CatalogGeometry = {
  model3dUrl: string;
  sourcePart?: string;
  outerDiameter?: number;
  innerDiameter?: number;
  thickness?: number;
};
type CatalogAccessory = { model: string; finish: FittingCadFinish; geometryId: string; kind: string };

const sourceGeometry = assemblyCad as Record<string, CatalogGeometry | undefined>;
const products = { ...base.products } as Record<string, CatalogProduct>;
const geometries = { ...base.geometries } as Record<string, CatalogGeometry>;
const accessories = { ...base.accessories } as Record<string, CatalogAccessory>;
const ringKits = kits.filter(kit => kit.model.startsWith("CL-1S-"));

for (const kit of kits) {
  const slug = kit.model.toLowerCase();
  const viewerId = "retaining-ring-kit-" + slug;
  products[slug] = {
    model: kit.model, productCode: kit.productCode, viewerId, finish: "steel",
    accessoryCodes: [], defaultAccessoryCode: "none",
  };
  geometries[viewerId] = { model3dUrl: kit.cadUrl, innerDiameter: kit.tubeOuterDiameters[0] };
  accessories[kit.productCode] = { model: kit.model, geometryId: viewerId, finish: "steel", kind: "ring" };
}

for (const spec of assemblyRingSpecifications) {
  const geometry = sourceGeometry[spec.cadKey];
  // Only the exact CAD model is suitable for the interactive viewer.
  if (!geometry) continue;
  const slug = spec.model.toLowerCase();
  const viewerId = "retaining-ring-" + slug;
  const compatible = ringKits.filter(kit => kit.tubeOuterDiameters.some(od => spec.outerDiameters.includes(od)));
  products[slug] = {
    model: spec.model, productCode: spec.code, viewerId, finish: spec.material === "PEEK" ? "peek" : "black",
    accessoryCodes: compatible.map(kit => kit.productCode),
    defaultAccessoryCode: compatible[0]?.productCode ?? "none",
  };
  geometries[viewerId] = geometry;
}

// HFL6-U40 shares the fitting body with its flange listing. The ring entry
// admits CL-1X only and leaves the flange listing's WS-27 pairing intact.
const miniatureBody = products[miniatureRingFittingModel.toLowerCase()];
if (miniatureBody && geometries[miniatureBody.viewerId] && accessories[miniatureRingKitCode]) {
  products[miniatureRingFittingCadSlug] = {
    ...miniatureBody, productCode: miniatureRingFittingCode, viewerId: miniatureRingFittingCadSlug,
    accessoryCodes: [miniatureRingKitCode], defaultAccessoryCode: miniatureRingKitCode,
  };
  geometries[miniatureRingFittingCadSlug] = geometries[miniatureBody.viewerId];
}

export const hardTubeFittingCadCatalog = { products, geometries, accessories };
