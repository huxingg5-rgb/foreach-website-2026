type CataloguePhoto = { src: string; alts: Record<string, string> };

const root = "/images/products/fittings/thread-to-barbed-fittings/photos/";

const photos: Record<string, CataloguePhoto> = {
  "thread-to-barbed-fittings/thread-seal": {
    src: root + "sa-male-thread-to-hose-barb-straight-fittings-photo.webp",
    alts: {
      zh: "外螺纹转宝塔直通接头实拍合照，展示白色和半透明款",
      en: "Photograph of straight male-thread-to-hose-barb fittings in white and translucent variants",
      es: "Fotografía de racores rectos de rosca macho a espiga en versiones blancas y translúcidas",
      fr: "Photo de raccords droits à filetage mâle et embout cannelé, blancs et translucides",
      ko: "흰색 및 반투명 수나사-호스 바브 직선 피팅 실물 단체 사진",
      ru: "Групповое фото белых и полупрозрачных прямых фитингов с наружной резьбой и штуцером-ёлочкой",
      de: "Gruppenfoto gerader Fittings mit Außengewinde und Schlauchtülle in Weiß und transluzenter Ausführung",
      it: "Foto di gruppo di raccordi diritti con filettatura maschio e portagomma, bianchi e traslucidi",
      hi: "बाहरी थ्रेड से होज़ बार्ब जोड़ने वाली सफेद और पारभासी सीधी फिटिंग की समूह तस्वीर",
    },
  },
  "thread-to-barbed-fittings/bottom-seal": {
    src: root + "sb-sbs-flat-bottom-thread-to-hose-barb-fittings-photo.webp",
    alts: {
      zh: "平底密封螺纹转倒刺接头实拍合照，展示黑色、白色和半透明款",
      en: "Photograph of flat-bottom-seal thread-to-hose-barb fittings in black, white and translucent variants",
      es: "Fotografía de racores de rosca a espiga con sellado de fondo plano, en negro, blanco y translúcido",
      fr: "Photo de raccords filetés à embout cannelé pour étanchéité à fond plat, noirs, blancs et translucides",
      ko: "검은색, 흰색 및 반투명 평저 밀봉 나사-호스 바브 피팅 실물 단체 사진",
      ru: "Групповое фото чёрных, белых и полупрозрачных резьбовых фитингов со штуцером-ёлочкой и уплотнением по плоскому дну",
      de: "Gruppenfoto schwarzer, weißer und transluzenter Fittings mit Gewinde, Schlauchtülle und Flachbodendichtung",
      it: "Foto di gruppo di raccordi filettati con portagomma e tenuta sul fondo piatto, neri, bianchi e traslucidi",
      hi: "सपाट तल पर सील बनाने वाली काली, सफेद और पारभासी थ्रेड-टू-होज़-बार्ब फिटिंग की समूह तस्वीर",
    },
  },
  "thread-to-barbed-fittings/elbow": {
    src: root + "sal-90-degree-thread-to-hose-barb-elbow-fittings-photo.webp",
    alts: {
      zh: "90°外螺纹转倒刺弯头实拍合照，展示白色和半透明款",
      en: "Photograph of 90° male-thread-to-hose-barb elbow fittings in white and translucent variants",
      es: "Fotografía de codos de 90° de rosca macho a espiga en versiones blancas y translúcidas",
      fr: "Photo de coudes à 90° à filetage mâle et embout cannelé, blancs et translucides",
      ko: "흰색 및 반투명 90° 수나사-호스 바브 엘보 피팅 실물 단체 사진",
      ru: "Групповое фото белых и полупрозрачных угловых фитингов на 90° с наружной резьбой и штуцером-ёлочкой",
      de: "Gruppenfoto weißer und transluzenter 90°-Winkelfittings mit Außengewinde und Schlauchtülle",
      it: "Foto di gruppo di gomiti a 90° con filettatura maschio e portagomma, bianchi e traslucidi",
      hi: "बाहरी थ्रेड से होज़ बार्ब जोड़ने वाली सफेद और पारभासी 90° एल्बो फिटिंग की समूह तस्वीर",
    },
  },
};

export function getThreadToBarbedCataloguePhoto(groupKey: string, locale = "zh") {
  const photo = photos[groupKey];
  return photo ? { src: photo.src, alt: photo.alts[locale] ?? photo.alts.zh } : undefined;
}

export function getThreadToBarbedCataloguePhotoAlt(src: string, locale: string) {
  const photo = Object.values(photos).find(photo => photo.src === src);
  return photo ? photo.alts[locale] ?? photo.alts.zh : undefined;
}
