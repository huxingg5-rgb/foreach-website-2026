import type { TopicLocale } from "./topic-copy";

type PumpDirectoryCopy = {
  heading: string;
  paragraphs: readonly [string, string, string];
};

// Keep the long introductions out of the shared navigation and article card labels.
export const pumpDirectoryCopy: Record<TopicLocale, PumpDirectoryCopy> = {
  "zh-CN": {
    heading: "集研发、生产、销售与 OEM 配套于一体的微型隔膜泵厂家",
    paragraphs: [
      "深圳市恒永达科技股份有限公司（FOREACH）专注于微流体控制元器件的研发与生产，为仪器设备厂商提供泵、阀、针、管路及接头等产品。微型隔膜泵是恒永达自主研发和生产的产品之一，主要应用于体外诊断（IVD）、生命科学、实验室自动化、环境监测及工业喷墨打印等领域，用于液体输送、循环供液、管路清洗、废液抽吸和负压建立等工作。",
      "恒永达微型隔膜泵包括 DPL30、DPL60 系列微型液体隔膜泵、DPL30H 系列高背压液体隔膜泵及 DPGL800-BS 气液混合隔膜泵。不同型号在流量、工作压力、自吸能力和气液输送能力方面各有特点。例如，DPL30 与 DPL30H 的空载流量同为 300 mL/min，额定压力分别为 100 kPa 和 600 kPa。设备选型时，还需结合实际管路阻力和目标流量确定合适的型号。针对 OEM 配套需求，恒永达可提供接口方向、线束及安装方式等适配服务。",
      "为了帮助仪器设备厂商完成从液路设计、产品选型到样机安装与调试的工作，恒永达整理了以下微型隔膜泵技术专题，涵盖工作原理、型号参数对比、典型工况选型算例、行业应用、安装接管、电气控制及常见故障排查，并提供相关操作视频与产品规格书，供研发、采购和技术人员查阅。",
    ],
  },
  en: {
    heading: "Miniature Diaphragm Pump Manufacturer | R&D, Production, Sales and OEM Supply",
    paragraphs: [
      "Shenzhen FOREACH Technology Co., Ltd. develops and manufactures microfluidic control components, including pumps, valves, needles, tubing and fittings for instrument and equipment manufacturers. We design and build our miniature diaphragm pumps in-house for in vitro diagnostics (IVD), life sciences, laboratory automation, environmental monitoring and industrial inkjet printing. Typical applications include liquid transfer and recirculation, line flushing, waste liquid aspiration and vacuum generation.",
      "The FOREACH range includes DPL30 and DPL60 miniature liquid diaphragm pumps, DPL30H liquid diaphragm pumps for high backpressure and the DPGL800-BS gas-liquid diaphragm pump. Models differ in flow rate, operating pressure, self-priming capability and ability to handle gas-liquid mixtures. For example, the DPL30 and DPL30H both have a free flow rate of 300 mL/min, but their rated pressures are 100 kPa and 600 kPa, respectively. When selecting a pump, consider the flow resistance of the actual fluid circuit and the required flow rate. For OEM projects, we can adapt the port orientation, wiring harness and mounting arrangement to your equipment.",
      "The FOREACH technical guides below help instrument manufacturers design fluid circuits, select a miniature diaphragm pump, and install and commission it in a prototype. They explain how the pumps work, compare model specifications and provide worked selection examples for typical operating conditions and applications across industries. They also cover mounting, tubing connections, electrical control and troubleshooting. R&D, purchasing and technical teams can refer to the accompanying instructional videos and product datasheets.",
    ],
  },
  es: {
    heading: "Fabricante de microbombas de diafragma | I+D, producción, venta y suministro para OEM",
    paragraphs: [
      "Shenzhen FOREACH Technology Co., Ltd. desarrolla y fabrica componentes para el control de microfluidos. Suministramos bombas, válvulas, agujas, tubos y racores a fabricantes de instrumentos y equipos. Nuestras microbombas de diafragma, de diseño y fabricación propios, se utilizan en el diagnóstico in vitro (IVD), las ciencias de la vida, la automatización de laboratorios, la monitorización ambiental y la impresión industrial por inyección de tinta. Permiten transferir y recircular líquidos, lavar conductos, aspirar residuos líquidos y generar vacío.",
      "La gama FOREACH incluye las microbombas de diafragma para líquidos de las series DPL30 y DPL60, la serie DPL30H para líquidos a alta contrapresión y la bomba DPGL800-BS para mezclas de gas y líquido. Los modelos difieren en caudal, presión de trabajo, capacidad de autocebado y aptitud para bombear mezclas de gas y líquido. Por ejemplo, la DPL30 y la DPL30H tienen el mismo caudal a descarga libre de 300 mL/min, pero su presión nominal es de 100 kPa y 600 kPa, respectivamente. Para elegir la bomba, tenga en cuenta la resistencia hidráulica real del circuito y el caudal requerido. En proyectos OEM podemos adaptar la orientación de las conexiones, el mazo de cables y el sistema de fijación al equipo.",
      "Las siguientes guías técnicas de FOREACH ayudan a los fabricantes a diseñar el circuito, seleccionar la microbomba de diafragma e instalarla y ponerla en marcha en el prototipo. Explican el principio de funcionamiento, comparan las especificaciones de los modelos y ofrecen ejemplos de cálculo para la selección en condiciones de trabajo habituales. También describen aplicaciones en distintos sectores, el montaje, la conexión de los tubos, el control eléctrico y la resolución de problemas frecuentes. Los equipos de I+D, compras y servicio técnico pueden consultar los vídeos de demostración y las fichas técnicas de los productos.",
    ],
  },
  fr: {
    heading: "Fabricant de micropompes à membrane | R&D, production, vente et fourniture aux OEM",
    paragraphs: [
      "Shenzhen FOREACH Technology Co., Ltd. conçoit et fabrique des composants de contrôle microfluidique. Nous fournissons aux fabricants d’instruments et d’équipements des pompes, des vannes, des aiguilles, des tubes et des raccords. Nos micropompes à membrane, développées et fabriquées en interne, sont utilisées en diagnostic in vitro (IVD), en sciences de la vie, en automatisation des laboratoires, en surveillance environnementale et en impression industrielle à jet d’encre. Elles servent à transférer et à faire circuler les liquides, à rincer les circuits, à aspirer les effluents et à créer une dépression.",
      "La gamme FOREACH comprend les micropompes à membrane pour liquides des séries DPL30 et DPL60, la série DPL30H pour liquides à forte contre-pression et la pompe DPGL800-BS pour mélanges gaz-liquide. Les modèles diffèrent par leur débit, leur pression de service, leur capacité d’auto-amorçage et leur aptitude à pomper des mélanges gaz-liquide. Les pompes DPL30 et DPL30H ont par exemple le même débit libre de 300 mL/min, mais leur pression nominale est respectivement de 100 kPa et de 600 kPa. Pour choisir un modèle, tenez compte de la résistance hydraulique réelle du circuit et du débit souhaité. Pour les projets OEM, nous pouvons adapter l’orientation des raccords, le faisceau de câbles et le mode de fixation à votre équipement.",
      "Les guides techniques de FOREACH ci-dessous accompagnent les fabricants d’instruments dans la conception du circuit fluidique, le choix de la micropompe à membrane, son installation et sa mise en service sur un prototype. Ils expliquent le principe de fonctionnement, comparent les caractéristiques des modèles et présentent des exemples de calcul pour choisir une pompe dans des conditions d’utilisation courantes. Ils abordent aussi les applications par secteur, le montage, le raccordement des tubes, la commande électrique et le dépannage. Des vidéos pratiques et des fiches techniques complètent ces guides destinés aux équipes de R&D, aux services achats et aux techniciens.",
    ],
  },
  ko: {
    heading: "소형 다이어프램 펌프 전문 제조사 | 연구개발·생산·판매 및 OEM 공급",
    paragraphs: [
      "Shenzhen FOREACH Technology Co., Ltd.는 미세유체 제어 부품을 개발하고 생산하며 기기 및 장비 제조사에 펌프, 밸브, 니들, 튜브, 피팅 등을 공급합니다. FOREACH가 자체 개발하고 생산하는 소형 다이어프램 펌프는 주로 체외진단(IVD), 생명과학, 실험실 자동화, 환경 모니터링, 산업용 잉크젯 인쇄 분야에서 액체 이송과 순환 공급, 배관 세척, 폐액 흡입, 음압 형성에 사용됩니다.",
      "FOREACH의 소형 다이어프램 펌프 제품군에는 DPL30 및 DPL60 시리즈 소형 액체 다이어프램 펌프, DPL30H 시리즈 고배압용 액체 다이어프램 펌프, DPGL800-BS 기액 혼합 다이어프램 펌프가 있습니다. 모델에 따라 유량, 운전 압력, 자흡 성능, 기체와 액체를 함께 이송하는 능력이 다릅니다. 예를 들어 DPL30과 DPL30H의 무부하 유량은 모두 300 mL/min이지만, 정격 압력은 DPL30이 100 kPa, DPL30H가 600 kPa입니다. 장비에 맞는 모델을 선정할 때는 실제 배관 저항과 목표 유량을 함께 고려해야 합니다. OEM 공급 시에는 장비 사양에 맞춰 포트 방향, 와이어 하니스, 장착 방식을 조정할 수 있습니다.",
      "FOREACH는 기기 및 장비 제조사가 유로 설계와 펌프 선정부터 시제품 장착 및 시운전까지 각 단계에서 참고할 수 있도록 아래 기술 가이드를 마련했습니다. 소형 다이어프램 펌프의 작동 원리를 알아보고 모델별 사양을 비교할 수 있습니다. 대표적인 운전 조건별 선정 계산 예시와 산업별 적용 사례도 소개합니다. 연구개발·구매·기술 담당자를 위해 설치와 배관 연결, 전기 제어, 주요 문제의 원인과 해결 방법을 설명하고 작업 동영상과 제품 사양서도 제공합니다.",
    ],
  },
  ru: {
    heading: "Миниатюрные мембранные насосы FOREACH — разработка, производство, продажа и поставки для OEM-проектов",
    paragraphs: [
      "Компания Shenzhen FOREACH Technology Co., Ltd. разрабатывает и производит компоненты для микрофлюидных систем. Мы поставляем производителям приборов и оборудования насосы, клапаны, иглы, трубки и фитинги. Миниатюрные мембранные насосы собственной разработки и производства FOREACH применяют в диагностике in vitro (IVD), биологических исследованиях, лабораторной автоматизации, экологическом мониторинге и промышленной струйной печати. Они обеспечивают подачу и циркуляцию жидкостей, промывку магистралей, откачку жидких отходов и создание разрежения.",
      "В линейку FOREACH входят мембранные микронасосы для жидкостей серий DPL30 и DPL60, жидкостные мембранные насосы серии DPL30H для работы при высоком противодавлении и мембранный насос DPGL800-BS для газожидкостных смесей. Модели различаются по расходу, рабочему давлению, способности к самовсасыванию и возможности перекачивать газожидкостные смеси. Например, у DPL30 и DPL30H расход без нагрузки одинаков и составляет 300 mL/min. При этом номинальное давление DPL30 составляет 100 kPa, а DPL30H — 600 kPa. При подборе насоса учитывайте фактическое гидравлическое сопротивление контура и требуемый расход. Для OEM-проектов мы можем адаптировать ориентацию патрубков, жгут проводов и способ крепления насоса к конструкции прибора.",
      "Технические руководства FOREACH помогут производителям приборов спроектировать жидкостный контур, подобрать насос, установить его в опытный образец и провести пусконаладку. В них описан принцип работы насосов, приведены сравнительные характеристики моделей, примеры расчётов при подборе для типовых условий эксплуатации и варианты применения в разных отраслях. Отдельные разделы посвящены монтажу, подключению трубок, электропитанию, управлению насосом и устранению распространённых неисправностей. Для инженеров-разработчиков, специалистов по закупкам и технического персонала также доступны обучающие видео и технические описания моделей.",
    ],
  },
  de: {
    heading: "Miniatur-Membranpumpen vom Hersteller – Entwicklung, Fertigung, Vertrieb und OEM-Integration",
    paragraphs: [
      "Shenzhen FOREACH Technology Co., Ltd. entwickelt und fertigt Komponenten für die Mikrofluidik. Wir liefern Geräteherstellern Pumpen, Ventile, Nadeln, Leitungen und Verschraubungen. Unsere im eigenen Haus entwickelten und gefertigten Miniatur-Membranpumpen kommen vor allem in der In-vitro-Diagnostik (IVD), den Biowissenschaften, der Laborautomation, der Umweltüberwachung und im industriellen Tintenstrahldruck zum Einsatz. Sie fördern Flüssigkeiten, halten sie im Umlauf, spülen Leitungen, saugen Abfallflüssigkeiten ab und erzeugen Unterdruck.",
      "FOREACH bietet Miniatur-Membranpumpen für Flüssigkeiten der Baureihen DPL30 und DPL60, die Baureihe DPL30H für hohen Gegendruck sowie die Membranpumpe DPGL800-BS für Gas-Flüssigkeits-Gemische an. Die Modelle unterscheiden sich in Volumenstrom, Betriebsdruck, Selbstansaugvermögen und Eignung für die Förderung von Gas-Flüssigkeits-Gemischen. So haben die DPL30 und die DPL30H beide einen freien Volumenstrom von 300 mL/min. Der Nenndruck beträgt bei der DPL30 jedoch 100 kPa und bei der DPL30H 600 kPa. Berücksichtigen Sie bei der Auswahl den tatsächlichen Strömungswiderstand des Leitungssystems und den benötigten Volumenstrom. Für OEM-Projekte können wir die Ausrichtung der Anschlüsse, den Kabelbaum und die Befestigung an Ihr Gerät anpassen.",
      "Die folgenden technischen Leitfäden von FOREACH begleiten Gerätehersteller von der Auslegung des Fluidsystems über die Pumpenauswahl bis zum Einbau und zur Inbetriebnahme im Prototyp. Sie erläutern die Funktionsweise der Pumpen, vergleichen die technischen Daten der Modelle und zeigen anhand von Rechenbeispielen für typische Betriebsbedingungen, wie Sie eine Pumpe auswählen. Außerdem finden Sie Anwendungsbeispiele aus verschiedenen Branchen sowie Anleitungen zu Montage, Leitungsanschluss, elektrischer Ansteuerung und Fehlersuche. Praxisvideos und Datenblätter ergänzen die Leitfäden für Entwicklung, Einkauf und technischen Service.",
    ],
  },
  it: {
    heading: "Produttore di micropompe a membrana | Ricerca e sviluppo, produzione, vendita e forniture OEM",
    paragraphs: [
      "Shenzhen FOREACH Technology Co., Ltd. sviluppa e produce componenti per il controllo dei microfluidi. Forniamo pompe, valvole, aghi, tubi e raccordi ai costruttori di strumenti e apparecchiature. Le nostre micropompe a membrana, progettate e prodotte internamente, trovano impiego nella diagnostica in vitro (IVD), nelle scienze della vita, nell’automazione dei laboratori, nel monitoraggio ambientale e nella stampa industriale a getto d’inchiostro. Servono a trasferire e far ricircolare liquidi, lavare le linee, aspirare liquidi di scarto e creare una depressione.",
      "La gamma FOREACH comprende le micropompe a membrana per liquidi delle serie DPL30 e DPL60, la serie DPL30H per liquidi con elevata contropressione e la pompa DPGL800-BS per miscele di gas e liquidi. I modelli si differenziano per portata, pressione di esercizio, capacità di autoadescamento e idoneità al pompaggio di miscele di gas e liquidi. Ad esempio, la DPL30 e la DPL30H hanno entrambe una portata a scarico libero di 300 mL/min, ma la pressione nominale è di 100 kPa per la DPL30 e di 600 kPa per la DPL30H. Per scegliere la pompa, considera la resistenza idraulica effettiva del circuito e la portata richiesta. Per i progetti OEM possiamo adattare l’orientamento degli attacchi, il cablaggio e il sistema di fissaggio all’apparecchiatura.",
      "Le guide tecniche FOREACH riportate di seguito aiutano i costruttori a progettare il circuito fluidico, scegliere la micropompa a membrana, installarla sul prototipo e metterla in servizio. Illustrano il principio di funzionamento, confrontano le specifiche dei modelli e propongono esempi di calcolo per la scelta della pompa in condizioni di esercizio tipiche. Presentano inoltre applicazioni in vari settori e indicazioni per il montaggio, il collegamento dei tubi, il controllo elettrico e la risoluzione dei problemi più comuni. I reparti di ricerca e sviluppo, acquisti e assistenza tecnica possono consultare anche i video dimostrativi e le schede tecniche dei prodotti.",
    ],
  },
  hi: {
    heading: "मिनिएचर डायफ्राम पंप निर्माता | अनुसंधान एवं विकास, उत्पादन, बिक्री और OEM आपूर्ति",
    paragraphs: [
      "Shenzhen FOREACH Technology Co., Ltd. माइक्रोफ़्लूइडिक नियंत्रण के लिए घटकों का अनुसंधान, विकास और उत्पादन करती है। हम उपकरण निर्माताओं को पंप, वाल्व, सुइयाँ, ट्यूबिंग और फ़िटिंग उपलब्ध कराते हैं। हम अपने मिनिएचर डायफ्राम पंप स्वयं डिज़ाइन और निर्मित करते हैं। इनका उपयोग मुख्य रूप से इन विट्रो डायग्नोस्टिक्स (IVD), जीवन विज्ञान, प्रयोगशाला स्वचालन, पर्यावरण निगरानी और औद्योगिक इंकजेट प्रिंटिंग में होता है। इनसे द्रव का स्थानांतरण और परिसंचरण, नलियों की सफ़ाई, अपशिष्ट द्रव की निकासी और ऋणात्मक दाब उत्पन्न करने जैसे काम किए जाते हैं।",
      "FOREACH की मिनिएचर डायफ्राम पंप रेंज में DPL30 और DPL60 सीरीज़ के मिनिएचर द्रव डायफ्राम पंप, उच्च बैकप्रेशर के लिए DPL30H सीरीज़ के द्रव डायफ्राम पंप और DPGL800-BS गैस-द्रव डायफ्राम पंप शामिल हैं। मॉडलों की प्रवाह दर, कार्यशील दाब, सेल्फ़-प्राइमिंग क्षमता और गैस व द्रव के मिश्रण को पंप करने की क्षमता अलग-अलग होती है। उदाहरण के लिए, DPL30 और DPL30H दोनों की मुक्त प्रवाह दर 300 mL/min है, जबकि DPL30 का रेटेड दाब 100 kPa और DPL30H का 600 kPa है। अपने उपकरण के लिए मॉडल चुनते समय ट्यूबिंग में प्रवाह के वास्तविक प्रतिरोध और आवश्यक प्रवाह दर, दोनों को ध्यान में रखें। OEM परियोजनाओं के लिए हम उपकरण की ज़रूरत के अनुसार पोर्ट की दिशा, वायरिंग हार्नेस और पंप लगाने के तरीके में बदलाव कर सकते हैं।",
      "नीचे दी गई FOREACH की तकनीकी मार्गदर्शिकाएँ उपकरण निर्माताओं को द्रव सर्किट के डिज़ाइन और पंप के चयन से लेकर प्रोटोटाइप में पंप लगाने और चलाकर जाँचने तक हर चरण में मदद करती हैं। इनमें मिनिएचर डायफ्राम पंप का कार्य सिद्धांत, मॉडलों के तकनीकी मापदंडों की तुलना, सामान्य परिचालन स्थितियों में पंप चयन के लिए गणना के उदाहरण और अलग-अलग उद्योगों में उपयोग शामिल हैं। पंप लगाने, ट्यूब जोड़ने, विद्युत नियंत्रण और आम समस्याओं के समाधान की जानकारी भी दी गई है। अनुसंधान एवं विकास, खरीद और तकनीकी टीमों के लिए काम के चरण दिखाने वाले वीडियो और उत्पादों की डेटाशीट भी उपलब्ध हैं।",
    ],
  },
};
