import { formatTubeDiameters, normalizeHardTubeDetailHref, type HardTubeAccessory } from "./hard-tube-accessories";
import type { StandaloneFittingOption, StandaloneFittingSelection } from "./standalone-fitting-selection";
import { getPublishedFittingProductByCode } from "../selection/fitting-publication.generated";
import { getFittingSubgroupHref } from "../selection/fitting-selection-paths";
import ringKits from "./tubing-assembly-ring-kits.json";
import { assemblyRingSpecifications, miniatureRingFittingCode, miniatureRingFittingModel, miniatureRingKitCode } from "./tubing-assembly-ring-specifications";

export type HardTubeRingSeries = "hsf6" | "cl-1";
export type RingKit = Omit<HardTubeAccessory, "kind"> & { kind: "卡环组件" };

export function isHardTubeRingSeries(series: string): series is HardTubeRingSeries {
  return series === "hsf6" || series === "cl-1";
}

export function getHardTubeRingSeriesHref(series: HardTubeRingSeries) {
  return getFittingSubgroupHref("hard-tube-fittings", "retaining-ring", series);
}

const images = "/images/products/fittings/hard-tube-fittings/selection/";
export const hsf6BodyImage = images + "hsf6-retaining-ring-fitting-3d-card.webp";
export const cl1KitImage = images + "cl-1-retaining-ring-kit-photo-card.webp";
const cl1Kits: RingKit[] = ringKits.map(kit => ({ ...kit, kind: "卡环组件" }));
// Pause this customer-facing selection until the exact 3D file is available.
const temporarilyHiddenHsf6ProductCode = "809828";

export function getCl1Kit(model: string, productCode: string) {
  return cl1Kits.find(kit => kit.model === model && kit.productCode === productCode);
}

export function getCl1MatingFittings(option: StandaloneFittingOption): StandaloneFittingOption[] {
  const kit = getCl1Kit(option.model, option.productCode);
  if (!kit) return [];
  if (kit.productCode === miniatureRingKitCode) {
    const part = getPublishedFittingProductByCode(miniatureRingFittingCode);
    if (part?.foreachModel !== miniatureRingFittingModel) return [];
    return [{
      model: part.foreachModel, productCode: part.productCode, name: part.foreachModel, detailHref: part.detailHref,
      imagePath: part.imageCard, specs: [], attributes: { thread: "6-40 UNF", material: "PEEK" },
    }];
  }
  return getHardTubeRingSeriesSelection("hsf6").options.filter(fitting =>
    getHsf6KitMatch(fitting.model, fitting.productCode)?.accessories.some(match => match.productCode === kit.productCode));
}

export function getHsf6Part(model: string, productCode: string) {
  return assemblyRingSpecifications.find(part => part.model === model && part.code === productCode);
}

export function getHsf6KitMatch(model: string, productCode: string) {
  const part = getHsf6Part(model, productCode);
  if (!part) return undefined;
  return {
    accessoryKind: "卡环组件" as const,
    tubeOuterDiameters: part.outerDiameters,
    accessories: cl1Kits.filter(kit => kit.model.startsWith("CL-1S-")
      && kit.tubeOuterDiameters.some(od => part.outerDiameters.includes(od))),
  };
}

export function getHardTubeRingSeriesSelection(series: HardTubeRingSeries): StandaloneFittingSelection {
  const detailHref = getHardTubeRingSeriesHref(series);
  const tube = { key: "tube", label: "接管外径" };
  if (series === "hsf6") return {
    productTypeId: "hard-tube-series", name: "HSF6",
    dimensions: [{ key: "thread", label: "螺纹规格" }, { key: "material", label: "主体材质" }, tube],
    options: assemblyRingSpecifications
      .filter(part => part.code !== temporarilyHiddenHsf6ProductCode)
      .map(part => ({
        model: part.model, productCode: part.code, name: part.model, detailHref, imagePath: hsf6BodyImage, specs: [],
        attributes: { thread: part.thread, material: part.material, tube: formatTubeDiameters(part.outerDiameters) },
      })),
  };
  return {
    productTypeId: "hard-tube-series", name: "CL-1",
    dimensions: [{ key: "mate", label: "配套接头" }, tube],
    options: cl1Kits.map(kit => ({
      model: kit.model, productCode: kit.productCode, name: kit.model, detailHref, imagePath: cl1KitImage, specs: [],
      attributes: { mate: kit.model === "CL-1X-16" ? "HFL6-U40" : "HSF6", tube: formatTubeDiameters(kit.tubeOuterDiameters) },
    })),
  };
}

export function isHardTubeRingSeriesInquiryPart(item: {
  sourceType: string; productCode: string; foreachModel?: string; detailHref?: string;
}) {
  if (item.sourceType !== "pump-selection" || !item.foreachModel || !item.detailHref) return false;
  const href = normalizeHardTubeDetailHref(item.detailHref).replace(/\/?$/, "/");
  if (href === getHardTubeRingSeriesHref("hsf6")) {
    return Boolean(getHsf6Part(item.foreachModel, item.productCode)
      || cl1Kits.some(kit => kit.model.startsWith("CL-1S-") && kit.model === item.foreachModel && kit.productCode === item.productCode));
  }
  return href === getHardTubeRingSeriesHref("cl-1")
    && cl1Kits.some(kit => kit.model === item.foreachModel && kit.productCode === item.productCode);
}

export function getChineseRingCartProductField(item: {
  sourceType: string; productCode: string; foreachModel: string; detailHref?: string; bundleRole?: string;
}) {
  if (item.sourceType !== "pump-selection" || !item.detailHref) return undefined;
  const href = normalizeHardTubeDetailHref(item.detailHref).replace(/\/?$/, "/");
  const hsf6 = getHardTubeRingSeriesHref("hsf6");
  const cl1 = getHardTubeRingSeriesHref("cl-1");

  if ((href === hsf6 || href === cl1) && getCl1Kit(item.foreachModel, item.productCode)) {
    return item.bundleRole === "accessory"
      ? { label: "产品类型", value: "卡环套件（不锈钢压套和 PEEK 密封垫圈）" }
      : { label: "产品系列", value: "CL-1" };
  }
  if (href === hsf6 && getHsf6Part(item.foreachModel, item.productCode)) {
    return { label: "产品系列", value: "HSF6" };
  }
  if (item.productCode === miniatureRingFittingCode && item.foreachModel === miniatureRingFittingModel) {
    return { label: "产品系列", value: "HFL6-U40" };
  }
  return undefined;
}
