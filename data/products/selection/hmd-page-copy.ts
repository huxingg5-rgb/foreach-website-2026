import { getHmdProduct, type HmdProduct } from "./hmd-products";

type HmdCopy = { heading: string; channels: string; intro?: string };

// Keep the family title for metadata. Card H3 and detail H1 share the full model number.
const translations: Record<string, Record<HmdProduct["model"], HmdCopy>> = {
  en: {
    hmd3: { heading: "HMD3 Single-Channel Programmable Syringe Pump | IVD Reagent Dispensing", channels: "1 channel" },
    "hmd6-single-channel": {
      heading: "HMD6 Industrial Programmable Syringe Pump | 25 µL–25 mL Glass Syringes",
      channels: "1 channel",
      intro: "The single-channel HMD6 combines a 60 mm stroke with solenoid valves for reagent dispensing and sample dilution. It accepts glass syringes from 25 µL to 25 mL, including the 10 mL and 25 mL sizes reserved for single-channel configurations.",
    },
    hmd6: {
      heading: "HMD6 Multi-Channel Syringe Pump | 60 mm Stroke with Solenoid Valves",
      channels: "2 / 3 / 4 / 6 channels",
      intro: "The HMD6 is available with 2, 3, 4 or 6 metering channels for dispensing reagents and buffers at multiple positions. Each channel uses a 60 mm stroke and accepts a 25 µL–5 mL glass syringe.",
    },
    "hmd6-8-channel": {
      heading: "HMD6 8-Channel Syringe Pump | Automated Reagent and Buffer Dispensing",
      channels: "8 channels",
      intro: "The 8-channel HMD6 meters reagents and buffers at eight dispensing positions. Its solenoid valves switch between aspiration and dispensing. Each channel has a 60 mm stroke and accepts a 25 µL–5 mL glass syringe.",
    },
  },
  zh: {
    hmd3: { heading: "HMD3 单通道可编程注射泵｜IVD 试剂定量加液", channels: "单通道" },
    "hmd6-single-channel": {
      heading: "HMD6 工业级可编程注射泵｜适配 25 µL–25 mL 玻璃注射器",
      channels: "单通道",
      intro: "HMD6 单通道工业级可编程注射泵采用 60 mm 行程，通过电磁阀切换吸液和排液路径，用于试剂定量加液和样本稀释。可选 25 µL–25 mL 玻璃注射器，其中 10 mL 和 25 mL 规格仅适用于单通道配置。",
    },
    hmd6: {
      heading: "HMD6 多通道注射泵｜60 mm 行程，集成电磁阀",
      channels: "2 / 3 / 4 / 6 通道",
      intro: "HMD6 多通道注射泵提供 2、3、4、6 通道配置，适合在多个工位定量分配试剂和缓冲液。各通道行程为 60 mm，可配 25 µL–5 mL 玻璃注射器。",
    },
    "hmd6-8-channel": {
      heading: "HMD6 八通道注射泵｜试剂与缓冲液自动分配",
      channels: "八通道",
      intro: "HMD6 八通道注射泵可为八个加液位置定量分配试剂和缓冲液，通过电磁阀切换吸液与排液路径。各通道行程为 60 mm，可配 25 µL–5 mL 玻璃注射器。",
    },
  },
  de: {
    hmd3: { heading: "HMD3 Programmierbare Einkanal-Spritzenpumpe | IVD-Reagenziendosierung", channels: "1 Kanal" },
    "hmd6-single-channel": {
      heading: "HMD6 Programmierbare Industrie-Spritzenpumpe | Glasspritzen von 25 µl bis 25 ml",
      channels: "1 Kanal",
      intro: "Die Einkanal-Spritzenpumpe HMD6 dosiert Reagenzien und verdünnt Proben mit 60 mm Hub und Magnetventilen. Sie nimmt Glasspritzen von 25 µl bis 25 ml auf. Die Größen 10 ml und 25 ml sind der Einkanalversion vorbehalten.",
    },
    hmd6: {
      heading: "HMD6 Mehrkanal-Spritzenpumpe | 60 mm Hub mit Magnetventilen",
      channels: "2 / 3 / 4 / 6 Kanäle",
      intro: "Die HMD6 dosiert Reagenzien und Puffer über 2, 3, 4 oder 6 Kanäle an mehreren Positionen. Jeder Kanal hat 60 mm Hub und nimmt eine Glasspritze von 25 µl bis 5 ml auf.",
    },
    "hmd6-8-channel": {
      heading: "HMD6 8-Kanal-Spritzenpumpe | Automatische Reagenz- und Pufferdosierung",
      channels: "8 Kanäle",
      intro: "Die HMD6 mit acht Kanälen dosiert Reagenzien und Puffer an acht Positionen. Magnetventile schalten zwischen Ansaugen und Abgeben um. Pro Kanal stehen 60 mm Hub und Glasspritzen von 25 µl bis 5 ml zur Verfügung.",
    },
  },
  fr: {
    hmd3: { heading: "HMD3 Pompe à seringue programmable monocanal | Dosage de réactifs de DIV", channels: "1 canal" },
    "hmd6-single-channel": {
      heading: "HMD6 Pompe à seringue industrielle programmable | Seringues en verre de 25 µL à 25 mL",
      channels: "1 canal",
      intro: "La pompe HMD6 monocanal associe une course de 60 mm à des électrovannes pour doser les réactifs et diluer les échantillons. Elle accepte des seringues en verre de 25 µL à 25 mL. Les formats de 10 et 25 mL sont réservés à la version monocanal.",
    },
    hmd6: {
      heading: "HMD6 Pompe à seringue multicanal | Course de 60 mm et électrovannes",
      channels: "2 / 3 / 4 / 6 canaux",
      intro: "La HMD6 à 2, 3, 4 ou 6 canaux distribue les réactifs et les solutions tampons à plusieurs postes. Chaque canal offre une course de 60 mm et accepte une seringue en verre de 25 µL à 5 mL.",
    },
    "hmd6-8-channel": {
      heading: "HMD6 Pompe à seringue 8 canaux | Distribution automatique de réactifs et de tampons",
      channels: "8 canaux",
      intro: "La HMD6 à huit canaux dose les réactifs et les solutions tampons à huit postes. Les électrovannes commutent entre aspiration et distribution. Chaque canal offre une course de 60 mm et accepte une seringue en verre de 25 µL à 5 mL.",
    },
  },
  es: {
    hmd3: { heading: "HMD3 Bomba de jeringa programable monocanal | Dosificación de reactivos para DIV", channels: "1 canal" },
    "hmd6-single-channel": {
      heading: "HMD6 Bomba de jeringa industrial programable | Jeringas de vidrio de 25 µL a 25 mL",
      channels: "1 canal",
      intro: "La HMD6 monocanal combina una carrera de 60 mm y electroválvulas para dosificar reactivos y diluir muestras. Admite jeringas de vidrio de 25 µL a 25 mL. Los tamaños de 10 y 25 mL son exclusivos de la versión monocanal.",
    },
    hmd6: {
      heading: "HMD6 Bomba de jeringa multicanal | Carrera de 60 mm y electroválvulas",
      channels: "2 / 3 / 4 / 6 canales",
      intro: "La HMD6 de 2, 3, 4 o 6 canales dosifica reactivos y soluciones tampón en varias posiciones. Cada canal tiene una carrera de 60 mm y admite una jeringa de vidrio de 25 µL a 5 mL.",
    },
    "hmd6-8-channel": {
      heading: "HMD6 Bomba de jeringa de 8 canales | Dispensación automática de reactivos y tampones",
      channels: "8 canales",
      intro: "La HMD6 de ocho canales dosifica reactivos y soluciones tampón en ocho posiciones. Las electroválvulas alternan entre aspiración y dispensación. Cada canal tiene una carrera de 60 mm y admite una jeringa de vidrio de 25 µL a 5 mL.",
    },
  },
  it: {
    hmd3: { heading: "HMD3 Pompa a siringa programmabile monocanale | Dosaggio di reagenti IVD", channels: "1 canale" },
    "hmd6-single-channel": {
      heading: "HMD6 Pompa a siringa industriale programmabile | Siringhe in vetro da 25 µL a 25 mL",
      channels: "1 canale",
      intro: "La HMD6 monocanale abbina una corsa di 60 mm alle elettrovalvole per dosare reagenti e diluire campioni. Accetta siringhe in vetro da 25 µL a 25 mL. I formati da 10 e 25 mL sono riservati alla versione monocanale.",
    },
    hmd6: {
      heading: "HMD6 Pompa a siringa multicanale | Corsa di 60 mm con elettrovalvole",
      channels: "2 / 3 / 4 / 6 canali",
      intro: "La HMD6 a 2, 3, 4 o 6 canali dosa reagenti e soluzioni tampone in più posizioni. Ogni canale ha una corsa di 60 mm e accetta una siringa in vetro da 25 µL a 5 mL.",
    },
    "hmd6-8-channel": {
      heading: "HMD6 Pompa a siringa a 8 canali | Dosaggio automatico di reagenti e tamponi",
      channels: "8 canali",
      intro: "La HMD6 a otto canali dosa reagenti e soluzioni tampone in otto posizioni. Le elettrovalvole alternano aspirazione ed erogazione. Ogni canale ha una corsa di 60 mm e accetta una siringa in vetro da 25 µL a 5 mL.",
    },
  },
  ko: {
    hmd3: { heading: "HMD3 단일 채널 프로그래머블 시린지 펌프 | 체외진단 시약 정량 분주", channels: "단일 채널" },
    "hmd6-single-channel": {
      heading: "HMD6 산업용 프로그래머블 시린지 펌프 | 25 µL–25 mL 유리 시린지",
      channels: "단일 채널",
      intro: "HMD6 단일 채널 시린지 펌프는 60 mm 스트로크와 솔레노이드 밸브를 이용해 시약을 정량 분주하고 시료를 희석합니다. 25 µL–25 mL 유리 시린지를 지원하며 10 mL와 25 mL는 단일 채널 모델에서만 사용할 수 있습니다.",
    },
    hmd6: {
      heading: "HMD6 다채널 시린지 펌프 | 60 mm 스트로크 및 솔레노이드 밸브",
      channels: "2 / 3 / 4 / 6채널",
      intro: "HMD6는 2, 3, 4, 6채널로 구성할 수 있어 여러 위치에 시약과 완충액을 정량 분주합니다. 각 채널의 스트로크는 60 mm이며 25 µL–5 mL 유리 시린지를 지원합니다.",
    },
    "hmd6-8-channel": {
      heading: "HMD6 8채널 시린지 펌프 | 시약 및 완충액 자동 분주",
      channels: "8채널",
      intro: "HMD6 8채널 시린지 펌프는 여덟 위치에 시약과 완충액을 정량 분주합니다. 솔레노이드 밸브로 흡입과 토출 경로를 전환하며, 각 채널의 스트로크는 60 mm이고 25 µL–5 mL 유리 시린지를 지원합니다.",
    },
  },
  ru: {
    hmd3: { heading: "HMD3 Одноканальный программируемый шприцевой насос | Дозирование реагентов для ИВД", channels: "1 канал" },
    "hmd6-single-channel": {
      heading: "HMD6 Промышленный программируемый шприцевой насос | Стеклянные шприцы 25 мкл–25 мл",
      channels: "1 канал",
      intro: "Одноканальный насос HMD6 с ходом 60 мм и электромагнитными клапанами дозирует реагенты и разбавляет пробы. Подходят стеклянные шприцы от 25 мкл до 25 мл. Шприцы на 10 и 25 мл поддерживает только одноканальная версия.",
    },
    hmd6: {
      heading: "HMD6 Многоканальный шприцевой насос | Ход 60 мм и электромагнитные клапаны",
      channels: "2 / 3 / 4 / 6 каналов",
      intro: "Насос HMD6 с 2, 3, 4 или 6 каналами дозирует реагенты и буферные растворы в нескольких позициях. Каждый канал имеет ход 60 мм и рассчитан на стеклянный шприц от 25 мкл до 5 мл.",
    },
    "hmd6-8-channel": {
      heading: "HMD6 8-канальный шприцевой насос | Автодозирование реагентов и буферов",
      channels: "8 каналов",
      intro: "Восьмиканальный насос HMD6 дозирует реагенты и буферные растворы в восьми позициях. Электромагнитные клапаны переключают потоки между всасыванием и подачей. Ход каждого канала составляет 60 мм, объём стеклянного шприца — от 25 мкл до 5 мл.",
    },
  },
  hi: {
    hmd3: { heading: "HMD3 सिंगल-चैनल प्रोग्रामेबल सिरिंज पंप | IVD अभिकर्मकों की डोज़िंग", channels: "1 चैनल" },
    "hmd6-single-channel": {
      heading: "HMD6 औद्योगिक प्रोग्रामेबल सिरिंज पंप | 25 µL–25 mL ग्लास सिरिंज",
      channels: "1 चैनल",
      intro: "सिंगल-चैनल HMD6 में अभिकर्मकों की डोज़िंग और नमूनों के तनुकरण के लिए 60 mm का स्ट्रोक और सोलनॉइड वाल्व हैं। यह 25 µL से 25 mL तक की ग्लास सिरिंज के साथ काम करता है। 10 और 25 mL की सिरिंज केवल सिंगल-चैनल मॉडल में लगती हैं।",
    },
    hmd6: {
      heading: "HMD6 मल्टी-चैनल सिरिंज पंप | 60 mm स्ट्रोक और सोलनॉइड वाल्व",
      channels: "2 / 3 / 4 / 6 चैनल",
      intro: "2, 3, 4 या 6 चैनल वाला HMD6 कई स्थानों पर अभिकर्मकों और बफ़र की तय मात्रा वितरित करता है। हर चैनल में 60 mm का स्ट्रोक होता है और 25 µL से 5 mL तक की ग्लास सिरिंज लगती है।",
    },
    "hmd6-8-channel": {
      heading: "HMD6 8-चैनल सिरिंज पंप | अभिकर्मकों और बफ़र का स्वचालित वितरण",
      channels: "8 चैनल",
      intro: "8-चैनल HMD6 आठ स्थानों पर अभिकर्मकों और बफ़र की तय मात्रा वितरित करता है। सोलनॉइड वाल्व तरल खींचने और वितरित करने के बीच प्रवाह पथ बदलते हैं। हर चैनल में 60 mm का स्ट्रोक और 25 µL से 5 mL तक की ग्लास सिरिंज का विकल्प है।",
    },
  },
};

export const hmdLocales = Object.keys(translations);

export function getHmdCopy(slug: string, locale: string) {
  const product = getHmdProduct(slug);
  if (!product) return;
  const lang = locale === "zh-CN" ? "zh" : locale;
  const copy = (translations[lang] ?? translations.en)[product.model];
  // The multi-channel card shows the four-channel model pictured on the cover.
  const label = product.model === "hmd6" ? "HMD6-4" : `${product.family}-${product.channels[0]}`;
  const cardHeading = copy.heading.replace(product.family, label);
  return { ...copy, label, cardHeading };
}
