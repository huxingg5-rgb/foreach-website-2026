import fs from "node:fs";
import path from "node:path";

// Functional flow paths only. Engineering dimensions remain in the original PDF.
const labels = {
  en: ["Micro piston pump: aspiration and dispensing", "The active flow path is solid; the isolated branch is dashed.", "01 Aspiration", "02 Dispensing", "Reagent source", "Valve path", "Piston pump", "Receiver", "Piston retracts · chamber expands", "Piston advances · chamber contracts", "Outlet branch isolated", "Reagent source isolated"],
  es: ["Microbomba de pistón: aspiración y dosificación", "La línea continua indica el flujo activo; la discontinua, el ramal aislado.", "01 Aspiración", "02 Dosificación", "Fuente de reactivo", "Válvulas", "Bomba de pistón", "Recipiente", "Pistón retrocede · cámara aumenta", "Pistón avanza · cámara disminuye", "Ramal de salida aislado", "Fuente de reactivo aislada"],
  fr: ["Micropompe à piston : aspiration et distribution", "Le trait plein indique le trajet actif ; les pointillés indiquent la branche isolée.", "01 Aspiration", "02 Distribution", "Source de réactif", "Vannes", "Pompe à piston", "Récipient", "Piston recule · chambre augmente", "Piston avance · chambre diminue", "Branche de sortie isolée", "Source de réactif isolée"],
  ko: ["소형 피스톤 펌프의 흡입 및 토출", "실선은 현재 유동 경로, 점선은 차단된 분기를 나타냅니다.", "01 흡입", "02 토출", "시약 공급원", "밸브 유로", "피스톤 펌프", "수집 용기", "피스톤 후퇴 · 챔버 확대", "피스톤 전진 · 챔버 축소", "토출 분기 차단", "시약 공급원 차단"],
  ru: ["Миниатюрный поршневой насос: всасывание и дозирование", "Сплошная линия — активный поток; пунктир — изолированная ветвь.", "01 Всасывание", "02 Дозирование", "Реагент", "Клапаны", "Поршневой насос", "Приёмная ёмкость", "Поршень назад · камера растёт", "Поршень вперёд · камера сжимается", "Выходная ветвь закрыта", "Источник реагента закрыт"],
  de: ["Mikro-Kolbenpumpe: Ansaugen und Dosieren", "Durchgezogene Pfeile zeigen den aktiven Flüssigkeitsweg, gestrichelte Linien den abgesperrten Zweig.", "01 Ansaugen", "02 Dosieren", "Reagenzquelle", "Ventile", "Kolbenpumpe", "Auffanggefäß", "Kolben zurück · Kammer größer", "Kolben vor · Kammer kleiner", "Auslasszweig abgesperrt", "Reagenzquelle abgesperrt"],
  it: ["Micropompa a pistone: aspirazione ed erogazione", "Le frecce continue indicano il flusso attivo; il tratteggio indica il ramo isolato.", "01 Aspirazione", "02 Erogazione", "Fonte di reagente", "Valvole", "Pompa a pistone", "Recipiente", "Pistone arretra · camera aumenta", "Pistone avanza · camera diminuisce", "Ramo di uscita isolato", "Fonte del reagente isolata"],
  hi: ["माइक्रो पिस्टन पंप: द्रव खींचना और डिस्पेंसिंग", "ठोस तीर सक्रिय प्रवाह और टूटी रेखा अलग की गई शाखा दिखाती है।", "01 द्रव खींचना", "02 डिस्पेंसिंग", "अभिकर्मक स्रोत", "वाल्व पथ", "पिस्टन पंप", "संग्रह पात्र", "पिस्टन पीछे · कक्ष बढ़ता है", "पिस्टन आगे · कक्ष घटता है", "निकास शाखा अलग", "अभिकर्मक स्रोत अलग"],
} as const;

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const output = path.join(process.cwd(), "public/images/resources/technical-articles/piston-pump");
fs.mkdirSync(output, { recursive: true });

for (const [locale, raw] of Object.entries(labels)) {
  const t = raw.map(escape);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="680" viewBox="0 0 960 680" role="img" aria-labelledby="title desc" lang="${locale}">
<title id="title">${t[0]}</title><desc id="desc">${t[1]}</desc>
<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0 10 5 0 10Z" fill="#222"/></marker></defs>
<rect width="960" height="680" fill="#fff"/>
<g font-family="Arial, Nirmala UI, Noto Sans Devanagari, Malgun Gothic, Noto Sans CJK SC, sans-serif" fill="#222" text-anchor="middle">
<g fill="none" stroke="#bbb"><rect x="20" y="20" width="920" height="300" rx="4"/><rect x="20" y="340" width="920" height="320" rx="4"/></g>
<g font-size="30" font-weight="600" text-anchor="start"><text x="48" y="70">${t[2]}</text><text x="48" y="390">${t[3]}</text></g>
<g fill="#fafafa" stroke="#222" stroke-width="2"><rect x="48" y="128" width="172" height="80"/><rect x="332" y="128" width="164" height="80"/><rect x="620" y="128" width="280" height="80"/><rect x="48" y="448" width="172" height="80"/><rect x="332" y="448" width="164" height="80"/><rect x="620" y="448" width="280" height="80"/><rect x="620" y="562" width="280" height="66"/></g>
<g font-size="22"><text x="134" y="178" font-size="19">${t[4]}</text><text x="414" y="178">${t[5]}</text><text x="760" y="178">${t[6]}</text><text x="134" y="498" font-size="19">${t[4]}</text><text x="414" y="498">${t[5]}</text><text x="760" y="498">${t[6]}</text><text x="760" y="603">${t[7]}</text></g>
<g fill="none" stroke="#222" stroke-width="3" marker-end="url(#arrow)"><path d="M220 168H320"/><path d="M496 168H608"/><path d="M620 488H508"/><path d="M414 528V595H608"/></g>
<g font-size="20"><text x="760" y="108">${t[8]}</text><text x="760" y="428">${t[9]}</text></g>
<g fill="none" stroke="#888" stroke-width="2" stroke-dasharray="7 6"><path d="M414 208V270H600"/><path d="M220 488H332"/></g>
<g stroke="#222" stroke-width="3"><path d="M402 236l24 24m0-24-24 24"/><path d="M264 476l24 24m0-24-24 24"/></g>
<g font-size="22" fill="#555"><text x="755" y="278">${t[10]}</text><text x="210" y="575">${t[11]}</text></g>
</g></svg>\n`;
  fs.writeFileSync(path.join(output, `micro-piston-pump-aspiration-dispensing.${locale}.svg`), svg, "utf8");
}
process.stdout.write(`Generated ${Object.keys(labels).length} localized flow diagrams.\n`);
