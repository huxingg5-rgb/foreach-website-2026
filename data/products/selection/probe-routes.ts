import type { SelectionLocale } from "./product-selection.types";

export const probeSlugs = ["sampling-probes", "piercing-probes", "wash-probes", "stirring-paddles"] as const;
export type ProbeSlug = typeof probeSlugs[number];
type ProbeLocale = SelectionLocale | "de" | "it" | "hi";

export function isProbeSlug(value?: string): value is ProbeSlug {
  return probeSlugs.some(slug => slug === value);
}

// Selection pages and custom product pages share a slug, but have different URLs and labels.
export const probeLabels: Record<ProbeLocale, {
  category: string;
  types: Record<ProbeSlug, string>;
  detail: (type: string) => string;
}> = {
  zh: {
    category: "针系列",
    types: { "sampling-probes": "采样针", "piercing-probes": "穿刺针", "wash-probes": "清洗针", "stirring-paddles": "搅拌桨" },
    detail: type => "定制" + type,
  },
  en: {
    category: "Probes",
    types: { "sampling-probes": "Sampling Probes", "piercing-probes": "Piercing Probes", "wash-probes": "Wash Probes", "stirring-paddles": "Mixing Paddles" },
    detail: type => "Custom " + type,
  },
  es: {
    category: "Agujas y paletas",
    types: { "sampling-probes": "Agujas de muestreo", "piercing-probes": "Agujas de perforación", "wash-probes": "Agujas de lavado", "stirring-paddles": "Paletas mezcladoras" },
    detail: type => type + " a medida",
  },
  fr: {
    category: "Aiguilles et palettes",
    types: { "sampling-probes": "Aiguilles de prélèvement", "piercing-probes": "Aiguilles de perçage", "wash-probes": "Aiguilles de lavage", "stirring-paddles": "Palettes de mélange" },
    detail: type => type + " sur mesure",
  },
  ko: {
    category: "프로브 및 패들",
    types: { "sampling-probes": "샘플링 프로브", "piercing-probes": "피어싱 프로브", "wash-probes": "세척 프로브", "stirring-paddles": "혼합 패들" },
    detail: type => "맞춤형 " + type,
  },
  ru: {
    category: "Иглы и лопатки",
    types: { "sampling-probes": "Пробоотборные иглы", "piercing-probes": "Прокалывающие иглы", "wash-probes": "Промывочные иглы", "stirring-paddles": "Смесительные лопатки" },
    detail: type => type + " на заказ",
  },
  de: {
    category: "Sonden, Kanülen und Rührpaddel",
    types: { "sampling-probes": "Probenahmesonden", "piercing-probes": "Einstechsonden", "wash-probes": "Spülsonden", "stirring-paddles": "Rührpaddel" },
    detail: type => type + " nach Maß",
  },
  it: {
    category: "Sonde e aghi",
    types: { "sampling-probes": "Sonde di campionamento", "piercing-probes": "Sonde perforanti", "wash-probes": "Sonde di lavaggio", "stirring-paddles": "Palette di agitazione" },
    detail: type => type + " su disegno",
  },
  hi: {
    category: "प्रोब और सुइयाँ",
    types: { "sampling-probes": "सैंपलिंग प्रोब", "piercing-probes": "पियर्सिंग प्रोब", "wash-probes": "वॉश प्रोब", "stirring-paddles": "मिश्रण पैडल" },
    detail: type => "कस्टम " + type,
  },
};

export function getProbeTypes(locale: ProbeLocale) {
  return probeSlugs.map(id => ({ id, label: probeLabels[locale].types[id] }));
}

export function getProbeSelectionPath(locale: ProbeLocale, type?: string) {
  const base = (locale === "zh" ? "" : "/" + locale) + "/products/probes/";
  return isProbeSlug(type) ? base + "selection/" + type + "/" : base;
}
