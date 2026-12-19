import { getHmdCopy } from "./hmd-page-copy";
import { hldProducts } from "./syringe-pump-routes";

type SyringePageCopy = { heading: string; cardHeading: string; label: string; intro?: string };
type RotaryCopy = Record<(typeof hldProducts)[number]["model"], string>;

const rotary: Record<string, RotaryCopy> = {
  en: {
    hld3: "HLD3 Precision Syringe Pump | Rotary Valve | Laboratory Sample Dilution",
    hld6: "HLD6 Automated Syringe Pump Module | Rotary Valve | Multi-Step Dispensing",
  },
  zh: {
    hld3: "HLD3 精密注射泵｜集成旋转阀｜实验室样本稀释",
    hld6: "HLD6 自动化注射泵模块｜集成旋转阀｜多步骤定量加液",
  },
  de: {
    hld3: "HLD3 Präzisionsspritzenpumpe | Drehventil | Probenverdünnung im Labor",
    hld6: "HLD6 Automatisiertes Spritzenpumpenmodul | Drehventil | Mehrstufige Dosierung",
  },
  es: {
    hld3: "HLD3 Bomba de jeringa de precisión | Válvula rotativa | Dilución de muestras en laboratorio",
    hld6: "HLD6 Módulo de bomba de jeringa automatizado | Válvula rotativa | Dosificación por etapas",
  },
  fr: {
    hld3: "HLD3 Pompe à seringue de précision | Vanne rotative | Dilution d’échantillons en laboratoire",
    hld6: "HLD6 Module de pompe à seringue automatisé | Vanne rotative | Dosage en plusieurs étapes",
  },
  it: {
    hld3: "HLD3 Pompa a siringa di precisione | Valvola rotativa | Diluizione di campioni in laboratorio",
    hld6: "HLD6 Modulo automatizzato con pompa a siringa | Valvola rotativa | Dosaggio in più fasi",
  },
  ko: {
    hld3: "HLD3 정밀 시린지 펌프 | 로터리 밸브 내장 | 실험실 시료 희석",
    hld6: "HLD6 자동화 시린지 펌프 모듈 | 로터리 밸브 내장 | 다단계 정량 분주",
  },
  ru: {
    hld3: "HLD3 Прецизионный шприцевой насос | Поворотный клапан | Разведение проб в лаборатории",
    hld6: "HLD6 Автоматизированный модуль шприцевого насоса | Поворотный клапан | Поэтапное дозирование",
  },
  hi: {
    hld3: "HLD3 सटीक सिरिंज पंप | रोटरी वाल्व | प्रयोगशाला में नमूनों का तनुकरण",
    hld6: "HLD6 स्वचालित सिरिंज पंप मॉड्यूल | रोटरी वाल्व | कई चरणों में डोज़िंग",
  },
};

export function getSyringePageCopy(slug: string, locale: string): SyringePageCopy | undefined {
  const product = hldProducts.find(p => p.legacy === slug || p.model === slug);
  if (!product) return getHmdCopy(slug, locale);
  const lang = locale === "zh-CN" ? "zh" : locale;
  const copy = rotary[lang] ?? rotary.en;
  return {
    heading: copy[product.model],
    cardHeading: copy[product.model],
    label: product.model.toUpperCase(),
  };
}
