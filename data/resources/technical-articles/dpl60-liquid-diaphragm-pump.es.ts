import type { Dpl60GuideCopy } from "./dpl60-liquid-diaphragm-pump.types";

export const dpl60ArticleEsCopy: Dpl60GuideCopy = {
  metadata: {
    title: "Cómo elegir una bomba de diafragma en miniatura para líquidos y por qué la DPL60 entrega menos de 600 mL/min bajo carga",
    seoTitle: "Selección de la DPL60 y caudal con y sin carga",
    seoDescription: "La DPL60 ofrece 600 mL/min sin carga y una presión nominal de 100 kPa. Estime el caudal a 40 kPa, compruebe el margen y elija la altura de aspiración, los materiales en contacto con el líquido y el motor."
  },
  coverAlt: "Bombas de diafragma en miniatura para líquidos FOREACH DPL60 con motor con y sin escobillas, de 600 mL/min sin carga",
  introduction: "Una estación de lavado debe suministrar 100 mL de solución de limpieza en 10 segundos. Para ello necesita un caudal medio de 600 mL/min, justo el caudal sin carga que figura en la ficha técnica de la DPL60. ¿Podrá completar el lavado en 10 segundos una vez conectados el filtro, el tubo y la boquilla?",
  summary: "Los 600 mL/min de la DPL60 corresponden al caudal sin carga. Para comprobar si la bomba puede completar el ciclo de lavado a tiempo, consulte el caudal a la presión requerida y mida el volumen suministrado en cada ciclo con el circuito real. La presión nominal de 100 kPa y el caudal sin carga corresponden a condiciones de funcionamiento distintas.",
  sections: [
    {
      anchor: "section-1",
      title: "¿Cuándo conviene una bomba de diafragma en miniatura para líquidos de 600 mL/min?",
      tocLabel: "Aplicaciones de la DPL60",
      blocks: [
        {
          type: "paragraph",
          text: "La FOREACH DPL60 es una opción para el lavado, el enjuague de conductos, la recirculación, el trasvase de grandes volúmenes y la evacuación de residuos líquidos. En estas aplicaciones, lo primero es determinar cuánto líquido se puede renovar en el tiempo disponible. Si además se exige precisión en cada dosis, compruebe por separado el volumen dosificado y su repetibilidad."
        },
        {
          type: "paragraph",
          text: "El fluido especificado es agua purificada a una temperatura de +5 °C a +80 °C. La DPL60 admite alimentación de 12 V o 24 V de CC y se ofrece con motor con o sin escobillas. Las dos combinaciones estándar de materiales en contacto con el líquido son EP/PS y FF/PS."
        },
        {
          type: "links",
          items: [
            {
              prefix: "Si el circuito solo requiere unos 300 mL/min, consulte la ",
              label: "guía de selección de la bomba de diafragma para líquidos DPL30",
              href: "/resources/technical-articles/dpl30-liquid-diaphragm-pump-selection-guide/",
              suffix: " para comparar ambas bombas en las mismas condiciones."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-2",
      previousAnchor: "section-4",
      title: "¿Qué indican el caudal sin carga, la presión nominal y la altura de aspiración de la DPL60?",
      tocLabel: "Tres datos clave",
      blocks: [
        {
          type: "table",
          headers: [
            "Parámetro de la DPL60",
            "Definición",
            "Qué indica",
            "Qué conviene comprobar"
          ],
          rows: [
            [
              "Caudal sin carga de 600 mL/min",
              "Caudal con una diferencia de presión casi nula entre la entrada y la salida",
              "Capacidad de bombeo con poca resistencia al paso del líquido",
              "Caudal a la presión requerida con el circuito conectado"
            ],
            [
              "Presión nominal de 100 kPa",
              "Presión nominal de trabajo indicada en la ficha técnica",
              "La presión de trabajo para la que está diseñada la bomba",
              "El caudal a esa presión según la curva"
            ],
            [
              "Altura de aspiración de 3 mH₂O",
              "Desnivel vertical que la bomba puede salvar en las condiciones especificadas",
              "Capacidad para aspirar líquido en el arranque",
              "Si la bomba vuelve a cebarse con el nivel mínimo de líquido y con la longitud y el diámetro interior reales del tubo"
            ]
          ]
        },
        {
          type: "paragraph",
          text: "Evalúe cada dato por separado. Aunque la bomba consiga aspirar el líquido, compruebe que llegue suficiente solución de limpieza a la salida en el tiempo previsto tras recorrer todo el circuito."
        }
      ]
    },
    {
      anchor: "section-3",
      title: "¿Por qué la DPL60 entrega menos de 600 mL/min en un circuito de lavado?",
      tocLabel: "Caudal y punto de trabajo",
      blocks: [
        {
          type: "paragraph",
          text: "Los tubos, las válvulas, los racores, los filtros y las boquillas oponen resistencia al paso del líquido. Al aumentar el caudal, suele aumentar la pérdida de carga en estos componentes. El caudal de la DPL60 disminuye al subir la presión de impulsión o aumentar el vacío en la aspiración. El punto de trabajo se alcanza cuando, a una misma presión, el caudal de la bomba coincide con el que admite el circuito."
        },
        {
          type: "figure",
          src: "/images/resources/technical-articles/dpl60-liquid-diaphragm-pump/dpl60-operating-point-es.svg",
          width: 840,
          height: 554,
          alt: "Curva de caudal y presión de la DPL60. Con una presión diferencial casi nula, el caudal es de 600 mL/min. Las curvas de la bomba y del circuito de ejemplo se cruzan a una presión de impulsión de 40 kPa y un caudal de unos 480 mL/min.",
          caption: "La línea continua representa la curva de la DPL60 y la discontinua, la de un circuito de lavado hipotético. Su intersección indica el punto de trabajo del ejemplo. El punto real depende del fluido, de las tuberías y del nivel de líquido."
        },
        {
          type: "paragraph",
          text: "Tomemos un circuito de lavado con un filtro, un tubo de 1,2 m de longitud y 3,2 mm de diámetro interior y una boquilla. Supongamos que la presión de entrada es cercana a la atmosférica y la presión manométrica de salida se mantiene en 40 kPa. Según la curva de la ficha técnica, el caudal es de unos 480 mL/min, aproximadamente una quinta parte menos que sin carga."
        },
        {
          type: "notice",
          label: "¿Cuánta agua llega a la salida en 10 segundos?",
          text: "Con un caudal estable de 480 mL/min, la bomba suministra unos 80 mL en 10 segundos. Para suministrar 100 mL necesita unos 12,5 segundos, sin contar el arranque ni la purga de aire. Si el ciclo debe completarse en 10 segundos, reduzca la pérdida de carga o elija una bomba que entregue más caudal a la presión requerida."
        },
        {
          type: "links",
          items: [
            {
              prefix: "Contraste la lectura con la ",
              label: "curva de caudal y presión de la página 5 de la ficha técnica de la DPL60 en inglés",
              href: "/downloads/resources/datasheets/en/Pumps/PS-150B-2607-00001_A00_en_DPL60%20Diaphragm%20Pump%20Specification%20Sheet.pdf#page=5",
              suffix: ". La curva ofrece una estimación. Base las pruebas de aceptación en las mediciones reales.",
              hrefLang: "en"
            }
          ]
        }
      ]
    },
    {
      anchor: "section-5",
      title: "¿Cómo se interpreta la curva de la DPL60 y se calcula el margen de caudal?",
      tocLabel: "Lectura de la curva",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Calcule el caudal objetivo a partir del volumen por ciclo y del tiempo disponible. Para ese caudal, sume las pérdidas de carga del filtro, los tubos, los racores, las válvulas y la boquilla. Tenga en cuenta el desnivel y la presión necesaria a la salida. Si dispone de un prototipo, mida la presión a la entrada y a la salida de la bomba.",
            "El eje horizontal muestra el vacío en la aspiración a la izquierda y la presión positiva de impulsión a la derecha. El eje vertical indica el caudal. Si la presión de entrada es cercana a la atmosférica, suba desde el valor de la presión de impulsión hasta la curva de la bomba y lea el caudal a la izquierda. Si el vacío en la aspiración es considerable, la presión en la boquilla por sí sola no permite determinar el punto de trabajo.",
            "Compare el caudal estimado con el objetivo. Si necesita 470 mL/min y la curva indica unos 480 mL/min a 40 kPa, el margen es de apenas 10 mL/min. Repita la prueba con un elemento filtrante usado para comprobar si se sigue alcanzando el caudal objetivo."
          ]
        },
        {
          type: "subheading",
          title: "¿Qué factores pueden agotar el margen de caudal?"
        },
        {
          type: "list",
          items: [
            "El elemento filtrante se obstruye gradualmente y aumenta la pérdida de carga en el filtro.",
            "El líquido es más viscoso que el agua, contiene partículas o tiende a formar depósitos.",
            "El nivel del depósito baja y la bomba debe aspirar el líquido desde mayor profundidad.",
            "Al abrir o cerrar ramales en paralelo o modificar su resistencia, cambia el reparto del caudal entre las boquillas.",
            "Los tubos largos y estrechos con numerosas curvas, racores y válvulas aumentan la resistencia."
          ]
        },
        {
          type: "paragraph",
          text: "El margen depende de la aplicación y de los requisitos de diseño. Por ejemplo, si un proyecto exige un margen del 20 % al 30 % sobre un objetivo de 470 mL/min, compruebe que la bomba pueda suministrar entre 564 y 611 mL/min a la presión requerida. Estos porcentajes son solo un ejemplo. Repita el cálculo con el nivel mínimo de líquido y la máxima pérdida de carga admisible en el filtro. A continuación, pruebe la bomba instalada."
        }
      ]
    },
    {
      anchor: "self-priming",
      title: "¿Cómo se verifica la altura de aspiración de 3 mH₂O de la DPL60?",
      tocLabel: "Cebado y rearranque",
      blocks: [
        {
          type: "paragraph",
          text: "La altura de aspiración indica el desnivel que puede salvar la bomba cuando el líquido está por debajo de ella en las condiciones especificadas. El valor de 3 mH₂O se expresa en metros de columna de agua. Mida la distancia vertical entre el nivel mínimo del líquido y la entrada de la bomba y anote por separado la longitud total del tubo de aspiración."
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Baje el nivel del depósito hasta el mínimo permitido. Anote el desnivel entre la superficie del líquido y la entrada de la bomba.",
            "Mida la longitud y el diámetro interior del tubo de aspiración. En general, la resistencia aumenta cuanto más largo y estrecho es el tubo.",
            "Compruebe el ajuste del tubo en los racores y las espigas. Una pequeña entrada de aire puede impedir que se genere suficiente vacío.",
            "Ensaye por separado los arranques que correspondan a la aplicación. Mida el tiempo hasta que el caudal se estabilice en el primer cebado en seco, al arrancar con el tubo lleno y al volver a arrancar tras una parada prolongada en la que se haya vaciado el tubo.",
            "Repita la prueba con el fluido real. Los gases disueltos o arrastrados, la volatilidad y la formación de burbujas pueden alterar el cebado respecto al agua purificada."
          ]
        },
        {
          type: "links",
          items: [
            {
              prefix: "Si la bomba funciona con el circuito lleno pero no vuelve a cebarse después de una parada, consulte la ",
              label: "guía de cebado de bombas de diafragma en miniatura para líquidos",
              href: "/resources/technical-articles/self-priming-miniature-liquid-diaphragm-pump-selection/",
              suffix: " para revisar paso a paso el lado de aspiración."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-6",
      title: "¿Qué materiales en contacto con el líquido convienen para la DPL60? EPDM, PTFE y FFKM",
      tocLabel: "Materiales en contacto",
      blocks: [
        {
          type: "paragraph",
          text: "El cabezal, el diafragma y las válvulas de la bomba están en contacto con el líquido. Las dos configuraciones estándar llevan un cabezal de PPS. Los materiales del diafragma y de las válvulas varían según el modelo, como muestra la tabla de selección de la página 6 de la ficha técnica."
        },
        {
          type: "table",
          headers: [
            "Código de materiales",
            "Diafragma, válvulas y cabezal",
            "Cuándo considerar esta opción"
          ],
          rows: [
            [
              "EP/PS",
              "Diafragma de EPDM, válvulas de EPDM y cabezal de PPS",
              "Primera opción para evaluar con agua purificada. Compruebe la compatibilidad también con otros líquidos de uso habitual."
            ],
            [
              "FF/PS",
              "Diafragma de PTFE, válvulas de FFKM y cabezal de PPS",
              "Para aplicaciones que exigen mayor resistencia química. Compruebe cada componente en contacto con el líquido."
            ]
          ]
        },
        {
          type: "subheading",
          title: "¿Qué datos se necesitan para evaluar un reactivo o una solución de limpieza?"
        },
        {
          type: "links",
          items: [
            {
              prefix: "Indique el líquido, su composición, concentración, temperatura de trabajo, viscosidad, presencia de partículas y tiempo de contacto continuo. Incluya el agente de limpieza, la temperatura y la frecuencia de limpieza. Utilice la ",
              label: "herramienta de compatibilidad de materiales",
              href: "/resources/material-compatibility/",
              suffix: " para una primera selección. La inmersión prolongada, el aumento de temperatura y los cambios de concentración pueden alterar las prestaciones de los materiales. Pruebe todo el circuito con el fluido real, incluidos los tubos, racores y juntas."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-7",
      title: "¿Qué motor conviene para la DPL60, con o sin escobillas?",
      tocLabel: "Opciones de motor",
      blocks: [
        {
          type: "paragraph",
          text: "Determine primero las horas de funcionamiento al día y el número de arranques y paradas. Compruebe si el controlador requiere regulación de velocidad o una señal de retorno de velocidad. Compare la vida útil en las mismas condiciones."
        },
        {
          type: "table",
          headers: [
            "Característica",
            "Con escobillas",
            "Sin escobillas"
          ],
          rows: [
            [
              "Vida útil especificada",
              "3 000 h",
              "10 000 h"
            ],
            [
              "Condiciones de ensayo",
              "Funcionamiento continuo a tensión nominal",
              "Funcionamiento continuo a tensión nominal"
            ],
            [
              "Uso habitual",
              "Equipos de coste ajustado con tiempo de funcionamiento limitado y control simple de marcha y paro",
              "Instrumentos con largas jornadas de funcionamiento, requisitos de vida útil exigentes o control en lazo cerrado"
            ],
            [
              "Control y realimentación",
              "Alimentación y control de marcha y paro",
              "Según la configuración, regulación de velocidad por PWM, control del sentido de giro mediante DIR y señal de retorno de velocidad FG"
            ],
            [
              "Peso",
              "Aprox. 170 g",
              "Aprox. 195 g"
            ]
          ]
        },
        {
          type: "links",
          items: [
            {
              prefix: "Si necesita regular la velocidad o recibir una señal de retorno, compruebe la asignación de señales del cableado elegido. Consulte la ",
              label: "comparación de bombas de diafragma sin escobillas de 2 y 5 hilos",
              href: "/resources/technical-articles/brushless-diaphragm-pump-2-wire-vs-5-wire/",
              suffix: "."
            }
          ]
        },
        {
          type: "paragraph",
          text: "La contrapresión, las fluctuaciones de la alimentación, la temperatura ambiente, la frecuencia de arranques y paradas, la disipación de calor y el estado del fluido influyen en la vida útil. Si los arranques son frecuentes o la temperatura es alta, haga ensayos de duración con el ciclo de trabajo real. Las horas de funcionamiento continuo por sí solas no permiten predecir cuántos años durará la bomba en el instrumento."
        }
      ]
    },
    {
      anchor: "section-8",
      title: "¿Cómo se interpreta el código de la DPL60? Ejemplo con la DPL60-24DB-EP/PS",
      tocLabel: "Códigos y versiones",
      blocks: [
        {
          type: "paragraph",
          text: "El código DPL60-24DB-EP/PS se desglosa como DPL60-24-D-2-B-C-EP/PS. Esta versión lleva un motor de CC con escobillas de 24 V, 2 hilos, conexiones de espiga hacia arriba, diafragma de EPDM, válvulas de EPDM y cabezal de PPS. La referencia estándar omite los códigos predeterminados 2 y C."
        },
        {
          type: "notice",
          label: "Formato completo del código de modelo",
          text: "DPL60-24-D-2-B-C-EP/PS-X"
        },
        {
          type: "table",
          headers: [
            "Campo",
            "Código",
            "Significado"
          ],
          rows: [
            [
              "Serie",
              "DPL60",
              "Bomba de diafragma para líquidos de 600 mL/min"
            ],
            [
              "Tensión de alimentación",
              "24 / 12",
              "24 V CC o 12 V CC"
            ],
            [
              "Motor",
              "D / B / C / BP",
              "D indica CC con escobillas, B CC sin escobillas, C rotor sin núcleo de hierro y BP CC sin escobillas con control PWM externo"
            ],
            [
              "Cableado",
              "2 / 3 / 5",
              "2, 3 o 5 hilos. Se omite el código de la opción predeterminada de 2 hilos."
            ],
            [
              "Tipo de conexión",
              "B / S",
              "B indica conexiones de espiga y S conexiones roscadas"
            ],
            [
              "Orientación de las conexiones",
              "3 / 6 / 9 / C",
              "3 a la derecha, 6 hacia abajo, 9 a la izquierda y C hacia arriba. Se omite la orientación predeterminada hacia arriba."
            ],
            [
              "Materiales en contacto con el líquido",
              "EP/PS o FF/PS",
              "Materiales del diafragma, las válvulas y el cabezal, en ese orden. Véanse las combinaciones de materiales anteriores."
            ],
            [
              "Opción personalizada",
              "X",
              "Código personalizado que se omite en las configuraciones estándar"
            ]
          ]
        },
        {
          type: "links",
          items: [
            {
              prefix: "En el código de la ",
              label: "bomba de diafragma para líquidos DPL60-DB con motor con escobillas",
              href: "/products/pumps/miniature-diaphragm-pumps/dpl60-db/",
              suffix: ", D identifica el motor con escobillas y B las conexiones de espiga."
            },
            {
              prefix: "En el código de la ",
              label: "bomba de diafragma para líquidos DPL60-BB con motor sin escobillas",
              href: "/products/pumps/miniature-diaphragm-pumps/dpl60-bb/",
              suffix: ", la primera B identifica el motor sin escobillas y la segunda B las conexiones de espiga. La tabla de códigos recoge las opciones disponibles. Consulte la tabla de selección para conocer las combinaciones estándar."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-9",
      title: "¿Cómo elegir una bomba para un circuito de lavado de 600 mL/min?",
      tocLabel: "Selección del modelo",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Defina el volumen por lavado y el tiempo disponible. La estación del ejemplo requiere 100 mL en 10 segundos, lo que equivale a un caudal medio de 600 mL/min en el circuito instalado.",
            "Calcule las pérdidas de carga en el filtro, los tubos, los racores, las válvulas, los estrechamientos y las boquillas al caudal objetivo. Tenga en cuenta el desnivel del líquido y la presión necesaria a la salida.",
            "Compruebe el caudal y el margen en la curva de la ficha técnica. Si el circuito solo entrega unos 480 mL/min a 40 kPa, el ciclo durará más de lo previsto. Modifique el circuito o elija otra bomba.",
            "Compruebe el tipo de líquido, su composición, concentración, temperatura, viscosidad, presencia de partículas y tiempo de contacto continuo. Incluya las condiciones de limpieza al evaluar los materiales.",
            "Anote el nivel mínimo del líquido, la longitud y el diámetro interior del tubo de aspiración, la estanqueidad de los racores y las condiciones del primer arranque. Verifique que la bomba vuelva a cebarse si el tubo se vacía durante una parada.",
            "Una vez que el punto de trabajo cumpla los requisitos, elija la tensión, el motor y los materiales en contacto con el líquido. Si el equipo suministra 24 V, basta con controlar la marcha y el paro de un motor con escobillas y la combinación EP/PS ha superado las pruebas de compatibilidad con el fluido, considere la DPL60-24DB-EP/PS. Revise el plano, la orientación de las conexiones, el mazo de cables y el espacio de mantenimiento.",
            "Instale una bomba de muestra en el circuito real. Mida el volumen por ciclo, el tiempo de cebado, el ruido y el incremento de temperatura. Compruebe la estabilidad en funcionamiento continuo y con arranques y paradas repetidos."
          ]
        }
      ]
    },
    {
      anchor: "section-10",
      title: "¿Cómo se comprueba el caudal de lavado tras la instalación?",
      tocLabel: "Pruebas en el equipo",
      blocks: [
        {
          type: "paragraph",
          text: "Ejecute el programa de lavado real. Empiece a cronometrar al dar la orden de arranque y recoja el líquido a la salida durante un ciclo completo. Mida varios ciclos consecutivos. Repita la prueba con el nivel mínimo de líquido, con el filtro próximo a su límite de sustitución y tras una parada prolongada. Si hay varias agujas de lavado, recoja el líquido de cada ramal por separado. Un volumen total adecuado puede ocultar un caudal insuficiente en un ramal."
        },
        {
          type: "paragraph",
          text: "Si la estación debe entregar 100 mL en 10 segundos, compruebe el volumen recogido en esos 10 segundos. Si el caudal estabilizado es suficiente pero falta líquido en el primer ciclo, mida por separado los tiempos de arranque, cebado y purga de aire."
        }
      ]
    },
    {
      anchor: "section-11",
      title: "¿Dónde consultar los planos y los datos de selección de la DPL60?",
      tocLabel: "Planos y datos",
      blocks: [
        {
          type: "links",
          items: [
            {
              prefix: "La ",
              label: "página de la bomba de diafragma para líquidos DPL60",
              href: "/products/pumps/miniature-diaphragm-pumps/dpl60-liquid-diaphragm-pump/",
              suffix: " incluye las especificaciones completas, los planos de dimensiones y los archivos de descarga. Compruebe la longitud total, los orificios de montaje y el recorrido de los tubos para la versión de motor elegida."
            },
            {
              prefix: "Para comparar otros caudales y presiones nominales, consulte la ",
              label: "gama de bombas de diafragma en miniatura",
              href: "/products/pumps/miniature-diaphragm-pumps/",
              suffix: "."
            }
          ]
        }
      ]
    }
  ],
  models: "Ver los 8 modelos estándar de la DPL60 y sus códigos de producto",
  modelHeaders: [
    "Modelo estándar",
    "Código de producto"
  ],
  swipe: "Deslice para ver la tabla completa",
  faq: {
    title: "Preguntas frecuentes sobre la selección de la DPL60",
    items: [
      {
        question: "¿La DPL60 suministrará 600 mL/min en mi equipo?",
        answer: "Los 600 mL/min corresponden al caudal sin carga. Una vez conectados el filtro, las válvulas, los tubos y la boquilla, consulte la curva con las presiones de entrada y salida de la bomba. Para verificar el caudal real, recoja el líquido al final del circuito durante un ciclo completo."
      },
      {
        question: "¿Puede la DPL60 suministrar 600 mL/min a 100 kPa?",
        answer: "No dimensione la bomba contando con 600 mL/min a esa presión. La presión nominal es de 100 kPa. La curva de presión positiva indica unos 420 mL/min a 100 kPa. Mida el caudal real en su circuito."
      },
      {
        question: "¿Una altura de aspiración de 3 mH₂O garantiza el cebado desde 3 m por debajo de la bomba?",
        answer: "El valor de 3 mH₂O solo es válido en las condiciones especificadas. Los tubos de aspiración largos y estrechos, las entradas de aire en los racores y el vaciado del tubo por retorno del líquido pueden retrasar o impedir el cebado. Pruebe por separado el primer cebado y el rearranque con el nivel mínimo de líquido."
      },
      {
        question: "¿Qué debo revisar primero si el caudal de lavado disminuye poco a poco?",
        answer: "Revise la ventilación del depósito y compruebe si entra aire por los racores de aspiración. Después mida la pérdida de carga en el filtro. Si el caudal total es normal pero algunas agujas de lavado suministran poco líquido, revise la longitud de los tubos de cada ramal, los posibles dobleces y las obstrucciones en las boquillas."
      },
      {
        question: "¿Puede la DPL60 bombear reactivos o soluciones de limpieza?",
        answer: "El fluido especificado es agua purificada. Antes de utilizar un reactivo o una solución de limpieza, compruebe la compatibilidad del cabezal, el diafragma, las válvulas y los demás componentes en contacto con el líquido según su composición, concentración, temperatura y tiempo de contacto. Pruebe un prototipo con el fluido real. No basta con comprobar el diafragma."
      }
    ]
  }
};
