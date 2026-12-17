import type { TechnicalArticleLocale } from "@/data/resources/technical-articles/technical-articles.types";

export type HmdLocale = TechnicalArticleLocale | "de" | "it" | "hi";

export type HmdCopy = {
  connections: [rs232: string, rs485: string, can: string];
  controller: string;
  pumps: [reagent: string, wash: string];
  hmd3: string;
  hmd6: string;
  canModule: string;
  switchAlt: string;
  switchTitle: string;
  switchHeader: [device: string, dial: string, character: string, hex: string];
  pump: { A: string; B: string };
  switchHint: string;
  question: string;
  answer: string;
  requestBytes: [start: string, address: string, query: string, run: string, cr: string];
  replyBytes: [prefix: string, start: string, host: string, busy: string, end: string, cr: string, lf: string];
  traceAlt: string;
  timestamp: string;
  channel: string;
  interval: string;
  valves: string;
  command: string;
  w: string;
  t: string;
  trigger: string;
  time: string;
  phases: [wait: string, dispense: string, flowAtTip: string];
};

export const hmdCopy: Record<HmdLocale, HmdCopy> = {
  "zh-CN": {
    connections: ["单泵直连", "两台 HMD3 共用一路串口", "注射泵接入已有网络"],
    controller: "仪器主控", pumps: ["试剂泵 A", "清洗泵 B"],
    hmd3: "HMD3 注射泵", hmd6: "HMD6 注射泵", canModule: "已有 CAN 模块",
    switchAlt: "HMD 地址开关实拍，左上角的黄色旋钮指向 0，左下方为 DB15 接口",
    switchTitle: "地址开关与单泵地址", switchHeader: ["设备", "开关", "字符", "十六进制"],
    pump: { A: "A 泵", B: "B 泵" }, switchHint: "照片左上角的黄色旋钮指向 0。",
    question: "主控 → A 泵　查询状态", answer: "A 泵 → 主控　返回状态",
    requestBytes: ["起始", "地址 1", "查询 Q", "执行 R", "回车"],
    replyBytes: ["前置", "起始", "主机", "忙", "终止", "回车", "换行"],
    traceAlt: "ZCANPRO 接收记录，连续六帧标识符均为 0x482，相邻时间戳相差 0.100 秒",
    timestamp: "时间", channel: "通道", interval: "相邻两帧的时间差",
    valves: "两种 HMD3 阀型的指令与连通端口", command: "指令", w: "2 端口非分配阀", t: "3 端口分配阀",
    trigger: "同一触发信号", time: "时间", phases: ["等待", "执行分配", "针尖出液"],
  },
  en: {
    connections: ["Direct connection to one pump", "Two HMD3 pumps on one serial port", "Adding a pump to an existing CAN network"],
    controller: "Controller", pumps: ["Reagent pump A", "Wash pump B"],
    hmd3: "HMD3 syringe pump", hmd6: "HMD6 syringe pump", canModule: "Existing CAN module",
    switchAlt: "HMD address switch set to 0 at the upper left, with the DB15 connector below.",
    switchTitle: "Switch settings and individual pump addresses", switchHeader: ["Pump", "Switch", "ASCII", "Hex"],
    pump: { A: "Pump A", B: "Pump B" }, switchHint: "The yellow dial at the upper left points to 0.",
    question: "Controller → Pump A · Status query", answer: "Pump A → Controller · Status reply",
    requestBytes: ["Start", "Address 1", "Q query", "R run", "CR"],
    replyBytes: ["Prefix", "Start", "Host", "Busy", "End", "CR", "LF"],
    traceAlt: "ZCANPRO captured six consecutive CAN frames with ID 0x482, spaced 100 ms apart.",
    timestamp: "Time", channel: "Channel", interval: "Time between frames",
    valves: "HMD3 valve commands and connected ports", command: "Cmd.", w: "2-port non-distribution valve", t: "3-port distribution valve",
    trigger: "Shared trigger", time: "Time", phases: ["Wait", "Dispense", "Flow at tip"],
  },
  es: {
    connections: ["Conexión directa a una bomba", "Dos bombas HMD3 en un puerto serie", "Conexión a una red CAN existente"],
    controller: "Controlador", pumps: ["Bomba A de reactivo", "Bomba B de lavado"],
    hmd3: "Bomba de jeringa HMD3", hmd6: "Bomba de jeringa HMD6", canModule: "Módulo CAN existente",
    switchAlt: "Selector de dirección de la HMD en 0 arriba a la izquierda, con el conector DB15 debajo.",
    switchTitle: "Posición del selector y dirección de cada bomba", switchHeader: ["Bomba", "Selector", "ASCII", "Hex."],
    pump: { A: "Bomba A", B: "Bomba B" }, switchHint: "El selector amarillo de la esquina superior izquierda apunta al 0.",
    question: "Controlador → Bomba A · Consulta de estado", answer: "Bomba A → Controlador · Respuesta de estado",
    requestBytes: ["Inicio", "Dirección 1", "Q consultar", "R ejecutar", "CR"],
    replyBytes: ["Prefijo", "Inicio", "Host", "Ocupada", "Fin", "CR", "LF"],
    traceAlt: "ZCANPRO registró seis tramas CAN consecutivas con el ID 0x482 a intervalos de 100 ms.",
    timestamp: "Tiempo", channel: "Canal", interval: "Tiempo entre tramas",
    valves: "Comandos y puertos conectados en dos válvulas HMD3", command: "Orden", w: "Válvula de 2 puertos sin distribución", t: "Válvula de distribución de 3 puertos",
    trigger: "Disparo común", time: "Tiempo", phases: ["Espera", "Dosificación", "Salida en la punta"],
  },
  fr: {
    connections: ["Raccordement direct d’une pompe", "Deux pompes HMD3 sur un port série", "Ajout d’une pompe à un réseau CAN existant"],
    controller: "Contrôleur", pumps: ["Pompe à réactif A", "Pompe de rinçage B"],
    hmd3: "Pompe à seringue HMD3", hmd6: "Pompe à seringue HMD6", canModule: "Module CAN existant",
    switchAlt: "Sélecteur d’adresse HMD réglé sur 0 en haut à gauche, au-dessus du connecteur DB15.",
    switchTitle: "Réglage du sélecteur et adresse de chaque pompe", switchHeader: ["Pompe", "Position", "ASCII", "Hex."],
    pump: { A: "Pompe A", B: "Pompe B" }, switchHint: "Le sélecteur jaune en haut à gauche indique 0.",
    question: "Contrôleur → Pompe A · Demande d’état", answer: "Pompe A → Contrôleur · Réponse d’état",
    requestBytes: ["Début", "Adresse 1", "Q interroger", "R exécuter", "CR"],
    replyBytes: ["Préfixe", "Début", "Hôte", "Occupée", "Fin", "CR", "LF"],
    traceAlt: "ZCANPRO a enregistré six trames CAN consécutives d’identifiant 0x482, espacées de 100 ms.",
    timestamp: "Temps", channel: "Canal", interval: "Intervalle entre trames",
    valves: "Commandes et orifices reliés pour deux vannes HMD3", command: "Cde", w: "Vanne à 2 orifices sans distribution", t: "Vanne de distribution à 3 orifices",
    trigger: "Déclenchement commun", time: "Temps", phases: ["Attente", "Dosage", "Débit à la pointe"],
  },
  ko: {
    connections: ["펌프 한 대 직접 연결", "HMD3 두 대가 직렬 포트 하나를 공유", "기존 CAN 네트워크에 펌프 추가"],
    controller: "제어기", pumps: ["시약 펌프 A", "세척 펌프 B"],
    hmd3: "HMD3 시린지 펌프", hmd6: "HMD6 시린지 펌프", canModule: "기존 CAN 모듈",
    switchAlt: "왼쪽 상단의 HMD 주소 스위치가 0을 가리키고 그 아래에 DB15 커넥터가 있습니다.",
    switchTitle: "주소 스위치 설정과 펌프별 주소", switchHeader: ["펌프", "스위치", "문자", "16진수"],
    pump: { A: "펌프 A", B: "펌프 B" }, switchHint: "왼쪽 상단의 노란색 다이얼이 0을 가리킵니다.",
    question: "제어기 → 펌프 A · 상태 조회", answer: "펌프 A → 제어기 · 상태 응답",
    requestBytes: ["시작", "주소 1", "조회 Q", "실행 R", "CR"],
    replyBytes: ["접두부", "시작", "호스트", "동작 중", "종료", "CR", "LF"],
    traceAlt: "ZCANPRO에서 ID가 0x482인 CAN 프레임 6개를 100 ms 간격으로 연속 수신한 기록입니다.",
    timestamp: "시간", channel: "채널", interval: "프레임 간 시간 차",
    valves: "HMD3 밸브 두 종류의 명령별 연결 포트", command: "명령", w: "2포트 비분배 밸브", t: "3포트 분배 밸브",
    trigger: "공통 트리거", time: "시간", phases: ["대기", "분주 동작", "니들 끝 토출"],
  },
  ru: {
    connections: ["Прямое подключение одного насоса", "Два насоса HMD3 на одном последовательном порту", "Подключение насоса к существующей сети CAN"],
    controller: "Контроллер", pumps: ["Насос реагента A", "Насос промывки B"],
    hmd3: "Шприцевой насос HMD3", hmd6: "Шприцевой насос HMD6", canModule: "Модуль сети CAN",
    switchAlt: "В левом верхнем углу переключатель адреса HMD установлен в положение 0, ниже расположен разъём DB15.",
    switchTitle: "Положение переключателя и адрес насоса", switchHeader: ["Насос", "Позиция", "ASCII", "HEX"],
    pump: { A: "Насос A", B: "Насос B" }, switchHint: "Жёлтый переключатель в левом верхнем углу указывает на 0.",
    question: "Контроллер → Насос A · Запрос состояния", answer: "Насос A → Контроллер · Ответ о состоянии",
    requestBytes: ["Начало", "Адрес 1", "Q запрос", "R пуск", "CR"],
    replyBytes: ["Префикс", "Начало", "Хост", "Занят", "Конец", "CR", "LF"],
    traceAlt: "В журнале ZCANPRO шесть последовательных кадров CAN с идентификатором 0x482 и интервалом 100 мс.",
    timestamp: "Время", channel: "Канал", interval: "Интервал между кадрами",
    valves: "Команды и соединения портов двух клапанов HMD3", command: "Код", w: "Клапан с 2 портами без распределения", t: "Распределительный клапан с 3 портами",
    trigger: "Общий сигнал запуска", time: "Время", phases: ["Пауза", "Дозирование", "Жидкость на конце иглы"],
  },
  de: {
    connections: ["Eine Pumpe direkt anschließen", "Zwei HMD3-Pumpen an einer seriellen Schnittstelle", "Eine Pumpe ins bestehende CAN-Netz einbinden"],
    controller: "Steuerung", pumps: ["Reagenzpumpe A", "Spülpumpe B"],
    hmd3: "HMD3-Spritzenpumpe", hmd6: "HMD6-Spritzenpumpe", canModule: "Vorhandenes CAN-Modul",
    switchAlt: "Der HMD-Adressschalter oben links steht auf 0. Darunter befindet sich der DB15-Anschluss.",
    switchTitle: "Schalterstellung und Adresse je Pumpe", switchHeader: ["Pumpe", "Stellung", "ASCII", "Hex"],
    pump: { A: "Pumpe A", B: "Pumpe B" }, switchHint: "Der gelbe Drehschalter oben links zeigt auf 0.",
    question: "Steuerung → Pumpe A · Statusabfrage", answer: "Pumpe A → Steuerung · Statusantwort",
    requestBytes: ["Start", "Adresse 1", "Q Abfrage", "R Ausführen", "CR"],
    replyBytes: ["Präfix", "Start", "Host", "Belegt", "Ende", "CR", "LF"],
    traceAlt: "ZCANPRO hat sechs aufeinanderfolgende CAN-Frames mit der ID 0x482 im Abstand von 100 ms erfasst.",
    timestamp: "Zeit", channel: "Kanal", interval: "Zeit zwischen zwei Frames",
    valves: "Befehle und verbundene Anschlüsse für zwei HMD3-Ventile", command: "Befehl", w: "2 Anschlüsse ohne Verteilerfunktion", t: "Verteilerventil mit 3 Anschlüssen",
    trigger: "Gemeinsamer Trigger", time: "Zeit", phases: ["Pause", "Dosieren", "Austritt an der Nadelspitze"],
  },
  it: {
    connections: ["Collegamento diretto a una pompa", "Due pompe HMD3 su una porta seriale", "Collegamento di una pompa alla rete CAN esistente"],
    controller: "Controllore", pumps: ["Pompa A per il reagente", "Pompa B di lavaggio"],
    hmd3: "Pompa a siringa HMD3", hmd6: "Pompa a siringa HMD6", canModule: "Modulo CAN esistente",
    switchAlt: "Il selettore di indirizzo HMD in alto a sinistra è impostato su 0, sopra il connettore DB15.",
    switchTitle: "Posizione del selettore e indirizzo di ogni pompa", switchHeader: ["Pompa", "Posizione", "ASCII", "Esad."],
    pump: { A: "Pompa A", B: "Pompa B" }, switchHint: "Il selettore giallo in alto a sinistra indica 0.",
    question: "Controllore → Pompa A · Richiesta di stato", answer: "Pompa A → Controllore · Risposta di stato",
    requestBytes: ["Inizio", "Indirizzo 1", "Q richiesta", "R esegui", "CR"],
    replyBytes: ["Prefisso", "Inizio", "Host", "Occupata", "Fine", "CR", "LF"],
    traceAlt: "ZCANPRO ha registrato sei frame CAN consecutivi con ID 0x482 a intervalli di 100 ms.",
    timestamp: "Tempo", channel: "Canale", interval: "Intervallo tra i frame",
    valves: "Comandi e porte collegate per due valvole HMD3", command: "Cod.", w: "Valvola a 2 porte senza distribuzione", t: "Valvola di distribuzione a 3 porte",
    trigger: "Trigger comune", time: "Tempo", phases: ["Attesa", "Erogazione", "Uscita dalla punta"],
  },
  hi: {
    connections: ["एक पंप का सीधा कनेक्शन", "एक सीरियल पोर्ट पर दो HMD3 पंप", "मौजूदा CAN नेटवर्क में पंप जोड़ना"],
    controller: "कंट्रोलर", pumps: ["अभिकर्मक पंप A", "धुलाई पंप B"],
    hmd3: "HMD3 सिरिंज पंप", hmd6: "HMD6 सिरिंज पंप", canModule: "मौजूदा CAN मॉड्यूल",
    switchAlt: "ऊपर बाईं ओर HMD का एड्रेस स्विच 0 पर सेट है और उसके नीचे DB15 कनेक्टर है।",
    switchTitle: "स्विच की स्थिति और हर पंप का एड्रेस", switchHeader: ["पंप", "स्विच", "ASCII", "हेक्स"],
    pump: { A: "पंप A", B: "पंप B" }, switchHint: "ऊपर बाईं ओर पीला डायल 0 पर है।",
    question: "कंट्रोलर → पंप A · स्थिति पूछना", answer: "पंप A → कंट्रोलर · स्थिति का जवाब",
    requestBytes: ["शुरुआत", "एड्रेस 1", "Q पूछताछ", "R चलाएँ", "CR"],
    replyBytes: ["उपसर्ग", "शुरुआत", "होस्ट", "व्यस्त", "अंत", "CR", "LF"],
    traceAlt: "ZCANPRO में 0x482 आईडी वाले लगातार छह CAN फ़्रेम 100 ms के अंतराल पर दर्ज हुए।",
    timestamp: "समय", channel: "चैनल", interval: "दो फ़्रेम के बीच का समय",
    valves: "HMD3 के दो प्रकार के वाल्व के कमांड और जुड़े हुए पोर्ट", command: "कमांड", w: "बिना वितरण वाला 2-पोर्ट वाल्व", t: "3-पोर्ट वितरण वाल्व",
    trigger: "एक ही ट्रिगर सिग्नल", time: "समय", phases: ["प्रतीक्षा", "तरल वितरण", "सुई की नोक से तरल निकलना"],
  },
};
