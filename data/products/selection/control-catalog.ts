import type { FittingIntroZh } from "./fitting-headings.zh";
import { getControlModuleDetailSlugFromSegments } from "./control-module-routes";
import { controlTypesEn } from "./probe-control-selection.en";

export const controlLabels = {
  zh: { category: "智控系列", "air-bubble-detectors": "气泡检测模块", "pressure-sensors": "压力检测模块" },
  en: { category: "Control", "air-bubble-detectors": "Air Bubble Detectors", "pressure-sensors": "Pressure Sensors" },
  es: { category: "Control", "air-bubble-detectors": "Detectores de burbujas de aire", "pressure-sensors": "Sensores de presión" },
  fr: { category: "Commande", "air-bubble-detectors": "Détecteurs de bulles d’air", "pressure-sensors": "Capteurs de pression" },
  ko: { category: "제어", "air-bubble-detectors": "기포 감지기", "pressure-sensors": "압력 센서" },
  ru: { category: "Управление", "air-bubble-detectors": "Детекторы пузырьков воздуха", "pressure-sensors": "Датчики давления" },
  de: { category: "Sensor- und Detektionsmodule", "air-bubble-detectors": "Luftblasendetektoren", "pressure-sensors": "Drucksensoren" },
  it: { category: "Moduli di misura", "air-bubble-detectors": "Rilevatori di bolle d’aria", "pressure-sensors": "Sensori di pressione" },
  hi: { category: "सेंसर और डिटेक्शन मॉड्यूल", "air-bubble-detectors": "हवा के बुलबुले पहचानने वाले सेंसर", "pressure-sensors": "दाब सेंसर" },
};

export type ControlLocale = keyof typeof controlLabels;
type ControlType = (typeof controlTypesEn)[number]["id"];

function isControlType(id?: string): id is ControlType {
  return controlTypesEn.some(type => type.id === id);
}

export function getControlSelectionPath(locale: ControlLocale, id?: string) {
  const base = (locale === "zh" ? "" : "/" + locale) + "/products/control/";
  return isControlType(id) ? base + id + "/" : base;
}

// Derive the parent from the model, since the PDM5 URL does not include its category.
export function resolveControlPage(type: string, slug?: string) {
  if (!slug && isControlType(type)) return { category: type };
  const modelSlug = getControlModuleDetailSlugFromSegments(slug ? ["control", type, slug] : ["control", type]);
  const entry = controlTypesEn.find(t => t.modelSlug === modelSlug);
  if (entry) return { category: entry.id, model: entry.modelSlug.split("-")[0].toUpperCase() };
}

// Only the four previously missing catalogues need new introductory text.
const introductions = {
  es: {
    overview: [
      "Los módulos FOREACH permiten detectar burbujas en tubos transparentes y vigilar la presión del circuito. Elija el detector ABD para identificar el paso de aire o líquido y el sensor PDM5 para medir la presión.",
    ],
    "air-bubble-detectors": [
      "El detector ABD utiliza luz infrarroja para identificar burbujas, gotas y transiciones entre aire y líquido a través de la pared del tubo, sin entrar en contacto con el fluido.",
      "Para elegir el detector, compruebe el diámetro exterior, el espesor de la pared y la transparencia del tubo. Verifique la detección con el líquido y el caudal de trabajo.",
    ],
    "pressure-sensors": [
      "El sensor PDM5 mide la presión en el circuito de líquido. La señal permite supervisar la presión a la salida de la bomba y detectar posibles obstrucciones.",
      "Elija el rango de medida teniendo en cuenta la presión de trabajo y sus variaciones. Compruebe la compatibilidad del fluido con el canal de PEEK y la conexión I²C del controlador.",
    ],
  },
  fr: {
    overview: [
      "Les modules FOREACH permettent de détecter les bulles dans un tube transparent et de surveiller la pression du circuit. Le détecteur ABD distingue l’air du liquide. Le capteur PDM5 mesure la pression du liquide.",
    ],
    "air-bubble-detectors": [
      "Le détecteur ABD repère par infrarouge les bulles, les gouttes et les transitions entre air et liquide à travers la paroi du tube, sans contact avec le fluide.",
      "Pour choisir le détecteur, vérifiez le diamètre extérieur, l’épaisseur de paroi et la transparence du tube. Validez la détection avec le liquide et le débit prévus.",
    ],
    "pressure-sensors": [
      "Le capteur PDM5 mesure la pression dans le circuit fluidique. Son signal permet de surveiller la pression en sortie de pompe et de repérer une éventuelle obstruction.",
      "Choisissez la plage de mesure en fonction de la pression de service et de ses variations. Vérifiez la compatibilité du fluide avec le canal en PEEK et la présence d’une interface I²C sur le contrôleur.",
    ],
  },
  ko: {
    overview: [
      "FOREACH 유체 감지 모듈은 투명 튜브 안의 기포를 감지하거나 유로의 압력을 측정합니다. 공기와 액체를 구분하려면 ABD 기포 감지기를, 압력 변화를 확인하려면 PDM5 압력 센서를 선택하세요.",
    ],
    "air-bubble-detectors": [
      "ABD는 적외선을 이용해 투명 튜브 안의 기포와 액적을 감지하고 공기와 액체를 구분합니다. 감지부가 액체에 직접 닿지 않습니다.",
      "튜브의 외경과 벽 두께, 투명도를 확인한 뒤 실제 사용하는 액체와 유량 조건에서 감지 성능을 확인하세요.",
    ],
    "pressure-sensors": [
      "PDM5는 유로의 압력을 측정합니다. 측정 신호를 통해 펌프 토출부의 압력 변화를 관찰하고 유로 막힘 여부를 판단할 수 있습니다.",
      "작동 압력과 변동 폭을 고려해 측정 범위를 선택하세요. 사용 유체와 PEEK 유로의 적합성, 제어기의 I²C 통신 지원 여부도 확인하세요.",
    ],
  },
  ru: {
    overview: [
      "Модули FOREACH позволяют обнаруживать пузырьки в прозрачных трубках и контролировать давление в жидкостном тракте. Детектор ABD различает воздух и жидкость, а датчик PDM5 измеряет давление.",
    ],
    "air-bubble-detectors": [
      "Инфракрасный детектор ABD распознаёт пузырьки, капли и границу между воздухом и жидкостью через стенку прозрачной трубки. Детектор не соприкасается с жидкостью.",
      "При выборе учитывайте наружный диаметр трубки, толщину и прозрачность её стенки. Проверьте работу детектора с используемой жидкостью при рабочем расходе.",
    ],
    "pressure-sensors": [
      "Датчик PDM5 измеряет давление в жидкостном тракте. По его сигналу можно отслеживать давление на выходе насоса и выявлять возможные засоры.",
      "Выберите диапазон измерения с учётом рабочего давления и его колебаний. Проверьте совместимость жидкости с каналом из PEEK и наличие интерфейса I²C у контроллера.",
    ],
  },
};

function hasIntroduction(locale: ControlLocale): locale is keyof typeof introductions {
  return locale in introductions;
}

export function getControlOverviewParagraphs(locale: ControlLocale) {
  return hasIntroduction(locale) ? introductions[locale].overview : undefined;
}

export function getLocalizedControlIntro(locale: ControlLocale, id: string): FittingIntroZh | undefined {
  const type = controlTypesEn.find(t => t.id === id);
  if (!type || !hasIntroduction(locale)) return;
  const title = controlLabels[locale][type.id];
  const model = type.modelSlug.split("-")[0].toUpperCase();
  return {
    title,
    paragraphs: introductions[locale][type.id],
    image: { src: type.image, alt: "FOREACH " + model + " · " + title, width: 1500, height: 1500 },
    features: [],
  };
}
