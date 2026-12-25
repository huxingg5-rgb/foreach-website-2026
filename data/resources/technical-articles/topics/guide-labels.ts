import type { TopicLocale } from "./topic-copy";

type GuideLabels = {
  family: string;
  heading: string;
  directoryTitle?: string;
  directoryDescription?: string;
  selectionBreadcrumb: string;
  installationBreadcrumb: string;
  principle: string;
  selectionExample: string;
  overview: string;
  browse: string;
  installation: string;
  summary: string;
  steps: [string, string, string, string, string, string];
};

export const guideLabels: Record<TopicLocale, GuideLabels> = {
  "zh-CN": {
    family: "微型隔膜泵",
    heading: "微型隔膜泵专题",
    directoryTitle: "微型隔膜泵选型与安装调试指南｜恒永达 FOREACH",
    directoryDescription: "恒永达自主研发、生产微型隔膜泵，为仪器设备厂商提供 OEM 配套。了解 DPL30、DPL60、DPL30H 和 DPGL800-BS 在供液、清洗与排废中的选型区别，查阅接管、接线和试机步骤。",
    selectionBreadcrumb: "工作原理、选型与应用",
    installationBreadcrumb: "安装与调试",
    principle: "工作原理",
    selectionExample: "选型算例",
    overview: "查阅微型隔膜泵的工作原理、选型与应用、安装与调试等专题。",
    browse: "查看全部专题",
    installation: "FOREACH微型隔膜泵的安装与调试",
    summary: "从泵体固定、管路连接到首次试机，逐步检查引液和出液情况。",
    steps: ["装机前确认", "泵体固定", "软管与硬管", "接线与控制", "首次引液", "试机排查"],
  },
  en: {
    family: "Miniature Diaphragm Pumps",
    heading: "Miniature Diaphragm Pump Guides",
    selectionBreadcrumb: "Operation, Selection and Applications",
    installationBreadcrumb: "Installation and Commissioning",
    principle: "How it works",
    selectionExample: "Selection examples",
    overview: "Learn how miniature diaphragm pumps work, how to select one for your application and how to install and commission it.",
    browse: "View all guides",
    installation: "FOREACH Miniature Diaphragm Pumps – Installation and Commissioning",
    summary: "Install a micro diaphragm pump, connect tubing and wiring, prime the pump, measure flow and pressure, and troubleshoot low or no flow.",
    steps: ["Before installation", "Mounting and tubing", "Wiring and speed", "First test run", "Performance tests", "Troubleshooting"],
  },
  es: {
    family: "Microbombas de diafragma",
    heading: "Guías de microbombas de diafragma",
    selectionBreadcrumb: "Funcionamiento, selección y aplicaciones",
    installationBreadcrumb: "Instalación y puesta en marcha",
    principle: "Funcionamiento",
    selectionExample: "Ejemplos de selección",
    overview: "Consulte las guías de funcionamiento, selección, aplicaciones, instalación y puesta en marcha de las microbombas de diafragma.",
    browse: "Ver todas las guías",
    installation: "Microbombas de diafragma FOREACH – Instalación y puesta en marcha",
    summary: "Aprenda a montar la microbomba de diafragma, conectar los tubos y el motor, cebar la bomba, medir caudal y presión y localizar fallos.",
    steps: ["Antes de instalar", "Montaje y tubos", "Cableado y velocidad", "Primera puesta en marcha", "Pruebas de rendimiento", "Solución de problemas"],
  },
  fr: {
    family: "Micropompes à membrane",
    heading: "Dossiers sur les micropompes à membrane",
    selectionBreadcrumb: "Principe, choix et applications",
    installationBreadcrumb: "Installation et mise en service",
    principle: "Fonctionnement",
    selectionExample: "Exemples de sélection",
    overview: "Découvrez le fonctionnement et les applications des micropompes à membrane, puis les étapes du choix à la mise en service.",
    browse: "Voir tous les dossiers",
    installation: "Micropompes à membrane FOREACH – Installation et mise en service",
    summary: "Fixez la micropompe à membrane, raccordez les tubes et le moteur, contrôlez l’amorçage, mesurez le débit et la pression et repérez les pannes.",
    steps: ["Avant l’installation", "Fixation et raccordement", "Câblage et vitesse", "Premier démarrage", "Essais de performance", "Dépannage"],
  },
  ko: {
    family: "소형 다이어프램 펌프",
    heading: "소형 다이어프램 펌프 가이드",
    selectionBreadcrumb: "작동 원리와 선정 방법, 적용 사례",
    installationBreadcrumb: "설치 및 시운전",
    principle: "작동 원리",
    selectionExample: "선정 예시",
    overview: "소형 다이어프램 펌프의 작동 원리와 선정 방법, 적용 사례, 설치 및 시운전 절차를 확인하세요.",
    browse: "전체 가이드 보기",
    installation: "FOREACH 소형 다이어프램 펌프 설치 및 시운전",
    summary: "마이크로 다이어프램 펌프의 고정과 튜브 연결, 모터 배선, 첫 시운전, 유량과 압력 측정, 토출 불량 점검 방법을 확인하세요.",
    steps: ["설치 전 확인", "장착 및 튜브 연결", "배선 및 속도 제어", "첫 시운전", "성능 시험", "문제 해결"],
  },
  ru: {
    family: "Миниатюрные мембранные насосы",
    heading: "Обзоры миниатюрных мембранных насосов",
    selectionBreadcrumb: "Принцип работы, подбор и применение",
    installationBreadcrumb: "Монтаж и пусконаладка",
    principle: "Принцип работы",
    selectionExample: "Примеры подбора",
    overview: "Узнайте, как работают миниатюрные мембранные насосы, где их применяют и как подобрать, установить и запустить насос.",
    browse: "Все обзоры",
    installation: "Миниатюрные мембранные насосы FOREACH. Монтаж и пусконаладка",
    summary: "Как закрепить мембранный микронасос, подключить трубки и двигатель, проверить самовсасывание, измерить расход и давление и найти причину снижения подачи.",
    steps: ["До монтажа", "Монтаж и трубки", "Питание и скорость", "Первый пуск", "Испытания", "Неисправности"],
  },
  de: {
    family: "Miniatur-Membranpumpen",
    heading: "Leitfäden zu Miniatur-Membranpumpen",
    selectionBreadcrumb: "Funktion, Auswahl und Anwendungen",
    installationBreadcrumb: "Einbau und Inbetriebnahme",
    principle: "Funktionsweise",
    selectionExample: "Auswahlbeispiele",
    overview: "Erfahren Sie, wie Miniatur-Membranpumpen arbeiten und wie Sie die passende Pumpe für Ihre Anwendung auswählen, einbauen und in Betrieb nehmen.",
    browse: "Alle Leitfäden anzeigen",
    installation: "Miniatur-Membranpumpen von FOREACH – Einbau und Inbetriebnahme",
    summary: "Mikromembranpumpe befestigen, Leitungen und Motor anschließen, Ansaugung prüfen, Durchfluss und Druck messen und Förderprobleme beheben.",
    steps: ["Vor dem Einbau", "Montage und Leitungen", "Anschluss und Drehzahl", "Erster Probelauf", "Leistungsprüfung", "Fehlersuche"],
  },
  it: {
    family: "Micropompe a membrana",
    heading: "Guide alle micropompe a membrana",
    selectionBreadcrumb: "Funzionamento, scelta e applicazioni",
    installationBreadcrumb: "Installazione e messa in servizio",
    principle: "Funzionamento",
    selectionExample: "Esempi di scelta",
    overview: "Scopri come funzionano le micropompe a membrana e come scegliere, installare e avviare la pompa adatta alla tua applicazione.",
    browse: "Vedi tutte le guide",
    installation: "Micropompe a membrana FOREACH – Installazione e messa in servizio",
    summary: "Come fissare la micropompa a membrana, collegare tubi e motore, adescare la pompa, misurare portata e pressione e individuare i guasti.",
    steps: ["Prima del montaggio", "Fissaggio e tubi", "Cablaggio e velocità", "Primo avviamento", "Prove di prestazione", "Ricerca guasti"],
  },
  hi: {
    family: "मिनिएचर डायफ्राम पंप",
    heading: "मिनिएचर डायफ्राम पंप की गाइडें",
    selectionBreadcrumb: "कार्य सिद्धांत, चयन और उपयोग",
    installationBreadcrumb: "स्थापना और परीक्षण",
    principle: "कार्य सिद्धांत",
    selectionExample: "चयन के उदाहरण",
    overview: "जानें कि मिनिएचर डायफ्राम पंप कैसे काम करते हैं और अपने उपयोग के लिए सही पंप कैसे चुनें, लगाएँ और चालू करें।",
    browse: "सभी गाइड देखें",
    installation: "FOREACH मिनिएचर डायफ्राम पंप की स्थापना और परीक्षण",
    summary: "माइक्रो डायफ्राम पंप की माउंटिंग, ट्यूब कनेक्शन, वायरिंग, प्राइमिंग, प्रवाह और दबाव मापने तथा कम प्रवाह की जाँच के तरीके जानें।",
    steps: ["लगाने से पहले", "माउंटिंग और ट्यूब", "वायरिंग और गति", "पहली बार चलाना", "प्रदर्शन परीक्षण", "खराबी की जाँच"],
  },
};
