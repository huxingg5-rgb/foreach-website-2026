import { probeIntrosEn } from "./probe-control-selection.en";
import { isProbeSlug, type ProbeSlug } from "./probe-routes";

// The same introduction is used by the selection screen and its metadata.
type Language = "es" | "fr" | "ko" | "ru";
type Category = { title: string; paragraphs: string[] };
type Collection = { overview: string[]; types: Record<ProbeSlug, Category> };

const copy: Record<Language, Collection> = {
  es: {
    overview: [
      "FOREACH fabrica agujas de muestreo, perforación y lavado, así como paletas mezcladoras para analizadores automáticos y equipos de manipulación de líquidos.",
      "Seleccione el tipo de operación y compruebe el espacio de montaje, el recorrido y la geometría del recipiente. Podemos adaptar la pieza a partir de un plano o una muestra.",
    ],
    types: {
      "sampling-probes": {
        title: "Agujas de muestreo para muestras y reactivos",
        paragraphs: [
          "Las agujas de muestreo aspiran y dispensan muestras o reactivos. El volumen de transferencia y la profundidad de inmersión ayudan a definir el diámetro interior, la longitud útil y la posición del orificio.",
          "Para elegir la punta, indique la forma del recipiente y el nivel mínimo de líquido. Si el equipo utiliza detección capacitiva de nivel, incluya también los datos de la conexión eléctrica.",
        ],
      },
      "piercing-probes": {
        title: "Agujas de perforación para tubos y recipientes sellados",
        paragraphs: [
          "Estas agujas atraviesan tapones o películas de sellado para aspirar líquido sin destapar el recipiente. El material y el espesor del cierre condicionan la geometría de la punta.",
          "Indique la profundidad de perforación, la dirección del movimiento y la posición del orificio de aspiración. Una muestra del cierre permite evaluar si hace falta un canal de ventilación.",
        ],
      },
      "wash-probes": {
        title: "Agujas de lavado y aspiración de residuos",
        paragraphs: [
          "En una estación de lavado, las agujas distribuyen la solución de limpieza y retiran el líquido residual. La separación entre recipientes determina la disposición de los cabezales.",
          "Facilite las dimensiones de la estación, la zona que debe lavarse y el recorrido de evacuación. Estos datos permiten definir la orientación de los chorros y la altura de aspiración.",
        ],
      },
      "stirring-paddles": {
        title: "Paletas para mezclar líquidos en cubetas de reacción",
        paragraphs: [
          "La forma y las dimensiones de la paleta dependen del fondo de la cubeta, el nivel de líquido y el espacio disponible durante el giro.",
          "Indique el volumen de trabajo, la velocidad de giro y el tiempo de mezcla. Un plano de la cubeta y del acoplamiento ayuda a comprobar las holguras y a evaluar el riesgo de salpicaduras o burbujas.",
        ],
      },
    },
  },
  fr: {
    overview: [
      "FOREACH conçoit des aiguilles de prélèvement, de perçage et de lavage ainsi que des palettes de mélange pour les analyseurs automatisés et les systèmes de manipulation de liquides.",
      "Choisissez la fonction recherchée, puis vérifiez la course, le volume disponible pour le montage et la forme du récipient. Un plan ou un échantillon permet de préciser la géométrie de la pièce.",
    ],
    types: {
      "sampling-probes": {
        title: "Aiguilles de prélèvement pour échantillons et réactifs",
        paragraphs: [
          "Les aiguilles de prélèvement assurent l’aspiration et la distribution des échantillons et des réactifs. Le volume à transférer et la profondeur d’immersion guident le choix du diamètre intérieur et de la longueur utile.",
          "Précisez la forme du récipient et le niveau minimal de liquide pour définir la pointe et la position de l’orifice. Pour une détection capacitive du niveau, indiquez également le raccordement électrique prévu.",
        ],
      },
      "piercing-probes": {
        title: "Aiguilles de perçage pour tubes et récipients scellés",
        paragraphs: [
          "L’aiguille traverse un bouchon ou un film d’étanchéité pour prélever le liquide dans un récipient fermé. La matière et l’épaisseur de la fermeture déterminent la géométrie de la pointe.",
          "Indiquez le sens du mouvement, la profondeur de perçage et la position de l’orifice d’aspiration. Un échantillon du bouchon aide à évaluer la nécessité d’une mise à l’air.",
        ],
      },
      "wash-probes": {
        title: "Aiguilles de lavage et d’aspiration des liquides résiduels",
        paragraphs: [
          "Les aiguilles distribuent la solution de lavage et aspirent le liquide résiduel. Le nombre de têtes et leur entraxe dépendent de la disposition des cuvettes dans la station.",
          "Un plan de la station permet de définir l’orientation des jets, la hauteur d’aspiration et le trajet d’évacuation. Précisez les surfaces à rincer et les solutions utilisées.",
        ],
      },
      "stirring-paddles": {
        title: "Palettes de mélange pour cuvettes de réaction",
        paragraphs: [
          "La forme du fond de la cuvette, le niveau de liquide et le dégagement pendant la rotation déterminent les dimensions et le profil de la palette.",
          "Précisez le volume de travail, la vitesse de rotation et la durée du mélange. Les plans de la cuvette et de l’entraînement permettent de vérifier les jeux et d’évaluer les risques de bulles et de projections.",
        ],
      },
    },
  },
  ko: {
    overview: [
      "FOREACH는 자동 분석기와 액체 처리 장비에 사용하는 샘플링 프로브, 피어싱 프로브, 세척 프로브 및 혼합 패들을 맞춤 제작합니다.",
      "작업에 맞는 제품을 선택한 후 장착 공간과 이동 경로, 용기 형상을 확인하세요. 도면이나 샘플을 기준으로 각 부품의 치수와 장착 방식을 정할 수 있습니다.",
    ],
    types: {
      "sampling-probes": {
        title: "검체 및 시약 분주용 샘플링 프로브",
        paragraphs: [
          "샘플링 프로브는 검체나 시약을 흡입하고 분주합니다. 이송량과 액체에 잠기는 깊이를 기준으로 내경, 유효 길이, 흡입구 위치를 정합니다.",
          "팁 형상을 결정하려면 용기 모양과 최저 액면 높이를 알려 주세요. 정전용량 방식으로 액면을 감지하는 장비는 케이블 연결 방식도 함께 확인합니다.",
        ],
      },
      "piercing-probes": {
        title: "밀봉 용기의 검체 채취용 피어싱 프로브",
        paragraphs: [
          "피어싱 프로브는 마개나 밀봉 필름을 뚫고 용기 안의 액체를 흡입합니다. 밀봉재의 재질과 두께에 따라 팁의 각도와 강도를 정합니다.",
          "관통 깊이와 이동 방향, 흡입구 위치를 알려 주세요. 실제 마개나 필름 샘플이 있으면 공기 배출 경로가 필요한지도 검토할 수 있습니다.",
        ],
      },
      "wash-probes": {
        title: "세척액 분사 및 폐액 흡입용 세척 프로브",
        paragraphs: [
          "세척 프로브는 반응 용기에 세척액을 분사하고 남은 액체를 흡입합니다. 용기 배열과 중심 간 거리에 맞춰 헤드 수와 간격을 정합니다.",
          "세척 스테이션 도면과 세척 대상 부위, 폐액 배출 경로를 알려 주세요. 분사구 방향과 흡입 높이를 결정하는 데 사용합니다.",
        ],
      },
      "stirring-paddles": {
        title: "반응 용기 내 액체 교반용 혼합 패들",
        paragraphs: [
          "반응 용기의 바닥 형상과 액면 높이, 회전 시 여유 공간을 기준으로 패들의 크기와 날개 형상을 정합니다.",
          "혼합할 액체의 양과 회전 속도, 혼합 시간을 알려 주세요. 용기와 구동부 도면을 바탕으로 간섭 여부와 기포 및 액체 튐 가능성을 검토합니다.",
        ],
      },
    },
  },
  ru: {
    overview: [
      "FOREACH изготавливает пробоотборные, прокалывающие и промывочные иглы, а также смесительные лопатки для автоматических анализаторов и систем дозирования жидкостей.",
      "Выберите операцию и проверьте ход механизма, монтажное пространство и форму ёмкости. Геометрию детали можно согласовать по чертежу или образцу.",
    ],
    types: {
      "sampling-probes": {
        title: "Пробоотборные иглы для образцов и реагентов",
        paragraphs: [
          "Пробоотборные иглы служат для аспирации и дозирования образцов и реагентов. Внутренний диаметр, рабочую длину и положение отверстия выбирают с учётом объёма жидкости и глубины погружения.",
          "Укажите форму ёмкости и минимальный уровень жидкости. Если в приборе используется ёмкостный датчик уровня, приложите схему подключения иглы.",
        ],
      },
      "piercing-probes": {
        title: "Иглы для прокола пробок и герметизирующих плёнок",
        paragraphs: [
          "Игла прокалывает пробку или плёнку и забирает жидкость из закрытой ёмкости. Форма и угол заточки наконечника зависят от материала и толщины уплотнения.",
          "Укажите глубину прокола, направление движения и положение заборного отверстия. По образцу пробки можно оценить необходимость канала для отвода воздуха.",
        ],
      },
      "wash-probes": {
        title: "Промывочные иглы для подачи раствора и удаления остатков жидкости",
        paragraphs: [
          "Промывочные иглы подают раствор в реакционные кюветы и удаляют остатки жидкости. Количество головок и расстояние между ними зависят от расположения кювет.",
          "На чертеже станции отметьте зоны промывки и путь отвода отработанной жидкости. Эти данные помогут определить направление струй и высоту заборного отверстия.",
        ],
      },
      "stirring-paddles": {
        title: "Смесительные лопатки для реакционных кювет",
        paragraphs: [
          "Размеры и профиль лопатки выбирают с учётом формы дна кюветы, уровня жидкости и зазора между лопаткой и стенками при вращении.",
          "Укажите рабочий объём, частоту вращения и время перемешивания. По чертежам кюветы и привода можно проверить зазоры и оценить риск образования пузырьков и разбрызгивания.",
        ],
      },
    },
  },
};

function hasCopy(locale: string): locale is Language {
  return Object.hasOwn(copy, locale);
}

export function getProbeOverviewParagraphs(locale: string) {
  return hasCopy(locale) ? copy[locale].overview : undefined;
}

export function getLocalizedProbeIntro(locale: string, type?: string) {
  if (!hasCopy(locale) || !isProbeSlug(type)) return;
  const intro = copy[locale].types[type];
  return {
    ...intro,
    image: { ...probeIntrosEn[type].image, alt: "FOREACH " + intro.title },
    features: [],
  };
}
