import type { TopicLocale } from "./topic-copy";

type ChapterTitles = [string, string, string, string, string, string];

export const installationHeadings: Record<Exclude<TopicLocale, "zh-CN">, {
  seoTitle: string;
  h1: string;
  toc: ChapterTitles;
  h2: ChapterTitles;
}> = {
  en: {
    seoTitle: "Micro Diaphragm Pump Installation and Commissioning | FOREACH",
    h1: "How to Install and Commission a Micro Diaphragm Pump",
    toc: ["Before installation", "Mounting and tubing", "Wiring and speed", "First test run", "Performance tests", "Troubleshooting"],
    h2: [
      "What should you check before installing a miniature diaphragm pump?",
      "How do you mount the pump and connect the tubing?",
      "How do you wire a micro diaphragm pump and control its speed?",
      "How do you prime the pump on the first test run?",
      "How do you measure flow and pressure after installation?",
      "What should you check if flow stops or drops?",
    ],
  },
  es: {
    seoTitle: "Instalación y puesta en marcha de microbombas de diafragma | FOREACH",
    h1: "¿Cómo instalar y poner en marcha una microbomba de diafragma?",
    toc: ["Antes de instalar", "Montaje y tubos", "Cableado y velocidad", "Primera puesta en marcha", "Pruebas de rendimiento", "Solución de problemas"],
    h2: [
      "¿Qué debe comprobar antes de instalar una microbomba de diafragma?",
      "¿Cómo se fija la bomba y se conectan los tubos?",
      "¿Cómo se cablea la bomba y se regula su velocidad?",
      "¿Cómo se ceba la bomba en la primera puesta en marcha?",
      "¿Cómo se miden el caudal y la presión tras la instalación?",
      "¿Qué se debe revisar si el caudal disminuye o no sale líquido?",
    ],
  },
  fr: {
    seoTitle: "Micropompes à membrane – Installation et mise en service | FOREACH",
    h1: "Comment installer et mettre en service une micropompe à membrane ?",
    toc: ["Avant l’installation", "Fixation et raccordement", "Câblage et vitesse", "Premier démarrage", "Essais de performance", "Dépannage"],
    h2: [
      "Que vérifier avant d’installer une micropompe à membrane ?",
      "Comment fixer la pompe et raccorder les tubes ?",
      "Comment câbler la pompe et régler sa vitesse ?",
      "Comment amorcer la pompe au premier démarrage ?",
      "Comment mesurer le débit et la pression après l’installation ?",
      "Que vérifier si le débit baisse ou si la pompe ne débite plus ?",
    ],
  },
  ko: {
    seoTitle: "마이크로 다이어프램 펌프 설치 및 시운전 가이드 | FOREACH",
    h1: "마이크로 다이어프램 펌프는 어떻게 설치하고 시운전하나요?",
    toc: ["설치 전 확인", "장착 및 튜브 연결", "배선 및 속도 제어", "첫 시운전", "성능 시험", "문제 해결"],
    h2: [
      "소형 다이어프램 펌프를 설치하기 전에 무엇을 확인하나요?",
      "다이어프램 펌프를 어떻게 고정하고 튜브를 연결하나요?",
      "소형 다이어프램 펌프의 배선과 속도 제어는 어떻게 하나요?",
      "첫 시운전에서 펌프가 액체를 흡입하도록 하려면 어떻게 하나요?",
      "설치 후 유량과 압력은 어떻게 측정하나요?",
      "액체가 나오지 않거나 유량이 줄면 무엇을 점검하나요?",
    ],
  },
  ru: {
    seoTitle: "Монтаж и запуск мембранного микронасоса | FOREACH",
    h1: "Как установить и запустить мембранный микронасос?",
    toc: ["До монтажа", "Монтаж и трубки", "Питание и скорость", "Первый пуск", "Испытания", "Неисправности"],
    h2: [
      "Что проверить перед монтажом миниатюрного мембранного насоса?",
      "Как закрепить насос и подключить трубки?",
      "Как подключить двигатель и регулировать частоту вращения?",
      "Как обеспечить самовсасывание при первом пуске?",
      "Как измерить расход и давление после монтажа?",
      "Что проверить, если подачи нет или расход снизился?",
    ],
  },
  de: {
    seoTitle: "Mikromembranpumpen – Einbau und Inbetriebnahme | FOREACH",
    h1: "Wie baut man eine Mikromembranpumpe ein und nimmt sie in Betrieb?",
    toc: ["Vor dem Einbau", "Montage und Leitungen", "Anschluss und Drehzahl", "Erster Probelauf", "Leistungsprüfung", "Fehlersuche"],
    h2: [
      "Was ist vor dem Einbau einer Miniatur-Membranpumpe zu prüfen?",
      "Wie befestigt man die Pumpe und schließt die Leitungen an?",
      "Wie verdrahtet man die Pumpe und regelt die Drehzahl?",
      "Wie saugt die Pumpe beim ersten Probelauf Flüssigkeit an?",
      "Wie misst man Durchfluss und Druck nach dem Einbau?",
      "Was ist bei fehlendem oder sinkendem Durchfluss zu prüfen?",
    ],
  },
  it: {
    seoTitle: "Installazione e avviamento di micropompe a membrana | FOREACH",
    h1: "Come installare e mettere in servizio una micropompa a membrana?",
    toc: ["Prima del montaggio", "Fissaggio e tubi", "Cablaggio e velocità", "Primo avviamento", "Prove di prestazione", "Ricerca guasti"],
    h2: [
      "Cosa controllare prima di installare una micropompa a membrana?",
      "Come fissare la pompa e collegare i tubi?",
      "Come cablare la pompa e regolarne la velocità?",
      "Come adescare la pompa al primo avviamento?",
      "Come misurare la portata e la pressione dopo l’installazione?",
      "Cosa controllare se la portata diminuisce o la pompa non eroga liquido?",
    ],
  },
  hi: {
    seoTitle: "माइक्रो डायफ्राम पंप की स्थापना और परीक्षण | FOREACH",
    h1: "माइक्रो डायफ्राम पंप कैसे लगाएँ और उसका परीक्षण कैसे करें?",
    toc: ["लगाने से पहले", "माउंटिंग और ट्यूब", "वायरिंग और गति", "पहली बार चलाना", "प्रदर्शन परीक्षण", "खराबी की जाँच"],
    h2: [
      "माइक्रो डायफ्राम पंप लगाने से पहले क्या जाँचें?",
      "डायफ्राम पंप कैसे लगाएँ और ट्यूब कैसे जोड़ें?",
      "पंप की वायरिंग कैसे करें और गति कैसे नियंत्रित करें?",
      "पहली बार पंप चलाते समय प्राइमिंग कैसे करें?",
      "पंप लगाने के बाद प्रवाह दर और दबाव कैसे मापें?",
      "द्रव न निकले या प्रवाह दर घट जाए तो क्या जाँचें?",
    ],
  },
};
