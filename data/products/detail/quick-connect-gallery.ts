export const quickConnectSupplementaryImage =
  "/images/resources/technical-articles/quick-disconnect-fitting/quick-disconnect-fittings-photo.webp";

export function appendQuickConnectSupplementaryImage(images: readonly string[] = []): string[] {
  return images.includes(quickConnectSupplementaryImage)
    ? [...images]
    : [...images, quickConnectSupplementaryImage];
}

const supplementaryImageAlts: Record<string, string> = {
  zh: "恒永达快插接头产品合照：三款不同尺寸与形状的接头",
  en: "FOREACH quick disconnect fitting family photo: three sizes and configurations",
  es: "Foto de la familia de acoplamientos rápidos FOREACH: tres tamaños y configuraciones",
  fr: "Photo de la gamme de raccords rapides FOREACH : trois tailles et configurations",
  ko: "FOREACH 퀵 디스커넥트 피팅 제품군 사진: 크기와 형상이 다른 세 종류",
  ru: "Фото серии быстроразъёмных соединений FOREACH: три размера и конфигурации",
  de: "FOREACH Schnellverschlusskupplungen in drei Größen und Ausführungen",
  it: "Gamma di innesti rapidi FOREACH in tre misure e configurazioni",
  hi: "FOREACH की क्विक-कनेक्ट कपलिंग के तीन आकार और कॉन्फ़िगरेशन",
};

export function getQuickConnectSupplementaryImageAlt(locale: string): string {
  return supplementaryImageAlts[locale] ?? supplementaryImageAlts.zh;
}

type QuickConnectPhotoAlt = Record<"zh" | "en" | "es" | "fr" | "ko" | "ru" | "de" | "it" | "hi", string>;

const hoseBarbQuickConnectPhotos: { filename: string; alt: QuickConnectPhotoAlt }[] = [
  {
    filename: "q60-gray-bulkhead-elbow-quick-connect-coupled.webp",
    alt: {
      zh: "灰色 Q60 L 型快插接头连接状态，90°宝塔弯头公端与穿板式宝塔母端配对",
      en: "Gray Q60 elbow quick-disconnect coupling with a 90° hose-barb plug connected to a bulkhead hose-barb socket",
      es: "Acoplamiento rápido acodado gris Q60, con un conector macho de espiga a 90° conectado a un cuerpo hembra pasamuros con espiga para tubo flexible",
      fr: "Raccord rapide coudé gris Q60, embout mâle cannelé à 90° accouplé au corps femelle passe-cloison à embout cannelé",
      ko: "90° 호스 바브 플러그와 벌크헤드형 호스 바브 소켓이 연결된 회색 Q60 엘보형 퀵 커넥트 커플링",
      ru: "Серое угловое быстроразъёмное соединение Q60: ниппель со штуцером-ёлочкой под 90° соединён с панельной муфтой со штуцером-ёлочкой",
      de: "Graue Q60-Winkel-Schnellverschlusskupplung mit 90°-Schlauchtüllenstecker und verbundener Einbaubuchse mit Schlauchtülle",
      it: "Innesto rapido a gomito grigio Q60 con maschio portagomma a 90° collegato a una presa femmina portagomma passaparete",
      hi: "स्लेटी Q60 एल्बो क्विक-कनेक्ट कपलिंग में 90° होज़ बार्ब वाला मेल प्लग बल्कहेड होज़ बार्ब वाले फ़ीमेल सॉकेट से जुड़ा हुआ",
    },
  },
  {
    filename: "yellow-hose-barb-elbow-quick-connect-coupled.webp",
    alt: {
      zh: "黄色 L 型软管宝塔快插接头连接状态，展示90°弯头与软管接口",
      en: "Yellow hose-barb elbow quick-disconnect coupling with male and female halves connected, showing the 90° elbow and hose-barb ends",
      es: "Acoplamiento rápido acodado amarillo con las mitades macho y hembra conectadas, mostrando el codo de 90° y las espigas para tubo flexible",
      fr: "Raccord rapide coudé jaune, parties mâle et femelle accouplées, montrant le coude à 90° et les embouts cannelés pour tuyau",
      ko: "수형과 암형이 연결된 노란색 호스 바브 엘보형 퀵 커넥트 커플링, 90° 엘보와 호스 바브 끝단이 보이는 모습",
      ru: "Жёлтое угловое быстроразъёмное соединение с соединёнными ниппелем и муфтой: видны отвод под 90° и штуцеры-ёлочки для шланга",
      de: "Gelbe Winkel-Schnellverschlusskupplung mit verbundenem Stecker und Buchse, sichtbarem 90°-Winkel und Schlauchtüllen",
      it: "Innesto rapido a gomito giallo con maschio e presa femmina collegati, con gomito a 90° ed estremità portagomma visibili",
      hi: "पीली होज़ बार्ब एल्बो क्विक-कनेक्ट कपलिंग के जुड़े मेल और फ़ीमेल भाग, 90° एल्बो और होज़ बार्ब वाले सिरे दिखाई देते हैं",
    },
  },
  {
    filename: "white-bulkhead-elbow-quick-connect-disconnected.webp",
    alt: {
      zh: "白色 L 型快插接头分离状态，展示90°宝塔弯头公端和穿板式宝塔母端",
      en: "White elbow quick-disconnect coupling with the 90° hose-barb plug and bulkhead hose-barb socket separated",
      es: "Acoplamiento rápido acodado blanco con el conector macho de espiga a 90° y el cuerpo hembra pasamuros con espiga separados",
      fr: "Raccord rapide coudé blanc, embout mâle cannelé à 90° et corps femelle passe-cloison à embout cannelé séparés",
      ko: "90° 호스 바브 플러그와 벌크헤드형 호스 바브 소켓이 분리된 흰색 엘보형 퀵 커넥트 커플링",
      ru: "Белое угловое быстроразъёмное соединение: ниппель со штуцером-ёлочкой под 90° и панельная муфта со штуцером-ёлочкой разъединены",
      de: "Weiße Winkel-Schnellverschlusskupplung mit getrenntem 90°-Schlauchtüllenstecker und Einbaubuchse mit Schlauchtülle",
      it: "Innesto rapido a gomito bianco con maschio portagomma a 90° e presa femmina portagomma passaparete separati",
      hi: "सफेद एल्बो क्विक-कनेक्ट कपलिंग में 90° होज़ बार्ब वाला मेल प्लग और बल्कहेड होज़ बार्ब वाला फ़ीमेल सॉकेट अलग-अलग",
    },
  },
];

const valvedQuickConnectPhotos: { filename: string; alt: QuickConnectPhotoAlt }[] = [
  {
    filename: "white-threaded-straight-quick-connect-disconnected.webp",
    alt: {
      zh: "白色带阀直通快插接头公母端分离状态，展示两端外螺纹接口与密封圈",
      en: "White valved straight quick-disconnect coupling with plug and socket separated, showing male-thread ports at both ends and an O-ring",
      es: "Acoplamiento rápido recto blanco con válvula, conector y cuerpo separados, mostrando roscas exteriores en ambos extremos y una junta tórica",
      fr: "Raccord rapide droit blanc à clapet, embout et corps séparés, montrant les filetages extérieurs aux deux extrémités et un joint torique",
      ko: "플러그와 소켓이 분리된 흰색 밸브 내장형 직선 퀵 커넥트 커플링, 양 끝의 수나사 포트와 O링이 보이는 모습",
      ru: "Белое прямое быстроразъёмное соединение с клапаном: ниппель и муфта разъединены, видны наружная резьба на обоих концах и уплотнительное кольцо",
      de: "Weiße gerade Schnellverschlusskupplung mit Ventil, getrenntem Stecker und Buchse sowie sichtbaren Außengewinden an beiden Enden und einem O-Ring",
      it: "Innesto rapido diritto bianco con valvola, maschio e presa separati, con filettature esterne alle due estremità e un O-ring visibili",
      hi: "अलग प्लग और सॉकेट वाली सफेद सीधी वाल्वयुक्त क्विक-कनेक्ट कपलिंग, दोनों सिरों पर बाहरी थ्रेड वाले पोर्ट और एक O-रिंग दिखाई देते हैं",
    },
  },
  {
    filename: "yellow-thread-to-hose-barb-quick-connect-disconnected.webp",
    alt: {
      zh: "黄色带阀快插接头公母端分离状态，展示外螺纹公端与穿板式软管宝塔母端",
      en: "Yellow valved quick-disconnect coupling with plug and socket separated, showing a male-thread plug and a panel-mount hose-barb socket",
      es: "Acoplamiento rápido amarillo con válvula, conector y cuerpo separados, mostrando un conector de rosca exterior y un cuerpo hembra pasamuros con espiga para tubo flexible",
      fr: "Raccord rapide jaune à clapet, embout et corps séparés, montrant un embout mâle à filetage extérieur et un corps femelle passe-cloison à embout cannelé",
      ko: "플러그와 소켓이 분리된 노란색 밸브 내장형 퀵 커넥트 커플링, 수나사 플러그와 패널 장착형 호스 바브 소켓이 보이는 모습",
      ru: "Жёлтое быстроразъёмное соединение с клапаном: ниппель и муфта разъединены, показаны ниппель с наружной резьбой и панельная муфта со штуцером-ёлочкой",
      de: "Gelbe Schnellverschlusskupplung mit Ventil, getrenntem Stecker mit Außengewinde und Buchse mit Schlauchtülle für den Schalttafeleinbau",
      it: "Innesto rapido giallo con valvola, maschio e presa separati, con maschio a filettatura esterna e presa femmina portagomma passaparete",
      hi: "अलग प्लग और सॉकेट वाली पीली वाल्वयुक्त क्विक-कनेक्ट कपलिंग, बाहरी थ्रेड वाला मेल प्लग और पैनल-माउंट होज़ बार्ब वाला फ़ीमेल सॉकेट दिखाई देते हैं",
    },
  },
  {
    filename: "q60-valved-bulkhead-hose-barb-quick-connect-disconnected.webp",
    alt: {
      zh: "灰色 Q60 带阀快插接头分离状态，展示穿板式宝塔母端与 90° 宝塔弯头公端",
      en: "Gray Q60 valved quick-disconnect coupling with separated panel-mount hose-barb socket and 90° hose-barb elbow plug",
      es: "Acoplamiento rápido Q60 gris con válvula, con cuerpo hembra pasamuros de espiga y conector macho acodado de 90° con espiga separados",
      fr: "Raccord rapide Q60 gris à clapet, avec corps femelle passe-cloison à embout cannelé et embout mâle cannelé coudé à 90°, séparés",
      ko: "패널 장착형 호스 바브 소켓과 90° 호스 바브 엘보 플러그가 분리된 회색 Q60 밸브 내장형 퀵 커넥트 커플링",
      ru: "Серое быстроразъёмное соединение Q60 с клапаном: панельная муфта со штуцером-ёлочкой и угловой ниппель на 90° со штуцером-ёлочкой разъединены",
      de: "Graue Q60-Schnellverschlusskupplung mit Ventil, getrennt dargestellt als Buchse mit Schlauchtülle für den Schalttafeleinbau und 90°-Winkelstecker mit Schlauchtülle",
      it: "Innesto rapido Q60 grigio con valvola, con presa femmina portagomma passaparete e maschio portagomma a gomito a 90° separati",
      hi: "अलग पैनल-माउंट होज़ बार्ब फ़ीमेल सॉकेट और 90° होज़ बार्ब एल्बो मेल प्लग वाली स्लेटी Q60 वाल्वयुक्त क्विक-कनेक्ट कपलिंग",
    },
  },
  {
    filename: "white-valved-bulkhead-hose-barb-quick-connect-disconnected.webp",
    alt: {
      zh: "白色带阀快插接头分离状态，展示穿板式宝塔母端与 90° 宝塔弯头公端",
      en: "White valved quick-disconnect coupling with separated panel-mount hose-barb socket and 90° hose-barb elbow plug",
      es: "Acoplamiento rápido blanco con válvula, con cuerpo hembra pasamuros de espiga y conector macho acodado de 90° con espiga separados",
      fr: "Raccord rapide blanc à clapet, avec corps femelle passe-cloison à embout cannelé et embout mâle cannelé coudé à 90°, séparés",
      ko: "패널 장착형 호스 바브 소켓과 90° 호스 바브 엘보 플러그가 분리된 흰색 밸브 내장형 퀵 커넥트 커플링",
      ru: "Белое быстроразъёмное соединение с клапаном: панельная муфта со штуцером-ёлочкой и угловой ниппель на 90° со штуцером-ёлочкой разъединены",
      de: "Weiße Schnellverschlusskupplung mit Ventil, getrennt dargestellt als Buchse mit Schlauchtülle für den Schalttafeleinbau und 90°-Winkelstecker mit Schlauchtülle",
      it: "Innesto rapido bianco con valvola, con presa femmina portagomma passaparete e maschio portagomma a gomito a 90° separati",
      hi: "अलग पैनल-माउंट होज़ बार्ब फ़ीमेल सॉकेट और 90° होज़ बार्ब एल्बो मेल प्लग वाली सफेद वाल्वयुक्त क्विक-कनेक्ट कपलिंग",
    },
  },
];

const nptQuickConnectPhotos: { filename: string; alt: QuickConnectPhotoAlt }[] = [
  {
    filename: "gray-npt-thread-quick-connect-coupled.webp",
    alt: {
      zh: "灰色 NPT 螺纹尾端快插接头连接状态，两端为外螺纹接口",
      en: "Gray NPT-thread quick-disconnect coupling with plug and socket connected and male-thread ports at both ends",
      es: "Acoplamiento rápido gris con extremos roscados NPT, conector y cuerpo conectados y roscas exteriores en ambos extremos",
      fr: "Raccord rapide gris à extrémités filetées NPT, embout et corps accouplés, avec filetages extérieurs aux deux extrémités",
      ko: "수형과 암형이 연결된 회색 NPT 나사형 퀵 커넥트 커플링, 양 끝은 수나사 포트",
      ru: "Серое быстроразъёмное соединение с резьбой NPT: ниппель и муфта соединены, на обоих концах наружная резьба",
      de: "Graue Schnellverschlusskupplung mit NPT-Gewinde, verbundenem Stecker und Buchse sowie Außengewinden an beiden Enden",
      it: "Innesto rapido grigio con estremità filettate NPT, maschio e presa collegati e filettature esterne alle due estremità",
      hi: "जुड़े प्लग और सॉकेट वाली स्लेटी NPT थ्रेड वाली क्विक-कनेक्ट कपलिंग, दोनों सिरों पर बाहरी थ्रेड वाले पोर्ट",
    },
  },
  {
    filename: "yellow-npt-thread-to-hose-barb-quick-connect-disconnected.webp",
    alt: {
      zh: "黄色 NPT 螺纹尾端快插接头分离状态，展示外螺纹公端和穿板式软管宝塔母端",
      en: "Yellow NPT-thread quick-disconnect coupling with plug and socket separated, showing a male-thread plug and a panel-mount hose-barb socket",
      es: "Acoplamiento rápido amarillo con extremo roscado NPT, conector y cuerpo separados, mostrando un conector de rosca exterior y un cuerpo hembra pasamuros con espiga para tubo flexible",
      fr: "Raccord rapide jaune à extrémité filetée NPT, embout et corps séparés, montrant un embout mâle à filetage extérieur et un corps femelle passe-cloison à embout cannelé",
      ko: "플러그와 소켓이 분리된 노란색 NPT 나사형 퀵 커넥트 커플링, 수나사 플러그와 패널 장착형 호스 바브 소켓이 보이는 모습",
      ru: "Жёлтое быстроразъёмное соединение с резьбой NPT: ниппель и муфта разъединены, показаны ниппель с наружной резьбой и панельная муфта со штуцером-ёлочкой",
      de: "Gelbe Schnellverschlusskupplung mit NPT-Gewinde, getrenntem Stecker mit Außengewinde und Buchse mit Schlauchtülle für den Schalttafeleinbau",
      it: "Innesto rapido giallo con estremità filettata NPT, maschio e presa separati, con maschio a filettatura esterna e presa femmina portagomma passaparete",
      hi: "अलग प्लग और सॉकेट वाली पीली NPT थ्रेड वाली क्विक-कनेक्ट कपलिंग, बाहरी थ्रेड वाला मेल प्लग और पैनल-माउंट होज़ बार्ब वाला फ़ीमेल सॉकेट दिखाई देते हैं",
    },
  },
  {
    filename: "white-npt-thread-quick-connect-coupled.webp",
    alt: {
      zh: "白色 NPT 螺纹尾端快插接头连接状态，两端为外螺纹接口",
      en: "White NPT-thread quick-disconnect coupling with plug and socket connected and male-thread ports at both ends",
      es: "Acoplamiento rápido blanco con extremos roscados NPT, conector y cuerpo conectados y roscas exteriores en ambos extremos",
      fr: "Raccord rapide droit blanc à extrémités filetées NPT, embout et corps accouplés, avec filetages extérieurs aux deux extrémités",
      ko: "수형과 암형이 연결된 흰색 NPT 나사형 퀵 커넥트 커플링, 양 끝은 수나사 포트",
      ru: "Белое быстроразъёмное соединение с резьбой NPT: ниппель и муфта соединены, на обоих концах наружная резьба",
      de: "Weiße Schnellverschlusskupplung mit NPT-Gewinde, verbundenem Stecker und Buchse sowie Außengewinden an beiden Enden",
      it: "Innesto rapido bianco con estremità filettate NPT, maschio e presa collegati e filettature esterne alle due estremità",
      hi: "जुड़े प्लग और सॉकेट वाली सफेद NPT थ्रेड वाली क्विक-कनेक्ट कपलिंग, दोनों सिरों पर बाहरी थ्रेड वाले पोर्ट",
    },
  },
  {
    filename: "white-npt-thread-quick-connect-disconnected.webp",
    alt: {
      zh: "白色 NPT 螺纹尾端快插接头分离状态，可见外螺纹接口和密封圈",
      en: "White NPT-thread quick-disconnect coupling with plug and socket separated, showing male-thread ports and O-rings",
      es: "Acoplamiento rápido blanco con extremos roscados NPT, conector y cuerpo separados, mostrando roscas exteriores y juntas tóricas",
      fr: "Raccord rapide blanc à extrémités filetées NPT, embout et corps séparés, montrant les filetages extérieurs et les joints toriques",
      ko: "플러그와 소켓이 분리된 흰색 NPT 나사형 퀵 커넥트 커플링, 수나사 포트와 O링이 보이는 모습",
      ru: "Белое быстроразъёмное соединение с резьбой NPT: ниппель и муфта разъединены, видны наружная резьба и уплотнительные кольца",
      de: "Weiße Schnellverschlusskupplung mit NPT-Gewinde, getrenntem Stecker und Buchse, sichtbaren Außengewinden und O-Ringen",
      it: "Innesto rapido bianco con estremità filettate NPT, maschio e presa separati, con filettature esterne e O-ring visibili",
      hi: "अलग प्लग और सॉकेट वाली सफेद NPT थ्रेड वाली क्विक-कनेक्ट कपलिंग, बाहरी थ्रेड वाले पोर्ट और O-रिंग दिखाई देते हैं",
    },
  },
  {
    filename: "yellow-npt-thread-to-hose-barb-quick-connect-coupled.webp",
    alt: {
      zh: "黄色 NPT 螺纹尾端快插接头连接状态，外螺纹公端与穿板式软管宝塔母端配对",
      en: "Yellow NPT-thread quick-disconnect coupling with a male-thread plug connected to a panel-mount hose-barb socket",
      es: "Acoplamiento rápido amarillo con extremo roscado NPT, con un conector de rosca exterior conectado a un cuerpo hembra pasamuros con espiga para tubo flexible",
      fr: "Raccord rapide jaune à extrémité filetée NPT, embout mâle à filetage extérieur accouplé au corps femelle passe-cloison à embout cannelé",
      ko: "수나사 플러그와 패널 장착형 호스 바브 소켓이 연결된 노란색 NPT 나사형 퀵 커넥트 커플링",
      ru: "Жёлтое быстроразъёмное соединение с резьбой NPT: ниппель с наружной резьбой соединён с панельной муфтой со штуцером-ёлочкой",
      de: "Gelbe Schnellverschlusskupplung mit NPT-Gewinde am Stecker und Schlauchtülle an der verbundenen Buchse für den Schalttafeleinbau",
      it: "Innesto rapido giallo con estremità filettata NPT, maschio a filettatura esterna collegato a una presa femmina portagomma passaparete",
      hi: "पीली NPT थ्रेड वाली क्विक-कनेक्ट कपलिंग में बाहरी थ्रेड वाला मेल प्लग पैनल-माउंट होज़ बार्ब वाले फ़ीमेल सॉकेट से जुड़ा हुआ",
    },
  },
  {
    filename: "gray-npt-thread-quick-connect-disconnected.webp",
    alt: {
      zh: "灰色 NPT 螺纹尾端快插接头分离状态，可见外螺纹接口和密封圈",
      en: "Gray NPT-thread quick-disconnect coupling with plug and socket separated, showing male-thread ports and O-rings",
      es: "Acoplamiento rápido gris con extremos roscados NPT, conector y cuerpo separados, mostrando roscas exteriores y juntas tóricas",
      fr: "Raccord rapide gris à extrémités filetées NPT, embout et corps séparés, montrant les filetages extérieurs et les joints toriques",
      ko: "플러그와 소켓이 분리된 회색 NPT 나사형 퀵 커넥트 커플링, 수나사 포트와 O링이 보이는 모습",
      ru: "Серое быстроразъёмное соединение с резьбой NPT: ниппель и муфта разъединены, видны наружная резьба и уплотнительные кольца",
      de: "Graue Schnellverschlusskupplung mit NPT-Gewinde, getrenntem Stecker und Buchse, sichtbaren Außengewinden und O-Ringen",
      it: "Innesto rapido grigio con estremità filettate NPT, maschio e presa separati, con filettature esterne e O-ring visibili",
      hi: "अलग प्लग और सॉकेट वाली स्लेटी NPT थ्रेड वाली क्विक-कनेक्ट कपलिंग, बाहरी थ्रेड वाले पोर्ट और O-रिंग दिखाई देते हैं",
    },
  },
];

const elbowQuickConnectPhotos: { filename: string; alt: QuickConnectPhotoAlt }[] = [
  {
    filename: "white-bulkhead-elbow-quick-connect-coupled.webp",
    alt: {
      zh: "白色 L 型快插接头连接状态，90°宝塔弯头公端与穿板式宝塔母端配对",
      en: "White elbow quick-disconnect coupling with a 90° hose-barb plug connected to a bulkhead hose-barb socket",
      es: "Acoplamiento rápido acodado blanco, con un conector macho de espiga a 90° conectado a un cuerpo hembra pasamuros con espiga para tubo flexible",
      fr: "Raccord rapide coudé blanc, embout mâle cannelé à 90° accouplé au corps femelle passe-cloison à embout cannelé",
      ko: "90° 호스 바브 플러그와 벌크헤드형 호스 바브 소켓이 연결된 흰색 엘보형 퀵 커넥트 커플링",
      ru: "Белое угловое быстроразъёмное соединение: ниппель со штуцером-ёлочкой под 90° соединён с панельной муфтой со штуцером-ёлочкой",
      de: "Weiße Winkel-Schnellverschlusskupplung mit 90°-Schlauchtüllenstecker und verbundener Einbaubuchse mit Schlauchtülle",
      it: "Innesto rapido a gomito bianco con maschio portagomma a 90° collegato a una presa femmina portagomma passaparete",
      hi: "सफेद एल्बो क्विक-कनेक्ट कपलिंग में 90° होज़ बार्ब वाला मेल प्लग बल्कहेड होज़ बार्ब वाले फ़ीमेल सॉकेट से जुड़ा हुआ",
    },
  },
  {
    filename: "q60-gray-bulkhead-elbow-quick-connect-coupled.webp",
    alt: {
      zh: "灰色 Q60 L 型快插接头连接状态，90°宝塔弯头公端与穿板式宝塔母端配对",
      en: "Gray Q60 elbow quick-disconnect coupling with a 90° hose-barb plug connected to a bulkhead hose-barb socket",
      es: "Acoplamiento rápido acodado gris Q60, con un conector macho de espiga a 90° conectado a un cuerpo hembra pasamuros con espiga para tubo flexible",
      fr: "Raccord rapide coudé gris Q60, embout mâle cannelé à 90° accouplé au corps femelle passe-cloison à embout cannelé",
      ko: "90° 호스 바브 플러그와 벌크헤드형 호스 바브 소켓이 연결된 회색 Q60 엘보형 퀵 커넥트 커플링",
      ru: "Серое угловое быстроразъёмное соединение Q60: ниппель со штуцером-ёлочкой под 90° соединён с панельной муфтой со штуцером-ёлочкой",
      de: "Graue Q60-Winkel-Schnellverschlusskupplung mit 90°-Schlauchtüllenstecker und verbundener Einbaubuchse mit Schlauchtülle",
      it: "Innesto rapido a gomito grigio Q60 con maschio portagomma a 90° collegato a una presa femmina portagomma passaparete",
      hi: "स्लेटी Q60 एल्बो क्विक-कनेक्ट कपलिंग में 90° होज़ बार्ब वाला मेल प्लग बल्कहेड होज़ बार्ब वाले फ़ीमेल सॉकेट से जुड़ा हुआ",
    },
  },
  {
    filename: "yellow-hose-barb-elbow-quick-connect-coupled.webp",
    alt: {
      zh: "黄色 L 型软管宝塔快插接头连接状态，展示90°弯头与软管接口",
      en: "Yellow hose-barb elbow quick-disconnect coupling with male and female halves connected, showing the 90° elbow and hose-barb ends",
      es: "Acoplamiento rápido acodado amarillo con las mitades macho y hembra conectadas, mostrando el codo de 90° y las espigas para tubo flexible",
      fr: "Raccord rapide coudé jaune, parties mâle et femelle accouplées, montrant le coude à 90° et les embouts cannelés pour tuyau",
      ko: "수형과 암형이 연결된 노란색 호스 바브 엘보형 퀵 커넥트 커플링, 90° 엘보와 호스 바브 끝단이 보이는 모습",
      ru: "Жёлтое угловое быстроразъёмное соединение с соединёнными ниппелем и муфтой: видны отвод под 90° и штуцеры-ёлочки для шланга",
      de: "Gelbe Winkel-Schnellverschlusskupplung mit verbundenem Stecker und Buchse, sichtbarem 90°-Winkel und Schlauchtüllen",
      it: "Innesto rapido a gomito giallo con maschio e presa femmina collegati, con gomito a 90° ed estremità portagomma visibili",
      hi: "पीली होज़ बार्ब एल्बो क्विक-कनेक्ट कपलिंग के जुड़े मेल और फ़ीमेल भाग, 90° एल्बो और होज़ बार्ब वाले सिरे दिखाई देते हैं",
    },
  },
  {
    filename: "q60-gray-bulkhead-elbow-quick-connect-disconnected.webp",
    alt: {
      zh: "灰色 Q60 L 型快插接头分离状态，展示90°宝塔弯头公端和穿板式宝塔母端",
      en: "Gray Q60 elbow quick-disconnect coupling with the 90° hose-barb plug and bulkhead hose-barb socket separated",
      es: "Acoplamiento rápido acodado gris Q60 con el conector macho de espiga a 90° y el cuerpo hembra pasamuros con espiga separados",
      fr: "Raccord rapide coudé gris Q60, embout mâle cannelé à 90° et corps femelle passe-cloison à embout cannelé séparés",
      ko: "90° 호스 바브 플러그와 벌크헤드형 호스 바브 소켓이 분리된 회색 Q60 엘보형 퀵 커넥트 커플링",
      ru: "Серое угловое быстроразъёмное соединение Q60: ниппель со штуцером-ёлочкой под 90° и панельная муфта со штуцером-ёлочкой разъединены",
      de: "Graue Q60-Winkel-Schnellverschlusskupplung mit getrenntem 90°-Schlauchtüllenstecker und Einbaubuchse mit Schlauchtülle",
      it: "Innesto rapido a gomito grigio Q60 con maschio portagomma a 90° e presa femmina portagomma passaparete separati",
      hi: "स्लेटी Q60 एल्बो क्विक-कनेक्ट कपलिंग में 90° होज़ बार्ब वाला मेल प्लग और बल्कहेड होज़ बार्ब वाला फ़ीमेल सॉकेट अलग-अलग",
    },
  },
  {
    filename: "yellow-hose-barb-elbow-quick-connect-disconnected.webp",
    alt: {
      zh: "黄色 L 型软管宝塔快插接头分离状态，展示90°弯头和公母配合端",
      en: "Yellow hose-barb elbow quick-disconnect coupling with male and female halves separated, showing the 90° elbow and mating ends",
      es: "Acoplamiento rápido acodado amarillo con las mitades macho y hembra separadas, mostrando el codo de 90° y los extremos de acoplamiento",
      fr: "Raccord rapide coudé jaune, parties mâle et femelle séparées, montrant le coude à 90° et les extrémités d’accouplement",
      ko: "수형과 암형이 분리된 노란색 호스 바브 엘보형 퀵 커넥트 커플링, 90° 엘보와 결합부 끝단이 보이는 모습",
      ru: "Жёлтое угловое быстроразъёмное соединение с разъединёнными ниппелем и муфтой: видны отвод под 90° и сопрягаемые концы",
      de: "Gelbe Winkel-Schnellverschlusskupplung mit getrenntem Stecker und Buchse, sichtbarem 90°-Winkel und Kupplungsenden",
      it: "Innesto rapido a gomito giallo con maschio e presa femmina separati, con gomito a 90° ed estremità di accoppiamento visibili",
      hi: "पीली होज़ बार्ब एल्बो क्विक-कनेक्ट कपलिंग के अलग मेल और फ़ीमेल भाग, 90° एल्बो और जुड़ने वाले सिरे दिखाई देते हैं",
    },
  },
  {
    filename: "white-bulkhead-elbow-quick-connect-disconnected.webp",
    alt: {
      zh: "白色 L 型快插接头分离状态，展示90°宝塔弯头公端和穿板式宝塔母端",
      en: "White elbow quick-disconnect coupling with the 90° hose-barb plug and bulkhead hose-barb socket separated",
      es: "Acoplamiento rápido acodado blanco con el conector macho de espiga a 90° y el cuerpo hembra pasamuros con espiga separados",
      fr: "Raccord rapide coudé blanc, embout mâle cannelé à 90° et corps femelle passe-cloison à embout cannelé séparés",
      ko: "90° 호스 바브 플러그와 벌크헤드형 호스 바브 소켓이 분리된 흰색 엘보형 퀵 커넥트 커플링",
      ru: "Белое угловое быстроразъёмное соединение: ниппель со штуцером-ёлочкой под 90° и панельная муфта со штуцером-ёлочкой разъединены",
      de: "Weiße Winkel-Schnellverschlusskupplung mit getrenntem 90°-Schlauchtüllenstecker und Einbaubuchse mit Schlauchtülle",
      it: "Innesto rapido a gomito bianco con maschio portagomma a 90° e presa femmina portagomma passaparete separati",
      hi: "सफेद एल्बो क्विक-कनेक्ट कपलिंग में 90° होज़ बार्ब वाला मेल प्लग और बल्कहेड होज़ बार्ब वाला फ़ीमेल सॉकेट अलग-अलग",
    },
  },
];

const bulkheadQuickConnectPhotos: { filename: string; alt: QuickConnectPhotoAlt }[] = [
  {
    filename: "q60-gray-bulkhead-elbow-quick-connect-coupled.webp",
    alt: {
      zh: "灰色 Q60 穿板式 L 型快插接头连接状态，90°宝塔弯头公端与直通穿板式宝塔母端配对",
      en: "Gray Q60 bulkhead elbow quick-disconnect coupling with a 90° hose-barb plug connected to a straight bulkhead hose-barb socket",
      es: "Acoplamiento rápido pasamuros acodado gris Q60, con un conector macho de espiga a 90° conectado a un cuerpo hembra pasamuros recto con espiga para tubo flexible",
      fr: "Raccord rapide passe-cloison coudé gris Q60, embout mâle cannelé à 90° accouplé au corps femelle passe-cloison droit à embout cannelé",
      ko: "90° 호스 바브 플러그와 직선형 벌크헤드 호스 바브 소켓이 연결된 회색 Q60 벌크헤드 엘보형 퀵 커넥트 커플링",
      ru: "Серое панельное угловое быстроразъёмное соединение Q60: ниппель со штуцером-ёлочкой под 90° соединён с прямой панельной муфтой со штуцером-ёлочкой",
      de: "Graue Q60-Winkel-Schnellverschlusskupplung für den Schalttafeleinbau mit 90°-Schlauchtüllenstecker und verbundener gerader Einbaubuchse mit Schlauchtülle",
      it: "Innesto rapido passaparete a gomito grigio Q60 con maschio portagomma a 90° collegato a una presa femmina portagomma passaparete diritta",
      hi: "स्लेटी Q60 बल्कहेड एल्बो क्विक-कनेक्ट कपलिंग में 90° होज़ बार्ब वाला मेल प्लग सीधे बल्कहेड होज़ बार्ब वाले फ़ीमेल सॉकेट से जुड़ा हुआ",
    },
  },
  {
    filename: "white-bulkhead-elbow-quick-connect-disconnected.webp",
    alt: {
      zh: "白色穿板式 L 型快插接头分离状态，展示90°宝塔弯头公端和直通穿板式宝塔母端",
      en: "White bulkhead elbow quick-disconnect coupling with the 90° hose-barb plug and straight bulkhead hose-barb socket separated",
      es: "Acoplamiento rápido pasamuros acodado blanco con el conector macho de espiga a 90° y el cuerpo hembra pasamuros recto con espiga separados",
      fr: "Raccord rapide passe-cloison coudé blanc, embout mâle cannelé à 90° et corps femelle passe-cloison droit à embout cannelé séparés",
      ko: "90° 호스 바브 플러그와 직선형 벌크헤드 호스 바브 소켓이 분리된 흰색 벌크헤드 엘보형 퀵 커넥트 커플링",
      ru: "Белое панельное угловое быстроразъёмное соединение: ниппель со штуцером-ёлочкой под 90° и прямая панельная муфта со штуцером-ёлочкой разъединены",
      de: "Weiße Winkel-Schnellverschlusskupplung für den Schalttafeleinbau mit getrenntem 90°-Schlauchtüllenstecker und gerader Einbaubuchse mit Schlauchtülle",
      it: "Innesto rapido passaparete a gomito bianco con maschio portagomma a 90° e presa femmina portagomma passaparete diritta separati",
      hi: "सफेद बल्कहेड एल्बो क्विक-कनेक्ट कपलिंग में 90° होज़ बार्ब वाला मेल प्लग और सीधा बल्कहेड होज़ बार्ब वाला फ़ीमेल सॉकेट अलग-अलग",
    },
  },
  {
    filename: "yellow-bulkhead-thread-to-hose-barb-quick-connect-coupled.webp",
    alt: {
      zh: "黄色穿板式直通快插接头连接状态，一侧为外螺纹接口，另一侧为软管宝塔接口",
      en: "Yellow straight bulkhead quick-disconnect coupling with male and female halves connected, a male-thread port at one end and a hose barb at the other",
      es: "Acoplamiento rápido pasamuros recto amarillo con las mitades macho y hembra conectadas, rosca exterior en un extremo y espiga para tubo flexible en el otro",
      fr: "Raccord rapide passe-cloison droit jaune, parties mâle et femelle accouplées, avec filetage extérieur à une extrémité et embout cannelé pour tuyau à l’autre",
      ko: "수형과 암형이 연결된 노란색 직선형 벌크헤드 퀵 커넥트 커플링, 한쪽 끝은 수나사 포트이고 다른 쪽 끝은 호스 바브",
      ru: "Жёлтое прямое панельное быстроразъёмное соединение с соединёнными ниппелем и муфтой: наружная резьба на одном конце и штуцер-ёлочка для шланга на другом",
      de: "Gelbe gerade Schnellverschlusskupplung für den Schalttafeleinbau mit verbundenem Stecker und Buchse, Außengewinde an einem Ende und Schlauchtülle am anderen",
      it: "Innesto rapido passaparete diritto giallo con maschio e presa femmina collegati, filettatura esterna a un’estremità e portagomma all’altra",
      hi: "पीली सीधी बल्कहेड क्विक-कनेक्ट कपलिंग के जुड़े मेल और फ़ीमेल भाग, एक सिरे पर बाहरी थ्रेड वाला पोर्ट और दूसरे पर होज़ बार्ब",
    },
  },
];

export function getQuickConnectCategoryPhotos(category: string, locale: string): { src: string; alt: string }[] {
  if (category !== "hose-barb" && category !== "valved" && category !== "npt" && category !== "elbow" && category !== "bulkhead") return [];
  const language = (locale === "zh-CN" ? "zh" : locale) as keyof QuickConnectPhotoAlt;
  const photos = category === "bulkhead" ? bulkheadQuickConnectPhotos : category === "elbow" ? elbowQuickConnectPhotos : category === "npt" ? nptQuickConnectPhotos : category === "valved" ? valvedQuickConnectPhotos : hoseBarbQuickConnectPhotos;
  return photos.map(photo => ({
    src: "/images/products/fittings/quick-connect-fittings/photos/" + photo.filename,
    alt: photo.alt[language] ?? photo.alt.zh,
  }));
}
