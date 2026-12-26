import { dpl30hInstallationSlug, dpl30hInstallationIntlSlug } from "@/data/resources/technical-articles/technical-article-availability";
import type {
  ClassifiedTechnicalArticleItem,
  TechnicalArticleItem,
  TechnicalArticleLocale,
  TechnicalArticlePrimaryCategory,
  TechnicalArticleSecondaryCategory,
  TechnicalArticleTaxonomyPrimary,
} from "./technical-articles.types";
import { meteringPumpAccuracyRepeatabilitySlug } from "./metering-pump-accuracy-repeatability.article";
import { rplSelectionArticleSlug, rplSelectionRelationKeys } from "./rpl-selection-links";
import { commonHoseBarbSlug, couplingPanelInstallationSlug, pipettingPumpVolumeErrorSlug, syringePumpCommunicationSlug } from "./technical-article-availability";
import { valvelessMeteringPumpOverviewSlug } from "./what-is-a-valveless-metering-pump.article";

type LocalizedLabel = Record<TechnicalArticleLocale, string>;

function localized(
  zhCN: string,
  en: string,
  es: string,
  fr: string,
  ko: string,
  ru: string,
): LocalizedLabel {
  return { "zh-CN": zhCN, en, es, fr, ko, ru };
}

const taxonomyStructure: ReadonlyArray<{
  key: TechnicalArticlePrimaryCategory;
  children: readonly TechnicalArticleSecondaryCategory[];
}> = [
  {
    key: "pumps",
    children: [
      "miniature-diaphragm-pumps",
      "plunger-pumps",
      "valveless-metering-pump",
      "syringe-pumps",
      "pipetting-pumps",
    ],
  },
  {
    key: "valves",
    children: [
      "solenoid-valves",
      "multi-port-valves",
      "high-pressure-valves",
      "fluid-switching-valves",
    ],
  },
  {
    key: "fittings-tubing",
    children: [
      "fittings",
      "ferrules-connectors",
      "flexible-rigid-tubing",
      "tubing-accessories",
    ],
  },
  {
    key: "fluid-detection-control",
    children: [
      "pressure-detection-control",
      "liquid-level-detection",
      "fluid-state-detection",
      "intelligent-fluid-control",
    ],
  },
  {
    key: "general-fluidics",
    children: [
      "flow-operating-point",
      "pressure-backpressure",
      "self-priming-negative-pressure-vacuum",
      "tubing-resistance-pressure-drop",
      "material-chemical-compatibility",
      "sealing-leakage",
      "bubbles-pulsation",
      "lifetime-reliability",
      "testing-validation",
    ],
  },
  {
    key: "applications-solutions",
    children: [
      "ivd-medical-devices",
      "life-science-synthetic-biology",
      "laboratory-automation",
      "analytical-instruments",
      "cleaning-waste",
      "reagent-sample-handling",
      "printing-inkjet",
      "oem-fluidic-systems",
    ],
  },
];

const primaryLabels: Record<TechnicalArticlePrimaryCategory, LocalizedLabel> = {
  pumps: localized("泵类", "Pumps", "Bombas", "Pompes", "펌프", "Насосы"),
  valves: localized("阀类", "Valves", "Válvulas", "Vannes", "밸브", "Клапаны"),
  "fittings-tubing": localized(
    "接头与管路",
    "Fittings & Tubing",
    "Racores y tuberías",
    "Raccords et tuyauterie",
    "피팅 및 배관",
    "Фитинги и трубопроводы",
  ),
  "fluid-detection-control": localized(
    "液路检测与控制",
    "Fluid Detection & Control",
    "Detección y control de fluidos",
    "Détection et contrôle des fluides",
    "유로 감지 및 제어",
    "Контроль и мониторинг жидкости",
  ),
  "general-fluidics": localized(
    "通用液路技术",
    "General Fluidics",
    "Tecnología general de fluidos",
    "Technologies fluidiques générales",
    "범용 유체 기술",
    "Общие технологии жидкостных систем",
  ),
  "applications-solutions": localized(
    "应用与解决方案",
    "Applications & Solutions",
    "Aplicaciones y soluciones",
    "Applications et solutions",
    "응용 및 솔루션",
    "Применения и решения",
  ),
};

const secondaryLabels: Record<
  TechnicalArticleSecondaryCategory,
  LocalizedLabel
> = {
  "miniature-diaphragm-pumps": localized("微型隔膜泵", "Miniature Diaphragm Pumps", "Bombas miniatura de diafragma", "Pompes miniatures à membrane", "소형 다이어프램 펌프", "Миниатюрные мембранные насосы"),
  "plunger-pumps": localized("柱塞泵", "Piston Pump", "Bombas de pistón", "Pompes à piston", "피스톤 펌프", "Поршневые насосы"),
  "valveless-metering-pump": localized("无阀计量泵", "Valveless Metering Pump", "Bomba dosificadora sin válvulas", "Pompe doseuse sans valve", "무밸브 정량 펌프", "Бесклапанный дозирующий насос"),
  "syringe-pumps": localized("注射泵", "Syringe Pumps", "Bombas de jeringa", "Pompes seringues", "시린지 펌프", "Шприцевые насосы"),
  "pipetting-pumps": localized("移液泵", "Pipetting Pumps", "Bombas de pipeteo", "Pompes de pipetage", "피펫팅 펌프", "Пипетирующие насосы"),
  "solenoid-valves": localized("电磁阀", "Solenoid Valves", "Válvulas solenoides", "Électrovannes", "솔레노이드 밸브", "Электромагнитные клапаны"),
  "multi-port-valves": localized("多通阀", "Multi-port Valves", "Válvulas multivía", "Vannes multivoies", "멀티포트 밸브", "Многоходовые клапаны"),
  "high-pressure-valves": localized("高压阀", "High-pressure Valves", "Válvulas de alta presión", "Vannes haute pression", "고압 밸브", "Клапаны высокого давления"),
  "fluid-switching-valves": localized("液路切换阀", "Fluid Switching Valves", "Válvulas de conmutación de fluidos", "Vannes de commutation fluidique", "유로 전환 밸브", "Переключающие клапаны"),
  fittings: localized("接头", "Fittings", "Racores", "Raccords", "피팅", "Фитинги"),
  "ferrules-connectors": localized("卡环与连接件", "Ferrules & Connectors", "Férulas y conectores", "Bagues et connecteurs", "페룰 및 커넥터", "Феррулы и соединители"),
  "flexible-rigid-tubing": localized("软管与硬管", "Flexible & Rigid Tubing", "Tubos flexibles y rígidos", "Tubes souples et rigides", "연질 및 경질 튜브", "Гибкие и жёсткие трубки"),
  "tubing-accessories": localized("管路附件", "Tubing Accessories", "Accesorios de tubería", "Accessoires de tuyauterie", "배관 액세서리", "Принадлежности для трубопроводов"),
  "pressure-detection-control": localized("压力检测与控制", "Pressure Detection & Control", "Detección y control de presión", "Détection et régulation de pression", "압력 감지 및 제어", "Контроль и измерение давления"),
  "liquid-level-detection": localized("液面检测", "Liquid Level Detection", "Detección de nivel de líquido", "Détection de niveau de liquide", "액면 감지", "Контроль уровня жидкости"),
  "fluid-state-detection": localized("流体状态检测", "Fluid State Detection", "Detección del estado del fluido", "Détection de l’état du fluide", "유체 상태 감지", "Контроль состояния жидкости"),
  "intelligent-fluid-control": localized("智能液路控制", "Intelligent Fluidic Control", "Control inteligente de fluidos", "Contrôle fluidique intelligent", "지능형 유로 제어", "Интеллектуальное управление жидкостным трактом"),
  "flow-operating-point": localized("流量与工作点", "Flow & Operating Point", "Caudal y punto de trabajo", "Débit et point de fonctionnement", "유량 및 작동점", "Расход и рабочая точка"),
  "pressure-backpressure": localized("压力与背压", "Pressure & Backpressure", "Presión y contrapresión", "Pression et contre-pression", "압력 및 배압", "Давление и противодавление"),
  "self-priming-negative-pressure-vacuum": localized("自吸、负压与真空", "Self-priming, Negative Pressure & Vacuum", "Autocebado, presión negativa y vacío", "Auto-amorçage, dépression et vide", "자흡·부압·진공", "Самовсасывание, разрежение и вакуум"),
  "tubing-resistance-pressure-drop": localized("管路阻力与压降", "Tubing Resistance & Pressure Drop", "Resistencia de tuberías y caída de presión", "Résistance de tuyauterie et perte de charge", "배관 저항 및 압력 강하", "Сопротивление трубопровода и перепад давления"),
  "material-chemical-compatibility": localized("材料与化学兼容", "Material & Chemical Compatibility", "Compatibilidad química y de materiales", "Compatibilité des matériaux et chimique", "재료 및 화학적 호환성", "Совместимость материалов и реагентов"),
  "sealing-leakage": localized("密封与泄漏", "Sealing & Leakage", "Sellado y fugas", "Étanchéité et fuites", "밀봉 및 누설", "Герметичность и утечки"),
  "bubbles-pulsation": localized("气泡与脉动", "Bubbles & Pulsation", "Burbujas y pulsación", "Bulles et pulsations", "기포 및 맥동", "Пузырьки и пульсации"),
  "lifetime-reliability": localized("寿命与可靠性", "Lifetime & Reliability", "Vida útil y fiabilidad", "Durée de vie et fiabilité", "수명 및 신뢰성", "Ресурс и надёжность"),
  "testing-validation": localized("测试与验证", "Testing & Validation", "Pruebas y validación", "Essais et validation", "시험 및 검증", "Испытания и валидация"),
  "ivd-medical-devices": localized("IVD与医疗设备", "IVD & Medical Devices", "IVD y dispositivos médicos", "IVD et dispositifs médicaux", "IVD 및 의료기기", "IVD и медицинское оборудование"),
  "life-science-synthetic-biology": localized("生命科学与合成生物", "Life Science & Synthetic Biology", "Ciencias de la vida y biología sintética", "Sciences de la vie et biologie synthétique", "생명과학 및 합성생물학", "Науки о жизни и синтетическая биология"),
  "laboratory-automation": localized("实验室自动化", "Laboratory Automation", "Automatización de laboratorio", "Automatisation de laboratoire", "실험실 자동화", "Лабораторная автоматизация"),
  "analytical-instruments": localized("分析仪器", "Analytical Instruments", "Instrumentos analíticos", "Instruments analytiques", "분석 기기", "Аналитические приборы"),
  "cleaning-waste": localized("清洗与废液", "Cleaning & Waste", "Limpieza y residuos", "Nettoyage et effluents", "세척 및 폐액", "Промывка и отходы"),
  "reagent-sample-handling": localized("试剂与样本处理", "Reagent & Sample Handling", "Manipulación de reactivos y muestras", "Manipulation des réactifs et échantillons", "시약 및 시료 처리", "Работа с реагентами и образцами"),
  "printing-inkjet": localized("喷墨与印刷", "Inkjet & Printing", "Impresión inkjet", "Impression jet d’encre", "잉크젯 및 인쇄", "Струйная печать"),
  "oem-fluidic-systems": localized("OEM液路系统", "OEM Fluidic Systems", "Sistemas de fluidos OEM", "Systèmes fluidiques OEM", "OEM 유로 시스템", "Жидкостные системы OEM"),
};

const tagLabels = {
  pulsation: localized("流量脉动", "Flow pulsation", "Pulsaciones de caudal", "Pulsations de débit", "유량 맥동", "Пульсации расхода"),
  "noise-vibration": localized("噪声与振动", "Noise and vibration", "Ruido y vibraciones", "Bruit et vibrations", "소음과 진동", "Шум и вибрация"),
  "check-valve": localized("止回阀", "Check valve", "Válvula antirretorno", "Clapet antiretour", "체크 밸브", "Обратный клапан"),
  selection: localized("选型", "Selection", "Selección", "Sélection", "선정", "Подбор"),
  flow: localized("流量", "Flow", "Caudal", "Débit", "유량", "Расход"),
  "operating-point": localized("工作点", "Operating point", "Punto de trabajo", "Point de fonctionnement", "작동점", "Рабочая точка"),
  pressure: localized("压力", "Pressure", "Presión", "Pression", "압력", "Давление"),
  backpressure: localized("背压", "Backpressure", "Contrapresión", "Contre-pression", "배압", "Противодавление"),
  "tubing-diameter": localized("管径", "Tubing diameter", "Diámetro del tubo", "Diamètre du tube", "튜브 내경", "Диаметр трубки"),
  "pressure-drop": localized("压降", "Pressure drop", "Caída de presión", "Perte de charge", "압력 강하", "Перепад давления"),
  "tubing-resistance": localized("管路阻力", "Tubing resistance", "Resistencia de tuberías", "Résistance de tuyauterie", "배관 저항", "Сопротивление трубопровода"),
  suction: localized("吸入", "Suction", "Aspiración", "Aspiration", "흡입", "Всасывание"),
  discharge: localized("排出", "Discharge", "Descarga", "Refoulement", "토출", "Нагнетание"),
  "rated-pressure": localized("额定压力", "Rated pressure", "Presión nominal", "Pression nominale", "정격 압력", "Номинальное давление"),
  "pressure-budget": localized("压力预算", "Pressure budget", "Presupuesto de presión", "Budget de pression", "압력 예산", "Баланс давления"),
  "motor-life": localized("电机寿命", "Motor life", "Vida del motor", "Durée de vie du moteur", "모터 수명", "Ресурс двигателя"),
  "brushed-motor": localized("有刷电机", "Brushed motor", "Motor con escobillas", "Moteur à balais", "브러시 모터", "Щёточный двигатель"),
  "brushless-motor": localized("无刷电机", "Brushless motor", "Motor sin escobillas", "Moteur sans balais", "브러시리스 모터", "Бесщёточный двигатель"),
  "continuous-duty": localized("连续运行", "Continuous duty", "Servicio continuo", "Service continu", "연속 운전", "Непрерывный режим"),
  "life-science": localized("生命科学", "Life science", "Ciencias de la vida", "Sciences de la vie", "생명과학", "Науки о жизни"),
  "pump-curve": localized("泵曲线", "Pump curve", "Curva de bomba", "Courbe de pompe", "펌프 곡선", "Характеристика насоса"),
  "wiring-control": localized("接线与控制", "Wiring & control", "Cableado y control", "Câblage et commande", "배선 및 제어", "Подключение и управление"),
  "oem-integration": localized("OEM集成", "OEM integration", "Integración OEM", "Intégration OEM", "OEM 통합", "OEM-интеграция"),
  "liquid-pump": localized("液体泵", "Liquid pump", "Bomba de líquido", "Pompe à liquide", "액체 펌프", "Жидкостный насос"),
  "gas-liquid": localized("气液混合", "Gas-liquid", "Gas-líquido", "Gaz-liquide", "기액 혼합", "Газ-жидкость"),
  "self-priming": localized("自吸", "Self-priming", "Autocebado", "Auto-amorçage", "자흡", "Самовсасывание"),
  "waste-handling": localized("废液处理", "Waste handling", "Gestión de residuos", "Gestion des effluents", "폐액 처리", "Работа с отходами"),
  "plunger-pump": localized("柱塞泵", "Piston pump", "Bomba de pistón", "Pompe à piston", "피스톤 펌프", "Поршневой насос"),
  dosing: localized("定量输送", "Dosing", "Dosificación", "Dosage", "정량 이송", "Дозирование"),
  precision: localized("精度", "Precision", "Precisión", "Précision", "정밀도", "Точность"),
  "solenoid-valve": localized("电磁阀", "Solenoid valve", "Válvula solenoide", "Électrovanne", "솔레노이드 밸브", "Электромагнитный клапан"),
  "fluid-switching": localized("液路切换", "Fluid switching", "Conmutación de fluidos", "Commutation fluidique", "유로 전환", "Переключение потока"),
  fittings: localized("接头", "Fittings", "Racores", "Raccords", "피팅", "Фитинги"),
  "sealing-leakage": localized("密封与泄漏", "Sealing & leakage", "Sellado y fugas", "Étanchéité et fuites", "밀봉 및 누설", "Герметичность и утечки"),
  troubleshooting: localized("故障排查", "Troubleshooting", "Diagnóstico", "Dépannage", "문제 해결", "Диагностика"),
  replacement: localized("替代选型", "Replacement", "Sustitución", "Remplacement", "대체 선정", "Подбор замены"),
  "drawings-samples": localized("图纸与样品", "Drawings & samples", "Planos y muestras", "Plans et échantillons", "도면 및 샘플", "Чертежи и образцы"),
  tubing: localized("管路", "Tubing", "Tuberías", "Tuyauterie", "배관", "Трубопровод"),
  installation: localized("安装", "Installation", "Instalación", "Installation", "설치", "Монтаж"),
  "material-compatibility": localized("材料兼容", "Material compatibility", "Compatibilidad de materiales", "Compatibilité des matériaux", "재료 호환성", "Совместимость материалов"),
  "testing-validation": localized("测试与验证", "Testing & validation", "Pruebas y validación", "Essais et validation", "시험 및 검증", "Испытания и валидация"),
  ivd: localized("IVD", "IVD", "IVD", "IVD", "IVD", "IVD"),
  "fluidic-system": localized("液路系统", "Fluidic system", "Sistema de fluidos", "Système fluidique", "유로 시스템", "Жидкостная система"),
  cleaning: localized("清洗", "Cleaning", "Limpieza", "Nettoyage", "세척", "Промывка"),
  "application-context": localized("应用场景", "Application context", "Contexto de aplicación", "Contexte d’application", "적용 환경", "Условия применения"),
  "cv-kv": localized("Cv/Kv", "Cv/Kv", "Cv/Kv", "Cv/Kv", "Cv/Kv", "Cv/Kv"),
  calculation: localized("工程计算", "Engineering calculation", "Cálculo de ingeniería", "Calcul d’ingénierie", "엔지니어링 계산", "Инженерный расчёт"),
  "high-pressure": localized("高压", "High pressure", "Alta presión", "Haute pression", "고압", "Высокое давление"),
  inkjet: localized("喷墨", "Inkjet", "Inkjet", "Jet d’encre", "잉크젯", "Струйная печать"),
  "ink-circulation": localized("墨水循环", "Ink circulation", "Circulación de tinta", "Circulation d’encre", "잉크 순환", "Циркуляция чернил"),
  "white-ink": localized("白墨", "White ink", "Tinta blanca", "Encre blanche", "화이트 잉크", "Белые чернила"),
  "pigment-sedimentation": localized("颜料沉降", "Pigment sedimentation", "Sedimentación de pigmentos", "Sédimentation des pigments", "안료 침강", "Осаждение пигмента"),
} satisfies Record<string, LocalizedLabel>;

type TechnicalArticleTagKey = keyof typeof tagLabels;

interface ArticleClassificationDefinition {
  primaryCategory: TechnicalArticlePrimaryCategory;
  secondaryCategory: TechnicalArticleSecondaryCategory;
  tagKeys: readonly TechnicalArticleTagKey[];
  literalTags?: readonly string[];
  localizedLiteralTags?: Record<TechnicalArticleLocale, readonly string[]>;
  relatedProducts: readonly string[];
  relationKeys?: readonly string[];
  relationPriority?: number;
}

const articleClassifications: Record<string, ArticleClassificationDefinition> = {
  "quick-disconnect-coupling-flow-pressure-drop": {"primaryCategory": "fittings-tubing", "secondaryCategory": "fittings", "tagKeys": ["fittings", "selection", "testing-validation"], "relatedProducts": ["Q20", "Q40", "Q60"]},
  [couplingPanelInstallationSlug]: {
    primaryCategory: "fittings-tubing", secondaryCategory: "fittings",
    tagKeys: ["fittings", "installation", "tubing"],
    localizedLiteralTags: {
      "zh-CN": ["快速接头", "快插接头", "穿板", "直通", "90° 弯头", "Q60"],
      en: ["Panel-mount quick disconnect", "90° elbow", "Q60"],
      es: ["Acoplamiento rápido pasamuros", "Codo de 90°", "Q60"],
      fr: ["Raccord rapide passe-cloison", "Coude à 90°", "Q60"],
      ko: ["패널 장착형 퀵 커넥터", "90° 엘보", "Q60"],
      ru: ["Панельная муфта БРС", "Угол 90°", "Q60"],
    },
    relatedProducts: ["Q6008-SMV-SPPE", "Q6008-SMV-LPPE", "Q6008-PNV-SPPE", "Q6008-SNV-SPPE"],
  },
  "quick-disconnect-coupling-seal-life": { primaryCategory: "fittings-tubing", secondaryCategory: "fittings", tagKeys: ["fittings", "testing-validation"], relatedProducts: ["Q20", "Q40", "Q60"] },
  "quick-disconnect-coupling-pressure-rating": {"primaryCategory": "fittings-tubing", "secondaryCategory": "fittings", "tagKeys": ["fittings", "selection", "testing-validation"], "relatedProducts": ["Q20", "Q40", "Q60"]},
  "diaphragm-pump-noise-test-conditions": {"primaryCategory": "pumps", "secondaryCategory": "miniature-diaphragm-pumps", "tagKeys": ["noise-vibration", "testing-validation", "installation"], "relatedProducts": ["DPL30", "DPL60"]},
  "chemiluminescence-analyzer-diaphragm-pump-wash-waste": {"primaryCategory": "applications-solutions", "secondaryCategory": "ivd-medical-devices", "tagKeys": ["selection", "testing-validation"], "relatedProducts": ["DPL30", "DPL60", "DPGL800"]},
  "what-is-a-diaphragm-pump": {"primaryCategory": "pumps", "secondaryCategory": "miniature-diaphragm-pumps", "tagKeys": ["selection", "liquid-pump", "self-priming", "pulsation"], "relatedProducts": ["DPL30", "DPL60", "DPGL800"]},
  "virtual-leaks-causes-diagnosis-prevention": {
    primaryCategory: "general-fluidics", secondaryCategory: "sealing-leakage",
    tagKeys: ["sealing-leakage", "troubleshooting", "testing-validation"],
    relatedProducts: ["HFL-M6-16-PV-N", "HN6-M6-16-PV-N"],
  },

  "how-does-a-rotary-selector-valve-work": {
    primaryCategory: "valves", secondaryCategory: "multi-port-valves",
    tagKeys: ["fluid-switching", "cleaning", "oem-integration"],
    relatedProducts: ["MRV3"],
    relationKeys: ["series:mrv3", "category:rotary-valves"], relationPriority: 160,
  },
  "rotary-valve-selection-guide": {
    primaryCategory: "valves", secondaryCategory: "multi-port-valves",
    tagKeys: ["fluid-switching", "testing-validation", "oem-integration"],
    relatedProducts: ["MRV3"],
    relationKeys: ["series:mrv3", "category:rotary-valves"], relationPriority: 160,
  },
  "rotary-valve-wetted-materials-selection": {
    primaryCategory: "valves", secondaryCategory: "multi-port-valves",
    tagKeys: ["material-compatibility", "sealing-leakage", "testing-validation"],
    relatedProducts: ["MRV3"],
    relationKeys: ["series:mrv3", "category:rotary-valves"], relationPriority: 160,
  },
  "what-is-a-solenoid-valve": {
    primaryCategory: "valves", secondaryCategory: "solenoid-valves",
    tagKeys: ["solenoid-valve", "fluid-switching", "testing-validation"],
    relatedProducts: ["6010"],
    relationKeys: ["series:6010", "category:solenoid-valves"], relationPriority: 160,
  },
  "how-does-an-hplc-injection-valve-work": {
    primaryCategory: "valves", secondaryCategory: "high-pressure-valves",
    tagKeys: ["high-pressure", "fluid-switching", "testing-validation"],
    relatedProducts: ["HP"],
    relationKeys: ["series:hp", "category:high-pressure-valves"], relationPriority: 160,
  },
  "sampling-probe-selection-guide": {
    primaryCategory: "applications-solutions",
    secondaryCategory: "reagent-sample-handling",
    tagKeys: ["selection", "testing-validation"],
    localizedLiteralTags: {
      "zh-CN": ["采样针", "有效长度", "侧孔", "自动化分析仪器"],
      en: ["Sampling probes", "Working length", "Side ports", "Automated analyzers"],
      es: ["Agujas de muestreo", "Longitud útil", "Orificios laterales", "Analizadores automatizados"],
      fr: ["Aiguilles de prélèvement", "Longueur utile", "Orifices latéraux", "Analyseurs automatisés"],
      ko: ["샘플링 프로브", "유효 길이", "측면 홀", "자동 분석 장비"],
      ru: ["Пробоотборные иглы", "Рабочая длина", "Боковые отверстия", "Автоматические анализаторы"],
    },
    relatedProducts: ["采样针", "穿刺针"],
  },
  "what-is-pipetting": {
    primaryCategory: "applications-solutions",
    secondaryCategory: "reagent-sample-handling",
    tagKeys: ["dosing", "precision", "testing-validation"],
    localizedLiteralTags: {
      "zh-CN": ["移液", "手持移液", "自动移液"],
      en: ["Pipetting", "Manual pipetting", "Automated pipetting"],
      es: ["Pipeteo", "Pipeteo manual", "Pipeteo automatizado"],
      fr: ["Pipetage", "Pipetage manuel", "Pipetage automatisé"],
      ko: ["피펫팅", "수동 피펫팅", "자동 피펫팅"],
      ru: ["Пипетирование", "Ручное пипетирование", "Автоматизированное пипетирование"],
    },
    relatedProducts: [],
    relationKeys: ["category:syringe-pumps", "category:pipetting-pumps"],
    relationPriority: 100,
  },
  [syringePumpCommunicationSlug]: {
    primaryCategory: "pumps",
    secondaryCategory: "syringe-pumps",
    tagKeys: ["oem-integration", "wiring-control", "selection"],
    literalTags: ["RS232", "RS485", "CAN"],
    relatedProducts: ["HMD3", "HMD6"],
  },
  "what-is-a-programmable-syringe-pump": {
    primaryCategory: "pumps",
    secondaryCategory: "syringe-pumps",
    tagKeys: ["oem-integration", "dosing", "testing-validation"],
    relatedProducts: ["HMD3", "HMD6", "HLD3", "HLD6"],
    relationKeys: ["series:hmd3", "series:hmd6", "series:hld3", "series:hld6", "category:syringe-pumps"],
    relationPriority: 150,
  },
  "what-is-a-programmable-pipetting-pump": {
    primaryCategory: "pumps",
    secondaryCategory: "pipetting-pumps",
    tagKeys: ["oem-integration", "dosing", "testing-validation"],
    relatedProducts: ["SMTP2-1000 μL"],
    relationKeys: ["series:smtp2", "category:pipetting-pumps"],
    relationPriority: 150,
  },
  [pipettingPumpVolumeErrorSlug]: {
    primaryCategory: "pumps",
    secondaryCategory: "pipetting-pumps",
    tagKeys: ["precision", "troubleshooting", "testing-validation"],
    localizedLiteralTags: { "zh-CN": ["吸头密封", "预润洗", "气压"], en: [], es: [], fr: [], ko: [], ru: [] },
    relatedProducts: ["SMTP2", "SMTP4"],
  },
  [meteringPumpAccuracyRepeatabilitySlug]: {
    primaryCategory: "pumps",
    secondaryCategory: "valveless-metering-pump",
    tagKeys: ["precision", "dosing", "testing-validation"],
    localizedLiteralTags: {
      "zh-CN": ["计量泵准确性", "计量泵重复性", "试剂加液", "RPL"],
      en: ["Metering pump accuracy", "Metering pump repeatability", "Reagent dispensing", "RPL"],
      es: ["Exactitud de dosificación", "Repetibilidad de dosificación", "Dispensación de reactivos", "RPL"],
      fr: ["Exactitude de dosage", "Répétabilité de dosage", "Distribution de réactifs", "RPL"],
      ko: ["정량 펌프 정확도", "정량 펌프 반복성", "시약 분주", "RPL"],
      ru: ["Точность дозирования", "Повторяемость дозирования", "Дозирование реагентов", "RPL"],
    },
    relatedProducts: ["RPL-P4", "RPL-P6.35", "RPL-P15"],
    relationKeys: ["series:rpl"],
    relationPriority: 165,
  },
  [valvelessMeteringPumpOverviewSlug]: {
    primaryCategory: "pumps",
    secondaryCategory: "valveless-metering-pump",
    tagKeys: ["dosing", "selection", "testing-validation"],
    localizedLiteralTags: {
      "zh-CN": ["无阀计量泵", "工作原理", "RPL", "DRPL"],
      en: ["Valveless metering pump", "Working principle", "RPL", "DRPL"],
      es: ["Bomba dosificadora sin válvulas", "Principio de funcionamiento", "RPL", "DRPL"],
      fr: ["Pompe doseuse sans clapet", "Principe de fonctionnement", "RPL", "DRPL"],
      ko: ["무밸브 정량 펌프", "작동 원리", "RPL", "DRPL"],
      ru: ["Бесклапанный дозирующий насос", "Принцип работы", "RPL", "DRPL"],
    },
    relatedProducts: [
      "RPL-P4",
      "RPL-P6.35",
      "RPL-P15",
      "DRPL-0109",
      "DRPL-0119",
    ],
    relationKeys: ["series:rpl", "series:drpl"],
    relationPriority: 150,
  },
  [rplSelectionArticleSlug]: {
    primaryCategory: "pumps", secondaryCategory: "valveless-metering-pump",
    tagKeys: ["dosing", "selection", "testing-validation"],
    localizedLiteralTags: {
      "zh-CN": ["RPL", "无阀计量泵"],
      en: ["RPL", "Valveless metering pump"],
      es: ["RPL", "Bomba dosificadora sin válvulas"],
      fr: ["RPL", "Pompe doseuse sans clapet"],
      ko: ["RPL", "무밸브 정량펌프"],
      ru: ["RPL", "Бесклапанный дозирующий насос"],
    },
    relatedProducts: ["RPL-P4", "RPL-P6.35", "RPL-P15"],
    relationKeys: rplSelectionRelationKeys,
  },
  "fluid-resistance-calculator-liquid-path-design-guide": { primaryCategory: "general-fluidics", secondaryCategory: "tubing-resistance-pressure-drop", tagKeys: ["calculation", "pressure-drop", "tubing-resistance", "selection"], relatedProducts: [] },
  "foreach-miniature-diaphragm-pump-oem-integration": { primaryCategory: "applications-solutions", secondaryCategory: "oem-fluidic-systems", tagKeys: ["oem-integration", "selection", "fluidic-system", "testing-validation"], relatedProducts: ["DPL30", "DPL60", "DPL30H", "DPGL800"] },
  "piston-pump-air-bubbles-dispensing-error": { primaryCategory: "pumps", secondaryCategory: "plunger-pumps", tagKeys: ["plunger-pump", "dosing", "troubleshooting", "testing-validation"], relatedProducts: ["EA", "EAS"], relationKeys: ["series:ea", "series:sm", "series:tm"], relationPriority: 95 },
  "piston-pump-viscous-liquid-aspiration-speed": { primaryCategory: "pumps", secondaryCategory: "plunger-pumps", tagKeys: ["plunger-pump", "dosing", "pressure-drop", "testing-validation"], relatedProducts: ["EA", "SM", "TM"], relationKeys: ["series:ea", "series:sm", "series:tm"], relationPriority: 90 },
  "piston-pump-dispensing-drift-diagnosis": { primaryCategory: "pumps", secondaryCategory: "plunger-pumps", tagKeys: ["plunger-pump", "precision", "troubleshooting", "testing-validation"], relatedProducts: ["EA", "SM", "TM"], relationKeys: ["series:ea", "series:sm", "series:tm"], relationPriority: 85 },
  "miniature-diaphragm-pump-pulsation-damper-validation": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["pulsation", "flow", "testing-validation"], relatedProducts: ["DPL30", "DPL60"] },
  "miniature-liquid-diaphragm-pump-cavitation-diagnosis": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["suction", "troubleshooting", "testing-validation"], relatedProducts: ["DPL30", "DPL60", "DPL30H"] },
  "diaphragm-pump-flow-meter-totalizer-error": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["pulsation", "flow", "testing-validation"], relatedProducts: ["DPL30", "DPL60"] },
  "clinical-chemistry-piston-pump-100-250-500-ul-selection": {"primaryCategory": "pumps", "secondaryCategory": "plunger-pumps", "tagKeys": ["plunger-pump", "dosing", "ivd", "selection", "testing-validation"], "relatedProducts": ["EA", "SM", "TM"]},
  "diaphragm-pump-multiple-wash-nozzles-flow-balance": {"primaryCategory": "applications-solutions", "secondaryCategory": "cleaning-waste", "tagKeys": ["cleaning", "flow", "pressure-drop", "testing-validation"], "relatedProducts": ["DPL30", "DPL60"]},
  "diaphragm-pump-flow-drop-reservoir-venting": {"primaryCategory": "pumps", "secondaryCategory": "miniature-diaphragm-pumps", "tagKeys": ["suction", "troubleshooting", "self-priming", "testing-validation"], "relatedProducts": ["DPL30", "DPL60"]},
  "self-priming-miniature-liquid-diaphragm-pump-selection": {"primaryCategory": "pumps", "secondaryCategory": "miniature-diaphragm-pumps", "tagKeys": ["self-priming", "selection", "liquid-pump", "testing-validation"], "relatedProducts": ["DPL30", "DPL60", "DPL30H"]},
  "miniature-diaphragm-pump-flow-pulsation-reduction": {"primaryCategory": "pumps", "secondaryCategory": "miniature-diaphragm-pumps", "tagKeys": ["pulsation", "flow", "troubleshooting", "testing-validation"], "relatedProducts": ["DPL30", "DPL60", "DPL30H"]},
  "miniature-diaphragm-pump-noise-vibration-reduction": {"primaryCategory": "pumps", "secondaryCategory": "miniature-diaphragm-pumps", "tagKeys": ["noise-vibration", "installation", "troubleshooting", "testing-validation"], "relatedProducts": ["DPL30", "DPL60", "DPL30H"]},
  "miniature-diaphragm-pump-backflow-check-valve": {"primaryCategory": "pumps", "secondaryCategory": "miniature-diaphragm-pumps", "tagKeys": ["check-valve", "sealing-leakage", "troubleshooting", "fluidic-system"], "relatedProducts": ["DPL30", "DPL60", "DPL30H"]},
  "piston-pump-acceleration-deceleration-curves": { primaryCategory: "pumps", secondaryCategory: "plunger-pumps", tagKeys: ["plunger-pump", "testing-validation"], relatedProducts: ["EA", "SM", "TM"], relationKeys: ["series:ea", "series:sm", "series:tm"], relationPriority: 80 },
  "precision-piston-pump-backlash-compensation": { primaryCategory: "pumps", secondaryCategory: "plunger-pumps", tagKeys: ["plunger-pump", "testing-validation"], relatedProducts: ["EA", "SM", "TM"], relationKeys: ["series:ea", "series:sm", "series:tm"], relationPriority: 70 },
  "stepper-motor-calculation-selection": { primaryCategory: "pumps", secondaryCategory: "plunger-pumps", tagKeys: ["plunger-pump", "testing-validation"], relatedProducts: ["EA", "SM", "TM"], relationKeys: ["series:ea", "series:sm", "series:tm"], relationPriority: 60 },
  "modbus-protocol-fluid-control": { primaryCategory: "fluid-detection-control", secondaryCategory: "intelligent-fluid-control", tagKeys: ["wiring-control", "testing-validation"], relatedProducts: [] },

  "ink-circulation-supply-return-pump-diaphragm-pump": { primaryCategory: "applications-solutions", secondaryCategory: "printing-inkjet", tagKeys: ["inkjet", "ink-circulation", "liquid-pump", "flow", "pressure", "material-compatibility", "oem-integration"], localizedLiteralTags: {
      "zh-CN": ["供墨泵", "回墨泵"],
      "en": ["Ink supply pump", "Ink return pump"],
      "es": ["Bomba de suministro de tinta", "Bomba de retorno de tinta"],
      "fr": ["Pompe d’alimentation en encre", "Pompe de retour d’encre"],
      "ko": ["잉크 공급 펌프", "잉크 회수 펌프"],
      "ru": ["Насос подачи чернил", "Насос возврата чернил"],
    }, relatedProducts: ["DPL30", "DPL60"] },
  "300-vs-600-ml-min-ink-circulation-return-pump-selection": { primaryCategory: "applications-solutions", secondaryCategory: "printing-inkjet", tagKeys: ["inkjet", "ink-circulation", "flow", "operating-point", "tubing-resistance", "pressure-drop", "selection"], literalTags: ["300 mL/min", "600 mL/min"], relatedProducts: ["DPL30", "DPL60"] },
  "white-ink-circulation-pump-selection-sedimentation": { primaryCategory: "applications-solutions", secondaryCategory: "printing-inkjet", tagKeys: ["inkjet", "ink-circulation", "white-ink", "pigment-sedimentation", "material-compatibility", "testing-validation"], literalTags: ["TiO₂"], relatedProducts: ["DPL30", "DPL60"] },
  "inkjet-printer-pumps-micro-diaphragm-pumps": {
    primaryCategory: "applications-solutions", secondaryCategory: "printing-inkjet",
    tagKeys: ["inkjet", "ink-circulation", "liquid-pump", "pressure", "material-compatibility", "selection"],
    relatedProducts: ["DPL30", "DPL60"],
    localizedLiteralTags: {
      "zh-CN": ["喷墨打印机泵", "微型隔膜泵", "UV 墨水泵"],
      en: ["Inkjet printer pump", "Micro diaphragm pump", "UV ink pump"],
      es: ["Bomba de inyección de tinta", "Microbomba de diafragma", "Bomba de tinta UV"],
      fr: ["Pompe jet d’encre", "Micropompe à membrane", "Pompe pour encre UV"],
      ko: ["잉크젯 프린터 펌프", "소형 다이어프램 펌프", "UV 잉크 펌프"],
      ru: ["Насос струйного принтера", "Мембранный микронасос", "Насос для УФ-чернил"],
    },
  },
  "ink-starvation-inkjet-troubleshooting": {
    primaryCategory: "applications-solutions", secondaryCategory: "printing-inkjet",
    tagKeys: ["inkjet", "troubleshooting", "liquid-pump", "flow", "pressure", "testing-validation"],
    relatedProducts: ["DPL30", "DPL60"],
    localizedLiteralTags: {
      "zh-CN": ["供墨不足", "断墨", "管路进气"],
      en: ["Ink starvation", "Ink dropout", "Air in ink lines"],
      es: ["Falta de suministro de tinta", "Pérdida de inyectores", "Aire en los tubos de tinta"],
      fr: ["Manque d’alimentation en encre", "Buses manquantes", "Air dans les tuyaux d’encre"],
      ko: ["잉크 공급 부족", "노즐 누락", "잉크 배관 공기 유입"],
      ru: ["Недостаточная подача чернил", "Пропуски дюз", "Воздух в чернильных трубках"],
    },
  },
  "ivd-waste-liquid-pump-liquid-vs-gas-liquid-diaphragm-pump": { primaryCategory: "applications-solutions", secondaryCategory: "cleaning-waste", tagKeys: ["ivd", "waste-handling", "gas-liquid", "liquid-pump", "selection", "self-priming", "material-compatibility", "pressure"], localizedLiteralTags: {
      "zh-CN": ["废液泵", "废液抽吸泵", "真空"],
      "en": ["Waste liquid pump", "Waste aspiration pump", "Vacuum"],
      "es": ["Bomba de residuos líquidos", "Bomba de aspiración de residuos", "Vacío"],
      "fr": ["Pompe à effluents", "Pompe d’aspiration des effluents", "Vide"],
      "ko": ["폐액 펌프", "폐액 흡입 펌프", "진공"],
      "ru": ["Насос для жидких отходов", "Насос для аспирации отходов", "Вакуум"],
    }, relatedProducts: ["DPL30", "DPL60", "DPGL800"] },
  "ivd-cleaning-wash-rinse-pump-diaphragm-pump": { primaryCategory: "applications-solutions", secondaryCategory: "cleaning-waste", tagKeys: ["ivd", "cleaning", "selection", "flow", "pressure", "material-compatibility", "gas-liquid", "wiring-control"], localizedLiteralTags: {
      "zh-CN": ["清洗泵", "洗涤泵", "冲洗泵"],
      "en": ["Cleaning pump", "Wash pump", "Rinse pump"],
      "es": ["Bomba de limpieza", "Bomba de lavado", "Bomba de enjuague"],
      "fr": ["Pompe de nettoyage", "Pompe de lavage", "Pompe de rinçage"],
      "ko": ["세정 펌프", "세척 펌프", "헹굼 펌프"],
      "ru": ["Насос для очистки", "Насос для мойки", "Насос для ополаскивания"],
    }, relatedProducts: ["DPL30", "DPL60", "DPL30H", "DPGL800"] },
  "300-ml-min-micro-liquid-diaphragm-pump-self-priming-loss": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["liquid-pump", "self-priming", "troubleshooting", "sealing-leakage"], literalTags: ["300 mL/min"], relatedProducts: ["DPL30"] },
  "300-ml-min-micro-liquid-diaphragm-pump-motor-runs-no-flow": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["liquid-pump", "troubleshooting", "backpressure", "sealing-leakage"], literalTags: ["300 mL/min"], relatedProducts: ["DPL30"] },
  "300-ml-min-micro-liquid-diaphragm-pump-water-vs-reagent": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["liquid-pump", "flow", "self-priming", "material-compatibility"], literalTags: ["300 mL/min"], relatedProducts: ["DPL30"] },
  "micro-diaphragm-pump-materials-selection": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["material-compatibility", "selection", "testing-validation"], literalTags: ["PPS", "EPDM", "PTFE", "FFKM"], relatedProducts: ["DPL30", "DPL60", "DPL30H", "DPGL800"] },
  "300-ml-min-micro-liquid-diaphragm-pump-epdm-ptfe-ffkm": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["liquid-pump", "material-compatibility", "selection", "testing-validation"], literalTags: ["EPDM", "PTFE", "FFKM"], relatedProducts: ["DPL30"] },
  "300-vs-600-ml-min-diaphragm-pump-selection": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["selection", "flow", "operating-point"], literalTags: ["300 mL/min", "600 mL/min"], relatedProducts: ["DPL30", "DPL60"] },
  "300-ml-min-diaphragm-pump-flow-margin": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["flow", "operating-point", "selection"], literalTags: ["300 mL/min"], relatedProducts: ["DPL30"] },
  "tube-inner-diameter-affects-diaphragm-pump-flow": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["tubing-diameter", "flow", "pressure-drop", "tubing-resistance"], relatedProducts: ["DPL30", "DPL60", "DPL30H"] },
  "suction-vs-discharge-resistance-diaphragm-pump": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["suction", "discharge", "tubing-resistance", "operating-point"], relatedProducts: ["DPL30", "DPL60", "DPL30H"] },
  "diaphragm-pump-pressure-rating-terms": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["pressure", "rated-pressure", "selection", "testing-validation"], relatedProducts: ["DPL30", "DPL60", "DPL30H"] },
  "100-kpa-vs-600-kpa-diaphragm-pump-selection": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["pressure", "backpressure", "selection"], literalTags: ["100 kPa", "600 kPa"], relatedProducts: ["DPL30", "DPL60", "DPL30H"] },
  "high-backpressure-fluid-path-pressure-budget": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["backpressure", "pressure-budget", "operating-point", "high-pressure"], relatedProducts: ["DPL30H"] },
  "brushed-vs-brushless-diaphragm-pump-3000h-10000h": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["brushed-motor", "brushless-motor", "motor-life", "selection"], literalTags: ["3,000 h", "10,000 h"], relatedProducts: ["DPL30", "DPL60"] },
  "life-science-dpl60-600ml-min-diaphragm-pump-selection-guide": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["life-science", "flow", "selection", "operating-point"], literalTags: ["600 mL/min"], relatedProducts: ["DPL60"] },
  "diaphragm-pump-flow-pressure-curve-guide": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["pump-curve", "flow", "pressure", "operating-point"], relatedProducts: ["DPL30", "DPL60", "DPL30H"] },
  "micro-diaphragm-pump-continuous-duty-life": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["continuous-duty", "motor-life", "brushed-motor", "brushless-motor"], relatedProducts: ["DPL30", "DPL60"] },
  "brushless-diaphragm-pump-2-wire-vs-5-wire": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["wiring-control", "brushless-motor", "oem-integration", "selection"], localizedLiteralTags: {
      "zh-CN": ["两线制", "五线制"],
      "en": ["2-wire", "5-wire"],
      "es": ["2 hilos", "5 hilos"],
      "fr": ["2 fils", "5 fils"],
      "ko": ["2선식", "5선식"],
      "ru": ["2 провода", "5 проводов"],
    }, relatedProducts: ["DPL30", "DPL60", "DPL30H", "DPGL800"] },
  "dpl30h-high-pressure-liquid-diaphragm-pump-selection-guide": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["liquid-pump", "high-pressure", "backpressure", "selection"], relatedProducts: ["DPL30H"] },
  [dpl30hInstallationIntlSlug]: {
    primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps",
    tagKeys: ["high-pressure", "tubing", "installation", "testing-validation"],
    literalTags: ["DPL30H", "DPL30H-BS"], relatedProducts: ["DPL30H"],
    localizedLiteralTags: {
      "zh-CN": ["DPL30H", "DPL30H-BS", "硬管", "卡套接头", "接管", "检漏"],
      en: ["DPL30H", "DPL30H-BS", "Rigid tubing", "Compression fittings", "Leak testing"],
      es: ["DPL30H", "DPL30H-BS", "Tubos rígidos", "Racores de compresión", "Prueba de fugas"],
      fr: ["DPL30H", "DPL30H-BS", "Tubes rigides", "Raccords à compression", "Contrôle d’étanchéité"],
      ko: ["DPL30H", "DPL30H-BS", "경질 튜브", "압축 피팅", "누액 점검"],
      ru: ["DPL30H", "DPL30H-BS", "Жёсткие трубки", "Обжимные фитинги", "Проверка герметичности"],
    },
  },
  "vacuum-pump-down-time-calculator": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["pressure", "pump-curve", "selection", "testing-validation"], relatedProducts: ["DPGL800"] },
  "dpgl800-gas-liquid-diaphragm-pump-selection-guide": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["gas-liquid", "self-priming", "waste-handling", "selection"], relatedProducts: ["DPGL800"] },
  "diaphragm-pump-vs-peristaltic-pump": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["liquid-pump", "selection", "dosing", "testing-validation"], relatedProducts: ["DPL30", "DPL60"] },
  "dpl60-liquid-diaphragm-pump-selection-guide": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["liquid-pump", "flow", "operating-point", "selection"], relatedProducts: ["DPL60"] },
  "dpl30-liquid-diaphragm-pump-selection-guide": { primaryCategory: "pumps", secondaryCategory: "miniature-diaphragm-pumps", tagKeys: ["liquid-pump", "flow", "oem-integration", "selection"], relatedProducts: ["DPL30"] },
  "piston-pump-head-material-selection": { primaryCategory: "pumps", secondaryCategory: "plunger-pumps", tagKeys: ["plunger-pump", "material-compatibility", "selection", "testing-validation"], literalTags: ["PMMA", "PCTG", "PPS", "PVDF", "PP", "PTFE", "PEEK", "POM", "PSU"], relatedProducts: ["EA", "SM", "TM"], relationKeys: ["series:ea", "series:sm", "series:tm"], relationPriority: 120 },
  "piston-pump-accuracy-repeatability-resolution": { primaryCategory: "pumps", secondaryCategory: "plunger-pumps", tagKeys: ["plunger-pump", "precision", "dosing", "testing-validation"], relatedProducts: ["EA", "SM", "TM"], relationKeys: ["series:ea", "series:sm", "series:tm"], relationPriority: 110 },
  "micro-plunger-pump-selection": { primaryCategory: "pumps", secondaryCategory: "plunger-pumps", tagKeys: ["plunger-pump", "dosing", "precision", "selection"], relatedProducts: ["EA", "SM", "TM"], relationKeys: ["series:ea", "series:sm", "series:tm"], relationPriority: 100 },
  "solenoid-valves-in-microfluidic-systems": { primaryCategory: "valves", secondaryCategory: "solenoid-valves", tagKeys: ["solenoid-valve", "fluid-switching", "fluidic-system", "selection"], relatedProducts: [] },
  "tubing-assembly-configurator-guide": {
    primaryCategory: "fittings-tubing",
    secondaryCategory: "tubing-accessories",
    tagKeys: ["fittings", "tubing", "selection"],
    localizedLiteralTags: {
      "zh-CN": ["仪器管组件", "在线配置", "2D 图纸"],
      en: ["Instrument tubing assemblies", "Online configuration", "2D drawings"],
      es: ["Conjuntos de tubos para instrumentos", "Configuración en línea", "Planos 2D"],
      fr: ["Ensembles de tubes pour instruments", "Configuration en ligne", "Plans 2D"],
      ko: ["기기용 튜빙 어셈블리", "온라인 구성", "2D 도면"],
      ru: ["Трубные сборки для приборов", "Онлайн-конфигурация", "2D-чертежи"],
    },
    relatedProducts: [],
  },
  "hard-tube-fittings-selection-guide": { primaryCategory: "fittings-tubing", secondaryCategory: "fittings", tagKeys: ["fittings", "selection", "sealing-leakage", "tubing", "installation"], literalTags: ["FEP", "PTFE", "PEEK"], relatedProducts: ["HFL-M6-25-PV-B", "HSF6-M6-32-PS-B"] },
  "flanged-tubing-assemblies-selection-guide": { primaryCategory: "fittings-tubing", secondaryCategory: "fittings", tagKeys: ["fittings", "selection", "sealing-leakage", "tubing", "installation"], localizedLiteralTags: {
      "zh-CN": ["翻边管组件", "M6", "1/4-28"],
      "en": ["Flanged tubing assemblies", "M6", "1/4-28"],
      "es": ["Conjuntos de tubos rebordeados", "M6", "1/4-28"],
      "fr": ["Assemblages de tubes à collet", "M6", "1/4-28"],
      "ko": ["플랜지 튜브 어셈블리", "M6", "1/4-28"],
      "ru": ["Сборки трубок с отбортовкой", "M6", "1/4-28"],
    }, relatedProducts: [] },
  "what-is-a-compression-ring-fitting": { primaryCategory: "fittings-tubing", secondaryCategory: "fittings", tagKeys: ["fittings", "selection", "sealing-leakage", "installation"], localizedLiteralTags: {
    "zh-CN": ["卡环接头", "HSF6", "CL-1S", "CL-1X"],
    en: ["Compression-ring fittings", "HSF6", "CL-1S", "CL-1X"],
    es: ["Racores con anillo de compresión", "HSF6", "CL-1S", "CL-1X"],
    fr: ["Raccords à bague de compression", "HSF6", "CL-1S", "CL-1X"],
    ko: ["압축 링 피팅", "HSF6", "CL-1S", "CL-1X"],
    ru: ["Фитинги с обжимным кольцом", "HSF6", "CL-1S", "CL-1X"],
  }, relatedProducts: [] },
  "what-is-a-ferrule-fitting": { primaryCategory: "fittings-tubing", secondaryCategory: "fittings", tagKeys: ["fittings", "selection", "sealing-leakage", "installation"], localizedLiteralTags: {
      "zh-CN": ["卡箍接头", "HN", "HN6", "HNF", "HNF6"],
      "en": ["Flangeless ferrule fittings", "HN", "HN6", "HNF", "HNF6"],
      "es": ["Racores con férula sin reborde", "HN", "HN6", "HNF", "HNF6"],
      "fr": ["Raccords à ferrule sans collet", "HN", "HN6", "HNF", "HNF6"],
      "ko": ["무플랜지 페룰 피팅", "HN", "HN6", "HNF", "HNF6"],
      "ru": ["Фитинги с феррулой без отбортовки", "HN", "HN6", "HNF", "HNF6"],
    }, relatedProducts: ["HN-M6-16-PV-N", "HN6-M6-16-PV-N", "HNF-M6-16-PV-N", "HNF6-M6-16-PS-B"] },
  [commonHoseBarbSlug]: {
    primaryCategory: "fittings-tubing", secondaryCategory: "fittings",
    tagKeys: ["fittings", "selection", "tubing", "installation"],
    localizedLiteralTags: {
      "zh-CN": ["宝塔接头", "软管倒刺接头", "螺纹转宝塔", "鲁尔转宝塔", "宝塔快插接头", "穿板宝塔接头"],
      en: ["Hose barb fittings", "Barbed fittings for flexible tubing", "Thread-to-barb adapters", "Luer-to-barb adapters", "Barbed quick disconnects", "Bulkhead hose barbs"],
      es: ["Racores de espiga", "Racores de espiga para tubo flexible", "Racores con rosca y espiga", "Adaptadores Luer con espiga", "Acoplamientos rápidos con espiga", "Racores pasamuros con espigas"],
      fr: ["Raccords cannelés", "Raccords cannelés pour tubes souples", "Raccords filetés à embout cannelé", "Adaptateurs Luer à embout cannelé", "Raccords rapides cannelés", "Raccords cannelés traversants"],
      ko: ["호스 바브 피팅", "유연한 튜브용 바브 피팅", "나사식 바브 피팅", "루어 바브 어댑터", "바브 퀵 커플링", "벌크헤드 바브 피팅"],
      ru: ["Штуцеры-ёлочки", "Штуцеры-ёлочки для гибких трубок", "Резьбовые переходники со штуцером-ёлочкой", "Переходники Луер со штуцером-ёлочкой", "Быстроразъёмные соединения со штуцерами-ёлочками", "Переборочные штуцеры-ёлочки"],
    },
    relatedProducts: ["BA-32F-PP-N", "SA-U28-32D-PP-N", "SBR-U28-32-PP-N", "LS-32D-PP-N", "LPR-32-PP-N", "Q2002-PNV-SACN", "Q2002-SNV-SACN", "PMB-U28-32D-PP-N"],
  },
  "what-is-a-barbed-fitting": {
    primaryCategory: "fittings-tubing", secondaryCategory: "fittings",
    tagKeys: ["fittings", "selection", "sealing-leakage", "tubing", "installation"],
    localizedLiteralTags: {
      "zh-CN": ["倒刺接头", "软管内径", "C/F/D/V/X", "PP", "PA", "质量体系"],
      "en": ["Barbed fittings", "Tubing inner diameter", "C/F/D/V/X", "PP", "PA", "Quality system"],
      "es": ["Racores de espiga", "Diámetro interior del tubo", "C/F/D/V/X", "PP", "PA", "Sistema de calidad"],
      "fr": ["Raccords cannelés", "Diamètre intérieur du tube", "C/F/D/V/X", "PP", "PA", "Système qualité"],
      "ko": ["바브 피팅", "튜브 내경", "C/F/D/V/X", "PP", "PA", "품질 시스템"],
      "ru": ["Штуцеры-ёлочки", "Внутренний диаметр трубки", "C/F/D/V/X", "PP", "PA", "Система качества"],
    },
    relatedProducts: ["BA-32F-PP-N", "BA-32D-PP-N", "BL-32F-PP-N", "BT-32D-PP-N", "BY-32D-PP-N"],
  },
  "what-is-a-quick-disconnect-fitting": {
    primaryCategory: "fittings-tubing", secondaryCategory: "fittings",
    tagKeys: ["fittings", "selection", "sealing-leakage", "tubing", "installation"],
    localizedLiteralTags: {
      "zh-CN": ["快插接头", "公母配对", "带阀", "Q20", "Q40", "Q60"],
      "en": ["Quick disconnect fittings", "Male/female pairing", "Valved", "Q20", "Q40", "Q60"],
      "es": ["Acoplamientos rápidos", "Emparejamiento macho/hembra", "Con válvula", "Q20", "Q40", "Q60"],
      "fr": ["Raccords rapides", "Appairage mâle/femelle", "Avec clapet", "Q20", "Q40", "Q60"],
      "ko": ["퀵 디스커넥트 피팅", "수·암 커넥터 조합", "차단 밸브형", "Q20", "Q40", "Q60"],
      "ru": ["Быстроразъёмные соединения", "Сопряжение штекера и гнезда", "С клапаном", "Q20", "Q40", "Q60"],
    },
    relatedProducts: ["Q2001-PNV-SPPE", "Q2001-SMV-SPPE", "Q4004-PNV-SPPE", "Q6006-SNV-SPPE"],
  },
  "female-thread-adapters-selection-guide": {
    primaryCategory: "fittings-tubing", secondaryCategory: "fittings",
    tagKeys: ["fittings", "selection", "sealing-leakage", "tubing", "installation"],
    localizedLiteralTags: {
      "zh-CN": ["内螺纹互转接头", "二通与三通", "M6×1", "1/4-28 UNF", "PMU 穿板", "通径"],
      en: ["Female thread unions", "Straight and branch connections", "M6×1", "1/4-28 UNF", "PMU bulkhead unions", "Bore diameter"],
      es: ["Uniones de rosca hembra", "Conexiones rectas y derivaciones", "M6×1", "1/4-28 UNF", "Uniones pasamuros PMU", "Diámetro de paso"],
      fr: ["Unions à filetage femelle", "Raccords droits et dérivations", "M6×1", "1/4-28 UNF", "Unions traversantes PMU", "Diamètre de passage"],
      ko: ["암나사 유니온", "직선 및 분기 연결", "M6×1", "1/4-28 UNF", "PMU 벌크헤드 유니온", "통경"],
      ru: ["Муфты с внутренней резьбой", "Прямые и разветвляющие соединения", "M6×1", "1/4-28 UNF", "Переборочные муфты PMU", "Диаметр прохода"],
    },
    relatedProducts: ["US-M6-10-PP-N", "U-U28-20-PP-N", "UT-U28-15-PP-N", "UY-U28-15-PP-N", "PMU-M12-U28-20-PP-N"],
  },
  "what-is-a-bulkhead-barbed-fitting": {
    primaryCategory: "fittings-tubing", secondaryCategory: "fittings",
    tagKeys: ["fittings", "selection", "sealing-leakage", "tubing", "installation"],
    localizedLiteralTags: {
      "zh-CN": ["穿板倒刺接头", "PMB", "PMBSN", "面板安装", "接管内径", "1/4-28 UNF"],
      en: ["Bulkhead barbed fittings", "PMB", "PMBSN", "Panel mounting", "Tubing inner diameter", "1/4-28 UNF"],
      es: ["Racores de espiga pasamuros", "PMB", "PMBSN", "Montaje en panel", "Diámetro interior del tubo", "1/4-28 UNF"],
      fr: ["Raccords cannelés traversants", "PMB", "PMBSN", "Montage sur panneau", "Diamètre intérieur du tube", "1/4-28 UNF"],
      ko: ["벌크헤드 바브 피팅", "PMB", "PMBSN", "패널 장착", "튜브 내경", "1/4-28 UNF"],
      ru: ["Переборочные штуцеры-ёлочки", "PMB", "PMBSN", "Монтаж в панели", "Внутренний диаметр трубки", "1/4-28 UNF"],
    },
    relatedProducts: ["PMB-U28-16D-PP-N", "PMB-U28-24D-PP-N", "PMB-U28-24D-PA-W", "PMB-U28-32D-PP-N"],
  },
  "threaded-hose-barb-fittings-selection-guide": {
    primaryCategory: "fittings-tubing", secondaryCategory: "fittings",
    tagKeys: ["fittings", "selection", "sealing-leakage", "tubing", "installation"],
    localizedLiteralTags: {
      "zh-CN": ["螺纹转倒刺接头", "软管内径", "底面密封", "UNF", "NPT", "M6"],
      "en": ["Threaded hose barb fittings", "Tubing inner diameter", "Face sealing", "UNF", "NPT", "M6"],
      "es": ["Racores roscados de espiga", "Diámetro interior del tubo", "Sellado frontal", "UNF", "NPT", "M6"],
      "fr": ["Raccords filetés cannelés", "Diamètre intérieur du tube", "Étanchéité en face", "UNF", "NPT", "M6"],
      "ko": ["나사-바브 피팅", "튜브 내경", "단면 밀봉", "UNF", "NPT", "M6"],
      "ru": ["Резьбовые штуцеры-ёлочки", "Внутренний диаметр трубки", "Торцевое уплотнение", "UNF", "NPT", "M6"],
    },
    relatedProducts: ["SA-U28-32D-PP-N", "SB-M5-32D-PP-N", "SBS-M6-32D-PP-N", "SBR-U28-32-PP-N"],
  },
  "barbed-fitting-expansion-ratio": {
    primaryCategory: "fittings-tubing", secondaryCategory: "fittings",
    tagKeys: ["fittings", "calculation", "tubing", "sealing-leakage", "testing-validation"],
    localizedLiteralTags: {
          "zh-CN": [
                "倒刺膨胀比",
                "膨胀率",
                "软管内径",
                "尺寸公差",
                "C/F/D/V/X"
          ],
          "en": [
                "Barb expansion ratio",
                "Expansion percentage",
                "Tubing inner diameter",
                "Dimensional tolerances",
                "C/F/D/V/X"
          ],
          "es": [
                "Relación de expansión en espiga",
                "Porcentaje de expansión",
                "Diámetro interior del tubo",
                "Tolerancias dimensionales",
                "C/F/D/V/X"
          ],
          "fr": [
                "Rapport de dilatation sur embout cannelé",
                "Pourcentage de dilatation",
                "Diamètre intérieur du tube",
                "Tolérances dimensionnelles",
                "C/F/D/V/X"
          ],
          "ko": [
                "바브 확장비",
                "확장률",
                "튜브 내경",
                "치수 공차",
                "C/F/D/V/X"
          ],
          "ru": [
                "Отношение расширения на штуцере",
                "Процент расширения",
                "Внутренний диаметр трубки",
                "Допуски размеров",
                "C/F/D/V/X"
          ]
    },
    relatedProducts: ["BL-32F-PP-N", "BL-32D-PP-N", "BA-32F-PP-N", "SA-U28-32D-PP-N"],
  },
  "fitting-material-selection-guide": {
    primaryCategory: "fittings-tubing", secondaryCategory: "fittings",
    tagKeys: ["fittings", "material-compatibility", "selection", "testing-validation"],
    localizedLiteralTags: {
          "zh-CN": [
                "接头材质",
                "接液材料",
                "PP",
                "PA",
                "POM",
                "PVDF",
                "PEEK"
          ],
          "en": [
                "Fitting materials",
                "Wetted materials",
                "PP",
                "PA",
                "POM",
                "PVDF",
                "PEEK"
          ],
          "es": [
                "Materiales de los racores",
                "Materiales en contacto con el fluido",
                "PP",
                "PA",
                "POM",
                "PVDF",
                "PEEK"
          ],
          "fr": [
                "Matériaux des raccords",
                "Matériaux en contact avec le fluide",
                "PP",
                "PA",
                "POM",
                "PVDF",
                "PEEK"
          ],
          "ko": [
                "피팅 재질",
                "접액 재료",
                "PP",
                "PA",
                "POM",
                "PVDF",
                "PEEK"
          ],
          "ru": [
                "Материалы фитингов",
                "Материалы, контактирующие со средой",
                "PP",
                "PA",
                "POM",
                "PVDF",
                "PEEK"
          ]
    },
    relatedProducts: ["BA-32F-PP-N", "BA-32F-PA-W", "SA-U28-32D-PP-N", "SA-U28-32D-PA-W"],
  },
  "what-is-a-luer-fitting": {
    primaryCategory: "fittings-tubing", secondaryCategory: "fittings",
    tagKeys: ["fittings", "selection", "sealing-leakage", "installation"],
    localizedLiteralTags: {
      "zh-CN": ["鲁尔接头", "Luer lock", "Luer slip", "LPS", "LPR", "LP", "LS", "PMLS"],
      en: ["Luer fittings", "Luer lock", "Luer slip", "LPS", "LPR", "LP", "LS", "PMLS"],
      es: ["Conectores Luer", "Luer lock", "Luer slip", "LPS", "LPR", "LP", "LS", "PMLS"],
      fr: ["Raccords Luer", "Luer lock", "Luer slip", "LPS", "LPR", "LP", "LS", "PMLS"],
      ko: ["루어 피팅", "Luer lock", "Luer slip", "LPS", "LPR", "LP", "LS", "PMLS"],
      ru: ["Фитинги Люэр", "Luer lock", "Luer slip", "LPS", "LPR", "LP", "LS", "PMLS"],
    },
    relatedProducts: ["LPS-32-PP-N", "LPR-32-PP-N", "LP-32D-PP-N", "LS-32D-PP-N"],
  },
  "selecting-microfluidic-fittings": { primaryCategory: "fittings-tubing", secondaryCategory: "fittings", tagKeys: ["fittings", "selection", "sealing-leakage", "tubing"], relatedProducts: [] },
  "low-pressure-vs-high-pressure-fittings": { primaryCategory: "fittings-tubing", secondaryCategory: "fittings", tagKeys: ["fittings", "pressure", "high-pressure", "selection"], relatedProducts: [] },
  "common-fitting-sealing-failure-causes": { primaryCategory: "fittings-tubing", secondaryCategory: "fittings", tagKeys: ["fittings", "sealing-leakage", "troubleshooting", "installation"], relatedProducts: [] },
  "fitting-replacement-by-drawings-or-samples": { primaryCategory: "fittings-tubing", secondaryCategory: "fittings", tagKeys: ["fittings", "replacement", "drawings-samples", "selection"], relatedProducts: [] },
  "what-is-fep-tubing": { primaryCategory: "fittings-tubing", secondaryCategory: "flexible-rigid-tubing", tagKeys: ["tubing", "selection", "material-compatibility", "pressure-drop"], literalTags: ["FEP"], relatedProducts: ["FEP"] },
  "what-is-pfa-tubing": { primaryCategory: "fittings-tubing", secondaryCategory: "flexible-rigid-tubing", tagKeys: ["tubing", "selection", "material-compatibility", "pressure-drop"], literalTags: ["PFA"], relatedProducts: ["PFA"] },
  "what-is-pvc-tubing": { primaryCategory: "fittings-tubing", secondaryCategory: "flexible-rigid-tubing", tagKeys: ["tubing", "selection", "material-compatibility", "pressure-drop"], literalTags: ["PVC"], relatedProducts: ["PVC"] },
  "medical-pvc-tubing": { primaryCategory: "fittings-tubing", secondaryCategory: "flexible-rigid-tubing", tagKeys: ["tubing", "precision", "material-compatibility", "testing-validation"], literalTags: ["PVC", "ISO 8"], relatedProducts: ["PVC"] },
  "pvc-tubing-cleaning-fluid-compatibility": { primaryCategory: "fittings-tubing", secondaryCategory: "flexible-rigid-tubing", tagKeys: ["tubing", "ivd", "cleaning", "material-compatibility", "testing-validation"], literalTags: ["PVC"], relatedProducts: ["PVC"] },
  "pvc-tubing-pressure-rating-pull-off-force": { primaryCategory: "fittings-tubing", secondaryCategory: "flexible-rigid-tubing", tagKeys: ["tubing", "pressure", "installation", "testing-validation"], literalTags: ["PVC", "拉脱力"], localizedLiteralTags: { "zh-CN": ["PVC", "拉脱力"], en: ["PVC", "Pull-off force"], es: ["PVC", "Fuerza de extracción"], fr: ["PVC", "Force d'arrachement"], ko: ["PVC", "인발력"], ru: ["PVC", "Усилие стягивания"] }, relatedProducts: ["PVC", "BA"] },
  "what-is-ptfe-tubing": { primaryCategory: "fittings-tubing", secondaryCategory: "flexible-rigid-tubing", tagKeys: ["tubing", "selection", "material-compatibility", "pressure-drop"], literalTags: ["PTFE", "PEEK"], relatedProducts: ["PTFE", "PEEK", "FEP", "PFA"] },
  "rigid-tubing-vs-flexible-tubing": { primaryCategory: "fittings-tubing", secondaryCategory: "flexible-rigid-tubing", tagKeys: ["tubing", "selection", "installation", "sealing-leakage"], relatedProducts: [] },
  "cv-kv-correction-for-microfluidics": { primaryCategory: "general-fluidics", secondaryCategory: "tubing-resistance-pressure-drop", tagKeys: ["cv-kv", "pressure-drop", "tubing-resistance", "calculation"], relatedProducts: [] },
  "peek-ptfe-pfa-material-differences": { primaryCategory: "general-fluidics", secondaryCategory: "material-chemical-compatibility", tagKeys: ["material-compatibility", "selection", "testing-validation"], literalTags: ["PEEK", "PTFE", "PFA"], relatedProducts: [] },
  "material-compatibility-table-reference": { primaryCategory: "general-fluidics", secondaryCategory: "material-chemical-compatibility", tagKeys: ["material-compatibility", "selection", "testing-validation"], relatedProducts: [] },
  "pressure-flow-material-compatibility": { primaryCategory: "general-fluidics", secondaryCategory: "flow-operating-point", tagKeys: ["pressure", "flow", "material-compatibility", "operating-point"], relatedProducts: [] },
  "ivd-fluidic-system-selection-parameters": { primaryCategory: "applications-solutions", secondaryCategory: "ivd-medical-devices", tagKeys: ["ivd", "fluidic-system", "selection", "oem-integration"], relatedProducts: [] },
  "ivd-waste-aspiration-liquid-pump-vs-vacuum-pump": { primaryCategory: "applications-solutions", secondaryCategory: "cleaning-waste", tagKeys: ["ivd", "waste-handling", "self-priming", "selection"], relatedProducts: ["DPGL800"] },
  "lab-liquid-waste-aspiration-troubleshooting": { primaryCategory: "applications-solutions", secondaryCategory: "cleaning-waste", tagKeys: ["waste-handling", "troubleshooting", "cleaning", "self-priming"], relatedProducts: ["DPGL800"] },
  "why-application-context-matters": { primaryCategory: "applications-solutions", secondaryCategory: "oem-fluidic-systems", tagKeys: ["application-context", "fluidic-system", "selection", "oem-integration"], relatedProducts: [] },
};

const primaryBySecondary = new Map<TechnicalArticleSecondaryCategory, TechnicalArticlePrimaryCategory>();

for (const primary of taxonomyStructure) {
  for (const secondary of primary.children) {
    primaryBySecondary.set(secondary, primary.key);
  }
}

export function getTechnicalArticleTaxonomy(
  locale: TechnicalArticleLocale,
): TechnicalArticleTaxonomyPrimary[] {
  return taxonomyStructure.map((primary) => ({
    key: primary.key,
    label: primaryLabels[primary.key][locale],
    children: primary.children.map((secondary) => ({
      key: secondary,
      label: secondaryLabels[secondary][locale],
    })),
  }));
}

export function classifyTechnicalArticles(
  articles: TechnicalArticleItem[],
  locale: TechnicalArticleLocale,
): ClassifiedTechnicalArticleItem[] {
  return articles.map((article) => {
    const classification = articleClassifications[article.slug === dpl30hInstallationSlug ? dpl30hInstallationIntlSlug : article.slug];

    if (!classification) {
      throw new Error(
        `Missing technical article classification for slug: ${article.slug}`,
      );
    }

    const expectedPrimary = primaryBySecondary.get(
      classification.secondaryCategory,
    );

    if (expectedPrimary !== classification.primaryCategory) {
      throw new Error(
        `Invalid technical article taxonomy path for slug: ${article.slug}`,
      );
    }

    return {
      ...article,
      relationKeys: Array.from(
        new Set([
          ...(article.relationKeys ?? []),
          ...(classification.relationKeys ?? []),
        ]),
      ),
      relationPriority:
        article.relationPriority ?? classification.relationPriority,
      primaryCategory: classification.primaryCategory,
      secondaryCategory: classification.secondaryCategory,
      tags: [
        ...classification.tagKeys.map((tagKey) => tagLabels[tagKey][locale]),
        ...(classification.localizedLiteralTags?.[locale] ?? classification.literalTags ?? []),
      ],
      relatedProducts: [...classification.relatedProducts],
    };
  });
}

export function getTechnicalArticleCategoryPath(
  locale: TechnicalArticleLocale,
  article: Pick<
    ClassifiedTechnicalArticleItem,
    "primaryCategory" | "secondaryCategory"
  >,
) {
  return `${primaryLabels[article.primaryCategory][locale]} / ${secondaryLabels[article.secondaryCategory][locale]}`;
}
