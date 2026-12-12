import {
  getQuickConnectCollection,
  getQuickConnectCollectionRows,
  quickConnectPath,
  QUICK_CONNECT_CATEGORY_DEFAULT_CHOICES,
  type QuickConnectCategory,
  type QuickConnectCategoryChoice,
} from "@/data/products/selection/quick-connect-collections.zh";
import { getQuickConnectDrawingHref } from "@/data/products/detail/quick-connect-drawing-assets";
import { getQuickConnectFittingCadAssets } from "@/data/products/detail/quick-connect-fitting-cad-assets";

export { QUICK_CONNECT_CATEGORY_DEFAULT_CHOICES };
export type { QuickConnectCategoryChoice };

export type QuickConnectCategoryPart = {
  model: string;
  productCode: string;
  series: string;
  genderCode: "P" | "S";
  tubeOrThread: string;
  panelCode: string;
  valvedCode: string;
  shapeCode: string;
  material: string;
  seal: string;
  imagePath: string;
  drawingHref: string | null;
  detailHref: string;
  cadViewerId: string | null;
};

export type QuickConnectCategoryLocale = "zh-CN" | "en" | "es" | "fr" | "ko" | "ru" | "de" | "it" | "hi";

export type QuickConnectCategoryPairing = {
  category: QuickConnectCategory;
  locale: QuickConnectCategoryLocale;
  series: string[];
  options: QuickConnectCategoryPart[];
  defaultChoice: QuickConnectCategoryChoice;
};

type PairingOptions = Pick<QuickConnectCategoryPairing, "category" | "options">;

export function resolveQuickConnectCategoryPair(pairing: PairingOptions, choice: QuickConnectCategoryChoice) {
  const male = pairing.options.find(part => part.model === choice.maleModel);
  const female = pairing.options.find(part => part.model === choice.femaleModel);
  return male?.genderCode === "P" && female?.genderCode === "S" && male.series === female.series ? { male, female } : null;
}

export function getQuickConnectCategorySeriesChoice(pairing: PairingOptions, series: string) {
  const preferred = QUICK_CONNECT_CATEGORY_DEFAULT_CHOICES[pairing.category];
  const preferredPair = resolveQuickConnectCategoryPair(pairing, preferred);
  if (preferredPair?.male.series === series) return preferred;

  // Prefer available, visually verifiable combinations when the category has no pictured pair for this series.
  const options = pairing.options.filter(part => part.series === series)
    .sort((a, b) => Number(Boolean(b.cadViewerId)) - Number(Boolean(a.cadViewerId)) || a.model.localeCompare(b.model));
  const male = (pairing.category === "elbow" ? options.find(part => part.genderCode === "P" && part.shapeCode === "L") : undefined) ??
    options.find(part => part.genderCode === "P");
  const female = pairing.category === "elbow" && male?.shapeCode !== "L"
    ? options.find(part => part.genderCode === "S" && part.shapeCode === "L")
    : options.find(part => part.genderCode === "S");
  return male && female ? { maleModel: male.model, femaleModel: female.model } : null;
}

export function getQuickConnectCategoryPairing(
  category: QuickConnectCategory,
  locale: QuickConnectCategoryPairing["locale"],
): QuickConnectCategoryPairing {
  const options = getQuickConnectCollectionRows(getQuickConnectCollection()).flatMap<QuickConnectCategoryPart>(row => {
    if (!row.series || !/^Q(?:20|40|60)$/.test(row.series) || !row.productCode || (row.genderCode !== "P" && row.genderCode !== "S")) {
      return [];
    }
    const model = row.foreachModel;
    const slug = model.toLowerCase();
    return [{
      model,
      productCode: row.productCode,
      series: row.series,
      genderCode: row.genderCode,
      tubeOrThread: row.tubeOrThread,
      panelCode: row.panelCode,
      valvedCode: row.valvedCode,
      shapeCode: row.shapeCode,
      material: row.housingMaterial,
      seal: row.sealingRingMaterial,
      imagePath: row.imageCard ?? "",
      drawingHref: getQuickConnectDrawingHref(model),
      detailHref: quickConnectPath + slug + "/",
      cadViewerId: getQuickConnectFittingCadAssets(slug)?.viewerId ?? null,
    }];
  });
  const pairing = { category, options };
  const series = Array.from(new Set(options.map(part => part.series))).sort();
  const preferred = QUICK_CONNECT_CATEGORY_DEFAULT_CHOICES[category];
  const defaultChoice = resolveQuickConnectCategoryPair(pairing, preferred) ? preferred : getQuickConnectCategorySeriesChoice(pairing, series[0]);
  if (!defaultChoice) throw new Error("No published quick-connect pair for " + category);

  return { ...pairing, locale, series, defaultChoice };
}
