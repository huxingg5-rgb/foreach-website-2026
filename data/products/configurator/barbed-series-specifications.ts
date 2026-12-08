import { fittingText, formatFittingSpecificationValues, type FittingSpecificationLocale } from "@/data/products/detail/fitting-ui.intl";
import type { StandaloneFittingOption } from "./standalone-fitting-selection";

const labels: Record<FittingSpecificationLocale, readonly string[]> = {
  "zh": ["产品系列","接头结构","接口形式","适配软管内径","接管端 {n} 适配软管内径","本体材质选项","颜色选项"],
  "en": ["Product Series","Fitting Geometry","Port Arrangement","Tubing ID Options","Port {n} Tubing ID Options","Body Material Options","Color Options"],
  "es": ["Serie","Geometría del racor","Configuración de las conexiones","Diámetros interiores de tubo compatibles","Diámetros interiores de tubo en la conexión {n}","Materiales del cuerpo","Colores"],
  "fr": ["Série","Géométrie du raccord","Disposition des orifices","Diamètres intérieurs de tuyau compatibles","Diamètres intérieurs de tuyau côté {n}","Matériaux du corps","Couleurs"],
  "ko": ["제품 시리즈","피팅 형상","포트 구성","적용 튜브 내경","포트 {n} 적용 튜브 내경","본체 재질","색상 옵션"],
  "ru": ["Серия","Форма фитинга","Конфигурация портов","Внутренний диаметр трубки","Внутренний диаметр трубки для порта {n}","Материалы корпуса","Цвета"],
  "de": ["Baureihe", "Bauform", "Anschlussanordnung", "Passende Schlauchinnendurchmesser", "Passende Schlauchinnendurchmesser für Anschluss {n}", "Gehäusewerkstoffe", "Farben"],
  "it": ["Serie", "Geometria del raccordo", "Configurazione degli attacchi", "Diametri interni dei tubi compatibili", "Diametri interni dei tubi per l’attacco {n}", "Materiali del corpo", "Colori"],
  "hi": ["उत्पाद सीरीज़", "फिटिंग का आकार", "पोर्ट विन्यास", "उपयुक्त ट्यूब के आंतरिक व्यास", "पोर्ट {n} के लिए उपयुक्त ट्यूब के आंतरिक व्यास", "बॉडी की सामग्री के विकल्प", "रंगों के विकल्प"],
};

const translatedGeometry: Record<string, readonly string[]> = {
  "T型": ["Tee", "En T", "En T", "T자형", "Тройник", "T-Verbinder", "Raccordo a T", "टी-जोड़"],
  "L型": ["90° elbow", "Codo de 90°", "Coude à 90°", "90° 엘보", "Угольник 90°", "90°-Winkelverbinder", "Gomito a 90°", "90° एल्बो"],
  "Y型": ["Y-tee", "En Y", "En Y", "Y자형", "Y-образный тройник", "Y-Verbinder", "Raccordo a Y", "वाई-जोड़"],
  "直通型": ["Straight union", "Unión recta", "Raccord droit", "직선 유니온", "Прямая муфта", "Gerader Schlauchverbinder", "Raccordo diritto", "सीधा जोड़"],
  "倒刺堵头": ["Barbed plug", "Tapón con espiga", "Bouchon cannelé", "바브 플러그", "Заглушка со штуцером", "Schlauchstopfen mit Tüllenprofil", "Tappo portagomma", "बार्ब प्लग"],
};

const translatedDraftPorts: Record<string, readonly string[]> = {
  "2通等径": ["2 Anschlüsse mit gleichem Durchmesser", "2 attacchi di pari diametro", "दो पोर्ट, समान व्यास"],
  "2通异径": ["2 Anschlüsse mit unterschiedlichen Durchmessern", "2 attacchi di diametro diverso", "दो पोर्ट, अलग-अलग व्यास"],
  "3通等径": ["3 Anschlüsse mit gleichem Durchmesser", "3 attacchi di pari diametro", "तीन पोर्ट, समान व्यास"],
  "3通异径": ["3 Anschlüsse mit unterschiedlichen Durchmessern", "3 attacchi di diametro diverso", "तीन पोर्ट, अलग-अलग व्यास"],
  "单端堵头": ["Schlauchstopfen", "Tappo per tubo", "ट्यूब प्लग"],
};

export function getBarbedSeriesSpecifications(options: readonly StandaloneFittingOption[], locale: FittingSpecificationLocale) {
  const isChinese = locale === "zh";
  const isReducing = options.some(option => option.attributes.ports.endsWith("异径"));
  const [series, shape, ports, tube, portTube, material, color] = labels[locale];
  const sizeFields = isReducing ? [1, 2, 3].map(port => [
    "tube" + port, portTube.replace("{n}", String(port)),
  ]) : [["tube1", tube]];

  const fields = [
    ["family", series],
    ["shape", shape],
    ["ports", ports],
    ...sizeFields,
    ["material", material],
    ["color", color],
  ];
  const geometryIndex = ["en", "es", "fr", "ko", "ru", "de", "it", "hi"].indexOf(locale);
  const draftPortIndex = ["de", "it", "hi"].indexOf(locale);

  return fields.flatMap(([key, label]) => {
    const values = [...new Set(options.map(option => option.attributes[key]?.trim()).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, locale, { numeric: true }));
    if (!values.length) return [];

    const formatted = values.map(value => {
      if (key === "family") return isChinese ? value + " 系列" : locale === "en" ? value + " Series" : value;
      if (key === "ports") return translatedDraftPorts[value]?.[draftPortIndex] ?? fittingText(value.replace("异径", "变径"), locale);
      if (key === "shape" && !isChinese) return translatedGeometry[value]?.[geometryIndex] ?? fittingText(value, locale);
      return fittingText(value, locale);
    });
    const value = formatFittingSpecificationValues(formatted, locale);
    return [{ label, value }];
  });
}
