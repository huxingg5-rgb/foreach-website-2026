import { formatTubeDiameters, getHardTubeAccessoryConfig, type HardTubeAccessory, type HardTubeAccessoryConfig } from "./hard-tube-accessories";
import { fittingText } from "../detail/fitting-ui.intl";
import { getHardTubeMaterialLabel } from "./hard-tube-accessories.intl";
import type { StandaloneFittingOption, StandaloneFittingSelection } from "./standalone-fitting-selection";
import { getCl1MatingFittings, getHsf6KitMatch, type RingKit } from "./hard-tube-ring-series";

export type HardTubeSeriesChoice = { model: string; accessoryCode: string | null; tubeOuterDiameter?: number; matingFittingModel?: string };
export type SeriesAccessory = HardTubeAccessory | RingKit;
type SeriesAccessoryConfig = HardTubeAccessoryConfig | NonNullable<ReturnType<typeof getHsf6KitMatch>>;

export function hardTubeSeriesAccessoryLabel(kind: SeriesAccessory["kind"], locale: string) {
  if (locale !== "zh") return hardTubeSeriesAccessoryLabels[kind];
  return kind === "卡环组件" ? "卡环套件" : kind;
}

export const hardTubeSeriesAccessoryLabels = { 垫片: "Washer", 卡箍: "Ferrule", 卡环组件: "Compression ring kit" } as const;

const retainingRingSeries = "HFL6-U40";
const retainingRingModel = "HFL6-U40-16-PK-N";

function belongsToSeries(series: string, model: string) {
  const code = series.toUpperCase();
  if (code === "CL-1") return model.startsWith("CL-1S-") || model === "CL-1X-16";
  return code === retainingRingSeries ? model === retainingRingModel : model.split("-")[0] === code;
}

export function getHardTubeSeriesAccessoryConfig(series: string, option: StandaloneFittingOption) {
  // The retaining-ring series uses the same fitting body as the flange series.
  // Its CL-1X kit must not be replaced with the body's WS-27 flange washer.
  if (series.toUpperCase() === retainingRingSeries || !belongsToSeries(series, option.model)) return undefined;
  if (series.toUpperCase() === "HSF6") return getHsf6KitMatch(option.model, option.productCode);
  const slug = option.detailHref.split("/").filter(Boolean).at(-1);
  return getHardTubeAccessoryConfig({ slug, productCode: option.productCode }, "en");
}

export function buildHardTubeSeriesDiameterSelection(series: string, config: StandaloneFittingSelection) {
  const diameters = new Map<StandaloneFittingOption, number>();
  // One fitting SKU can accept several actual diameters, each with its own accessory fit.
  const options = config.options.flatMap(option => {
    const accessoryConfig = getHardTubeSeriesAccessoryConfig(series, option);
    if (!accessoryConfig?.tubeOuterDiameters.length) return [option];
    return accessoryConfig.tubeOuterDiameters.map(diameter => {
      const entry = { ...option, attributes: { ...option.attributes, tube: formatTubeDiameters([diameter]) } };
      diameters.set(entry, diameter);
      return entry;
    });
  });
  return { selection: { ...config, options }, diameters };
}

const seriesSpecificationFields = [
  ["tube", "Tube OD Options", "适配硬管外径"],
  ["thread", "Thread Options", "螺纹规格"],
  ["bore", "Flow Bore", "流道内径"],
  ["material", "Body Material Options", "主体材质"],
  ["color", "Color Options", "颜色"],
] as const;

export function getHardTubeSeriesSpecifications(series: string, config: StandaloneFittingSelection, locale: "zh" | "en" = "en") {
  const { selection } = buildHardTubeSeriesDiameterSelection(series, config);
  const isChinese = locale === "zh";
  const separator = isChinese ? "、" : ", ";
  return [
    { label: isChinese ? "产品系列" : "Product Series", value: series + (isChinese ? " 系列" : " Series") },
    ...seriesSpecificationFields.flatMap(([key, englishLabel, chineseLabel]) => {
      const values = [...new Set(selection.options.map(option => {
        const flowBore = key === "bore" ? option.specs.find(spec => spec.label === "流道内径")?.value : undefined;
        const raw = (option.attributes[key] || flowBore || "").replace(/\s*（ID）$/, "").trim();
        return key === "material" ? getHardTubeMaterialLabel(raw, locale) : fittingText(raw, locale);
      }).filter(Boolean))].sort((a, b) => a.localeCompare(b, locale, { numeric: true }));
      if (!values.length) return [];
      const value = values.every(option => /^\d+(?:\.\d+)? mm$/.test(option))
        ? values.map(option => option.slice(0, -3)).join(separator) + " mm"
        : values.join(separator);
      return [{ label: isChinese ? chineseLabel : englishLabel, value }];
    }),
  ];
}

export function getHardTubeSeriesPresentation(
  series: string,
  config: StandaloneFittingSelection,
  models: readonly string[],
  locale: "zh" | "en",
) {
  const allowedModels = new Set(models);
  const seriesConfig = { ...config, options: config.options.filter(option => allowedModels.has(option.model)) };
  return { series, config: seriesConfig, specifications: getHardTubeSeriesSpecifications(series, seriesConfig, locale) };
}

export function matchingHardTubeSeriesAccessories(config: SeriesAccessoryConfig | undefined, diameter: number | undefined) {
  return diameter === undefined ? [] : config?.accessories.filter(item => item.tubeOuterDiameters.includes(diameter)) ?? [];
}

export function pickHardTubeSeriesAccessory(
  candidates: SeriesAccessory[],
  previous: SeriesAccessory | undefined,
) {
  return candidates.find(item => item.productCode === previous?.productCode)
    ?? candidates.find(item => item.material === previous?.material && item.color === previous.color)
    ?? candidates.find(item => item.material === previous?.material)
    ?? candidates[0];
}

export function resolveHardTubeSeriesChoice(
  series: string,
  config: StandaloneFittingSelection | undefined,
  choice: HardTubeSeriesChoice,
  locale = "en",
) {
  const option = config?.options.find(option => option.model === choice.model);
  if (!option || !belongsToSeries(series, option.model)) return undefined;

  const accessoryConfig = getHardTubeSeriesAccessoryConfig(series, option);
  const accessory = accessoryConfig?.accessories.find(item => item.productCode === choice.accessoryCode);
  if (choice.accessoryCode !== null && !accessory) return undefined;
  const { tubeOuterDiameter, matingFittingModel } = choice;
  const matingFitting = matingFittingModel && series.toUpperCase() === "CL-1"
    ? getCl1MatingFittings(option).find(fitting => fitting.model === matingFittingModel)
    : undefined;
  if (matingFittingModel !== undefined && !matingFitting) return undefined;
  if (tubeOuterDiameter !== undefined && (
    !accessoryConfig?.tubeOuterDiameters.includes(tubeOuterDiameter)
    || (accessory && !accessory.tubeOuterDiameters.includes(tubeOuterDiameter))
  )) return undefined;

  return {
    option,
    accessory,
    accessoryConfig,
    matingFitting,
    detailHref: `${locale === "zh" ? "" : "/" + locale}${option.detailHref.replace(/\/+$/, "")}/`,
  };
}
