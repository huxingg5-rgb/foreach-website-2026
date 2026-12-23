import type { TopicLocale } from "./topic-copy";

// Line breaks keep long terms clear of the moving parts and their leader lines.
export type PumpCycleLabels = {
  inletValve: string; outletValve: string; open: string; closed: string;
  chamber: string; expanding: string; contracting: string; minimum: string; maximum: string;
  diaphragm: string; down: string; up: string; reversing: string;
  pin: string; rod: string; top: string; side: string;
  inlet: string; outlet: string; supply: string; collection: string;
  suction: string; discharge: string;
};

// The original Chinese film already contains its own labels.
export const pumpCycleLabels: Record<Exclude<TopicLocale, "zh-CN">, PumpCycleLabels> = {
  en: {
    inletValve: "Inlet valve", outletValve: "Outlet valve", open: "Open", closed: "Closed",
    chamber: "Pump chamber", expanding: "Expanding", contracting: "Contracting", minimum: "Min. volume", maximum: "Max. volume",
    diaphragm: "Diaphragm", down: "Moving down", up: "Moving up", reversing: "Reversing",
    pin: "Eccentric pin", rod: "Connecting rod", top: "Top view", side: "Right-side view",
    inlet: "Inlet", outlet: "Outlet", supply: "Supply\nbeaker", collection: "Collection\nbeaker",
    suction: "Suction", discharge: "Discharge",
  },
  es: {
    inletValve: "Válvula\nde entrada", outletValve: "Válvula\nde salida", open: "Abierta", closed: "Cerrada",
    chamber: "Cámara\nde bombeo", expanding: "Se expande", contracting: "Se contrae", minimum: "Volumen mín.", maximum: "Volumen máx.",
    diaphragm: "Diafragma", down: "Baja", up: "Sube", reversing: "Cambia\nde sentido",
    pin: "Pasador\nexcéntrico", rod: "Biela", top: "Vista superior", side: "Vista lateral derecha",
    inlet: "Entrada", outlet: "Salida", supply: "Vaso de\nalimentación", collection: "Vaso de\nrecogida",
    suction: "Aspiración", discharge: "Impulsión",
  },
  fr: {
    inletValve: "Clapet\nd’entrée", outletValve: "Clapet\nde sortie", open: "Ouvert", closed: "Fermé",
    chamber: "Chambre de\npompage", expanding: "Volume en\nhausse", contracting: "Volume en\nbaisse", minimum: "Volume min.", maximum: "Volume max.",
    diaphragm: "Membrane", down: "Descend", up: "Monte", reversing: "Change de sens",
    pin: "Maneton\nexcentré", rod: "Bielle", top: "Vue de dessus", side: "Vue de droite",
    inlet: "Entrée", outlet: "Sortie", supply: "Bécher\nd’alimentation", collection: "Bécher de\ncollecte",
    suction: "Aspiration", discharge: "Refoulement",
  },
  ko: {
    inletValve: "흡입 밸브", outletValve: "토출 밸브", open: "열림", closed: "닫힘",
    chamber: "펌프실", expanding: "부피 증가", contracting: "부피 감소", minimum: "최소 부피", maximum: "최대 부피",
    diaphragm: "다이어프램", down: "하강", up: "상승", reversing: "방향 전환",
    pin: "편심 핀", rod: "커넥팅 로드", top: "평면도", side: "우측면도",
    inlet: "흡입구", outlet: "토출구", supply: "공급 용기", collection: "수집 용기",
    suction: "흡입", discharge: "토출",
  },
  ru: {
    inletValve: "Впускной\nклапан", outletValve: "Выпускной\nклапан", open: "Открыт", closed: "Закрыт",
    chamber: "Рабочая\nкамера", expanding: "Объём растёт", contracting: "Объём\nуменьшается", minimum: "Мин. объём", maximum: "Макс. объём",
    diaphragm: "Мембрана", down: "Вниз", up: "Вверх", reversing: "Смена\nнаправления",
    pin: "Эксцентриковый\nпалец", rod: "Шатун", top: "Вид сверху", side: "Вид справа",
    inlet: "Вход", outlet: "Выход", supply: "Питающая\nёмкость", collection: "Сборная\nёмкость",
    suction: "Всасывание", discharge: "Нагнетание",
  },
  de: {
    inletValve: "Einlassventil", outletValve: "Auslassventil", open: "Offen", closed: "Geschlossen",
    chamber: "Pumpenkammer", expanding: "Volumen\nnimmt zu", contracting: "Volumen\nnimmt ab", minimum: "Min. Volumen", maximum: "Max. Volumen",
    diaphragm: "Membran", down: "Abwärts", up: "Aufwärts", reversing: "Richtungs-\nwechsel",
    pin: "Exzenterzapfen", rod: "Pleuelstange", top: "Draufsicht", side: "Ansicht von rechts",
    inlet: "Einlass", outlet: "Auslass", supply: "Vorratsgefäß", collection: "Auffanggefäß",
    suction: "Saughub", discharge: "Druckhub",
  },
  it: {
    inletValve: "Valvola\nd’ingresso", outletValve: "Valvola\nd’uscita", open: "Aperta", closed: "Chiusa",
    chamber: "Camera di\npompaggio", expanding: "Si espande", contracting: "Si contrae", minimum: "Volume min.", maximum: "Volume max.",
    diaphragm: "Membrana", down: "Scende", up: "Sale", reversing: "Inverte il moto",
    pin: "Perno\neccentrico", rod: "Biella", top: "Vista dall’alto", side: "Vista da destra",
    inlet: "Ingresso", outlet: "Uscita", supply: "Becher di\nalimentazione", collection: "Becher di\nraccolta",
    suction: "Aspirazione", discharge: "Mandata",
  },
  hi: {
    inletValve: "इनलेट वाल्व", outletValve: "आउटलेट वाल्व", open: "खुला", closed: "बंद",
    chamber: "पंप चैंबर", expanding: "आयतन बढ़ता है", contracting: "आयतन घटता है", minimum: "न्यूनतम आयतन", maximum: "अधिकतम आयतन",
    diaphragm: "डायफ्राम", down: "नीचे जाता है", up: "ऊपर जाता है", reversing: "दिशा बदलता है",
    pin: "एक्सेंट्रिक पिन", rod: "कनेक्टिंग रॉड", top: "ऊपर से दृश्य", side: "दाईं ओर से दृश्य",
    inlet: "इनलेट", outlet: "आउटलेट", supply: "आपूर्ति पात्र", collection: "संग्रह पात्र",
    suction: "सक्शन", discharge: "डिस्चार्ज",
  },
};
