import { productOverviewHeadings } from "../selection/product-overview-headings";
import copy from "./content.json";
import de from "./content.de.json";
import it from "./content.it.json";
import hi from "./content.hi.json";

const germanMaterials: Partial<Record<string, typeof copy.materials.pvc.en>> = de;

export const tubingSeriesImage = "/images/products/tubing/foreach-tubing-series.webp";

// Keep the trail short. Full dimensions and application names belong in the page heading.
const tubingLabels = {
  zh: ["管路系列", "$ 管", "$ 管材规格"],
  en: ["Tubing", "$ Tubing", "$ Specifications"],
  es: ["Tubos", "Tubos de $", "Ficha de $"],
  fr: ["Tubes", "Tubes en $", "Fiche $"],
  ko: ["튜브", "$ 튜브", "$ 사양"],
  ru: ["Трубки", "Трубки из $", "Параметры $"],
  de: ["Schläuche und Kapillaren", "$-Schläuche", "$-Daten"],
  it: ["Tubi e capillari", "Tubi in $", "Scheda $"],
  hi: ["ट्यूब और कैपिलरी", "$ ट्यूब", "$ के विनिर्देश"],
} as const;

export function getTubingLabels(locale: string, slug = "") {
  const language = locale === "zh-CN" ? "zh" : locale;
  const labels = tubingLabels[language as keyof typeof tubingLabels] ?? tubingLabels.en;
  const code = slug.replace(/-tubing$/, "").toUpperCase();
  const material = labels[1].replace("$", code);
  const detail = language === "zh" ? getTubingMaterialCopy(slug, "zh")?.cardTitle : undefined;
  return { category: labels[0], material, detail: detail || labels[2].replace("$", code) };
}

const selectionTitle: Record<string, (label: string) => string> = {
  zh: label => label + "选型",
  en: label => label + " Selection Guide",
  es: label => "Guía de selección de " + label.replace(/^Tubos/, "tubos"),
  fr: label => label + " – Guide de sélection",
  ko: label => label + " 선택 가이드",
  ru: label => label + " – Подбор размеров",
};

export function getTubingSelectionTitle(locale: string, label: string) {
  return selectionTitle[locale]?.(label);
}

const localizedSeries = {
  es: {
    description: "Compare tubos de PVC, TPU, FEP, PTFE, PEEK y PFA para instrumentos de análisis. Elija el material según el fluido, los diámetros interior y exterior y la flexibilidad necesaria.",
    hint: "Seleccione el material del tubo y compruebe sus dimensiones.",
  },
  fr: {
    description: "Comparez les tubes en PVC, TPU, FEP, PTFE, PEEK et PFA pour instruments d’analyse. Choisissez le matériau selon le fluide, les diamètres intérieur et extérieur et la souplesse requise.",
    hint: "Sélectionnez un matériau et vérifiez les dimensions du tube.",
  },
  ko: {
    description: "분석 기기용 PVC, TPU, FEP, PTFE, PEEK 및 PFA 튜브를 비교하세요. 사용하는 유체와 필요한 내경, 외경 및 유연성을 고려해 소재를 선택할 수 있습니다.",
    hint: "튜브 소재를 선택하고 치수를 확인하세요.",
  },
  ru: {
    description: "Сравните трубки из PVC, TPU, FEP, PTFE, PEEK и PFA для аналитических приборов. При выборе материала учитывайте рабочую среду, внутренний и наружный диаметры, а также требуемую гибкость.",
    hint: "Выберите материал и проверьте размеры трубки.",
  },
};

export function getTubingSeriesCopy(locale: string) {
  if (locale === "es" || locale === "fr" || locale === "ko" || locale === "ru") {
    const { description, hint } = localizedSeries[locale];
    const h1 = productOverviewHeadings.tubing[locale];
    return { h1, seoTitle: h1 + " | FOREACH", seoDescription: description, paragraphs: [description], filterHint: hint };
  }
  if (locale === "it") return it.series;
  if (locale === "hi") return hi.series;
  return locale === "zh" || locale === "en"
    ? { ...copy.series[locale], h1: productOverviewHeadings.tubing[locale] }
    : undefined;
}

export function getTubingMaterialCopy(slug: string, locale: string) {
  const key = slug.replace(/-tubing$/, "") as keyof typeof copy.materials;
  if (locale === "de") return germanMaterials[key];
  if (locale === "it") return it[key];
  if (locale === "hi") return hi[key];
  if (locale !== "zh" && locale !== "en") return undefined;
  return copy.materials[key]?.[locale];
}

export function getTubingIntroductionCopy(slug: string, locale: string) {
  const key = slug.replace(/-tubing$/, "") as keyof typeof copy.materials;
  const material = copy.materials[key];
  const language = locale === "zh-CN" ? "zh" : locale;
  if (language === "de" || language === "it" || language === "hi") {
    const localized = getTubingMaterialCopy(slug, language);
    return localized && { intro: localized.intro, applications: localized.applications };
  }
  if (!material || !["zh", "en", "es", "fr", "ko", "ru"].includes(language)) return undefined;
  const translated = material[language as keyof typeof material];
  return { intro: translated.intro, applications: translated.applications };
}

export function getTubingIntro(locale: string, materialSlug?: string) {
  const series = getTubingSeriesCopy(locale);
  const material = materialSlug ? getTubingMaterialCopy(materialSlug, locale) : undefined;
  const introduction = materialSlug ? getTubingIntroductionCopy(materialSlug, locale) : undefined;
  if (!series && !introduction) return undefined;
  const label = introduction ? getTubingLabels(locale, materialSlug).material : undefined;
  const title = material?.h1 || (label && getTubingSelectionTitle(locale, label)) || series?.h1 || "";
  return {
    title,
    paragraphs: introduction?.intro || series?.paragraphs || [],
    image: {
      src: introduction ? `/images/products/tubing/${materialSlug}/${materialSlug}-main.webp` : tubingSeriesImage,
      alt: material?.imageAlt || label || series?.h1 || (locale === "hi" ? "द्रव लाइनों के लिए FOREACH ट्यूबिंग" : locale === "it" ? "Tubi FOREACH per circuiti fluidici" : locale === "zh" ? "FOREACH 仪器流体管材产品图" : "FOREACH instrument fluidic tubing"),
    },
  };
}
