import type { EngineeringArticleSection } from "./diaphragm-pump-engineering-article.types";
import { syringePumpCommunicationSlug } from "./technical-article-availability";
import type { TechnicalArticleLocale } from "./technical-articles.types";

const readings = {
  en: {
    pump: {
      title: "Further reading on syringe pumps",
      label: "OEM syringe pump communication guide: RS-232, RS-485 and CAN",
      suffix: ". See how to connect one pump, assign addresses to multiple pumps and check when dispensing is complete, using the HMD3 and HMD6 as examples.",
    },
    valve: {
      title: "Further reading",
      label: "How to sequence dispensing and rinsing with two syringe pumps",
      suffix: ". When separate pumps deliver reagent and rinse fluid, the controller checks that dispensing has finished before starting the rinse pump.",
    },
  },
  es: {
    pump: {
      title: "Más sobre las bombas de jeringa",
      label: "Comunicación de las bombas de jeringa OEM por RS-232, RS-485 y CAN",
      suffix: ". Los ejemplos con HMD3 y HMD6 muestran cómo conectar una bomba, asignar direcciones a varias y comprobar si ha terminado la dispensación.",
    },
    valve: {
      title: "Lecturas complementarias",
      label: "Cómo coordinar la dispensación y el lavado con dos bombas de jeringa",
      suffix: ". Si el reactivo y el líquido de lavado se suministran con bombas distintas, el controlador comprueba que la dispensación haya terminado antes de activar la bomba de lavado.",
    },
  },
  fr: {
    pump: {
      title: "Pour aller plus loin sur les pompes à seringue",
      label: "Communication des pompes à seringue OEM par RS-232, RS-485 et CAN",
      suffix: ". Les exemples des modèles HMD3 et HMD6 montrent comment raccorder une pompe, attribuer une adresse à chaque pompe et vérifier la fin de la distribution.",
    },
    valve: {
      title: "Pour aller plus loin",
      label: "Comment enchaîner la distribution et le rinçage avec deux pompes à seringue ?",
      suffix: " Lorsque le réactif et le liquide de rinçage ont chacun leur pompe, le contrôleur vérifie que la distribution est terminée avant de démarrer la pompe de rinçage.",
    },
  },
  ko: {
    pump: {
      title: "시린지 펌프 관련 자료",
      label: "OEM 시린지 펌프 통신 가이드: RS-232, RS-485, CAN 비교",
      suffix: ". HMD3와 HMD6를 예로 들어 펌프 한 대를 연결하는 방법, 여러 펌프에 주소를 할당하는 방법, 분주 완료 여부를 확인하는 방법을 설명합니다.",
    },
    valve: {
      title: "추가 읽기",
      label: "시린지 펌프 두 대로 분주 후 세척하는 순서",
      suffix: ". 시약 펌프와 세척 펌프가 따로 있을 때 제어기가 분주 완료를 확인한 뒤 세척 펌프를 작동하는 과정을 살펴봅니다.",
    },
  },
  ru: {
    pump: {
      title: "Подробнее о шприцевых насосах",
      label: "Интерфейсы связи шприцевых насосов OEM: сравнение RS-232, RS-485 и CAN",
      suffix: ". На примере HMD3 и HMD6 показано, как подключить один насос, назначить адреса нескольким насосам и проверить, завершилось ли дозирование.",
    },
    valve: {
      title: "Дополнительные материалы",
      label: "Как согласовать дозирование и промывку при работе с двумя шприцевыми насосами",
      suffix: ". Если реагент и промывочную жидкость подают разные насосы, контроллер проверяет, завершилось ли дозирование, и только затем запускает промывочный насос.",
    },
  },
};

export function getSyringeGuideReading(
  locale: Exclude<TechnicalArticleLocale, "zh-CN">,
  article: "pump" | "valve",
): EngineeringArticleSection {
  const { title, label, suffix } = readings[locale][article];
  const anchor = article === "valve" ? "#sample-request" : "";
  const href = `/${locale}/resources/technical-articles/${syringePumpCommunicationSlug}/${anchor}`;
  return { title, blocks: [{ type: "links", items: [{ href, label, suffix }] }] };
}
