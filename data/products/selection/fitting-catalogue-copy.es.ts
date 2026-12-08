type SpanishFittingCatalogueCopy = {
  title: string;
  paragraphs: string[];
  cardTitle?: string;
  cardDescription?: string;
};

const entry = (title: string, paragraph: string, cardDescription?: string): SpanishFittingCatalogueCopy => ({
  title,
  paragraphs: [paragraph],
  cardDescription,
});

const pmuCard = "Una tuerca fija la unión PMU al panel y permite conectar las líneas a ambos lados. Los dos puertos tienen rosca hembra 1/4-28 UNF y un paso de 2,0 mm. La rosca de montaje es M12×1,5 y el espesor máximo del panel es de 12,5 mm. El cuerpo es de PP natural.";

const pmu = entry(
  "Unión pasamuros con rosca hembra",
  "El racor PMU se fija a un panel mediante una rosca macho M12×1,5 y una tuerca. Ambos puertos de fluido tienen rosca hembra 1/4-28 UNF y un paso de 2,0 mm. Consulte el plano para comprobar el orificio y el espesor del panel antes de la instalación.",
  pmuCard,
);

const checkValve = entry(
  "Válvula de retención de diafragma con espigas",
  "La válvula de retención CV-BE tiene una carcasa de PP y un diafragma de EPDM. Ambos extremos admiten tubos de 3,2 mm de diámetro interior. Instálela en el sentido de flujo marcado en la carcasa y compruebe la presión de apertura, el caudal directo y la estanqueidad en sentido inverso.",
  "La CV-BE impide el flujo inverso. Tiene una carcasa de PP y un diafragma de EPDM, y ambas espigas admiten tubos de 3,2 mm de diámetro interior. Compruebe la presión de apertura, el caudal directo y la estanqueidad en sentido inverso en las condiciones reales de trabajo.",
);

const degasser = entry(
  "Módulo de desgasificación por membrana de fibra hueca para tintas de impresoras de inyección",
  "El EF-AG3-B elimina los gases disueltos de la tinta mediante membranas de fibra hueca mientras circula por la línea de suministro. Los dos puertos de líquido y el puerto de vacío tienen rosca hembra 1/8 NPT.",
);

const selectionCopy: Record<string, SpanishFittingCatalogueCopy> = {
  "": {
    title: "Racores microfluídicos y accesorios para circuitos de fluidos",
    paragraphs: [
      "Empiece por identificar qué se conecta en cada extremo y cómo se tiende la línea. Para unir, desviar o ramificar tubos flexibles, elija el tipo de racor y ajuste cada extremo al diámetro interior del tubo. Para tubos rígidos, compruebe el diámetro exterior y la superficie de sellado del puerto. Para conectar un tubo flexible a un puerto roscado de una bomba o válvula, confirme la rosca y el punto de sellado y elija una espiga que corresponda al diámetro interior del tubo. Si la línea atraviesa una carcasa o un separador, seleccione un racor pasamuros según el orificio y el espesor del panel y el tamaño del tubo en cada lado.",
      "En líneas donde se cambian con frecuencia botellas de reactivos, depósitos de líquido de lavado o recipientes de residuos, seleccione un racor desmontable en función del bloqueo y de si el flujo debe interrumpirse al desconectar. Utilice un filtro en línea para retener partículas, una válvula de retención para limitar el flujo inverso o un desgasificador de membrana para extraer gases disueltos y reducir las burbujas que se forman al desprenderse del líquido.",
    ],
  },
  "hard-tube-fittings": {
    title: "Racores para tubos rígidos en sistemas microfluídicos",
    paragraphs: [
      "Los racores FOREACH conectan [tubos rígidos](/es/products/tubing/) a puertos de instrumentos de análisis, diagnóstico in vitro y automatización de laboratorio. Elija racores de fondo plano para tubos rebordeados, racores de férula para tubos sin reborde, racores con anillo de compresión o racores de alta presión. Para cerrar un puerto sin usar, elija un tapón roscado. Antes de seleccionar la arandela, la férula o el kit con anillo de compresión, compruebe la rosca, la geometría de sellado y el diámetro exterior del tubo.",
      "Según el modelo, los diámetros exteriores habituales son 1,6; 2,0; 2,5; 3,0 y 3,2 mm. M6×1 y 1/4-28 UNF son opciones habituales para puertos de fondo plano. La gama de alta presión incluye racores para tubos de 1,6 mm de diámetro exterior y puertos cónicos 10-32 UNF, además de uniones y tes con rosca hembra. Compruebe la presión nominal del modelo y del conjunto concretos.",
    ],
  },
  "barbed-fittings": entry(
    "Racores de espiga para tubos flexibles",
    "Los racores de espiga unen tubos flexibles. Use una unión recta para mantener la dirección, un codo de 90° para girar, una te para añadir una derivación lateral, un racor en Y para dividir o combinar el caudal en ángulo o un tapón de espiga para cerrar un extremo abierto. Seleccione por el diámetro interior del tubo. Las uniones rectas, los codos, las tes y los racores en Y cubren en conjunto diámetros interiores de 1,6 a 12,7 mm. Los cuerpos son normalmente de PP o PA, y algunas uniones rectas reductoras se ofrecen en PVDF.",
  ),
  "thread-to-barbed-fittings": {
    title: "Racores de rosca a espiga para tubos flexibles",
    paragraphs: [
      "Al conectar un puerto roscado de una bomba, válvula o colector a un tubo flexible, identifique primero el punto de sellado. Los racores rectos SA y los codos SAL de 90° sellan entre las roscas acopladas. Los racores SB, SBS y SBR sellan contra el fondo plano del puerto. Use un racor recto si hay espacio frente al puerto, un codo de 90° si el tubo debe salir lateralmente o un SBR si necesita ajustar la salida durante el montaje. Use un adaptador SC de rosca hembra a espiga si la conexión correspondiente tiene rosca macho.",
      "Las roscas dependen del diseño e incluyen M5×0,8, M6×1, 1/4-28 UNF, 10-32 UNF y una rosca cónica específica. Las espigas admiten tubos con diámetros interiores de 1,6 a 4,8 mm. Según el modelo, los cuerpos son de PP, PA o POM.",
    ],
  },
  "luer-fittings": {
    title: "Racores Luer Lock para circuitos de instrumentos",
    paragraphs: [
      "Acople un Luer macho integrado LP a un Luer hembra LS para unir dos tramos de tubo flexible en línea. Si el tubo ya está fijado, elija un Luer macho LPR con un anillo de bloqueo que se pueda apretar de forma independiente. Para montaje en panel, acople un Luer hembra PMLS a un macho con anillo de bloqueo giratorio o fijo. Cierre un puerto hembra LS sin usar con un tapón macho LPBL.",
      "Seleccione cada lado por separado para un tubo de 1,6; 2,4 o 3,2 mm de diámetro interior. El Luer hembra PMLS para panel tiene una rosca de montaje 1/4-28 UNF y admite paneles de hasta 3,5 mm. Según el modelo, los cuerpos son de PP o PA. Los racores macho se ofrecen en color natural, blanco, negro, rojo, verde, azul, naranja y amarillo.",
    ],
  },
  "quick-connect-fittings": {
    title: "Acoplamientos rápidos para circuitos de instrumentos",
    paragraphs: [
      "Use estos acoplamientos con botellas de reactivos, depósitos de líquido de lavado, recipientes de residuos y módulos desmontables. Durante el mantenimiento, separe las dos mitades del acoplamiento y deje el tubo o el puerto del equipo unido a su mitad correspondiente.",
      "Los extremos de espiga admiten tubos con diámetros interiores de 1,6; 3,2; 4,8; 6,4; 7,9; 9,5; 12,7 o 19,0 mm. Los extremos roscados NPT macho se ofrecen en 1/8-27 NPT, 1/4-18 NPT, 3/8-18 NPT y 1/2-14 NPT.",
      "Q20 y Q40 se ofrecen con carcasas de POM blanco y juntas tóricas de NBR, o con carcasas de PP color marfil y juntas tóricas de EPDM. Q60 usa carcasas de PP gris y juntas tóricas de EPDM.",
      "Elija una espiga para un tubo flexible o un extremo NPT que corresponda al puerto roscado del equipo. Seleccione un cuerpo recto, acodado o de montaje en panel en función del tendido y la fijación. Acople mitades macho y hembra compatibles de la misma serie. Si se debe interrumpir el flujo al desconectar en uno de los lados, instale allí una mitad con válvula. Si el cierre debe producirse en ambos lados, instale una mitad macho y una hembra, ambas con válvula.",
    ],
  },
  "female-thread-adapters": {
    title: "Racores con rosca hembra para circuitos de instrumentos",
    paragraphs: [
      "Para prolongar una línea de fluido sin cambiar de dirección, elija una unión recta U o una unión US de cuerpo cuadrado. Use una te UT para añadir una derivación lateral a una línea principal recta, o un racor UY para dividir o combinar el flujo mediante dos ramas en ángulo. Use una unión pasamuros PMU para fijar una conexión recta al panel.",
      "Todos los puertos de fluido de un mismo modelo tienen la misma rosca hembra, M6×1 o 1/4-28 UNF. El diámetro de paso es de 0,5; 1,0; 1,5 o 2,0 mm según el diseño. Los cuerpos son de PP natural, POM negro o PPS negro según el modelo. El PMU tiene dos puertos hembra 1/4-28 UNF y un diámetro de paso de 2,0 mm. Su rosca de montaje M12×1,5 y su tuerca permiten fijarlo a un panel de hasta 12,5 mm de espesor.",
    ],
  },
  "bulkhead-barbed-fittings": {
    title: "Racores de espiga pasamuros",
    paragraphs: [
      "El resalte del cuerpo y la tuerca del racor PMB lo fijan a la carcasa o al separador del instrumento, formando una conexión recta entre los tubos a ambos lados. Los tubos de suministro, lavado o desagüe pueden montarse y retirarse de forma independiente a cada lado del panel.",
      "Ambos extremos admiten tubos del mismo diámetro interior, con opciones de 1,6; 2,4 o 3,2 mm. El cuerpo se ofrece en PP natural o PA blanca. La rosca central de montaje es 1/4-28 UNF y el espesor máximo del panel es de 3,5 mm. Consulte el plano para confirmar el tamaño y la forma del orificio y deje espacio para apretar la tuerca e instalar los tubos.",
    ],
  },
  "filters": {
    title: "Filtros en línea y válvulas de retención para instrumentos",
    paragraphs: [
      "Use un filtro en línea F-PE para retener partículas en la línea de suministro y compruebe la pérdida de carga al caudal previsto. Si una diferencia de nivel puede provocar un retorno de líquido por una derivación después de que se detenga la bomba, instale una válvula de retención de diafragma CV-BE en el sentido de flujo indicado. Compruebe que la diferencia de presión al arrancar abre la válvula y que esta es estanca al flujo inverso después de la parada.",
      "Ambos tipos de producto admiten tubos de 3,2 mm de diámetro interior. Los filtros F-PE usan un medio filtrante de HDPE en una carcasa de PP y ofrecen grados de filtración de 40–60 μm u 80–100 μm. Las válvulas CV-BE tienen una carcasa de PP y un diafragma de EPDM.",
    ],
  },
  "degassing-modules": {
    title: degasser.title,
    paragraphs: [
      "Instale el EF-AG3-B en la línea de suministro de tinta de una impresora industrial de inyección. La tinta circula por el exterior de las fibras huecas de PMP. Los gases disueltos atraviesan las paredes de las fibras y se extraen por un puerto de vacío separado, lo que reduce las burbujas al desprenderse los gases de la tinta.",
      "La entrada y la salida de líquido y el puerto de vacío tienen rosca hembra 1/8 NPT. La presión manométrica máxima del lado del líquido es de 200 kPa. Compruebe la desgasificación y la pérdida de carga del lado del líquido con el caudal y la temperatura reales de la tinta y la presión absoluta del lado de vacío. Confirme la compatibilidad de la tinta y el líquido de limpieza con los materiales en contacto con el fluido.",
    ],
  },
  "hard-tube-fittings/flat-bottom": entry("Racores para tubos rebordeados", "Conectan tubos con el extremo ya rebordeado a puertos roscados de fondo plano. Seleccione un racor estándar o compacto y haga coincidir el diámetro exterior del tubo, la rosca del puerto y la arandela de apoyo."),
  "hard-tube-fittings/ferrule": entry("Racores de férula para tubos rígidos sin reborde", "Una férula compatible sujeta el tubo y sella la unión sin rebordear previamente su extremo. Compruebe el diámetro exterior del tubo, la rosca del puerto, la férula y el espacio para la llave."),
  "hard-tube-fittings/retaining-ring": entry("Racores y kits con anillo de compresión para tubos rígidos", "Conectan tubos rígidos preparados con un kit con anillo de compresión compatible. Compruebe la rosca del puerto y el diámetro exterior del tubo antes de seleccionar el racor y el kit."),
  "hard-tube-fittings/high-pressure": entry("Racores de alta presión para instrumentos analíticos", "PNC y PNC6 son racores monobloque de PEEK. PNF es un kit de racor y férula de acero inoxidable. Hay opciones para tubos de 1,6 mm de diámetro exterior y puertos cónicos 10-32 UNF. Las uniones PU y las tes PUT permiten conexiones en línea y derivaciones. Compruebe la presión nominal, el diámetro de paso y la geometría del puerto del modelo concreto."),
  "hard-tube-fittings/plugs": entry("Tapones roscados M6×1 y 1/4-28 UNF para puertos de instrumentos", "HBL, HBL6 y HBL6X cierran puertos sin usar con roscas M6×1 o 1/4-28 UNF. El HBL de PVDF tiene cabeza moleteada de 9,4 mm y mide 16,8 mm de largo con rosca M6×1 o 16,5 mm con rosca 1/4-28 UNF. El HBL6 de PPS tiene un diámetro exterior de 6,3 mm y una longitud de 21,5 mm. El HBL6X de PVDF con ranura mide 6,5 mm de largo."),
  "hard-tube-fittings/flat-bottom/hf": {
    title: "Racor estándar HF para tubos rebordeados en PEEK, PVDF o PPS",
    cardDescription: "Racor estándar para tubos rebordeados disponible en PEEK, PVDF o PPS. Tiene una cabeza de 8,2 mm y una longitud total de 20,5 mm. Las versiones M6×1 y 1/4-28 UNF admiten tubos de 1,6; 2,0; 2,5; 3,0 o 3,2 mm de diámetro exterior. Se monta con una arandela de apoyo y un tubo rígido para formar un conjunto rebordeado.",
    paragraphs: [
      "La serie HF es un racor estándar para tubos rebordeados con cabeza de moleteado recto de 8,2 mm de diámetro y una longitud total de 20,5 mm. Conecta tubos rígidos a bombas, válvulas y módulos de fluídica en instrumentos analíticos y equipos de manejo automatizado de fluidos. El puerto debe tener una rosca compatible y una superficie de sellado de fondo plano.",
      "Se ofrecen cuerpos de PEEK, PVDF o PPS con rosca M6×1 o 1/4-28 UNF. La serie cubre tubos con diámetros exteriores de 1,6; 2,0; 2,5; 3,0 y 3,2 mm. El racor se puede pedir por separado o con una arandela de apoyo compatible de acero inoxidable, PEEK o PTFE. La arandela disponible depende de la rosca y del diámetro exterior efectivo del tubo.",
      "El racor, la arandela compatible y el tubo rígido previamente rebordeado forman el conjunto. Al apretar el racor, la arandela sostiene el reborde del tubo mientras este se presiona contra la superficie de sellado del puerto.",
    ],
  },
  "hard-tube-fittings/flat-bottom/hfl": {
    title: "Racores HFL de PVDF para tubos rebordeados y puertos de fondo plano",
    cardDescription: "Racor de PVDF de cuerpo corto, cabeza de 10 mm y longitud total de 16,5 mm. Se ofrece en M6×1 y 1/4-28 UNF para tubos de 1,6; 2,0; 2,5; 3,0 o 3,2 mm de diámetro exterior. Su cuerpo corto se adapta a conjuntos rebordeados con poco espacio axial en el puerto.",
    paragraphs: [
      "La serie HFL es un racor de cuerpo corto para tubos rebordeados. Tiene una cabeza moleteada de 10 mm y una longitud total de 16,5 mm. Es adecuado para conectar tubos rígidos con poco espacio axial en instrumentos analíticos y equipos de manejo automatizado de fluidos. El puerto debe tener una rosca compatible y una superficie de sellado de fondo plano.",
      "El racor tiene un cuerpo de PVDF y se ofrece con rosca M6×1 o 1/4-28 UNF. Seleccione el racor según el diámetro exterior efectivo del tubo, de 1,6; 2,0; 2,5; 3,0 o 3,2 mm. Puede pedirse por separado o con una arandela de apoyo de acero inoxidable, PEEK o PTFE, en función de la rosca y del tamaño del tubo.",
      "El racor, la arandela de apoyo correspondiente y el tubo rígido previamente rebordeado forman un conjunto rebordeado con racor de cuerpo corto.",
    ],
  },
  "hard-tube-fittings/flat-bottom/hf6": {
    title: "Racores compactos HF6 para tubos rebordeados y puertos próximos",
    cardDescription: "Racor compacto para tubos rebordeados en PEEK, PVDF o PPS, con cabeza de 6,4 mm y longitud total de 17,6 mm. Las versiones M6×1 y 1/4-28 UNF admiten tubos de 1,6; 2,0; 2,5; 3,0 o 3,2 mm de diámetro exterior. Con una arandela de apoyo y un tubo rígido, su cuerpo estrecho permite instalar conjuntos rebordeados en puertos muy próximos.",
    paragraphs: [
      "La serie HF6 es un racor compacto para tubos rebordeados, con cabeza de 6,4 mm de diámetro y longitud total de 17,6 mm. Su cabeza pequeña y su cuerpo corto se adaptan a puertos próximos en instrumentos analíticos y módulos automatizados de fluídica. El puerto debe tener la rosca correspondiente y una superficie de sellado de fondo plano.",
      "Se ofrecen cuerpos de PEEK, PVDF o PPS con rosca M6×1 o 1/4-28 UNF. La serie cubre diámetros exteriores de tubo de 1,6; 2,0; 2,5; 3,0 y 3,2 mm. El racor se puede pedir por separado o con una arandela de apoyo compatible de acero inoxidable, PEEK o PTFE. La disponibilidad de la arandela depende de la rosca y del diámetro exterior efectivo del tubo.",
      "El racor, la arandela compatible y el tubo rígido previamente rebordeado forman un conjunto compacto para puertos próximos.",
    ],
  },
  "hard-tube-fittings/flat-bottom/hfl6": {
    title: "Racores HFL6 de cabeza estrecha para tubos rebordeados y puertos de fondo plano",
    cardDescription: "Las versiones M6×1 y 1/4-28 UNF tienen cuerpo de PPS, cabeza de 6 mm y longitud total de 20 mm. La versión miniatura 6-40 UNF tiene un cuerpo de PEEK de 4,2 mm de diámetro y 9 mm de longitud para tubos de 1,6 mm de diámetro exterior. Los dos diseños se combinan con una arandela de apoyo y un tubo rígido para formar conjuntos rebordeados para puertos de fondo plano.",
    paragraphs: [
      "La serie HFL6 es un racor de cabeza estrecha para tubos rebordeados. Las versiones M6×1 y 1/4-28 UNF tienen una cabeza de 6 mm de diámetro y una longitud total de 20 mm. El modelo miniatura 6-40 UNF tiene un cuerpo de 4,2 mm de diámetro y 9 mm de longitud. La serie se adapta a conexiones con poco espacio alrededor del puerto en instrumentos analíticos y equipos automatizados. El puerto debe tener una rosca compatible y una superficie de sellado de fondo plano.",
      "Las versiones M6×1 y 1/4-28 UNF tienen un cuerpo de PPS. La M6×1 admite tubos de 1,6; 2,0; 3,0 o 3,2 mm de diámetro exterior y la 1/4-28 UNF admite tubos de 2,5; 3,0 o 3,2 mm. La versión miniatura 6-40 UNF tiene cuerpo de PEEK y admite tubos de 1,6 mm de diámetro exterior. El racor se puede pedir por separado o con una arandela de apoyo elegida según la rosca y el diámetro exterior del tubo. La versión miniatura 6-40 UNF usa una arandela de apoyo WS-27 de acero inoxidable para la configuración rebordeada.",
      "El racor y la arandela de apoyo correspondientes se montan con un tubo rígido previamente rebordeado para formar el conjunto.",
    ],
  },
  "hard-tube-fittings/ferrule/hn": {
    title: "Racores HN para tubos sin reborde con cuerpos de POM, PEEK, PVDF o PPS",
    cardDescription: "Racor estándar sin reborde con cabeza de 8,2 mm y longitud total de 18,1 mm. Se ofrece con rosca M6×1 o 1/4-28 UNF. Los modelos en línea son de PEEK o PVDF, y la serie también contempla POM y PPS. Se monta con una férula y un tubo rígido para formar un conjunto sin reborde.",
    paragraphs: [
      "La serie HN es un racor estándar de férula para tubos sin reborde, con cabeza moleteada de 8,2 mm de diámetro y longitud total de 18,1 mm. Conecta tubos rígidos a bombas, válvulas y módulos de fluídica en instrumentos analíticos y equipos de automatización de laboratorio. El puerto debe tener la rosca compatible y una superficie de sellado plana.",
      "El selector en línea ofrece cuerpos de PEEK y PVDF con roscas M6×1 o 1/4-28 UNF. Un tamaño de cuerpo admite tubo de 1,6 mm de diámetro exterior, y el otro cubre 2,0; 2,5; 3,0 o 3,2 mm. Seleccione el racor por separado o con una férula CL-0X de ETFE o PP para el diámetro exterior efectivo del tubo.",
      "El racor y la férula se montan sobre el extremo del tubo cortado a escuadra para formar una conexión sin reborde. Al apretar el racor, la férula se comprime, sujeta el exterior del tubo y sella contra la superficie del puerto.",
    ],
  },
  "hard-tube-fittings/ferrule/hnf": {
    title: "Racores HNF de PVDF para tubos sin reborde y puertos M6×1 o 1/4-28 UNF",
    cardDescription: "Racor corto de PVDF para tubos sin reborde, con cabeza de 10 mm y longitud total de 16,5 mm. Ambas roscas, M6×1 y 1/4-28 UNF, cubren diámetros exteriores de tubo de 1,6; 2,0; 2,5; 3,0 y 3,2 mm. Se monta con una férula y un tubo rígido en conexiones con poco espacio axial.",
    paragraphs: [
      "La serie HNF es un racor de férula de cuerpo corto para tubos sin reborde. Tiene una cabeza moleteada de 10 mm y una longitud total de 16,5 mm. Se adapta a conexiones de tubos rígidos con poco espacio axial. Antes de instalarlo, compruebe la rosca, la profundidad y la superficie de sellado plana del puerto.",
      "El cuerpo de PVDF se ofrece con rosca M6×1 o 1/4-28 UNF. Ambas versiones ofrecen modelos para tubos de 1,6; 2,0; 2,5; 3,0 y 3,2 mm de diámetro exterior. El selector en línea permite elegir el racor por separado o con una férula CL-0 de ETFE o PP del tamaño adecuado.",
      "El racor de cuerpo corto y su férula se montan sobre el extremo cortado a escuadra del tubo. Al apretar el racor, la férula se comprime alrededor del tubo y asienta contra la superficie de sellado del puerto.",
    ],
  },
  "hard-tube-fittings/ferrule/hn6": {
    title: "Racores compactos HN6 para tubos sin reborde y puertos próximos",
    cardDescription: "Racor compacto para tubos sin reborde, con cabeza de 6,4 mm y longitud total de 15,5 mm. Los modelos disponibles en línea usan PEEK o PVDF e incluyen roscas M6×1 y 1/4-28 UNF. Su cuerpo estrecho se adapta a conjuntos de férula y tubo rígido en puertos próximos.",
    paragraphs: [
      "La serie HN6 es un racor de férula compacto para tubos sin reborde, con cabeza de 6,4 mm de diámetro y una longitud total de 15,5 mm. Su cabeza pequeña y cuerpo corto se adaptan a puertos próximos en instrumentos analíticos y módulos automatizados de fluídica.",
      "El selector en línea ofrece cuerpos de PEEK y PVDF. Las versiones M6×1 cubren diámetros exteriores de 1,6; 2,0; 2,5; 3,0 y 3,2 mm. Las versiones 1/4-28 UNF que figuran actualmente en línea admiten tubos de 1,6 mm de diámetro exterior. Elija el racor por separado o combínelo con una férula CL-0X de ETFE o PP del tamaño correspondiente.",
      "El racor y la férula se montan sobre el extremo cortado a escuadra del tubo para formar una conexión compacta sin reborde. Al apretar el racor, la férula se comprime alrededor del tubo y asienta contra la superficie de sellado del puerto.",
    ],
  },
  "hard-tube-fittings/ferrule/hnf6": {
    title: "Racores HNF6 de PPS y cabeza estrecha para tubos rígidos sin reborde",
    cardDescription: "Racor de PPS para tubo sin reborde, con cabeza estrecha de 6 mm y longitud total de 20 mm. La serie se ofrece en M6×1 y 1/4-28 UNF. La cabeza estrecha deja más espacio en torno al puerto con la férula y el tubo rígido montados.",
    paragraphs: [
      "La serie HNF6 es un racor de férula de cabeza estrecha de 6 mm de diámetro y una longitud total de 20 mm. La cabeza estrecha deja más espacio alrededor de los puertos y componentes contiguos. Al elegir el racor, compruebe también el espacio axial y la profundidad del puerto.",
      "El cuerpo es de PPS. Las versiones M6×1 admiten tubos de 1,6; 2,0; 2,5; 3,0 o 3,2 mm de diámetro exterior. Las versiones 1/4-28 UNF que figuran actualmente en línea admiten tubos de 2,5; 3,0 o 3,2 mm. El selector en línea permite elegir el racor por separado o combinarlo con una férula CL-0 de ETFE o PP del tamaño adecuado.",
      "El racor y su férula se montan sobre un tubo rígido cortado a escuadra. Al apretar el racor, la férula se comprime, sujeta el tubo y sella contra la superficie del puerto.",
    ],
  },
  "hard-tube-fittings/ferrule/hne": {
    title: "Racor de férula largo HNE de PP, 1/4-28 UNF, para tubo de 3,2 mm de diámetro exterior",
    cardDescription: "Racor de férula largo con cuerpo de PP natural y rosca 1/4-28 UNF. Se monta con una férula y un tubo rígido de 3,2 mm de diámetro exterior para formar un conjunto sin reborde con racor de cuerpo largo.",
    paragraphs: [
      "La serie HNE es un racor de férula largo y moleteado con cuerpo de PP natural. Conecta tubos rígidos en instrumentos analíticos y equipos de automatización de laboratorio. Compruebe el espacio axial y el acceso para el apriete en torno al puerto.",
      "El HNE-U28-32-PP-N tiene rosca 1/4-28 UNF y admite un tubo rígido de 3,2 mm de diámetro exterior. Su férula correspondiente es la CL-0E-32-ET-N de ETFE.",
      "El racor de cuerpo largo y la férula se montan sobre el extremo del tubo cortado a escuadra para formar una conexión sin reborde. Al apretar el racor, la férula sujeta el exterior del tubo y sella contra el puerto correspondiente.",
    ],
  },
  "hard-tube-fittings/ferrule/hne6": {
    title: "Racor de férula HNE6 de PPS con cabeza hexagonal, 1/4-28 UNF, para tubo de 3,2 mm de diámetro exterior",
    cardDescription: "Racor de férula compacto con cabeza hexagonal, cuerpo de PPS negro y rosca 1/4-28 UNF. Se monta con una férula y un tubo rígido de 3,2 mm de diámetro exterior. Su cabeza hexagonal se sujeta con una llave durante la instalación.",
    paragraphs: [
      "La serie HNE6 es un racor de férula compacto, con cabeza hexagonal y cuerpo de PPS negro. Sus caras planas permiten sujetarlo con una llave durante la instalación. Compruebe que la llave llega al racor y tiene espacio suficiente para girar.",
      "El HNE6-U28-32-PS-B tiene rosca 1/4-28 UNF y admite un tubo rígido de 3,2 mm de diámetro exterior. Su férula correspondiente es la CL-0E-32-ET-N de ETFE.",
      "Monte el racor y la férula sobre el extremo del tubo cortado a escuadra e instálelos en el puerto correspondiente. Al apretar el racor, la férula se comprime, sujeta el tubo y forma el sello.",
    ],
  },
  "hard-tube-fittings/retaining-ring/hsf6": {
    title: "Racor HSF6 sin reborde para puertos M6×1 o 1/4-28 UNF",
    cardDescription: "Racor con anillo de compresión. El cuerpo es de PPS negro para M6×1 y de PPS negro o PEEK natural para 1/4-28 UNF. Los cuerpos de PPS y PEEK ilustrados miden 20 mm y 15,5 mm, respectivamente. El kit CL-1S incluye un casquillo de compresión de acero inoxidable y una arandela de sellado de PEEK. Los conjuntos estándar cubren diámetros exteriores de 1,6; 2,0; 2,5; 3,0 y 3,2 mm.",
    paragraphs: [
      "El HSF6 conecta tubos rígidos mediante un anillo de compresión en instrumentos analíticos y equipos automatizados de fluídica. Se ofrece en M6×1 y 1/4-28 UNF. Para elegir el racor, compruebe la rosca y la superficie de sellado del puerto.",
      "Los racores M6×1 tienen cuerpo de PPS negro. Las versiones 1/4-28 UNF se ofrecen en PPS negro o PEEK natural. Los cuerpos de PPS y PEEK que se muestran miden 20 mm y 15,5 mm de largo, respectivamente.",
      "Acople el HSF6 con el kit CL-1S, que contiene un casquillo de compresión de acero inoxidable y una arandela de sellado de PEEK. Los conjuntos estándar cubren diámetros exteriores de tubo de 1,6; 2,0; 2,5; 3,0 y 3,2 mm. Seleccione el racor por su rosca y gama de tamaños y el kit por el diámetro exterior efectivo del tubo.",
    ],
  },
  "hard-tube-fittings/retaining-ring/hfl6-u40": entry("Racor HFL6-U40 de PEEK con anillo de compresión y rosca 6-40 UNF para tubo de 1,6 mm de diámetro exterior", "Racor miniatura 6-40 UNF con cuerpo de PEEK natural de 4,2 mm de diámetro y 9 mm de longitud. Se monta con un kit miniatura con anillo de compresión y tubo rígido de 1,6 mm de diámetro exterior para formar un conjunto compacto."),
  "hard-tube-fittings/retaining-ring/cl-1": {
    title: "Kit CL-1 con anillo de compresión para tubos rígidos de instrumentos",
    cardDescription: "Cada kit combina un casquillo de compresión de acero inoxidable y una arandela de sellado de PEEK. El CL-1S se usa con HSF6 y cubre diámetros exteriores de 1,6; 2,0; 2,5; 3,0 y 3,2 mm. El miniatura CL-1X-16 se usa con HFL6-U40 y tubo de 1,6 mm de diámetro exterior.",
    paragraphs: [
      "La serie CL-1 ofrece kits con anillo de compresión para tubos rígidos en circuitos de instrumentos. Cada kit contiene un casquillo de compresión de acero inoxidable que sujeta el extremo del tubo y una arandela de sellado de PEEK que asienta en el puerto correspondiente.",
      "Los kits CL-1S se usan con racores HSF6 y admiten tubos de 1,6; 2,0; 2,5; 3,0 y 3,2 mm de diámetro exterior. El miniatura CL-1X-16 se usa con el racor HFL6-U40 de rosca 6-40 UNF para tubos de 1,6 mm de diámetro exterior.",
      "Confirme primero la serie del racor y elija el casquillo y la arandela según el diámetro exterior efectivo del tubo. Siga el procedimiento de montaje del kit y coloque el extremo del tubo a ras de la cara de la arandela de sellado.",
    ],
  },
  "hard-tube-fittings/high-pressure/pnc": {
    ...entry("Racor PNC monobloque de PEEK de alta presión para puertos cónicos 10-32 UNF", "Racor monobloque de alta presión de PEEK, con cabeza de 9,15 mm y longitud total de 20,8 mm. Conecta un tubo rígido de 1,6 mm de diámetro exterior a un puerto cónico 10-32 UNF compatible. La resistencia a la presión indicada es de 25 MPa."),
    cardTitle: "Racor HPLC PNC monobloque de PEEK para puertos cónicos 10-32 UNF",
  },
  "hard-tube-fittings/high-pressure/pnc6": {
    ...entry("Racor PNC6 de PEEK de alta presión y cabeza estrecha para tubo de 1,6 mm de diámetro exterior", "Racor monobloque de alta presión de PEEK, con cabeza estrecha de 7,33 mm y longitud total de 28,1 mm. Conecta un tubo rígido de 1,6 mm de diámetro exterior a un puerto cónico 10-32 UNF compatible. La cabeza estrecha reduce el espacio radial necesario. La resistencia a la presión indicada es de 25 MPa."),
    cardTitle: "Racor HPLC PNC6 de PEEK y cabeza estrecha para puertos cónicos 10-32 UNF",
  },
  "hard-tube-fittings/high-pressure/pnf": {
    ...entry("Kit PNF de racor y férula de acero inoxidable de alta presión, 10-32 UNF", "Kit de alta presión con racor de acero inoxidable y férula metálica separada. La cabeza mide 7,3 mm de diámetro y el cuerpo del racor tiene una longitud de 18,4 mm. Conecta un tubo rígido de 1,6 mm de diámetro exterior a un puerto cónico 10-32 UNF compatible. La resistencia a la presión indicada es de 25 MPa."),
    cardTitle: "Kit HPLC PNF de racor y férula de acero inoxidable para puertos cónicos 10-32 UNF",
  },
  "hard-tube-fittings/high-pressure/pu": {
    ...entry("Unión PU de alta presión con roscas hembra y paso de 0,8 mm", "Unión de alta presión de acero inoxidable con un cuerpo de 8 mm de ancho y un diámetro de paso de 0,8 mm. La versión de 21,8 mm une dos conexiones 10-32 UNF. La versión de 18,4 mm une una conexión 10-32 UNF a una 1/4-28 UNF. La resistencia a la presión indicada para ambas es de 25 MPa."),
    cardTitle: "Unión PU de alta presión con paso de 0,8 mm para instrumentos analíticos",
  },
  "hard-tube-fittings/high-pressure/put": {
    ...entry("Te PUT de alta presión con tres puertos 10-32 UNF y paso de 0,5 mm", "Te de alta presión de acero inoxidable con diámetro de cuerpo de 23,4 mm y diámetro de paso de 0,5 mm. Sus tres puertos hembra 10-32 UNF permiten dividir una línea en dos ramas o reunir el flujo de dos ramas. La resistencia a la presión indicada es de 25 MPa."),
    cardTitle: "Te PUT 10-32 UNF de alta presión con paso de 0,5 mm para instrumentos analíticos",
  },
  "hard-tube-fittings/plugs/hbl": {
    ...entry("Tapón roscado de puerto con cabeza moleteada", "Tapón de PVDF con cabeza moleteada de 9,4 mm para cerrar puertos de instrumentos sin usar. La versión M6×1 mide 16,8 mm de largo, y la 1/4-28 UNF mide 16,5 mm. Compruebe la rosca y la superficie de sellado del puerto."),
    cardTitle: "Tapón roscado HBL moleteado de PVDF para puertos M6×1 o 1/4-28 UNF",
  },
  "hard-tube-fittings/plugs/hbl6": {
    ...entry("Tapón roscado compacto para puertos", "Tapón compacto de PPS con diámetro exterior de 6,3 mm y longitud total de 21,5 mm. Se ofrece en M6×1 y 1/4-28 UNF. Su empuñadura estrecha se adapta a puertos con poco espacio radial. Compruebe la profundidad del puerto y el acceso para la herramienta."),
    cardTitle: "Tapón roscado HBL6 de PPS y cabeza estrecha para puertos M6×1 o 1/4-28 UNF",
  },
  "hard-tube-fittings/plugs/hbl6x": {
    ...entry("Tapón roscado de puerto tipo tornillo prisionero", "Tapón roscado ranurado de PVDF, tipo tornillo prisionero, de 6,5 mm de longitud total. Se ofrece en M6×1 y 1/4-28 UNF. El cuerpo corto se adapta a montajes con poco espacio axial. Compruebe la profundidad útil de la rosca y el acceso para una herramienta de punta plana."),
    cardTitle: "Tapón roscado HBL6X ranurado de PVDF para puertos M6×1 o 1/4-28 UNF",
  },
  "barbed-fittings/tee": entry("Racor en te de espiga", "Las tes BT tienen dos puertos alineados y un puerto de derivación perpendicular, de forma que la línea principal se mantiene recta. Elija una te de igual diámetro si los tres tubos tienen el mismo diámetro interior. Use una te reductora si la derivación o un puerto de la línea principal requiere otro diámetro interior. Las tes de igual diámetro admiten tubos de 1,6 a 12,7 mm de diámetro interior. En las reductoras, el diámetro interior del tubo va de 1,6 a 9,5 mm en la línea principal y de 1,6 a 6,4 mm en la derivación. Los cuerpos se ofrecen en PP o PA.", "Las tes BT añaden una derivación perpendicular a una línea principal recta. Las versiones de igual diámetro admiten tubos de 1,6 a 12,7 mm de diámetro interior en sus tres puertos. En las reductoras, la línea principal admite diámetros interiores de 1,6 a 9,5 mm y la derivación de 1,6 a 6,4 mm. Los cuerpos se ofrecen en PP o PA según el tamaño."),
  "barbed-fittings/elbow": entry("Codo de espiga", "Los codos BL permiten un giro de 90° a los tubos flexibles en esquinas de carcasas, junto a separadores o cerca de paredes. Elija un codo de igual diámetro para tubos con el mismo diámetro interior o un codo reductor si son diferentes. Los codos de igual diámetro admiten tubos de 1,6 a 12,7 mm de diámetro interior. Las combinaciones reductoras son 1,6 × 2,4 mm, 1,6 × 3,2 mm y 2,4 × 3,2 mm. Los cuerpos se ofrecen en PP o PA. Deje espacio en ambas direcciones para instalar y retirar los tubos.", "Los codos BL permiten un giro de 90° a los tubos flexibles. Las versiones de igual diámetro admiten tubos de 1,6 a 12,7 mm de diámetro interior. Las reductoras se ofrecen en 1,6 × 2,4 mm, 1,6 × 3,2 mm y 2,4 × 3,2 mm, con cuerpos de PP o PA según el tamaño."),
  "barbed-fittings/y": entry("Racor en Y de espiga", "Los racores BY tienen un puerto común y dos ramas en ángulo, de modo que pueden dividir un flujo o reunir dos. Elija un racor en Y de igual diámetro cuando los tres tubos tengan el mismo diámetro interior o uno reductor si la línea común es mayor y ambas ramas tienen el mismo diámetro interior menor. Las versiones de igual diámetro cubren de 1,6 a 12,7 mm de diámetro interior. Las reductoras conectan una línea común de 2,4 o 3,2 mm a dos ramas de 1,6 mm, o una línea común de 6,4 mm a dos ramas de 3,2 mm. Los cuerpos se ofrecen en PP o PA.", "Los racores BY dividen o combinan el flujo mediante dos ramas en ángulo. Las versiones de igual diámetro admiten tubos de 1,6 a 12,7 mm de diámetro interior en los tres puertos. Las reductoras cubren diámetros interiores de 2,4 a 6,4 mm en el puerto común, con tubos del mismo tamaño, de 1,6 o 3,2 mm, en ambas ramas. Los cuerpos se ofrecen en PP o PA según el tamaño."),
  "barbed-fittings/straight": entry("Unión recta de espiga", "Las uniones rectas BA prolongan una línea, sustituyen un tramo o conectan dos tamaños de tubo sin cambiar la dirección. Use una unión de igual diámetro si los tubos tienen el mismo diámetro interior o una reductora si son distintos. Las uniones de igual diámetro admiten tubos con diámetros interiores de 1,6 a 6,4 mm. En las reductoras, el extremo menor cubre de 1,6 a 6,4 mm y el mayor de 2,4 a 12,7 mm. Los cuerpos suelen ser de PP o PA, con PVDF disponible en ciertas medidas reductoras.", "Las uniones rectas BA prolongan una línea o conectan dos tamaños de tubo sin cambiar la dirección. Las versiones de igual diámetro admiten tubos de 1,6 a 6,4 mm de diámetro interior. En las reductoras, el extremo menor cubre de 1,6 a 6,4 mm y el mayor de 2,4 a 12,7 mm. Los cuerpos se ofrecen en PP o PA, y algunas medidas en PVDF."),
  "barbed-fittings/plugs": entry("Tapón de espiga para tubo flexible", "Los tapones BBL se insertan a presión en el extremo de un tubo flexible para cerrar una derivación libre o una línea en desuso temporal. Hay opciones de PP y PA para tubos de 1,6; 2,4 o 3,2 mm de diámetro interior.", "Los tapones BBL se insertan a presión en un tubo flexible para cerrar una derivación libre o un desagüe en desuso temporal. Hay opciones de PP y PA para tubos de 1,6; 2,4 o 3,2 mm de diámetro interior."),
  "barbed-fittings/tee/equal": entry("Racor en te de espiga de igual diámetro", "Los tres extremos admiten tubos del mismo diámetro interior para una derivación en te.", "Añade una derivación perpendicular con el mismo diámetro interior de tubo que la línea principal. Los tres puertos admiten tubos de 1,6; 2,4; 3,2; 4,0; 6,4; 9,5 o 12,7 mm de diámetro interior. Los cuerpos se ofrecen en PP o PA, y el tamaño de 12,7 mm en PP."),
  "barbed-fittings/tee/reducing": entry("Racor reductor en te de espiga", "Forma una derivación en te entre tubos de diferentes diámetros interiores. Compruebe el diámetro interior del tubo en cada puerto de la línea principal y en la derivación lateral.", "Cambia el diámetro interior del tubo en la derivación lateral o en un puerto de la línea principal. Los puertos de la línea principal admiten diámetros interiores de 1,6 a 9,5 mm y la derivación de 1,6 a 6,4 mm. Se ofrecen 11 combinaciones de tamaño en PP o PA."),
  "barbed-fittings/elbow/equal": entry("Codo de espiga de igual diámetro", "Ambos extremos admiten tubos del mismo diámetro interior para un giro en ángulo recto.", "Une dos tramos de tubo flexible del mismo diámetro interior a 90°. Ambos puertos admiten tubos de 1,6; 2,4; 3,2; 4,0; 6,4; 9,5 o 12,7 mm de diámetro interior. Los cuerpos se ofrecen en PP o PA, y el tamaño de 12,7 mm en PP."),
  "barbed-fittings/elbow/reducing": entry("Codo reductor de espiga", "Los extremos admiten tubos de distinto diámetro interior para cambiar de tamaño al girar en ángulo recto.", "Une tubos flexibles de distinto diámetro interior a 90°. Las tres combinaciones de tamaño, 1,6 × 2,4 mm, 1,6 × 3,2 mm y 2,4 × 3,2 mm, se ofrecen en PP y PA."),
  "barbed-fittings/y/equal": entry("Racor en Y de espiga de igual diámetro", "Los tres extremos admiten tubos del mismo diámetro interior en una conexión en Y.", "Conecta tres tubos del mismo diámetro interior para dividir o combinar el flujo mediante dos ramas en ángulo. Los diámetros interiores de 1,6; 2,4; 3,2; 4,0; 4,8; 6,4; 9,5 y 12,7 mm se ofrecen en PP o PA, con el tamaño de 12,7 mm en PP."),
  "barbed-fittings/y/reducing": entry("Racor reductor en Y de espiga", "Forma una conexión en Y para tubos de diferentes diámetros interiores. Compruebe el diámetro interior en el puerto común y en las dos ramas.", "Conecta una línea común a dos ramas con el mismo diámetro interior, menor que el de la línea común. Las opciones son una línea común de 2,4 o 3,2 mm con dos ramas de 1,6 mm, o una línea común de 6,4 mm con dos ramas de 3,2 mm. Los cuerpos se ofrecen en PP o PA."),
  "barbed-fittings/straight/equal": entry("Unión recta de espiga de igual diámetro", "Une en línea recta dos tramos de tubo flexible del mismo diámetro interior.", "Une en línea recta dos tramos de tubo flexible del mismo diámetro interior. Ambos extremos admiten tubos de 1,6; 2,4; 3,2; 4,0 o 6,4 mm de diámetro interior. Los cuerpos se ofrecen en PP o PA."),
  "barbed-fittings/straight/reducing": entry("Unión recta reductora de espiga", "Une en línea recta tubos de distintos diámetros interiores. Seleccione el racor según el diámetro interior efectivo de cada tubo.", "Une en línea recta tubos flexibles de distinto diámetro interior. El extremo menor admite diámetros interiores de 1,6 a 6,4 mm y el mayor de 2,4 a 12,7 mm. Hay 11 combinaciones de tamaño en PP o PA. La combinación de 1,6 × 2,4 mm también se ofrece en PVDF."),
  "thread-to-barbed-fittings/thread-seal": entry("Adaptador de rosca macho a espiga", "Los racores SA conectan en línea recta un puerto roscado a un tubo flexible. Confirme que el puerto sella en la rosca y seleccione el racor según dicha rosca y el diámetro interior del tubo.", "Los racores rectos SA conectan un puerto de rosca hembra a un tubo flexible y sellan entre las roscas acopladas. La versión 1/4-28 UNF admite tubos de 1,6 a 4,8 mm de diámetro interior. La versión 10-32 UNF admite tubos de 3,2 mm de diámetro interior y la de rosca cónica 3,4 admite tubos de 2,4 o 3,2 mm. Según el modelo, los cuerpos se ofrecen en PP o PA."),
  "thread-to-barbed-fittings/bottom-seal": entry("Racor de rosca a espiga para puertos de fondo plano", "Los racores SB y SBS se diseñaron para puertos de instrumentos que sellan contra un fondo plano. Compruebe el fondo del puerto, la rosca, la junta correspondiente y el diámetro interior del tubo.", "Los racores rectos SB y SBS conectan puertos roscados de fondo plano con tubos flexibles y sellan por compresión contra el fondo del puerto. Los SB estándar se ofrecen con rosca M5×0,8, M6×1 o 1/4-28 UNF para tubos de 1,6 a 4,0 mm de diámetro interior y con cuerpo de PP, PA o POM según el modelo. Los SBS cortos usan rosca M6×1 para tubos de 2,4 o 3,2 mm de diámetro interior y cuerpo de PP o PA."),
  "thread-to-barbed-fittings/elbow": entry("Codo de 90° de rosca a espiga", "Los codos SAL cambian la dirección de salida del tubo desde un puerto roscado. Seleccione el codo según la rosca del puerto, el diámetro interior del tubo y el espacio necesario para instalarlo.", "Los codos SAL guían el tubo flexible a 90° desde un puerto roscado y sellan entre las roscas acopladas. Las roscas macho 10-32 UNF y 1/4-28 UNF admiten tubos de 1,6 o 3,2 mm de diámetro interior, con cuerpo de PP o PA."),
  "thread-to-barbed-fittings/swivel": entry("Racor orientable de rosca a espiga", "Los racores SBR permiten ajustar la orientación de la salida del tubo durante el montaje. Compruebe el puerto correspondiente, el diámetro interior del tubo y el espacio necesario para el tubo después del apriete.", "Los racores rectos orientables SBR permiten ajustar la posición de la espiga durante el montaje. El extremo roscado sella contra el fondo del puerto. El cuerpo de PP tiene rosca macho 1/4-28 UNF y admite tubos de 1,6; 2,4 o 3,2 mm de diámetro interior."),
  "thread-to-barbed-fittings/female-thread": entry("Adaptador de rosca hembra a espiga", "Los racores SC conectan una conexión de rosca macho del equipo con un tubo flexible. Compruebe las especificaciones de acoplamiento en ambos extremos y el método de sellado en el lado roscado.", "Los racores SC adaptan racores de tubo rígido con rosca macho a tubos flexibles. La versión de rosca hembra 1/4-28 UNF admite tubos de 1,6; 2,4 o 3,2 mm de diámetro interior y la versión de rosca hembra M6×1, tubos de 1,6 o 3,2 mm. El cuerpo es de PP."),
  "female-thread-adapters/straight": entry("Unión recta con rosca hembra", "Une en línea recta dos líneas de fluido de un instrumento. Elija un modelo con rosca M6×1 en ambos puertos o 1/4-28 UNF en ambos, en función de los racores que acoplará.", "Las uniones U unen dos líneas de fluido en línea recta y tienen un paso de 2,0 mm. Elija rosca M6×1 en ambos puertos o 1/4-28 UNF en ambos. Las versiones M6×1 se ofrecen en PP natural o POM negro. La versión 1/4-28 UNF es de PP natural."),
  "female-thread-adapters/square": entry("Unión de cuerpo cuadrado con rosca hembra", "El cuerpo cuadrado se utiliza en conexiones rectas donde se debe comprobar el espacio de montaje. Ambos puertos son M6×1 y el diámetro de paso puede ser de 0,5; 1,0 o 1,5 mm.", "Las uniones US tienen un cuerpo cuadrado y unen dos líneas de fluido en línea recta. Ambos puertos tienen rosca hembra M6×1. Todos los diámetros de paso, 0,5; 1,0 y 1,5 mm, se ofrecen en PP natural o POM negro."),
  "female-thread-adapters/tee": entry("Racor en te con rosca hembra", "Use una te UT para añadir una derivación lateral a una línea principal recta y así dividir o combinar el flujo dentro del instrumento. Los tres puertos tienen rosca hembra 1/4-28 UNF.", "La te UT añade una derivación lateral a una línea principal recta para dividir o combinar el flujo. Sus tres puertos tienen rosca hembra 1/4-28 UNF. Los pasos de 1,5 y 2,0 mm se ofrecen en PP natural o PPS negro."),
  "female-thread-adapters/y": entry("Racor en Y con rosca hembra", "Use un racor UY para dividir o combinar el flujo mediante ramas en ángulo. Los tres puertos tienen rosca hembra 1/4-28 UNF. Seleccione el diámetro de paso y compruebe el tendido de las líneas adyacentes.", "Los racores UY dividen o combinan el flujo mediante dos ramas en ángulo. Los tres puertos tienen rosca hembra 1/4-28 UNF. El diámetro de paso puede ser de 1,0; 1,5 o 2,0 mm. El cuerpo es de PP natural."),
  "female-thread-adapters/bulkhead": pmu,
  "bulkhead-barbed-fittings/pmb": entry("Unión pasamuros de espiga", "La rosca central y la tuerca fijan el racor PMB al panel y sus espigas conectan los tubos a ambos lados. Compruebe el diámetro interior del tubo en cada lado, el orificio, el espesor máximo del panel y la tuerca correspondiente.", "El racor PMB conecta una línea de fluido a través de un panel y se fija con su rosca central y su tuerca. Compruebe el diámetro interior del tubo, el tamaño del orificio y el espesor máximo del panel para el modelo seleccionado."),
  "filters/inline-filter": entry("Filtro de líquido en línea para instrumentos", "Los filtros en línea F-PE utilizan un medio filtrante de HDPE en una carcasa de PP y admiten tubos de 3,2 mm de diámetro interior. Elija un grado de 40–60 μm u 80–100 μm en función del tamaño de partícula que deba retener y compruebe la pérdida de carga al caudal requerido.", "Los filtros F-PE utilizan un medio filtrante de HDPE en una carcasa de PP y admiten tubos de 3,2 mm de diámetro interior. Elija un grado de 40–60 μm u 80–100 μm según el tamaño de partícula que deba retener y la pérdida de carga permitida."),
  "filters/diaphragm-check-valve": checkValve,
};

const directDetails: Record<string, SpanishFittingCatalogueCopy> = {
  "fittings/female-thread-adapters/pmu-m12-u28-20-pp-n": entry(pmu.title, pmuCard),
  "fittings/check-valves/cv-be-32-pp-n": checkValve,
  "fittings/degassing-modules/ef-ag3-b": degasser,
};

const selectionPrefix = "fittings/selection";

export const spanishFittingCatalogueCopySegments = Object.keys(selectionCopy).map(key =>
  key ? [...selectionPrefix.split("/"), ...key.split("/")] : selectionPrefix.split("/"),
);

export function getSpanishFittingCatalogueCopy(segments: readonly string[]): SpanishFittingCatalogueCopy | undefined {
  const path = segments.join("/");
  if (path === selectionPrefix) return selectionCopy[""];
  if (path.startsWith(`${selectionPrefix}/`)) return selectionCopy[path.slice(selectionPrefix.length + 1)];
  return directDetails[path];
}
