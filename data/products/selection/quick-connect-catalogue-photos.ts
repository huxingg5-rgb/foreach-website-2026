type CataloguePhoto = { filename: string; alts: Record<string, string> };

const root = "/images/products/fittings/quick-connect-fittings/photos/";

const photos: Record<string, CataloguePhoto> = {
  elbow: {
    filename: "90-degree-elbow-quick-connect-fittings-photo.webp",
    alts: {
      zh: "L 型快速连接接头实拍合照，展示白色、米黄色和灰色的 90° 软管宝塔弯头组合",
      en: "Photograph of 90° elbow quick-disconnect couplings with hose-barb ends in white, cream and gray",
      es: "Fotografía de acoplamientos rápidos en codo de 90° con espigas para tubo flexible en blanco, crema y gris",
      fr: "Photo de raccords rapides coudés à 90° à embouts cannelés pour tuyau, blancs, crème et gris",
      ko: "흰색, 크림색 및 회색의 호스 바브 끝단이 있는 90° 엘보형 퀵 커넥트 커플링 실물 단체 사진",
      ru: "Групповое фото белых, кремовых и серых угловых быстроразъёмных соединений на 90° со штуцерами-ёлочками",
      de: "Gruppenfoto von 90°-Winkel-Schnellverschlusskupplungen mit Schlauchtüllen in Weiß, Creme und Grau",
      it: "Foto di gruppo di innesti rapidi a gomito a 90° con estremità portagomma, bianchi, crema e grigi",
      hi: "होज़ बार्ब वाले सिरों की सफेद, क्रीम और स्लेटी रंग की 90° एल्बो क्विक-कनेक्ट कपलिंग की समूह तस्वीर",
    },
  },
  "hose-barb": {
    filename: "straight-hose-barb-quick-connect-fittings-photo.webp",
    alts: {
      zh: "直通软管宝塔快插接头实拍合照，展示白色、米黄色和灰色款",
      en: "Photograph of straight hose-barb quick-disconnect couplings in white, cream and gray",
      es: "Fotografía de acoplamientos rápidos rectos con espiga para tubo flexible en blanco, crema y gris",
      fr: "Photo de raccords rapides droits à embout cannelé pour tuyau, blancs, crème et gris",
      ko: "흰색, 크림색 및 회색 직선형 호스 바브 퀵 커넥트 커플링 실물 단체 사진",
      ru: "Групповое фото белых, кремовых и серых прямых быстроразъёмных соединений со штуцером-ёлочкой",
      de: "Gruppenfoto gerader Schnellverschlusskupplungen mit Schlauchtülle in Weiß, Creme und Grau",
      it: "Foto di gruppo di innesti rapidi diritti portagomma bianchi, crema e grigi",
      hi: "सफेद, क्रीम और स्लेटी रंग की सीधी होज़ बार्ब क्विक-कनेक्ट कपलिंग की समूह तस्वीर",
    },
  },
  npt: {
    filename: "npt-thread-quick-connect-fittings-photo.webp",
    alts: {
      zh: "NPT 外螺纹尾端快插接头实拍合照，展示白色、米黄色和灰色款",
      en: "Photograph of quick-disconnect couplings with NPT male-thread ends in white, cream and gray",
      es: "Fotografía de acoplamientos rápidos con extremos de rosca NPT macho en blanco, crema y gris",
      fr: "Photo de raccords rapides à extrémité filetée NPT mâle, blancs, crème et gris",
      ko: "흰색, 크림색 및 회색 NPT 수나사 끝단 퀵 커넥트 커플링 실물 단체 사진",
      ru: "Групповое фото белых, кремовых и серых быстроразъёмных соединений с наружной резьбой NPT",
      de: "Gruppenfoto von Schnellverschlusskupplungen mit NPT-Außengewinde in Weiß, Creme und Grau",
      it: "Foto di gruppo di innesti rapidi con estremità filettata NPT maschio, bianchi, crema e grigi",
      hi: "सफेद, क्रीम और स्लेटी रंग की NPT बाहरी थ्रेड वाले सिरों की क्विक-कनेक्ट कपलिंग की समूह तस्वीर",
    },
  },
  bulkhead: {
    filename: "bulkhead-quick-connect-fittings-photo.webp",
    alts: {
      zh: "穿板式快插接头实拍合照，可见面板安装螺纹和固定螺母",
      en: "Photograph of bulkhead quick-disconnect couplings showing panel-mount threads and retaining nuts",
      es: "Fotografía de acoplamientos rápidos pasamuros con roscas de montaje en panel y tuercas de fijación visibles",
      fr: "Photo de raccords rapides passe-cloison montrant les filetages de montage sur panneau et les écrous de fixation",
      ko: "패널 장착 나사산과 고정 너트가 보이는 벌크헤드 퀵 커넥트 커플링 실물 단체 사진",
      ru: "Групповое фото панельных быстроразъёмных соединений с видимыми монтажной резьбой и крепёжными гайками",
      de: "Gruppenfoto von Schnellverschlusskupplungen für den Schalttafeleinbau mit sichtbaren Montagegewinden und Befestigungsmuttern",
      it: "Foto di gruppo di innesti rapidi passaparete con filettature di montaggio a pannello e dadi di fissaggio visibili",
      hi: "पैनल पर लगाने की थ्रेड और फिक्सिंग नट दिखाती बल्कहेड क्विक-कनेक्ट कपलिंग की समूह तस्वीर",
    },
  },
  valved: {
    filename: "valved-quick-connect-fittings-photo.webp",
    alts: {
      zh: "带阀快插接头实拍合照，展示白色与米黄色款",
      en: "Photograph of valved quick-disconnect couplings in white and cream",
      es: "Fotografía de acoplamientos rápidos con válvula en blanco y crema",
      fr: "Photo de raccords rapides à clapet, blancs et crème",
      ko: "흰색 및 크림색 밸브 내장형 퀵 커넥트 커플링 실물 단체 사진",
      ru: "Групповое фото белых и кремовых быстроразъёмных соединений с клапаном",
      de: "Gruppenfoto weißer und cremefarbener Schnellverschlusskupplungen mit Ventil",
      it: "Foto di gruppo di innesti rapidi con valvola, bianchi e crema",
      hi: "सफेद और क्रीम रंग की वाल्व वाली क्विक-कनेक्ट कपलिंग की समूह तस्वीर",
    },
  },
  "1-4-inch-hose-barb": {
    filename: "bulkhead-quick-connect-coupled-group-photo.webp",
    alts: {
      zh: "穿板式快插接头连接状态实拍合照，展示白色与米黄色款、软管宝塔接口和固定螺母",
      en: "Photograph of coupled bulkhead quick-disconnect fittings in white and cream, showing hose-barb ends and retaining nuts",
      es: "Fotografía de acoplamientos rápidos pasamuros conectados en blanco y crema, con espigas para tubo flexible y tuercas de fijación",
      fr: "Photo de raccords rapides passe-cloison accouplés, blancs et crème, avec embouts cannelés pour tuyau et écrous de fixation",
      ko: "흰색 및 크림색 벌크헤드 퀵 커넥트 피팅의 연결 상태 실물 단체 사진, 호스 바브 끝단과 고정 너트가 보이는 모습",
      ru: "Групповое фото соединённых белых и кремовых панельных быстроразъёмных фитингов со штуцерами-ёлочками и крепёжными гайками",
      de: "Gruppenfoto verbundener weißer und cremefarbener Schnellverschlusskupplungen für den Schalttafeleinbau mit Schlauchtüllen und Befestigungsmuttern",
      it: "Foto di gruppo di innesti rapidi passaparete collegati, bianchi e crema, con estremità portagomma e dadi di fissaggio",
      hi: "जुड़ी हुई सफेद और क्रीम रंग की बल्कहेड क्विक-कनेक्ट फिटिंग की समूह तस्वीर, जिसमें होज़ बार्ब वाले सिरे और फिक्सिंग नट दिखते हैं",
    },
  },
};

export function getQuickConnectCataloguePhoto(category: string, locale = "zh") {
  const photo = photos[category];
  return photo ? { src: root + photo.filename, alt: photo.alts[locale] ?? photo.alts.zh } : undefined;
}

export function getQuickConnectCataloguePhotoAlt(src: string, locale: string) {
  const photo = Object.values(photos).find(photo => root + photo.filename === src);
  return photo ? photo.alts[locale] ?? photo.alts.zh : undefined;
}
