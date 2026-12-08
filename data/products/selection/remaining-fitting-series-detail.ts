import { fittingText, formatFittingSpecificationValues } from "@/data/products/detail/fitting-ui.intl";
import { FITTING_PUBLISHED_PRODUCTS } from "./fitting-publication.generated";
import { fittingSelectionTypes, getFittingGroupPage } from "./fitting-group-selection.zh";
import { getFittingDetailHeroCopy } from "./fitting-detail-hero-copy";
import {
  loadStandaloneFittingSelection,
  type StandaloneFittingSelection,
} from "@/data/products/configurator/standalone-fitting-selection";

const families = {
  "thread-to-barbed-fittings": "thread-to-barbed",
  "female-thread-adapters": "female-thread",
  "bulkhead-barbed-fittings": "accessory",
  "filters": "accessory",
  "check-valves": "accessory",
} as const;
type Family = keyof typeof families;
type Specification = { label: string; value: string };
export type RemainingFittingPresentation = {
  introductionParagraphs?: readonly string[];
  specifications?: Specification[];
  selection?: StandaloneFittingSelection;
};

const summaryLabels: Record<string, readonly string[]> = {
  series: ["产品系列", "Product Series", "Serie", "Série", "제품 시리즈", "Серия", "Baureihe", "Serie", "उत्पाद सीरीज़"],
  thread: ["端口螺纹", "Port Thread Options", "Roscas de conexión", "Filetages de raccordement", "포트 나사 규격", "Резьба портов", "Anschlussgewinde", "Filettature di attacco", "पोर्ट थ्रेड के विकल्प"],
  femaleThread: ["液路内螺纹", "Female Port Thread Options", "Roscas internas de los puertos", "Filetages femelles des ports", "포트 암나사 규격", "Внутренняя резьба портов", "Innengewinde der Anschlüsse", "Filettature femmina degli attacchi", "पोर्ट के अंदरूनी थ्रेड के विकल्प"],
  mountingThread: ["安装螺纹", "Mounting Thread", "Rosca de montaje", "Filetage de montage", "장착 나사 규격", "Монтажная резьба", "Montagegewinde", "Filettatura di montaggio", "माउंटिंग थ्रेड"],
  panel: ["最大面板厚度", "Maximum Panel Thickness", "Espesor máximo del panel", "Épaisseur maximale du panneau", "최대 패널 두께", "Максимальная толщина панели", "Maximale Plattendicke", "Spessore massimo del pannello", "पैनल की अधिकतम मोटाई"],
  seal: ["密封方式", "Sealing Method", "Tipo de sellado", "Mode d’étanchéité", "밀봉 방식", "Способ уплотнения", "Dichtungsart", "Tipo di tenuta", "सीलिंग का तरीका"],
  tube: ["适配软管内径", "Tubing ID Options", "Diámetros interiores de tubo compatibles", "Diamètres intérieurs de tuyau compatibles", "적용 튜브 내경", "Внутренний диаметр трубки", "Passende Schlauchinnendurchmesser", "Diametri interni dei tubi compatibili", "उपयुक्त ट्यूब के आंतरिक व्यास"],
  bore: ["内部通径", "Flow Bore", "Diámetro de paso", "Diamètre de passage", "유로 내경", "Диаметр проходного отверстия", "Durchgangsdurchmesser", "Diametro di passaggio", "द्रव मार्ग का व्यास"],
  material: ["本体材质", "Body Material Options", "Materiales del cuerpo", "Matériaux du corps", "본체 재질", "Материалы корпуса", "Gehäusewerkstoffe", "Materiali del corpo", "बॉडी की सामग्री के विकल्प"],
  color: ["颜色选项", "Color Options", "Colores", "Couleurs", "색상 옵션", "Цвета", "Farben", "Colori", "रंगों के विकल्प"],
  medium: ["过滤介质", "Filter Media", "Medio filtrante", "Média filtrant", "필터 여재", "Фильтрующий материал", "Filtermedium", "Mezzo filtrante", "फ़िल्टर माध्यम"],
  rating: ["过滤精度", "Filtration Rating", "Grado de filtración", "Seuil de filtration", "여과 정밀도", "Тонкость фильтрации", "Filterfeinheit", "Grado di filtrazione", "फ़िल्ट्रेशन रेटिंग"],
  diaphragm: ["膜片材质", "Diaphragm Material", "Material de la membrana", "Matériau de la membrane", "다이어프램 재질", "Материал мембраны", "Membranwerkstoff", "Materiale della membrana", "डायाफ्राम की सामग्री"],
};
const summaryLocale = ["zh-CN", "en", "es", "fr", "ko", "ru", "de", "it", "hi"];
const sealValues: Record<string, readonly string[]> = {
  "螺纹密封": ["螺纹密封", "Thread seal", "Sellado en la rosca", "Étanchéité sur le filetage", "나사부 밀봉", "Уплотнение по резьбе", "Gewindeabdichtung", "Tenuta sul filetto", "थ्रेड पर सील"],
  "底面密封": ["底面密封", "Flat-bottom seal", "Sellado en el fondo plano", "Étanchéité sur fond plat", "평저면 밀봉", "Уплотнение по плоскому дну", "Dichtung am flachen Grund", "Tenuta sul fondo piano", "सपाट तल पर सील"],
};

function getSpecifications(config: StandaloneFittingSelection, family: Family, group: string, locale: string): Specification[] {
  const localeIndex = summaryLocale.indexOf(locale);
  if (localeIndex < 0) return [];
  const rows: Specification[] = [];
  function add(field: string, rawValues: string[]) {
    const values = [...new Set(rawValues.filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, locale, { numeric: true }));
    if (!values.length) return;
    const translated = values.map(value => field === "seal"
      ? sealValues[value]?.[localeIndex] || fittingText(value, locale)
      : fittingText(value, locale));
    const value = formatFittingSpecificationValues(translated, locale);
    rows.push({ label: summaryLabels[field][localeIndex], value });
  }
  const values = (key: string) => config.options.map(option => option.attributes[key]);
  add("series", values("family"));

  if (family === "thread-to-barbed-fittings") {
    add(group === "female-thread" ? "femaleThread" : "thread", values("thread"));
    if (group !== "female-thread") add("seal", values("seal"));
  }
  if (family === "female-thread-adapters") {
    add("femaleThread", values("thread"));
    add("bore", values("bore"));
    if (group === "bulkhead") {
      add("mountingThread", ["M12×1.5"]);
      add("panel", ["12.5 mm"]);
    }
  } else {
    if (family === "bulkhead-barbed-fittings") {
      add("mountingThread", values("thread"));
      add("panel", ["3.5 mm"]);
    }
    add("tube", values("tube"));
  }
  if (family === "filters") {
    add("medium", values("filterMaterial"));
    add("rating", values("accuracy"));
  }
  if (family === "check-valves") add("diaphragm", values("diaphragm"));
  add("material", values("material"));
  add("color", values("color"));
  return rows;
}

export async function getRemainingFittingPresentation(
  productTypeId: string, model: string, locale: string, scopedModels?: readonly string[],
): Promise<RemainingFittingPresentation | undefined> {
  if (!Object.hasOwn(families, productTypeId)) return undefined;
  const family = productTypeId as Family;
  const published = FITTING_PUBLISHED_PRODUCTS.find(product => product.productTypeId === family && product.foreachModel === model);
  if (!published) return undefined;

  const type = fittingSelectionTypes.find(item => item.id === (family === "check-valves" ? "filters" : family));
  const group = type?.groups.find(item => item.selector === family && item.series?.includes(published.seriesId));
  if (!type || !group) return undefined;
  const introductionParagraphs = getFittingDetailHeroCopy(families[family] + ":" + group.slug, locale);
  if (!summaryLocale.includes(locale)) return introductionParagraphs ? { introductionParagraphs } : undefined;

  const models = new Set(scopedModels ?? getFittingGroupPage(type.id, group.slug)?.products.map(item => item.foreachModel));
  const config = await loadStandaloneFittingSelection(family);
  const options = config.options.filter(option => models.has(option.model)).map(option =>
    family === "female-thread-adapters" && option.attributes.thread === "M6"
      ? { ...option, attributes: { ...option.attributes, thread: "M6×1" } }
      : option);
  if (!options.length) return { introductionParagraphs };
  const dimensions = config.dimensions.map(field => {
    if (field.key === "thread" && family === "bulkhead-barbed-fittings") return { ...field, label: "安装螺纹" };
    if (field.key === "thread" && (family === "female-thread-adapters" || group.slug === "female-thread")) return { ...field, label: "液路内螺纹" };
    if (field.key === "filterMaterial") return { ...field, label: "过滤介质" };
    return field;
  });
  const selection = { ...config, dimensions, options };

  return {
    introductionParagraphs,
    specifications: getSpecifications(selection, family, group.slug, locale),
    selection: options.length > 1 ? selection : undefined,
  };
}
