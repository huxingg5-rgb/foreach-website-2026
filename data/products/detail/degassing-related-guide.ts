import type { RelatedArticleCard } from "@/components/common/related-resources/related-resources.types";
import { getInkSupplyDegassingGuideHref } from "@/data/applications/ink-supply-degassing-route";
import type { TechnicalArticleLocale } from "@/data/resources/technical-articles/technical-articles.types";
import { getGermanDraftLink, getHindiDraftLink, getItalianDraftLink, type DraftLocale } from "@/lib/i18n/draft-languages";

const guideCopy: Record<TechnicalArticleLocale | DraftLocale, Pick<RelatedArticleCard, "title" | "summary">> = {
  "zh-CN": {
    title: "EF-AG3-B 在线膜脱气应用指南",
    summary: "判断何时在喷头上游使用真空膜脱气，并核对实际墨水、工作流量、液侧压降和真空侧绝对压力。",
  },
  en: {
    title: "EF-AG3-B Inline Membrane Degassing Guide",
    summary: "Learn when to evaluate vacuum degassing upstream of the printhead and what to measure for the intended ink, flow rate, pressure drop, and vacuum-side absolute pressure.",
  },
  es: {
    title: "Guía de desgasificación en línea por membrana con EF-AG3-B",
    summary: "Identifique cuándo evaluar la desgasificación al vacío antes del cabezal y qué comprobar con la tinta, el caudal, la pérdida de carga y la presión absoluta del lado de vacío.",
  },
  fr: {
    title: "Guide du dégazage en ligne par membrane avec l’EF-AG3-B",
    summary: "Déterminez quand évaluer le dégazage sous vide en amont de la tête d’impression et quoi contrôler pour l’encre, le débit, la perte de charge et la pression absolue côté vide.",
  },
  ko: {
    title: "EF-AG3-B 인라인 멤브레인 탈기 가이드",
    summary: "프린트헤드 상류에서 진공 탈기를 검토할 시점과 실제 잉크, 유량, 액체 측 압력 강하 및 진공 측 절대압의 확인 항목을 알아봅니다.",
  },
  ru: {
    title: "Руководство по проточной мембранной дегазации с EF-AG3-B",
    summary: "Когда стоит оценить вакуумную дегазацию перед печатающей головкой и как учесть рабочие чернила, расход, падение давления и абсолютное давление на стороне вакуума.",
  },
  de: {
    title: "Leitfaden zur Inline-Membranentgasung mit dem EF-AG3-B",
    summary: "Erfahren Sie, wann eine Vakuumentgasung vor dem Druckkopf sinnvoll ist und was bei Tinte, Volumenstrom, Druckverlust und Absolutdruck auf der Vakuumseite zu prüfen ist.",
  },
  it: {
    title: "Guida al degasaggio in linea a membrana con EF-AG3-B",
    summary: "Scoprite quando valutare il degasaggio sotto vuoto a monte della testa di stampa e quali verifiche eseguire su inchiostro, portata, perdita di carico e pressione assoluta lato vuoto.",
  },
  hi: {
    title: "EF-AG3-B से इनलाइन मेम्ब्रेन डीगैसिंग की मार्गदर्शिका",
    summary: "जानें कि प्रिंटहेड से पहले वैक्यूम डीगैसिंग का आकलन कब करें और इस्तेमाल की जाने वाली स्याही, प्रवाह दर, दाब हानि और वैक्यूम पक्ष के निरपेक्ष दाब की जाँच कैसे करें।",
  },
};

const draftLinks = { de: getGermanDraftLink, it: getItalianDraftLink, hi: getHindiDraftLink };

export function getDegassingRelatedGuide(locale: TechnicalArticleLocale, draftLocale?: DraftLocale): RelatedArticleCard {
  const href = getInkSupplyDegassingGuideHref(locale);
  const destination = draftLocale ? draftLinks[draftLocale](href) : undefined;
  return {
    ...guideCopy[draftLocale ?? locale],
    id: "ef-ag3-b-inline-degassing-guide",
    slug: "ef-ag3-b-inline-degassing-guide",
    date: "",
    coverImage: "",
    href: destination?.href ?? href,
    contentLanguage: draftLocale,
    destinationLanguage: destination?.hrefLang,
  };
}
