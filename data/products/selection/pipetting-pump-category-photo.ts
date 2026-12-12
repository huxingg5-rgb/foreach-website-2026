const src = "/images/products/pumps/product-types/pipetting-pumps/foreach-pipetting-pumps-overhead-group-photo.webp";

const alts: Record<string, string> = {
  zh: "恒永达气体置换式移液泵俯视实拍，展示三款移液模块",
  en: "Overhead photograph of three FOREACH air displacement pipetting modules",
  es: "Fotografía cenital de tres módulos de pipeteo por desplazamiento de aire FOREACH",
  fr: "Photo en vue de dessus de trois modules de pipetage à déplacement d’air FOREACH",
  ko: "FOREACH 공기 치환식 피펫팅 모듈 세 종류를 위에서 촬영한 실물 사진",
  ru: "Фото сверху трёх пипетирующих модулей FOREACH с воздушным вытеснением",
  de: "Draufsicht auf drei Pipettiermodule von FOREACH mit Luftverdrängung",
  it: "Foto dall’alto di tre moduli di pipettaggio a spostamento d’aria FOREACH",
  hi: "FOREACH के तीन वायु विस्थापन पिपेटिंग मॉड्यूल की ऊपर से ली गई वास्तविक तस्वीर",
};

export function getPipettingPumpCategoryPhoto(locale: string) {
  return { src, alt: alts[locale === "zh-CN" ? "zh" : locale] ?? alts.en };
}
