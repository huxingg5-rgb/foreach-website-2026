import type { QuickConnectCategoryLocale } from "@/data/products/configurator/quick-connect-category-pairing";
import type { QuickConnectCategoryPart } from "@/data/products/configurator/quick-connect-category-pairing";
import { getQuickConnectModelGuidance } from "@/data/products/detail/quick-connect-model-guidance";
import { GuideBlock } from "./InstrumentGuideBlock";

type Props = {
  male: QuickConnectCategoryPart;
  female: QuickConnectCategoryPart;
  locale: QuickConnectCategoryLocale;
  number?: string;
};

const copy = {
  "zh-CN": {
    title: "已选组合安装核对",
    columns: ["端别", "所选型号与安装参数"],
    roles: { P: "公端", S: "母端" },
    model: "型号",
    tubing: "内径软管",
    thread: "外螺纹",
    bodyAndSeal: "本体 / 密封圈",
    pressure: "本端参考工作压力",
    verifyPressure: "按本型号资料确认",
    panelThickness: "允许板厚",
    drawing: "2D 尺寸图",
    note: "表中压力为各端标准配置的参考值。核对实际介质、温度和压力，并确认两端均适用于整组连接的工作条件。",
  },
  en: {
    title: "Installation checks for the selected pair",
    columns: ["Coupling end", "Selected model and installation data"],
    roles: { P: "Male end", S: "Female end" },
    model: "Model",
    tubing: "ID tubing",
    thread: "male thread",
    bodyAndSeal: "Body / seal",
    pressure: "Reference operating pressure for this end",
    verifyPressure: "Confirm against the model documentation",
    panelThickness: "Permitted panel thickness",
    drawing: "2D drawing",
    note: "Pressure figures apply to each end in its standard configuration. Verify that the fluid, temperature and pressure in the application are suitable for both ends.",
  },
  es: {
    title: "Comprobaciones de instalación de la pareja seleccionada",
    columns: ["Extremo del acoplamiento", "Modelo seleccionado y datos de instalación"],
    roles: { P: "Extremo macho", S: "Extremo hembra" },
    model: "Modelo",
    tubing: "de diámetro interior del tubo",
    thread: "de rosca macho",
    bodyAndSeal: "Cuerpo / junta",
    pressure: "Presión de trabajo de referencia del extremo",
    verifyPressure: "Consulte la documentación del modelo",
    panelThickness: "Espesor admisible del panel",
    drawing: "Plano 2D",
    note: "Los valores de presión corresponden a cada extremo en su configuración estándar. Compruebe que el fluido, la temperatura y la presión de la aplicación sean adecuados para ambos extremos.",
  },
  fr: {
    title: "Vérifications d’installation de la paire sélectionnée",
    columns: ["Embout du raccord", "Modèle sélectionné et données d’installation"],
    roles: { P: "Embout mâle", S: "Embout femelle" },
    model: "Modèle",
    tubing: "de diamètre intérieur du tube",
    thread: "de filetage mâle",
    bodyAndSeal: "Corps / joint",
    pressure: "Pression de service de référence de cet embout",
    verifyPressure: "Consultez la documentation du modèle",
    panelThickness: "Épaisseur de panneau admissible",
    drawing: "Plan 2D",
    note: "Les pressions indiquées correspondent à la configuration standard de chaque embout. Vérifiez que le fluide, la température et la pression de l’application conviennent aux deux embouts.",
  },
  ko: {
    title: "선택한 조합의 설치 확인 사항",
    columns: ["커플링 부품", "선택 모델 및 설치 사양"],
    roles: { P: "수형 플러그", S: "암형 소켓" },
    model: "모델",
    tubing: "튜브",
    thread: "수나사",
    bodyAndSeal: "본체 / 씰",
    pressure: "이 부품의 참고 사용 압력",
    verifyPressure: "해당 모델 자료에서 확인",
    panelThickness: "허용 패널 두께",
    drawing: "2D 도면",
    note: "표시한 압력은 각 부품의 표준 구성에 대한 참고값입니다. 실제 유체, 온도 및 압력 조건이 플러그와 소켓 모두에 적합한지 확인하세요.",
  },
  ru: {
    title: "Проверка выбранной пары перед монтажом",
    columns: ["Половина соединения", "Выбранная модель и монтажные данные"],
    roles: { P: "Ниппель", S: "Муфта" },
    model: "Модель",
    tubing: "внутренний диаметр трубки",
    thread: "наружная резьба",
    bodyAndSeal: "Корпус / уплотнение",
    pressure: "Справочное рабочее давление для этой половины",
    verifyPressure: "Сверьте с документацией на модель",
    panelThickness: "Допустимая толщина панели",
    drawing: "2D-чертёж",
    note: "Давление указано для стандартного исполнения каждой половины. Проверьте, подходят ли фактическая рабочая среда, температура и давление для ниппеля и муфты.",
  },
  de: {
    title: "Montageprüfung für die gewählte Paarung",
    columns: ["Kupplungshälfte", "Gewähltes Modell und Montagedaten"],
    roles: { P: "Stecker", S: "Buchse" },
    model: "Modell",
    tubing: "Schlauchinnendurchmesser",
    thread: "Außengewinde",
    bodyAndSeal: "Gehäuse / Dichtung",
    pressure: "Richtwert für den Betriebsdruck dieser Kupplungshälfte",
    verifyPressure: "Anhand der Modelldokumentation prüfen",
    panelThickness: "Zulässige Plattenstärke",
    drawing: "2D-Zeichnung",
    note: "Die Druckangaben gelten für die Standardausführung der jeweiligen Kupplungshälfte. Prüfen Sie, ob Medium, Temperatur und Druck der Anwendung für beide Hälften geeignet sind.",
  },
  it: {
    title: "Verifiche di montaggio per la coppia selezionata",
    columns: ["Parte dell’innesto", "Modello selezionato e dati di montaggio"],
    roles: { P: "Innesto maschio", S: "Presa femmina" },
    model: "Modello",
    tubing: "Diametro interno del tubo",
    thread: "Filettatura maschio",
    bodyAndSeal: "Corpo / guarnizione",
    pressure: "Pressione di esercizio indicativa per questa parte",
    verifyPressure: "Verificate nella documentazione del modello",
    panelThickness: "Spessore del pannello consentito",
    drawing: "Disegno 2D",
    note: "Le pressioni indicate si riferiscono alla configurazione standard di ciascuna parte. Verificate che il fluido, la temperatura e la pressione di esercizio siano adatti a entrambe le parti.",
  },
  hi: {
    title: "चुनी गई जोड़ी की स्थापना की जाँच",
    columns: ["कपलिंग का सिरा", "चुना गया मॉडल और स्थापना की जानकारी"],
    roles: { P: "मेल प्लग", S: "फ़ीमेल सॉकेट" },
    model: "मॉडल",
    tubing: "ट्यूब का आंतरिक व्यास",
    thread: "बाहरी थ्रेड",
    bodyAndSeal: "बॉडी / सील",
    pressure: "इस सिरे का संदर्भ संचालन दबाव",
    verifyPressure: "मॉडल के दस्तावेज़ से पुष्टि करें",
    panelThickness: "पैनल की स्वीकार्य मोटाई",
    drawing: "2D ड्रॉइंग",
    note: "दिए गए दबाव मान हर सिरे के मानक कॉन्फ़िगरेशन के लिए हैं। पुष्टि करें कि आपके उपयोग का माध्यम, तापमान और दबाव दोनों सिरों के लिए उपयुक्त हैं।",
  },
} as const;

export default function QuickConnectSelectedPairUsage({ male, female, locale, number = "2.3" }: Props) {
  const text = copy[locale];
  const chinese = locale === "zh-CN";
  const parts = [male, female];
  const measure = (value: string | number) => locale === "es" || locale === "fr" || locale === "ru" || locale === "de" || locale === "it" ? String(value).replace(/(\d)\.(\d)/g, "$1,$2") : String(value);
  const rows = parts.map(part => {
    const guidance = getQuickConnectModelGuidance(part.model);
    const fittingSize = measure(part.tubeOrThread).replace('"', "″");
    const isThread = /\bNPT\b/.test(fittingSize);
    const connectionType = isThread ? text.thread : text.tubing;
    const connection = locale === "ru" || locale === "de" || locale === "it" || locale === "hi" ? connectionType + " " + fittingSize
      : (locale === "ko" && !isThread ? "내경 " : "") + fittingSize + " " + connectionType;
    const referencePressure = guidance?.pressure.replace("按本型号确认", text.verifyPressure) ?? text.verifyPressure;
    const pressure = chinese ? referencePressure : measure(referencePressure.replace("（", " (").replace("）", ")"));
    const fields = [
      text.model + " " + part.model,
      connection,
      text.bodyAndSeal + " " + part.material + " / " + part.seal,
      text.pressure + " " + pressure,
    ];
    if (guidance?.isPanel && guidance.panelMax !== null) {
      fields.push(text.panelThickness + " ≤ " + measure(guidance.panelMax) + " mm");
    }
    return [text.roles[part.genderCode], fields.join(chinese ? "，" : ", "), ""] as const;
  });
  const links = parts.flatMap(part => part.drawingHref
    ? [{ href: part.drawingHref, label: part.model + " " + text.drawing }]
    : []);

  return <GuideBlock number={number} locale={locale} columns={text.columns} section={{
    id: "quick-connect-selected-pair-usage",
    title: text.title,
    intro: "",
    rows,
    note: text.note,
    links,
  }} />;
}
