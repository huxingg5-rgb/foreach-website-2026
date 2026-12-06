import { fittingText, formatFittingSpecificationValues, type FittingLocale } from "@/data/products/detail/fitting-ui.intl";
import type { StandaloneFittingOption } from "./standalone-fitting-selection";

const labels: Record<FittingLocale, readonly string[]> = {
  "zh": ["产品系列","接头结构","接口形式","适配软管内径","接管端 {n} 适配软管内径","本体材质选项","颜色选项"],
  "en": ["Product Series","Fitting Geometry","Port Arrangement","Tubing ID Options","Port {n} Tubing ID Options","Body Material Options","Color Options"],
  "es": ["Serie","Geometría del racor","Configuración de las conexiones","Diámetros interiores de tubo compatibles","Diámetros interiores de tubo en la conexión {n}","Materiales del cuerpo","Colores"],
  "fr": ["Série","Géométrie du raccord","Disposition des orifices","Diamètres intérieurs de tuyau compatibles","Diamètres intérieurs de tuyau côté {n}","Matériaux du corps","Couleurs"],
  "ko": ["제품 시리즈","피팅 형상","포트 구성","적용 튜브 내경","포트 {n} 적용 튜브 내경","본체 재질","색상 옵션"],
  "ru": ["Серия","Форма фитинга","Конфигурация портов","Внутренний диаметр трубки","Внутренний диаметр трубки для порта {n}","Материалы корпуса","Цвета"],
};

const translatedGeometry: Record<string, readonly string[]> = {
  "T型": ["Tee","En T","En T","T자형","Тройник"],
  "L型": ["90° elbow","Codo de 90°","Coude à 90°","90° 엘보","Угольник 90°"],
  "Y型": ["Y-tee","En Y","En Y","Y자형","Y-образный тройник"],
  "直通型": ["Straight union","Unión recta","Raccord droit","직선 유니온","Прямая муфта"],
  "倒刺堵头": ["Barbed plug","Tapón con espiga","Bouchon cannelé","바브 플러그","Заглушка со штуцером"],
};

export function getBarbedSeriesSpecifications(options: readonly StandaloneFittingOption[], locale: FittingLocale) {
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
  const geometryIndex = ["en", "es", "fr", "ko", "ru"].indexOf(locale);

  return fields.flatMap(([key, label]) => {
    const values = [...new Set(options.map(option => option.attributes[key]?.trim()).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, locale, { numeric: true }));
    if (!values.length) return [];

    const formatted = values.map(value => {
      if (key === "family") return isChinese ? value + " 系列" : locale === "en" ? value + " Series" : value;
      if (key === "ports") return fittingText(value.replace("异径", "变径"), locale);
      if (key === "shape" && !isChinese) return translatedGeometry[value]?.[geometryIndex] ?? fittingText(value, locale);
      return fittingText(value, locale);
    });
    const value = formatFittingSpecificationValues(formatted, locale);
    return [{ label, value }];
  });
}
