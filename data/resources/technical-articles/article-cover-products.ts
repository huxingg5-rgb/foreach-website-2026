import type { TechnicalArticleLocale } from "./technical-articles.types";

type CoverProduct = {
  model: string;
  captions: Record<TechnicalArticleLocale | "de" | "it" | "hi", { name: string; detail: string }>;
};

// Match the photo and its caption by product ID, independent of the order in the sidebar.
export const articleCoverProducts: Partial<Record<string, CoverProduct>> = {
  "diaphragm-dpl60-brushed": {
    model: "DPL60-DB",
    captions: {
      "zh-CN": { name: "有刷液体隔膜泵", detail: "两线供电，适用于只需启停的设备。" },
      en: { name: "Brushed liquid diaphragm pump", detail: "Two-wire connection for on/off control." },
      es: { name: "Bomba de diafragma para líquidos con motor de escobillas", detail: "Conexión de dos hilos para el control de marcha y parada." },
      fr: { name: "Pompe à membrane pour liquides avec moteur à balais", detail: "Alimentation à deux fils pour une commande marche/arrêt." },
      ko: { name: "브러시형 액체 다이어프램 펌프", detail: "전원선 2개로 펌프를 켜고 끌 수 있습니다." },
      ru: { name: "Мембранный насос для жидкостей со щёточным двигателем", detail: "Два провода питания для включения и выключения насоса." },
      de: { name: "Flüssigkeitsmembranpumpe mit Bürstenmotor", detail: "Zweidrahtanschluss für einfaches Ein- und Ausschalten." },
      it: { name: "Pompa a membrana per liquidi con motore a spazzole", detail: "Collegamento a due fili per avviare e arrestare la pompa." },
      hi: { name: "ब्रश मोटर वाला द्रव डायाफ्राम पंप", detail: "पंप चालू और बंद करने के लिए दो तारों वाला कनेक्शन।" },
    },
  },
  "diaphragm-dpl60-brushless": {
    model: "DPL60-BB",
    captions: {
      "zh-CN": { name: "无刷液体隔膜泵", detail: "可选配五线接口，实现 PWM 调速。" },
      en: { name: "Brushless liquid diaphragm pump", detail: "Optional five-wire PWM speed control." },
      es: { name: "Bomba de diafragma para líquidos con motor sin escobillas", detail: "Interfaz opcional de cinco hilos para regular la velocidad por PWM." },
      fr: { name: "Pompe à membrane pour liquides avec moteur sans balais", detail: "Interface à cinq fils en option pour régler la vitesse par PWM." },
      ko: { name: "브러시리스 액체 다이어프램 펌프", detail: "5선식 인터페이스를 선택하면 PWM으로 펌프 속도를 조절할 수 있습니다." },
      ru: { name: "Мембранный насос для жидкостей с бесщёточным двигателем", detail: "Опция с пятью проводами для ШИМ-регулирования частоты вращения." },
      de: { name: "Flüssigkeitsmembranpumpe mit bürstenlosem Motor", detail: "Optionaler Fünfleiteranschluss für die PWM-Drehzahlregelung." },
      it: { name: "Pompa a membrana per liquidi con motore brushless", detail: "Interfaccia opzionale a cinque fili per regolare la velocità tramite PWM." },
      hi: { name: "ब्रशलेस मोटर वाला द्रव डायाफ्राम पंप", detail: "PWM से गति नियंत्रण के लिए पाँच तारों वाला वैकल्पिक इंटरफ़ेस।" },
    },
  },
};
