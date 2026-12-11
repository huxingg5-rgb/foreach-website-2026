import type { DiaphragmPumpIntroduction } from "./diaphragm-pump-introductions";

export const DPGL800_BS_HEADINGS = {
  "zh-CN": "微型隔膜真空泵｜气液混合抽吸",
  en: "Miniature Diaphragm Vacuum Pump | Gas-Liquid Aspiration",
  es: "Minibomba de vacío de membrana | Aspiración de mezclas gas-líquido",
  fr: "Pompe à vide miniature à membrane | Aspiration de mélanges gaz-liquide",
  ko: "소형 다이어프램 진공 펌프 | 기액 혼합물 흡인",
  ru: "Миниатюрный мембранный вакуумный насос | Откачка газожидкостных смесей",
  de: "Mini-Membran-Vakuumpumpe | Absaugen von Gas-Flüssigkeits-Gemischen",
  it: "Minipompa per vuoto a membrana | Aspirazione di miscele gas-liquido",
  hi: "लघु डायाफ्राम वैक्यूम पंप | गैस-द्रव मिश्रण का चूषण",
} as const;

// Model detail only. Keep the series introduction and parent catalogue independent.
export const DPGL800_BS_INTRODUCTIONS = {
  "zh-CN": [
    "DPGL800 系列微型隔膜真空泵（也称为气液混合隔膜泵）采用 24 V 直流无刷电机驱动双泵头，适用于自动化仪器中的含气废液抽吸、负压建立和管路排空。通过隔膜往复运动完成气体及气液混合介质的抽排，为 OEM 设备提供真空抽吸与废液回收配套方案。",
    "采用 24 V 供电，单泵头空载气体流量为 6 L/min，最大正压为 30 kPa，最大负压为＜−90 kPa。介质接触部分采用 PPS 泵头，可选 EPDM 膜片＋EPDM 阀片，或 PTFE 膜片＋FFKM 阀片组合，配备 G1/8 内螺纹接口。规格寿命为 10000 h，对应额定电压、连续运行条件。",
    "支持接口方向、线束及安装适配，并支持目标寿命定制。可根据气液比例、目标负压、抽吸节拍和介质条件匹配方案，通过实际系统中的抽吸性能与耐久测试确认定制配置。",
  ],
  en: [
    "The DPGL800 Series miniature diaphragm vacuum pump (also known as a gas-liquid diaphragm pump) uses a 24 V brushless DC motor to drive two pump heads. It is designed for the aspiration of liquid waste containing entrained air, vacuum generation and line evacuation in automated instruments. The reciprocating diaphragms draw in and discharge gases and gas-liquid mixtures, enabling vacuum aspiration and waste collection in OEM equipment.",
    "Operating at 24 V, each pump head delivers a no-load gas flow rate of 6 L/min. The maximum positive pressure is 30 kPa, and the inlet pressure at maximum vacuum is below −90 kPa (gauge). The pump features PPS pump heads with a choice of EPDM diaphragms and EPDM valves or PTFE diaphragms and FFKM valves. The ports have G1/8 female threads. The specified service life is 10,000 hours under continuous operation at rated voltage.",
    "OEM customization options include port orientation, wiring harnesses and mounting configurations. Custom designs can also be developed to meet specific service life targets. The pump configuration is selected according to the gas-to-liquid ratio, target vacuum level, aspiration cycle and fluid properties, then validated through aspiration performance and endurance testing in the actual system.",
  ],
  es: [
    "La minibomba de vacío de membrana de la serie DPGL800, también denominada bomba de membrana para mezclas gas-líquido, utiliza un motor de corriente continua sin escobillas de 24 V que acciona dos cabezales de bombeo. Está diseñada para aspirar residuos líquidos con aire arrastrado, generar vacío y vaciar las líneas de los instrumentos automatizados. Mediante su movimiento alternativo, las membranas aspiran e impulsan gases y mezclas gas-líquido. Así, la bomba permite la aspiración por vacío y la recogida de residuos en equipos OEM.",
    "Con una alimentación de 24 V, cada cabezal proporciona un caudal de gas sin carga de 6 L/min. La presión positiva máxima es de 30 kPa. Al alcanzar el vacío máximo, la presión manométrica en la entrada es inferior a −90 kPa. Los cabezales de PPS pueden equiparse con membranas y válvulas de EPDM o con membranas de PTFE y válvulas de FFKM. Las conexiones tienen rosca hembra G1/8. La vida útil especificada es de 10 000 horas en funcionamiento continuo a la tensión nominal.",
    "Para aplicaciones OEM se pueden personalizar la orientación de las conexiones, los mazos de cables y la configuración de montaje. También se pueden desarrollar versiones a medida para alcanzar una vida útil determinada. La configuración de la bomba se selecciona según la proporción de gas y líquido, el nivel de vacío requerido, el ciclo de aspiración y las propiedades del fluido. A continuación, se valida mediante ensayos de rendimiento de aspiración y de durabilidad en el sistema real.",
  ],
  fr: [
    "La pompe à vide miniature à membrane de la série DPGL800, également appelée pompe à membrane pour mélanges gaz-liquide, est équipée d’un moteur à courant continu sans balais de 24 V qui entraîne deux têtes de pompe. Elle est conçue pour aspirer des effluents liquides contenant de l’air entraîné, créer le vide et vider les conduites des instruments automatisés. Animées d’un mouvement alternatif, les membranes aspirent et refoulent les gaz et les mélanges gaz-liquide. La pompe assure ainsi l’aspiration sous vide et la collecte des effluents dans les équipements OEM.",
    "Alimentée en 24 V, la pompe fournit un débit de gaz sans charge de 6 L/min par tête. La pression positive maximale est de 30 kPa. Au vide maximal, la pression relative à l’entrée est inférieure à −90 kPa. Les têtes de pompe en PPS peuvent être équipées de membranes et de clapets en EPDM ou de membranes en PTFE et de clapets en FFKM. Les orifices sont taraudés G1/8. La durée de vie spécifiée est de 10 000 heures en fonctionnement continu à la tension nominale.",
    "Pour les applications OEM, l’orientation des orifices, les faisceaux de câbles et la configuration de montage sont personnalisables. Des versions sur mesure peuvent aussi être développées pour atteindre une durée de vie donnée. La configuration de la pompe est choisie en fonction du rapport gaz/liquide, du niveau de vide visé, du cycle d’aspiration et des propriétés du fluide. Elle est ensuite validée par des essais de performance d’aspiration et d’endurance dans le système réel.",
  ],
  ko: [
    "DPGL800 시리즈 소형 다이어프램 진공 펌프는 기액 혼합물용 다이어프램 펌프라고도 하며, 24 V 브러시리스 DC 모터로 두 개의 펌프 헤드를 구동합니다. 자동화 장비에서 공기가 섞인 폐액을 흡인하고 진공을 형성하며 배관 내부를 비우는 용도로 설계되었습니다. 다이어프램의 왕복 운동으로 기체와 기액 혼합물을 흡입·배출하여 OEM 장비의 진공 흡인 및 폐액 회수에 사용할 수 있습니다.",
    "24 V에서 펌프 헤드당 무부하 기체 유량은 6 L/min입니다. 최대 양압은 30 kPa이며, 최대 진공 상태에서 흡입구의 게이지압은 −90 kPa 미만입니다. 펌프 헤드는 PPS 재질이며, EPDM 다이어프램과 EPDM 밸브 또는 PTFE 다이어프램과 FFKM 밸브의 조합을 선택할 수 있습니다. 포트에는 G1/8 암나사가 적용됩니다. 정격 전압에서 연속 운전할 때의 사양 수명은 10,000시간입니다.",
    "OEM 맞춤 제작 시 포트 방향, 배선 하네스 및 장착 방식을 조정할 수 있습니다. 목표 수명에 맞춘 설계도 가능합니다. 기체와 액체의 비율, 목표 진공도, 흡인 주기 및 유체 특성에 따라 펌프 구성을 선정한 뒤 실제 시스템에서 흡인 성능 시험과 내구 시험을 통해 검증합니다.",
  ],
  ru: [
    "Миниатюрный мембранный вакуумный насос серии DPGL800, также известный как мембранный насос для газожидкостных смесей, оснащён бесщёточным двигателем постоянного тока на 24 В, который приводит в действие две насосные головки. Насос предназначен для откачки жидких отходов с примесью воздуха, создания вакуума и вакуумирования магистралей в автоматизированных приборах. Благодаря возвратно-поступательному движению мембран насос всасывает и нагнетает газы и газожидкостные смеси, обеспечивая вакуумную аспирацию и сбор отходов в OEM-оборудовании.",
    "При питании 24 В расход газа без нагрузки составляет 6 л/мин на каждую насосную головку. Максимальное избыточное давление составляет 30 кПа. При максимальном вакууме давление на входе относительно атмосферного ниже −90 кПа. Головки насоса изготовлены из PPS. На выбор предлагаются мембраны и клапаны из EPDM либо мембраны из PTFE и клапаны из FFKM. Присоединительные отверстия имеют внутреннюю резьбу G1/8. Заявленный ресурс составляет 10 000 часов непрерывной работы при номинальном напряжении.",
    "Для OEM-проектов можно изменить ориентацию патрубков, исполнение жгутов проводов и способ монтажа. Возможна также разработка насоса с заданным ресурсом. Конфигурацию насоса подбирают с учётом соотношения газа и жидкости, требуемого уровня вакуума, цикла аспирации и свойств рабочей среды. Затем в составе реальной системы проводят испытания для проверки производительности при аспирации и долговечности насоса.",
  ],
  de: [
    "Die Mini-Membran-Vakuumpumpe der Serie DPGL800 wird auch als Membranpumpe für Gas-Flüssigkeits-Gemische bezeichnet. Ein bürstenloser 24-V-Gleichstrommotor treibt die beiden Pumpenköpfe an. Die Pumpe ist für das Absaugen von Flüssigabfällen mit Lufteinschlüssen, die Vakuumerzeugung und das Entleeren von Leitungen in automatisierten Geräten ausgelegt. Durch ihre Hin- und Herbewegung saugen die Membranen Gase und Gas-Flüssigkeits-Gemische an und stoßen sie wieder aus. So ermöglicht die Pumpe die Vakuumabsaugung und das Sammeln von Flüssigabfällen in OEM-Geräten.",
    "Bei einer Versorgungsspannung von 24 V beträgt der freie Gasvolumenstrom je Pumpenkopf 6 L/min. Der maximale Überdruck beträgt 30 kPa. Beim Erreichen des Endvakuums liegt der Relativdruck am Einlass unter −90 kPa. Die Pumpenköpfe bestehen aus PPS und sind wahlweise mit EPDM-Membranen und EPDM-Ventilen oder mit PTFE-Membranen und FFKM-Ventilen ausgestattet. Die Anschlüsse haben ein G1/8-Innengewinde. Die angegebene Lebensdauer beträgt 10.000 Stunden im Dauerbetrieb bei Nennspannung.",
    "Für OEM-Anwendungen lassen sich die Ausrichtung der Anschlüsse, die Kabelbäume und die Art der Befestigung anpassen. Auch kundenspezifische Ausführungen für eine vorgegebene Lebensdauer sind möglich. Die Pumpenkonfiguration richtet sich nach dem Gas-Flüssigkeits-Verhältnis, dem angestrebten Vakuum, dem Absaugzyklus und den Eigenschaften des Mediums. Anschließend wird die Konfiguration im tatsächlichen System durch Prüfungen der Absaugleistung und Dauerhaltbarkeit validiert.",
  ],
  it: [
    "La minipompa per vuoto a membrana della serie DPGL800, detta anche pompa a membrana per miscele gas-liquido, utilizza un motore brushless in corrente continua da 24 V per azionare due teste pompanti. È progettata per aspirare liquidi di scarto contenenti aria inglobata, generare il vuoto e svuotare le linee negli strumenti automatizzati. Il movimento alternato delle membrane consente di aspirare ed espellere gas e miscele gas-liquido, permettendo l’aspirazione sotto vuoto e la raccolta dei liquidi di scarto nelle apparecchiature OEM.",
    "Con alimentazione a 24 V, la portata di gas a scarico libero è di 6 L/min per ciascuna testa. La sovrapressione massima è di 30 kPa. Al massimo vuoto, la pressione relativa all’ingresso è inferiore a −90 kPa. Le teste pompanti in PPS sono disponibili con membrane e valvole in EPDM oppure con membrane in PTFE e valvole in FFKM. Gli attacchi hanno filettatura interna G1/8. La durata di servizio specificata è di 10.000 ore di funzionamento continuo alla tensione nominale.",
    "Per le applicazioni OEM si possono personalizzare l’orientamento degli attacchi, i cablaggi e le modalità di montaggio. Si possono inoltre sviluppare versioni su misura per raggiungere obiettivi di durata specifici. La configurazione della pompa viene scelta in base al rapporto gas-liquido, al livello di vuoto richiesto, al ciclo di aspirazione e alle proprietà del fluido. Viene poi convalidata nel sistema reale con prove di prestazione in aspirazione e di durata.",
  ],
  hi: [
    "DPGL800 सीरीज़ के लघु डायाफ्राम वैक्यूम पंप को गैस-द्रव डायाफ्राम पंप भी कहा जाता है। इसमें 24 V की ब्रशलेस DC मोटर दो पंप हेड चलाती है। इसे स्वचालित उपकरणों में हवा के बुलबुले वाले तरल अपशिष्ट को खींचने, वैक्यूम बनाने और पाइपलाइनें खाली करने के लिए डिज़ाइन किया गया है। डायाफ्राम की आगे-पीछे की गति से पंप गैसों और गैस-द्रव मिश्रणों को खींचकर बाहर निकालता है। इससे OEM उपकरणों में वैक्यूम की मदद से तरल अपशिष्ट को खींचकर एकत्र किया जा सकता है।",
    "24 V पर बिना भार के प्रत्येक पंप हेड की गैस प्रवाह दर 6 L/min है। अधिकतम धनात्मक दाब 30 kPa है। अधिकतम वैक्यूम पर इनलेट का गेज दाब −90 kPa से कम होता है। पंप हेड PPS के बने हैं। EPDM डायाफ्राम के साथ EPDM वाल्व या PTFE डायाफ्राम के साथ FFKM वाल्व चुने जा सकते हैं। पोर्ट में G1/8 के आंतरिक थ्रेड हैं। रेटेड वोल्टेज पर लगातार संचालन के लिए निर्दिष्ट सेवा आयु 10,000 घंटे है।",
    "OEM उपकरणों के लिए पोर्ट की दिशा, वायरिंग हार्नेस और माउंटिंग की व्यवस्था ज़रूरत के अनुसार बदली जा सकती है। सेवा आयु के निर्धारित लक्ष्य को पूरा करने के लिए विशेष डिज़ाइन भी विकसित किए जा सकते हैं। पंप का विन्यास गैस और द्रव के अनुपात, लक्षित वैक्यूम स्तर, चूषण चक्र और द्रव के गुणों के आधार पर चुना जाता है। फिर वास्तविक सिस्टम में चूषण क्षमता और टिकाऊपन के परीक्षणों से इस विन्यास की पुष्टि की जाती है।",
  ],
} as const satisfies Record<keyof typeof DPGL800_BS_HEADINGS, DiaphragmPumpIntroduction>;
