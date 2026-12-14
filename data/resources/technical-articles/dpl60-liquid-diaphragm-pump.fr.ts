import type { Dpl60GuideCopy } from "./dpl60-liquid-diaphragm-pump.types";

export const dpl60ArticleFrCopy: Dpl60GuideCopy = {
  metadata: {
    title: "Choisir une pompe à membrane miniature pour liquides. Pourquoi le débit de la DPL60 passe-t-il sous 600 mL/min en charge ?",
    seoTitle: "Choisir la DPL60 selon le débit à vide et en charge",
    seoDescription: "La DPL60 débite 600 mL/min à vide. Sa pression nominale est de 100 kPa. Estimez le débit à 40 kPa, vérifiez la marge et choisissez la hauteur d’aspiration, les matériaux en contact avec le liquide et le moteur."
  },
  coverAlt: "Pompes à membrane miniatures pour liquides FOREACH DPL60 à moteur avec ou sans balais, débit à vide de 600 mL/min",
  introduction: "Un poste de lavage doit distribuer 100 mL de solution de nettoyage en 10 secondes. Il faut donc un débit moyen de 600 mL/min, soit exactement le débit à vide indiqué sur la fiche technique de la DPL60. Le lavage prendra-t-il toujours 10 secondes une fois le filtre, le tuyau et la buse raccordés ?",
  summary: "Les 600 mL/min annoncés pour la DPL60 correspondent à son débit à vide. Pour vérifier si la pompe respecte la durée du cycle de lavage, relevez le débit à la pression requise et mesurez le volume délivré par cycle sur le circuit réel. La pression nominale de 100 kPa et le débit à vide se rapportent à deux conditions de fonctionnement distinctes.",
  sections: [
    {
      anchor: "section-1",
      title: "Quand envisager une pompe à membrane miniature pour liquides de 600 mL/min ?",
      tocLabel: "Applications de la DPL60",
      blocks: [
        {
          type: "paragraph",
          text: "La FOREACH DPL60 peut convenir au lavage, au rinçage des conduites, à la recirculation, au transfert de grands volumes de liquide et à l’évacuation des effluents. Pour ces applications, il faut d’abord déterminer le volume de liquide que l’on peut renouveler dans le temps imparti. Si le dosage doit aussi être précis, contrôlez séparément le volume par dose et sa répétabilité."
        },
        {
          type: "paragraph",
          text: "Le fluide spécifié est de l’eau purifiée à une température comprise entre +5 °C et +80 °C. La DPL60 existe en 12 V ou 24 V CC, avec moteur à balais ou sans balais. Deux combinaisons standard de matériaux en contact avec le liquide sont proposées, EP/PS et FF/PS."
        },
        {
          type: "links",
          items: [
            {
              prefix: "Si le circuit ne requiert qu’environ 300 mL/min, consultez le ",
              label: "guide de sélection de la pompe à membrane pour liquides DPL30",
              href: "/resources/technical-articles/dpl30-liquid-diaphragm-pump-selection-guide/",
              suffix: " pour comparer les deux pompes dans les mêmes conditions."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-2",
      previousAnchor: "section-4",
      title: "Que signifient le débit à vide, la pression nominale et la hauteur d’aspiration de la DPL60 ?",
      tocLabel: "Trois caractéristiques clés",
      blocks: [
        {
          type: "table",
          headers: [
            "Caractéristique de la DPL60",
            "Définition",
            "Ce qu’elle indique",
            "Point à vérifier"
          ],
          rows: [
            [
              "Débit à vide de 600 mL/min",
              "Débit lorsque la différence de pression entre l’entrée et la sortie de la pompe est presque nulle",
              "Capacité de transfert lorsque le circuit oppose peu de résistance",
              "Débit à la pression requise une fois le circuit raccordé"
            ],
            [
              "Pression nominale de 100 kPa",
              "Pression nominale de service indiquée sur la fiche technique",
              "Pression de service pour laquelle la pompe est conçue",
              "Débit à cette pression, à relever sur la courbe"
            ],
            [
              "Hauteur d’aspiration de 3 mH₂O",
              "Dénivelé que la pompe peut franchir dans les conditions spécifiées",
              "Capacité à aspirer le liquide au démarrage",
              "Réamorçage au niveau minimal de liquide avec la longueur et le diamètre intérieur réels du tuyau"
            ]
          ]
        },
        {
          type: "paragraph",
          text: "Examinez chaque caractéristique séparément. Même si la pompe parvient à aspirer le liquide, vérifiez qu’un volume suffisant de solution de nettoyage arrive à la sortie dans le temps imparti après avoir parcouru tout le circuit."
        }
      ]
    },
    {
      anchor: "section-3",
      title: "Pourquoi le débit de la DPL60 passe-t-il sous 600 mL/min dans un circuit de lavage ?",
      tocLabel: "Débit et point de fonctionnement",
      blocks: [
        {
          type: "paragraph",
          text: "Les tuyaux, vannes, raccords, filtres et buses freinent l’écoulement. La perte de charge dans ces composants augmente généralement avec le débit. Le débit de la DPL60 diminue lorsque la pression de refoulement ou la dépression à l’aspiration augmente. Le point de fonctionnement correspond à la pression pour laquelle le débit fourni par la pompe est égal à celui que laisse passer le circuit."
        },
        {
          type: "figure",
          src: "/images/resources/technical-articles/dpl60-liquid-diaphragm-pump/dpl60-operating-point-fr.svg",
          width: 840,
          height: 554,
          alt: "Courbe débit-pression de la DPL60. Le débit atteint 600 mL/min lorsque la pression différentielle est presque nulle. Les courbes de la pompe et du circuit pris en exemple se croisent à une pression de refoulement de 40 kPa pour un débit d’environ 480 mL/min.",
          caption: "Le trait plein représente la courbe de la DPL60 et les pointillés celle d’un circuit de lavage hypothétique. Leur intersection indique le point de fonctionnement de cet exemple. Le point réel dépend du fluide, de la tuyauterie et du niveau de liquide."
        },
        {
          type: "paragraph",
          text: "Prenons un circuit de lavage équipé d’un filtre, d’un tuyau de 1,2 m de long et de 3,2 mm de diamètre intérieur et d’une buse. Supposons que la pression à l’entrée soit proche de la pression atmosphérique et que la pression relative à la sortie reste stable à 40 kPa. La courbe de la fiche technique indique environ 480 mL/min, soit près d’un cinquième de moins que le débit à vide."
        },
        {
          type: "notice",
          label: "Quel volume d’eau arrive à la sortie en 10 secondes ?",
          text: "À un débit stabilisé de 480 mL/min, la pompe délivre environ 80 mL en 10 secondes. Il lui faut environ 12,5 secondes pour délivrer 100 mL, sans compter le démarrage et la purge d’air. Si le cycle doit se terminer en 10 secondes, réduisez les pertes de charge ou choisissez une pompe qui fournit un débit supérieur à la pression requise."
        },
        {
          type: "links",
          items: [
            {
              prefix: "Vérifiez la valeur lue sur la ",
              label: "courbe débit-pression en page 5 de la fiche technique de la DPL60 en anglais",
              href: "/downloads/resources/datasheets/en/Pumps/PS-150B-2607-00001_A00_en_DPL60%20Diaphragm%20Pump%20Specification%20Sheet.pdf#page=5",
              suffix: ". La courbe donne une estimation. Pour les essais de réception, retenez les valeurs mesurées.",
              hrefLang: "en"
            }
          ]
        }
      ]
    },
    {
      anchor: "section-5",
      title: "Comment lire la courbe de la DPL60 et prévoir une marge de débit ?",
      tocLabel: "Lecture de la courbe",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Calculez le débit cible à partir du volume par cycle et du temps disponible. À ce débit, additionnez les pertes de charge dans le filtre, les tuyaux, les raccords, les vannes et la buse. Tenez compte du dénivelé et de la pression requise en sortie. Si vous disposez d’un prototype, mesurez la pression à l’entrée et à la sortie de la pompe.",
            "L’axe horizontal indique la dépression à l’aspiration à gauche et la pression positive au refoulement à droite. L’axe vertical indique le débit. Si la pression à l’entrée est proche de la pression atmosphérique, partez de la pression de refoulement, remontez jusqu’à la courbe de la pompe, puis lisez le débit sur l’axe de gauche. En cas de dépression importante à l’aspiration, la pression à la buse seule ne suffit pas à déterminer le point de fonctionnement.",
            "Comparez le débit estimé au débit cible. Si vous avez besoin de 470 mL/min et que la courbe indique environ 480 mL/min à 40 kPa, la marge n’est que de 10 mL/min environ. Refaites l’essai avec un élément filtrant déjà utilisé pour vérifier que le débit cible est toujours atteint."
          ]
        },
        {
          type: "subheading",
          title: "Qu’est-ce qui peut épuiser la marge de débit ?"
        },
        {
          type: "list",
          items: [
            "L’élément filtrant se colmate progressivement, ce qui augmente la perte de charge du filtre.",
            "Le liquide est plus visqueux que l’eau, contient des particules ou tend à former des dépôts.",
            "Le niveau du réservoir baisse et la hauteur d’aspiration augmente.",
            "L’ouverture ou la fermeture de branches en parallèle et les variations de leur résistance modifient la répartition du débit entre les buses.",
            "Les tuyaux longs et étroits comportant de nombreux coudes, raccords et vannes augmentent la résistance du circuit."
          ]
        },
        {
          type: "paragraph",
          text: "La marge dépend de l’application et des exigences de conception. Par exemple, si le projet prévoit une marge de 20 % à 30 % au-dessus d’un débit cible de 470 mL/min, vérifiez que la pompe peut fournir de 564 à 611 mL/min à la pression requise. Ces pourcentages sont donnés à titre d’exemple. Refaites le calcul avec le niveau de liquide minimal et la perte de charge maximale admissible du filtre, puis testez la pompe sur l’installation."
        }
      ]
    },
    {
      anchor: "self-priming",
      title: "Comment vérifier la hauteur d’aspiration de 3 mH₂O de la DPL60 ?",
      tocLabel: "Amorçage et redémarrage",
      blocks: [
        {
          type: "paragraph",
          text: "La hauteur d’aspiration indique jusqu’à quel dénivelé la pompe peut aspirer un liquide situé en contrebas dans les conditions spécifiées. La valeur de 3 mH₂O est exprimée en mètres de colonne d’eau. Mesurez la distance verticale entre le niveau minimal de liquide et l’entrée de la pompe. Relevez séparément la longueur totale de la conduite d’aspiration."
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Abaissez le niveau du réservoir jusqu’au minimum autorisé. Relevez le dénivelé entre la surface du liquide et l’entrée de la pompe.",
            "Mesurez la longueur et le diamètre intérieur de la conduite d’aspiration. La résistance augmente généralement avec la longueur de la conduite et la diminution du diamètre intérieur.",
            "Vérifiez que le tuyau s’ajuste bien aux raccords, notamment aux embouts cannelés. Même une faible prise d’air peut empêcher la pompe de créer une dépression suffisante.",
            "Testez séparément les conditions de démarrage rencontrées en service. Chronométrez le délai de stabilisation du débit lors du premier amorçage à sec, d’un démarrage avec la conduite pleine et d’un redémarrage après un arrêt prolongé pendant lequel la conduite s’est vidée.",
            "Refaites l’essai avec le fluide réel. La présence de gaz dissous ou entraînés, la volatilité du liquide et la formation de bulles peuvent modifier l’amorçage par rapport à l’eau purifiée."
          ]
        },
        {
          type: "links",
          items: [
            {
              prefix: "Si la pompe fonctionne une fois remplie mais ne se réamorce pas après un arrêt, suivez le ",
              label: "guide d’amorçage des pompes à membrane miniatures pour liquides",
              href: "/resources/technical-articles/self-priming-miniature-liquid-diaphragm-pump-selection/",
              suffix: " pour contrôler pas à pas le côté aspiration."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-6",
      title: "DPL60 – Quels matériaux en contact avec le liquide choisir parmi l’EPDM, le PTFE et le FFKM ?",
      tocLabel: "Matériaux en contact",
      blocks: [
        {
          type: "paragraph",
          text: "La tête de pompe, la membrane et les clapets sont en contact avec le liquide. Les deux configurations standard comportent une tête de pompe en PPS. Les matériaux de la membrane et des clapets varient selon le modèle, comme indiqué dans le tableau de sélection en page 6 de la fiche technique."
        },
        {
          type: "table",
          headers: [
            "Code matériaux",
            "Membrane, clapets et tête de pompe",
            "Dans quel cas envisager cette option ?"
          ],
          rows: [
            [
              "EP/PS",
              "Membrane en EPDM, clapets en EPDM, tête en PPS",
              "Première option à étudier pour l’eau purifiée. Vérifiez la compatibilité même pour les autres liquides courants."
            ],
            [
              "FF/PS",
              "Membrane en PTFE, clapets en FFKM, tête en PPS",
              "Pour les applications exigeant une résistance chimique supérieure. Vérifiez chaque composant en contact avec le liquide."
            ]
          ]
        },
        {
          type: "subheading",
          title: "Quelles informations réunir pour évaluer un réactif ou une solution de nettoyage ?"
        },
        {
          type: "links",
          items: [
            {
              prefix: "Précisez la nature du fluide, sa composition, sa concentration, sa température de service, sa viscosité, la présence de particules et la durée de contact continu. Indiquez aussi le produit utilisé pour le nettoyage, ainsi que la température et la fréquence de nettoyage. Utilisez l’",
              label: "outil de compatibilité des matériaux",
              href: "/resources/material-compatibility/",
              suffix: " pour une première sélection. Une immersion prolongée, une hausse de température ou une variation de concentration peuvent modifier le comportement des matériaux. Testez tout le circuit avec le fluide réel, y compris les tuyaux, les raccords et les joints."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-7",
      title: "Quelle version de la DPL60 choisir, à balais ou sans balais ?",
      tocLabel: "Choix du moteur",
      blocks: [
        {
          type: "paragraph",
          text: "Déterminez d’abord la durée de fonctionnement quotidienne et le nombre de démarrages et d’arrêts. Vérifiez si le contrôleur doit régler la vitesse ou recevoir un signal de retour de vitesse. Comparez les durées de vie dans les mêmes conditions."
        },
        {
          type: "table",
          headers: [
            "Caractéristique",
            "Version à balais",
            "Version sans balais"
          ],
          rows: [
            [
              "Durée de vie indiquée",
              "3 000 h",
              "10 000 h"
            ],
            [
              "Conditions d’essai",
              "Fonctionnement continu à la tension nominale",
              "Fonctionnement continu à la tension nominale"
            ],
            [
              "Usage courant",
              "Appareils à coût maîtrisé fonctionnant sur de courtes durées avec une simple commande marche/arrêt",
              "Instruments fonctionnant sur de longues durées, exigeant une durée de vie élevée ou une régulation en boucle fermée"
            ],
            [
              "Commande et retour d’information",
              "Alimentation et commande marche/arrêt",
              "Selon la configuration, réglage de vitesse par PWM, commande du sens de rotation par DIR et retour de vitesse par FG"
            ],
            [
              "Poids",
              "Environ 170 g",
              "Environ 195 g"
            ]
          ]
        },
        {
          type: "links",
          items: [
            {
              prefix: "Pour le réglage ou le retour de vitesse, vérifiez l’affectation des signaux sur le câblage retenu. Consultez le ",
              label: "comparatif des pompes à membrane sans balais à 2 et 5 fils",
              href: "/resources/technical-articles/brushless-diaphragm-pump-2-wire-vs-5-wire/",
              suffix: "."
            }
          ]
        },
        {
          type: "paragraph",
          text: "La contre-pression, les variations de l’alimentation, la température ambiante, la fréquence des cycles, la dissipation de chaleur et l’état du fluide influent sur la durée de vie. En cas de démarrages fréquents ou de température élevée, réalisez des essais d’endurance selon le cycle réel. Les heures de fonctionnement continu ne suffisent pas à prévoir le nombre d’années de service dans l’instrument."
        }
      ]
    },
    {
      anchor: "section-8",
      title: "Comment lire la référence d’une DPL60 ? Exemple de la DPL60-24DB-EP/PS",
      tocLabel: "Références et options",
      blocks: [
        {
          type: "paragraph",
          text: "La référence DPL60-24DB-EP/PS se décompose en DPL60-24-D-2-B-C-EP/PS. Cette version comporte un moteur CC à balais de 24 V, 2 fils, des embouts cannelés orientés vers le haut, une membrane en EPDM, des clapets en EPDM et une tête en PPS. Les codes par défaut 2 et C sont omis dans la référence standard."
        },
        {
          type: "notice",
          label: "Format complet de la référence",
          text: "DPL60-24-D-2-B-C-EP/PS-X"
        },
        {
          type: "table",
          headers: [
            "Champ",
            "Code",
            "Signification"
          ],
          rows: [
            [
              "Série",
              "DPL60",
              "Pompe à membrane pour liquides de 600 mL/min"
            ],
            [
              "Tension d’alimentation",
              "24 / 12",
              "24 V CC ou 12 V CC"
            ],
            [
              "Moteur",
              "D / B / C / BP",
              "D pour un moteur CC à balais, B pour un moteur CC sans balais, C pour un moteur à rotor sans fer et BP pour un moteur CC sans balais à commande PWM externe"
            ],
            [
              "Câblage",
              "2 / 3 / 5",
              "2, 3 ou 5 fils. Le code de la version par défaut à 2 fils est omis."
            ],
            [
              "Type de raccordement",
              "B / S",
              "B pour des embouts cannelés, S pour des orifices filetés"
            ],
            [
              "Orientation des raccords",
              "3 / 6 / 9 / C",
              "3 à droite, 6 vers le bas, 9 à gauche et C vers le haut. L’orientation par défaut vers le haut est omise."
            ],
            [
              "Matériaux en contact avec le liquide",
              "EP/PS ou FF/PS",
              "Matériaux de la membrane, des clapets et de la tête de pompe, dans cet ordre. Voir les combinaisons ci-dessus."
            ],
            [
              "Option spéciale",
              "X",
              "Code personnalisé, omis pour les configurations standard"
            ]
          ]
        },
        {
          type: "links",
          items: [
            {
              prefix: "Dans la référence de la ",
              label: "pompe à membrane pour liquides DPL60-DB à moteur à balais",
              href: "/products/pumps/miniature-diaphragm-pumps/dpl60-db/",
              suffix: ", D désigne le moteur à balais et B les embouts cannelés."
            },
            {
              prefix: "Dans la référence de la ",
              label: "pompe à membrane pour liquides DPL60-BB à moteur sans balais",
              href: "/products/pumps/miniature-diaphragm-pumps/dpl60-bb/",
              suffix: ", le premier B désigne le moteur sans balais et le second B les embouts cannelés. Le tableau des codes recense les options disponibles. Consultez le tableau de sélection pour connaître les combinaisons standard."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-9",
      title: "Comment choisir une pompe pour un circuit de lavage de 600 mL/min ?",
      tocLabel: "Sélection du modèle",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Définissez le volume par lavage et le temps imparti. Dans notre exemple, le poste doit fournir 100 mL en 10 secondes, soit un débit moyen de 600 mL/min sur le circuit installé.",
            "Au débit cible, calculez les pertes de charge dans le filtre, les tuyaux, les raccords, les vannes, les étranglements et les buses. Tenez compte du dénivelé entre les niveaux de liquide et de la pression requise en sortie.",
            "Vérifiez le débit et la marge sur la courbe de la fiche technique. Si le circuit ne fournit qu’environ 480 mL/min à 40 kPa, il ne peut pas respecter la durée de cycle prévue. Modifiez le circuit ou choisissez une autre pompe.",
            "Vérifiez la nature du fluide, sa composition, sa concentration, sa température, sa viscosité, la présence de particules et la durée de contact continu. Tenez compte des conditions de nettoyage pour évaluer les matériaux.",
            "Relevez le niveau de liquide minimal, la longueur et le diamètre intérieur de la conduite d’aspiration, l’étanchéité des raccords et les conditions du premier démarrage. Vérifiez que la pompe se réamorce si la conduite se vide pendant l’arrêt.",
            "Une fois le point de fonctionnement validé, choisissez la tension, le moteur et les matériaux en contact avec le liquide. Envisagez la DPL60-24DB-EP/PS si l’appareil fournit une alimentation de 24 V, si une simple commande marche/arrêt d’un moteur à balais suffit et si la combinaison EP/PS a passé les essais de compatibilité avec le fluide. Vérifiez le plan, l’orientation des raccords, le faisceau de câbles et l’espace nécessaire à la maintenance.",
            "Installez une pompe d’essai dans le circuit réel. Mesurez le volume par cycle, le temps d’amorçage, le bruit et l’échauffement. Contrôlez la stabilité en fonctionnement continu et lors de démarrages et d’arrêts répétés."
          ]
        }
      ]
    },
    {
      anchor: "section-10",
      title: "Comment vérifier le débit de lavage après installation ?",
      tocLabel: "Essais sur l’appareil",
      blocks: [
        {
          type: "paragraph",
          text: "Lancez le programme de lavage réel. Déclenchez le chronomètre dès la commande de démarrage et recueillez le liquide en sortie pendant un cycle complet. Mesurez plusieurs cycles consécutifs. Répétez l’essai au niveau minimal de liquide, avec un filtre proche du seuil de remplacement et après un arrêt prolongé. Si le circuit dessert plusieurs aiguilles de lavage, recueillez le liquide de chaque branche séparément. Un volume total suffisant peut masquer un débit trop faible dans une branche."
        },
        {
          type: "paragraph",
          text: "Si le poste doit délivrer 100 mL en 10 secondes, vérifiez le volume recueilli pendant ces 10 secondes. Si le débit stabilisé est suffisant mais que le volume du premier cycle est trop faible, chronométrez séparément le démarrage, l’amorçage et la purge d’air."
        }
      ]
    },
    {
      anchor: "section-11",
      title: "Où trouver les plans et les données de sélection de la DPL60 ?",
      tocLabel: "Plans et données",
      blocks: [
        {
          type: "links",
          items: [
            {
              prefix: "La ",
              label: "page produit de la pompe à membrane pour liquides DPL60",
              href: "/products/pumps/miniature-diaphragm-pumps/dpl60-liquid-diaphragm-pump/",
              suffix: " regroupe les caractéristiques complètes, les plans d’encombrement et les documents à télécharger. Vérifiez la longueur hors tout, les trous de fixation et le cheminement des tuyaux pour la version de moteur choisie."
            },
            {
              prefix: "Pour comparer d’autres débits et pressions nominales, consultez la ",
              label: "gamme de pompes à membrane miniatures",
              href: "/products/pumps/miniature-diaphragm-pumps/",
              suffix: "."
            }
          ]
        }
      ]
    }
  ],
  models: "Voir les 8 modèles standard de la DPL60 et leurs codes produit",
  modelHeaders: [
    "Modèle standard",
    "Code produit"
  ],
  swipe: "Balayez pour voir tout le tableau",
  faq: {
    title: "Questions fréquentes sur le choix de la DPL60",
    items: [
      {
        question: "La DPL60 fournira-t-elle 600 mL/min dans mon installation ?",
        answer: "Les 600 mL/min correspondent au débit à vide. Une fois le filtre, les vannes, les tuyaux et la buse raccordés, consultez la courbe à partir des pressions à l’entrée et à la sortie de la pompe. Recueillez le liquide en bout de ligne pendant un cycle complet pour vérifier le débit réel."
      },
      {
        question: "La DPL60 peut-elle fournir 600 mL/min à 100 kPa ?",
        answer: "Ne retenez pas un débit de 600 mL/min pour le dimensionnement à cette pression. La pression nominale est de 100 kPa. La partie de la courbe correspondant aux pressions positives indique environ 420 mL/min à 100 kPa. Mesurez le débit réel sur votre circuit."
      },
      {
        question: "Une hauteur d’aspiration de 3 mH₂O garantit-elle l’amorçage avec un niveau de liquide à 3 m sous la pompe ?",
        answer: "La valeur de 3 mH₂O s’applique dans les conditions spécifiées. Une conduite d’aspiration longue et étroite, des prises d’air aux raccords ou la vidange de la conduite par retour du liquide peuvent ralentir ou empêcher l’amorçage. Testez séparément le premier amorçage et le redémarrage au niveau minimal de liquide."
      },
      {
        question: "Que vérifier en premier si le débit de lavage diminue progressivement ?",
        answer: "Vérifiez l’évent du réservoir et recherchez les prises d’air aux raccords d’aspiration. Mesurez ensuite la perte de charge du filtre. Si le débit total est normal mais que certaines aiguilles de lavage débitent trop peu, vérifiez la longueur des tuyaux de chaque branche et recherchez d’éventuels pincements ou des buses obstruées."
      },
      {
        question: "La DPL60 peut-elle pomper des réactifs ou des solutions de nettoyage ?",
        answer: "Le fluide spécifié est l’eau purifiée. Avant d’utiliser un réactif ou une solution de nettoyage, vérifiez la compatibilité de la tête de pompe, de la membrane, des clapets et de toutes les autres pièces en contact avec le liquide en fonction de sa composition, de sa concentration, de sa température et de la durée de contact. Testez un prototype avec le fluide réel. La seule vérification de la membrane ne suffit pas."
      }
    ]
  }
};
