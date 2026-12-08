import { formatTubeDiameters, getHardTubeAccessoryConfig, type HardTubeAccessory, type HardTubeAccessoryConfig } from "./hard-tube-accessories";
import { fittingText } from "../detail/fitting-ui.intl";
import { getHardTubeMaterialLabel } from "./hard-tube-accessories.intl";
import type { StandaloneFittingOption, StandaloneFittingSelection } from "./standalone-fitting-selection";
import { getCl1MatingFittings, getHsf6KitMatch, type RingKit } from "./hard-tube-ring-series";
import type { CompleteFittingCatalogueLocale } from "@/lib/i18n/fitting-category-detail-paths";

export type HardTubeSeriesChoice = { model: string; accessoryCode: string | null; tubeOuterDiameter?: number; matingFittingModel?: string };
export type SeriesAccessory = HardTubeAccessory | RingKit;
type SeriesAccessoryConfig = HardTubeAccessoryConfig | NonNullable<ReturnType<typeof getHsf6KitMatch>>;

export function hardTubeSeriesAccessoryLabel(kind: SeriesAccessory["kind"], locale: string) {
  if (locale === "es") return spanishAccessoryLabels[kind];
  if (locale === "fr") return frenchAccessoryLabels[kind];
  if (locale === "ko") return koreanAccessoryLabels[kind];
  if (locale === "ru") return russianAccessoryLabels[kind];
  if (locale === "de") return germanAccessoryLabels[kind];
  if (locale === "it") return italianAccessoryLabels[kind];
  if (locale === "hi") return hindiAccessoryLabels[kind];
  if (locale !== "zh") return hardTubeSeriesAccessoryLabels[kind];
  return kind === "卡环组件" ? "卡环套件" : kind;
}

export const hardTubeSeriesAccessoryLabels = { 垫片: "Washer", 卡箍: "Ferrule", 卡环组件: "Compression ring kit" } as const;
const spanishAccessoryLabels = { 垫片: "Arandela", 卡箍: "Virola", 卡环组件: "Kit de anillo de compresión" } as const;
const frenchAccessoryLabels = { 垫片: "Rondelle", 卡箍: "Férule", 卡环组件: "Kit de bague de compression" } as const;
const koreanAccessoryLabels = { 垫片: "와셔", 卡箍: "페룰", 卡环组件: "압축 링 키트" } as const;
const russianAccessoryLabels = { 垫片: "Шайба", 卡箍: "Феррула", 卡环组件: "Комплект обжимного кольца" } as const;
const germanAccessoryLabels = { 垫片: "Scheibe", 卡箍: "Klemmkonus", 卡环组件: "Klemmringsatz" } as const;
const italianAccessoryLabels = { 垫片: "Rondella", 卡箍: "Ogiva", 卡环组件: "Kit dell’anello di compressione" } as const;
const hindiAccessoryLabels = { 垫片: "वॉशर", 卡箍: "फेरूल", 卡环组件: "कम्प्रेशन रिंग किट" } as const;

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
  ["tube", "Tube OD Options", "适配硬管外径", "Diámetros exteriores de tubo compatibles", "Diamètres extérieurs de tube compatibles", "호환 튜브 외경", "Доступные наружные диаметры трубки", "Passende Rohraußendurchmesser", "Diametri esterni del tubo compatibili", "ट्यूब के संगत बाहरी व्यास"],
  ["thread", "Thread Options", "螺纹规格", "Opciones de rosca", "Filetages disponibles", "나사 규격", "Варианты резьбы", "Verfügbare Gewinde", "Filettature disponibili", "उपलब्ध थ्रेड"],
  ["bore", "Flow Bore", "流道内径", "Diámetro del paso", "Diamètre de passage", "유로 내경", "Диаметр проходного канала", "Durchgangsdurchmesser", "Diametro di passaggio", "प्रवाह मार्ग का व्यास"],
  ["material", "Body Material Options", "主体材质", "Materiales del cuerpo", "Matériaux du corps", "본체 재질", "Материалы корпуса", "Grundkörperwerkstoffe", "Materiali del corpo", "बॉडी की उपलब्ध सामग्री"],
  ["color", "Color Options", "颜色", "Opciones de color", "Couleurs disponibles", "색상", "Доступные цвета", "Verfügbare Farben", "Colori disponibili", "उपलब्ध रंग"],
] as const;

export type HardTubeSeriesLocale = "zh" | "en" | CompleteFittingCatalogueLocale;

const seriesLabels = {
  zh: ["产品系列", (series: string) => series + " 系列", 2],
  en: ["Product Series", (series: string) => series + " Series", 1],
  es: ["Serie de producto", (series: string) => `Serie ${series}`, 3],
  fr: ["Série de produit", (series: string) => `Série ${series}`, 4],
  ko: ["제품 시리즈", (series: string) => series + " 시리즈", 5],
  ru: ["Серия изделия", (series: string) => `Серия ${series}`, 6],
  de: ["Baureihe", (series: string) => `Baureihe ${series}`, 7],
  it: ["Serie del prodotto", (series: string) => `Serie ${series}`, 8],
  hi: ["उत्पाद की सीरीज़", (series: string) => `${series} सीरीज़`, 9],
} as const;

export function getHardTubeSeriesSpecifications(series: string, config: StandaloneFittingSelection, locale: HardTubeSeriesLocale = "en") {
  const { selection } = buildHardTubeSeriesDiameterSelection(series, config);
  const isChinese = locale === "zh";
  const separator = isChinese ? "、" : ", ";
  const [seriesLabel, formatSeries, fieldLocaleIndex] = seriesLabels[locale];
  return [
    { label: seriesLabel, value: formatSeries(series) },
    ...seriesSpecificationFields.flatMap(field => {
      const [key] = field;
      const values = [...new Set(selection.options.map(option => {
        const flowBore = key === "bore" ? option.specs.find(spec => spec.label === "流道内径")?.value : undefined;
        const raw = (option.attributes[key] || flowBore || "").replace(/\s*（ID）$/, "").trim();
        return key === "material" ? getHardTubeMaterialLabel(raw, locale) : fittingText(raw, locale);
      }).filter(Boolean))].sort((a, b) => a.localeCompare(b, locale, { numeric: true }));
      if (!values.length) return [];
      const value = values.every(option => /^\d+(?:\.\d+)? mm$/.test(option))
        ? values.map(option => option.slice(0, -3)).join(separator) + " mm"
        : values.join(separator);
      return [{ label: field[fieldLocaleIndex], value }];
    }),
  ];
}

export function getHardTubeSeriesPresentation(
  series: string,
  config: StandaloneFittingSelection,
  models: readonly string[],
  locale: HardTubeSeriesLocale,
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
