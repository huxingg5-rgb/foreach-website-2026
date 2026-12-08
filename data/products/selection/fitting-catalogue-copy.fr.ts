type FrenchFittingCatalogueCopy = {
  title: string;
  paragraphs: string[];
  cardTitle?: string;
  cardDescription?: string;
};

const entry = (title: string, paragraph: string, cardDescription?: string): FrenchFittingCatalogueCopy => ({
  title,
  paragraphs: [paragraph],
  cardDescription,
});

const pmuCard = "Un écrou fixe le raccord passe-cloison PMU au panneau et permet de relier les lignes fluidiques de part et d’autre. Les deux orifices ont un filetage femelle 1/4-28 UNF et un diamètre de passage de 2,0 mm. Le filetage de montage est M12×1,5 et l’épaisseur maximale du panneau est de 12,5 mm. Le corps est en PP naturel.";

const pmu = entry(
  "Raccord droit passe-cloison à filetage femelle",
  "Le raccord PMU se fixe au panneau par un filetage mâle M12×1,5 et un écrou. Les deux orifices fluidiques ont un filetage femelle 1/4-28 UNF et un diamètre de passage de 2,0 mm. Vérifiez la découpe et l’épaisseur du panneau sur le plan avant le montage.",
  pmuCard,
);

const checkValve = entry(
  "Clapet anti-retour à membrane et embouts cannelés",
  "Le clapet anti-retour CV-BE comporte un corps en PP et une membrane en EPDM. Ses deux extrémités conviennent aux tubes de 3,2 mm de diamètre intérieur. Montez-le dans le sens d’écoulement indiqué sur le corps et vérifiez la pression d’ouverture, le débit direct et l’étanchéité en sens inverse.",
  "Le CV-BE empêche le reflux dans les conduites. Il comporte un corps en PP et une membrane en EPDM. Les deux embouts cannelés conviennent aux tubes de 3,2 mm de diamètre intérieur. Vérifiez la pression d’ouverture, le débit direct et l’étanchéité en sens inverse dans les conditions réelles.",
);

const degasser = entry(
  "Module de dégazage à membrane de fibres creuses pour imprimantes jet d’encre",
  "L’EF-AG3-B extrait les gaz dissous de l’encre dans la ligne d’alimentation grâce à des membranes à fibres creuses. Les deux orifices de liquide et l’orifice de vide ont un filetage femelle 1/8 NPT.",
);

const selectionCopy: Record<string, FrenchFittingCatalogueCopy> = {
  "": {
    title: "Raccords microfluidiques et accessoires pour circuits fluidiques",
    paragraphs: [
      "Identifiez d’abord les éléments à raccorder à chaque extrémité et le cheminement de la ligne. Pour prolonger, dévier ou ramifier des tubes souples, choisissez la forme du raccord et adaptez chaque extrémité au diamètre intérieur du tube. Pour un tube rigide, vérifiez le diamètre extérieur et la surface d’étanchéité de l’orifice. Pour raccorder un tube souple à un orifice fileté de pompe ou de vanne, confirmez le filetage et la zone d’étanchéité, puis adaptez l’embout cannelé au diamètre intérieur du tube. Pour traverser un boîtier ou une cloison, choisissez le raccord selon la découpe et l’épaisseur du panneau et les dimensions des tubes de chaque côté.",
      "Si les flacons de réactifs, les réservoirs de liquide de lavage ou les récipients de déchets sont souvent remplacés, choisissez un raccord démontable selon son verrouillage et la nécessité d’interrompre le débit lors de la déconnexion. Utilisez un filtre en ligne pour retenir les particules, un clapet anti-retour pour limiter le reflux ou un dégazeur à membrane pour extraire les gaz dissous et réduire les bulles formées lorsqu’ils se dégagent du liquide.",
    ],
  },
  "hard-tube-fittings": {
    title: "Raccords pour tubes rigides des systèmes microfluidiques",
    paragraphs: [
      "Les raccords FOREACH relient les [tubes rigides](/fr/products/tubing/) aux orifices des instruments d’analyse, de diagnostic in vitro et d’automatisation de laboratoire. Choisissez un raccord à collet pour orifice à fond plat, un raccord à férule sans collet, un raccord à bague de compression ou un raccord haute pression. Utilisez un bouchon fileté pour fermer un orifice inutilisé. Avant de choisir la rondelle, la férule ou le kit à bague de compression, vérifiez le filetage, la géométrie d’étanchéité et le diamètre extérieur du tube.",
      "Selon le modèle, les diamètres extérieurs courants sont de 1,6, 2,0, 2,5, 3,0 et 3,2 mm. Les filetages M6×1 et 1/4-28 UNF sont courants pour les orifices à fond plat. La gamme haute pression comprend des raccords pour tubes de diamètre extérieur 1,6 mm et orifices coniques 10-32 UNF, ainsi que des unions et des tés à filetage femelle. Vérifiez la tenue en pression du modèle et de l’assemblage choisis.",
    ],
  },
  "barbed-fittings": entry(
    "Raccords à embout cannelé pour tubes souples",
    "Les raccords à embout cannelé relient des tubes souples. Utilisez un raccord droit pour garder la direction, un coude à 90° pour tourner, un té pour ajouter une dérivation latérale, un raccord en Y pour séparer ou réunir deux lignes en angle, ou un bouchon cannelé pour fermer une extrémité ouverte. Choisissez selon le diamètre intérieur du tube. Les raccords droits, coudes, tés et raccords en Y couvrent ensemble des diamètres intérieurs de 1,6 à 12,7 mm. Les corps sont généralement en PP ou PA. Certains raccords droits réducteurs sont disponibles en PVDF.",
  ),
  "thread-to-barbed-fittings": {
    title: "Raccords filetés à embout cannelé pour tubes souples",
    paragraphs: [
      "Pour relier un orifice fileté de pompe, de vanne ou de collecteur à un tube souple, identifiez d’abord la zone d’étanchéité. Les raccords droits SA et les coudes SAL à 90° assurent l’étanchéité au niveau des filetages assemblés. Les SB, SBS et SBR assurent l’étanchéité en appui sur le fond plat de l’orifice. Utilisez un raccord droit s’il y a de la place devant l’orifice, un coude à 90° si le tube doit sortir de côté ou un SBR si l’orientation du tube doit être réglée au montage. Choisissez un adaptateur SC à filetage femelle et embout cannelé si le raccord complémentaire possède un filetage mâle.",
      "Selon le modèle, les filetages comprennent M5×0,8, M6×1, 1/4-28 UNF, 10-32 UNF et un filetage conique spécifique. Les embouts cannelés conviennent aux tubes de diamètre intérieur de 1,6 à 4,8 mm. Selon le modèle, le corps est en PP, en PA ou en POM.",
    ],
  },
  "luer-fittings": {
    title: "Raccords Luer Lock pour circuits fluidiques d’instruments",
    paragraphs: [
      "Associez un Luer mâle monobloc LP à un Luer femelle LS pour relier en ligne deux tronçons de tube souple. Si le tube est déjà fixé, choisissez un Luer mâle LPR dont la bague de verrouillage se serre indépendamment. Pour un montage sur panneau, associez un Luer femelle PMLS à un Luer mâle muni d’une bague de verrouillage tournante ou fixe. Fermez un orifice Luer femelle LS inutilisé avec un bouchon Luer mâle LPBL.",
      "Choisissez chaque côté séparément pour un diamètre intérieur de tube de 1,6, 2,4 ou 3,2 mm. Le Luer femelle PMLS pour panneau a un filetage de montage 1/4-28 UNF et convient aux panneaux d’épaisseur maximale de 3,5 mm. Selon le modèle, les corps sont en PP ou PA. Les raccords mâles sont disponibles en naturel, blanc, noir, rouge, vert, bleu, orange et jaune.",
    ],
  },
  "quick-connect-fittings": {
    title: "Raccords rapides pour circuits fluidiques d’instruments",
    paragraphs: [
      "Utilisez ces raccords sur les flacons de réactifs, les réservoirs de liquide de lavage, les récipients de déchets et les modules fluidiques démontables. Pendant l’entretien, séparez les deux parties en laissant le tube ou l’orifice de l’équipement relié à sa partie du raccord.",
      "Les embouts cannelés conviennent aux tubes de diamètre intérieur de 1,6, 3,2, 4,8, 6,4, 7,9, 9,5, 12,7 ou 19,0 mm. Les terminaisons mâles NPT existent en 1/8-27 NPT, 1/4-18 NPT, 3/8-18 NPT et 1/2-14 NPT.",
      "Les Q20 et Q40 sont disponibles en POM blanc avec joints toriques en NBR, ou en PP ivoire avec joints toriques en EPDM. Les Q60 ont un corps en PP gris et des joints toriques en EPDM.",
      "Choisissez un embout cannelé pour un tube souple ou une terminaison NPT adaptée à l’orifice fileté de l’équipement. Choisissez un corps droit, coudé ou passe-cloison selon le cheminement et le point de fixation, puis associez des parties mâle et femelle compatibles de la même série. Utilisez une partie munie d’un clapet d’arrêt du côté où le débit doit s’interrompre à la déconnexion. Pour fermer les deux côtés, choisissez une partie mâle et une partie femelle munies chacune d’un clapet d’arrêt.",
    ],
  },
  "female-thread-adapters": {
    title: "Raccords à filetage femelle pour circuits fluidiques d’instruments",
    paragraphs: [
      "Pour prolonger une ligne sans changer de direction, choisissez un raccord droit standard U ou un raccord droit à corps carré US. Utilisez un té UT pour ajouter une dérivation latérale à la ligne principale ou un raccord UY pour séparer ou réunir le débit par deux branches inclinées. Choisissez un raccord passe-cloison PMU pour fixer une liaison droite sur un panneau.",
      "Tous les orifices fluidiques d’un même modèle ont le même filetage femelle, M6×1 ou 1/4-28 UNF. Le diamètre de passage est de 0,5, 1,0, 1,5 ou 2,0 mm selon la forme. Selon le modèle, le corps est en PP naturel, en POM noir ou en PPS noir. Le PMU possède deux orifices femelles 1/4-28 UNF et un diamètre de passage de 2,0 mm. Son filetage de montage M12×1,5 et son écrou permettent de le fixer à un panneau d’épaisseur maximale de 12,5 mm.",
    ],
  },
  "bulkhead-barbed-fittings": {
    title: "Raccords passe-cloison à embouts cannelés",
    paragraphs: [
      "L’épaulement du corps et l’écrou du raccord PMB le fixent au boîtier ou à la cloison de l’instrument, formant une liaison droite entre les tubes de chaque côté. Les tubes d’alimentation, de lavage et d’évacuation peuvent être montés et déposés séparément de part et d’autre du panneau.",
      "Les deux extrémités conviennent à des tubes de même diamètre intérieur, au choix 1,6, 2,4 ou 3,2 mm. Le corps est disponible en PP naturel ou en PA blanc. Le filetage central de montage est 1/4-28 UNF et l’épaisseur maximale du panneau est de 3,5 mm. Consultez le plan pour la taille et la forme de la découpe. Prévoyez l’espace nécessaire pour serrer l’écrou et installer les tubes.",
    ],
  },
  "filters": {
    title: "Filtres en ligne et clapets anti-retour pour instruments",
    paragraphs: [
      "Utilisez un filtre en ligne F-PE pour retenir les particules dans une ligne d’alimentation et vérifiez la perte de charge au débit voulu. Si une différence de niveau peut provoquer un reflux dans une dérivation après l’arrêt de la pompe, installez un clapet anti-retour à membrane CV-BE dans le sens indiqué. Vérifiez que la différence de pression au démarrage permet l’ouverture du clapet et que celui-ci est étanche en sens inverse après l’arrêt.",
      "Les deux types de produits conviennent à des tubes de diamètre intérieur de 3,2 mm. Les filtres F-PE utilisent un média filtrant en PEHD dans un corps en PP et sont disponibles avec des seuils de filtration de 40–60 μm ou 80–100 μm. Les clapets CV-BE ont un corps en PP et une membrane en EPDM.",
    ],
  },
  "degassing-modules": {
    title: degasser.title,
    paragraphs: [
      "Installez l’EF-AG3-B en ligne sur l’alimentation en encre d’un système jet d’encre industriel. L’encre circule à l’extérieur des fibres creuses en PMP. Les gaz dissous traversent leur paroi et sont extraits par un orifice de vide séparé, ce qui réduit les bulles formées lorsque les gaz se dégagent de l’encre.",
      "L’entrée et la sortie de liquide, ainsi que l’orifice de vide, ont un filetage femelle 1/8 NPT. La pression relative maximale côté liquide est de 200 kPa. Vérifiez les performances de dégazage et la perte de charge côté liquide au débit et à la température réels de l’encre et à la pression absolue côté vide. Confirmez la compatibilité de l’encre et du fluide de nettoyage avec les matériaux en contact avec le liquide.",
    ],
  },
  "hard-tube-fittings/flat-bottom": entry("Raccords pour extrémités de tubes à collet", "Reliez un tube à collet préformé à un orifice fileté à fond plat. Vérifiez le diamètre extérieur du tube, le filetage de l’orifice et la rondelle d’appui du raccord standard ou compact."),
  "hard-tube-fittings/ferrule": entry("Raccords à férule pour tubes rigides sans collet", "Une férule adaptée serre le tube et assure l’étanchéité sans préformer de collet. Vérifiez le diamètre extérieur du tube, le filetage de l’orifice, la férule et l’espace nécessaire pour la clé."),
  "hard-tube-fittings/retaining-ring": entry("Raccords et kits à bague de compression pour tubes rigides", "Raccordez un tube rigide préparé avec un kit à bague de compression adapté. Vérifiez le filetage de l’orifice et le diamètre extérieur du tube avant de choisir le raccord et le kit."),
  "hard-tube-fittings/high-pressure": entry("Raccords haute pression pour instruments d’analyse", "Les PNC et PNC6 sont des raccords monoblocs en PEEK. Le PNF est un ensemble de raccord et de férule en acier inoxydable. Des modèles conviennent aux tubes de diamètre extérieur 1,6 mm et aux orifices coniques 10-32 UNF. Les unions PU et les tés PUT permettent des liaisons en ligne et des dérivations. Vérifiez la pression admissible, le diamètre de passage et la géométrie de l’orifice pour le modèle choisi."),
  "hard-tube-fittings/plugs": entry("Bouchons filetés M6×1 et 1/4-28 UNF pour orifices fluidiques d’instruments", "Les HBL, HBL6 et HBL6X ferment les orifices inutilisés filetés en M6×1 ou 1/4-28 UNF. Le HBL moleté en PVDF a une tête de 9,4 mm et mesure 16,8 mm de long en M6×1 ou 16,5 mm en 1/4-28 UNF. Le HBL6 fin en PPS a un diamètre extérieur de 6,3 mm et une longueur de 21,5 mm. Le HBL6X fendu en PVDF mesure 6,5 mm de long."),
  "hard-tube-fittings/flat-bottom/hf": {
    title: "Raccord standard HF en PEEK, PVDF ou PPS pour tube à collet",
    cardDescription: "Raccord standard pour tube à collet, en PEEK, PVDF ou PPS. La tête mesure 8,2 mm et la longueur totale est de 20,5 mm. Les versions M6×1 et 1/4-28 UNF conviennent aux tubes de diamètre extérieur de 1,6, 2,0, 2,5, 3,0 ou 3,2 mm. Le raccord s’associe à une rondelle d’appui et à un tube rigide pour former un ensemble à collet.",
    paragraphs: [
      "La série HF est un raccord standard pour tubes à collet avec une tête à moletage droit de 8,2 mm de diamètre et une longueur totale de 20,5 mm. Elle relie les tubes rigides aux pompes, vannes et modules fluidiques des instruments d’analyse et équipements automatisés de manipulation des fluides. L’orifice doit avoir un filetage compatible et une surface d’étanchéité à fond plat.",
      "Les corps sont disponibles en PEEK, PVDF ou PPS avec filetage M6×1 ou 1/4-28 UNF. La série couvre des diamètres extérieurs de tube de 1,6, 2,0, 2,5, 3,0 et 3,2 mm. Le raccord peut être commandé seul ou avec une rondelle d’appui adaptée en acier inoxydable, PEEK ou PTFE. La disponibilité de la rondelle dépend du filetage et du diamètre extérieur réel du tube.",
      "Le raccord, la rondelle d’appui adaptée et le tube rigide préformé à collet composent l’ensemble. Au serrage, la rondelle soutient le collet du tube pendant sa mise en appui sur la surface d’étanchéité de l’orifice.",
    ],
  },
  "hard-tube-fittings/flat-bottom/hfl": {
    title: "Raccords HFL en PVDF pour tubes à collet et orifices à fond plat",
    cardDescription: "Raccord court en PVDF à tête de 10 mm et longueur totale de 16,5 mm. Les versions M6×1 et 1/4-28 UNF conviennent aux tubes de diamètre extérieur de 1,6, 2,0, 2,5, 3,0 ou 3,2 mm. Le corps court s’adapte aux ensembles à collet dont l’espace axial est limité.",
    paragraphs: [
      "La série HFL est un raccord court pour tubes à collet. Elle a une tête moletée de 10 mm et une longueur totale de 16,5 mm. Son corps court convient aux raccordements de tubes rigides avec un espace axial limité dans les instruments d’analyse et les équipements automatisés de manipulation des fluides. L’orifice doit avoir un filetage adapté et une surface d’étanchéité à fond plat.",
      "Le corps est en PVDF, en version M6×1 ou 1/4-28 UNF. Choisissez le raccord selon le diamètre extérieur réel du tube, soit 1,6, 2,0, 2,5, 3,0 ou 3,2 mm. Le raccord peut être commandé seul ou avec une rondelle d’appui adaptée en acier inoxydable, PEEK ou PTFE, selon le filetage et la taille du tube.",
      "Le raccord s’associe à la rondelle d’appui correspondante et au tube rigide préformé à collet pour former un ensemble à collet avec raccord court.",
    ],
  },
  "hard-tube-fittings/flat-bottom/hf6": {
    title: "Raccords HF6 compacts pour tubes à collet et orifices rapprochés",
    cardDescription: "Raccord compact pour tube à collet en PEEK, PVDF ou PPS, avec une tête de 6,4 mm et une longueur totale de 17,6 mm. Les versions M6×1 et 1/4-28 UNF conviennent aux tubes de diamètre extérieur de 1,6, 2,0, 2,5, 3,0 ou 3,2 mm. Associé à une rondelle d’appui et à un tube rigide, le corps étroit permet de monter des ensembles à collet dans des orifices rapprochés.",
    paragraphs: [
      "La série HF6 est un raccord compact pour tubes à collet, avec une tête de 6,4 mm de diamètre et une longueur totale de 17,6 mm. Sa petite tête et son corps court conviennent aux orifices rapprochés des instruments d’analyse et des modules fluidiques automatisés. L’orifice doit avoir un filetage compatible et une surface d’étanchéité à fond plat.",
      "Les corps en PEEK, PVDF ou PPS sont disponibles avec filetage M6×1 ou 1/4-28 UNF. La série couvre les diamètres extérieurs de 1,6, 2,0, 2,5, 3,0 et 3,2 mm. Le raccord peut être commandé seul ou avec une rondelle d’appui adaptée en acier inoxydable, PEEK ou PTFE. La disponibilité de la rondelle dépend du filetage et du diamètre extérieur réel du tube.",
      "Le raccord, la rondelle d’appui adaptée et le tube rigide préformé à collet composent un ensemble compact pour orifices rapprochés.",
    ],
  },
  "hard-tube-fittings/flat-bottom/hfl6": {
    title: "Raccords HFL6 à tête fine pour tubes à collet et orifices à fond plat",
    cardDescription: "Les modèles M6×1 et 1/4-28 UNF combinent corps en PPS, tête de 6 mm et longueur totale de 20 mm. La version miniature 6-40 UNF a un corps en PEEK de 4,2 mm de diamètre et 9 mm de long, pour des tubes de diamètre extérieur de 1,6 mm. Les deux conceptions s’associent à une rondelle d’appui et à un tube rigide pour former un ensemble à collet pour orifice à fond plat.",
    paragraphs: [
      "La série HFL6 est un raccord à tête fine pour tubes à collet. Les versions M6×1 et 1/4-28 UNF ont une tête de 6 mm de diamètre et une longueur totale de 20 mm. La version miniature 6-40 UNF a un corps de 4,2 mm de diamètre et 9 mm de long. La série convient aux raccordements de tubes rigides dans les instruments d’analyse et équipements automatisés, lorsque l’espace autour de l’orifice est limité. L’orifice doit avoir un filetage compatible et une surface d’étanchéité à fond plat.",
      "Les versions M6×1 et 1/4-28 UNF ont un corps en PPS. La version M6×1 convient aux tubes de diamètre extérieur de 1,6, 2,0, 3,0 ou 3,2 mm, et la version 1/4-28 UNF, aux tubes de 2,5, 3,0 ou 3,2 mm. La version miniature 6-40 UNF a un corps en PEEK et convient aux tubes de diamètre extérieur de 1,6 mm. Le raccord peut être commandé seul ou avec une rondelle d’appui choisie selon le filetage et le diamètre extérieur. En montage à collet, la version miniature 6-40 UNF utilise la rondelle d’appui WS-27 en acier inoxydable.",
      "Le raccord et la rondelle d’appui choisis s’assemblent avec un tube rigide préformé à collet pour constituer l’ensemble.",
    ],
  },
  "hard-tube-fittings/ferrule/hn": {
    title: "Raccords HN sans collet à corps en POM, PEEK, PVDF ou PPS",
    cardDescription: "Raccord standard sans collet, à tête de 8,2 mm et longueur totale de 18,1 mm. Les filetages sont M6×1 et 1/4-28 UNF. Les modèles en ligne sont en PEEK ou PVDF et la série comprend aussi des versions en POM et PPS. Le raccord s’associe à une férule et à un tube rigide pour former un ensemble sans collet.",
    paragraphs: [
      "La série HN est un raccord à férule standard sans collet, à tête moletée de 8,2 mm de diamètre et longueur totale de 18,1 mm. Elle relie les tubes rigides aux pompes, vannes et modules fluidiques des instruments d’analyse et des équipements d’automatisation de laboratoire. L’orifice doit présenter un filetage adapté et une surface d’étanchéité plane.",
      "Le sélecteur en ligne propose des corps en PEEK ou PVDF et des filetages M6×1 ou 1/4-28 UNF. Une taille de corps convient aux tubes de diamètre extérieur de 1,6 mm, l’autre aux tubes de 2,0, 2,5, 3,0 ou 3,2 mm. Sélectionnez le raccord seul ou avec une férule CL-0X en ETFE ou PP, adaptée au diamètre extérieur réel du tube.",
      "Le raccord et la férule se montent sur une extrémité de tube coupée d’équerre pour former une liaison sans collet. Au serrage, la férule est comprimée, serre l’extérieur du tube et assure l’étanchéité sur la surface de l’orifice.",
    ],
  },
  "hard-tube-fittings/ferrule/hnf": {
    title: "Raccords HNF en PVDF sans collet pour orifices M6×1 ou 1/4-28 UNF",
    cardDescription: "Raccord court sans collet en PVDF, à tête de 10 mm et longueur totale de 16,5 mm. Les versions M6×1 et 1/4-28 UNF couvrent les diamètres extérieurs de tube de 1,6, 2,0, 2,5, 3,0 et 3,2 mm. Le raccord s’associe à une férule et à un tube rigide pour les liaisons à espace axial limité.",
    paragraphs: [
      "La série HNF est un raccord à férule sans collet, à corps court, tête moletée de 10 mm et longueur totale de 16,5 mm. Elle convient aux liaisons de tubes rigides pour lesquelles l’espace axial est limité. Avant le montage, vérifiez le filetage, la profondeur et la surface d’étanchéité plane de l’orifice.",
      "Le corps en PVDF est disponible en M6×1 ou 1/4-28 UNF. Chaque filetage propose des modèles pour des diamètres extérieurs de tube de 1,6, 2,0, 2,5, 3,0 et 3,2 mm. Choisissez le raccord seul ou avec une férule CL-0 en ETFE ou PP, au diamètre requis.",
      "Le raccord court et sa férule se montent sur l’extrémité du tube coupée d’équerre. Le serrage comprime la férule autour du tube et la met en appui sur la surface d’étanchéité de l’orifice.",
    ],
  },
  "hard-tube-fittings/ferrule/hn6": {
    title: "Raccords HN6 compacts sans collet pour orifices rapprochés",
    cardDescription: "Raccord compact sans collet, avec une tête de 6,4 mm et une longueur totale de 15,5 mm. Les modèles en ligne sont en PEEK ou PVDF, en M6×1 et 1/4-28 UNF. Son corps étroit se prête aux assemblages à férule et tube rigide dans des orifices rapprochés.",
    paragraphs: [
      "La série HN6 est un raccord à férule compact sans collet, avec une tête de 6,4 mm de diamètre et une longueur totale de 15,5 mm. La petite tête et le corps court conviennent aux orifices rapprochés des instruments d’analyse et des modules fluidiques automatisés.",
      "Le sélecteur en ligne propose des corps en PEEK ou PVDF. Les versions M6×1 couvrent les diamètres extérieurs de 1,6, 2,0, 2,5, 3,0 et 3,2 mm. Les versions 1/4-28 UNF actuellement en ligne conviennent aux tubes de diamètre extérieur de 1,6 mm. Choisissez le raccord seul ou avec une férule CL-0X en ETFE ou PP, adaptée au diamètre extérieur réel du tube.",
      "Le raccord et la férule se montent sur l’extrémité du tube coupée d’équerre pour former une liaison compacte sans collet. Le serrage comprime la férule autour du tube et la met en appui sur la surface d’étanchéité de l’orifice.",
    ],
  },
  "hard-tube-fittings/ferrule/hnf6": {
    title: "Raccords HNF6 en PPS à tête fine pour tubes rigides sans collet",
    cardDescription: "Raccord sans collet en PPS avec tête fine de 6 mm et longueur totale de 20 mm. La série couvre les orifices M6×1 et 1/4-28 UNF. La tête étroite libère de l’espace autour de l’orifice lorsque la férule et le tube rigide sont montés.",
    paragraphs: [
      "La série HNF6 est un raccord à férule sans collet, avec une tête fine de 6 mm de diamètre et une longueur totale de 20 mm. La tête étroite laisse plus de place autour des orifices et des composants voisins. Vérifiez l’espace axial et la profondeur de l’orifice lors du choix du raccord.",
      "Le corps est en PPS. Les modèles M6×1 conviennent aux tubes de diamètre extérieur de 1,6, 2,0, 2,5, 3,0 ou 3,2 mm. Les modèles 1/4-28 UNF actuellement en ligne conviennent aux tubes de diamètre extérieur de 2,5, 3,0 ou 3,2 mm. Le sélecteur permet de choisir le raccord seul ou avec une férule CL-0 en ETFE ou PP, au diamètre requis.",
      "Le raccord et sa férule se montent sur un tube rigide coupé d’équerre. Au serrage, la férule comprimée maintient le tube et assure l’étanchéité sur la surface de l’orifice.",
    ],
  },
  "hard-tube-fittings/ferrule/hne": {
    title: "Raccord à férule long HNE en PP, 1/4-28 UNF, pour tube de diamètre extérieur 3,2 mm",
    cardDescription: "Raccord à férule long en PP naturel, à filetage 1/4-28 UNF. Il se monte avec une férule et un tube rigide de diamètre extérieur de 3,2 mm pour former un ensemble sans collet avec un raccord long.",
    paragraphs: [
      "La série HNE est un raccord à férule long et moleté, à corps en PP naturel. Il relie les tubes rigides des instruments d’analyse et des équipements d’automatisation de laboratoire. Vérifiez l’espace axial et l’accès pour le serrage au niveau de l’orifice.",
      "Le HNE-U28-32-PP-N a un filetage 1/4-28 UNF et convient au tube rigide de diamètre extérieur de 3,2 mm. La férule correspondante est la CL-0E-32-ET-N en ETFE.",
      "Le raccord long et la férule se montent sur l’extrémité du tube coupée d’équerre pour former une liaison sans collet. Au serrage, la férule serre l’extérieur du tube et assure l’étanchéité contre l’orifice correspondant.",
    ],
  },
  "hard-tube-fittings/ferrule/hne6": {
    title: "Raccord à férule HNE6 en PPS à tête hexagonale, 1/4-28 UNF, pour tube de diamètre extérieur 3,2 mm",
    cardDescription: "Raccord à férule compact à tête hexagonale, avec corps en PPS noir et filetage 1/4-28 UNF. Il se monte avec une férule et un tube rigide de diamètre extérieur de 3,2 mm. La tête hexagonale permet la prise à la clé lors de l’installation.",
    paragraphs: [
      "La série HNE6 est un raccord à férule compact, à tête hexagonale et corps en PPS noir. Les méplats de la tête permettent une prise à la clé au montage. Vérifiez que la clé peut atteindre le raccord et que son débattement est suffisant.",
      "Le HNE6-U28-32-PS-B a un filetage 1/4-28 UNF et convient au tube rigide de diamètre extérieur de 3,2 mm. La férule correspondante est la CL-0E-32-ET-N en ETFE.",
      "Montez le raccord et la férule sur l’extrémité du tube coupée d’équerre, puis dans l’orifice correspondant. Le serrage de la tête hexagonale comprime la férule, qui maintient le tube et assure l’étanchéité.",
    ],
  },
  "hard-tube-fittings/retaining-ring/hsf6": {
    title: "Raccord HSF6 sans collet pour orifices M6×1 ou 1/4-28 UNF",
    cardDescription: "Raccord à bague de compression en PPS noir pour M6×1, et en PPS noir ou PEEK naturel pour 1/4-28 UNF. Les corps en PPS et PEEK illustrés mesurent respectivement 20 mm et 15,5 mm. Le kit CL-1S comprend un manchon de compression en acier inoxydable et une rondelle d’étanchéité en PEEK. Les assemblages standard couvrent des diamètres extérieurs de 1,6, 2,0, 2,5, 3,0 et 3,2 mm.",
    paragraphs: [
      "La série HSF6 utilise une bague de compression pour raccorder des tubes rigides dans les instruments d’analyse et les équipements fluidiques automatisés. Elle existe en M6×1 et 1/4-28 UNF. Vérifiez le filetage et la surface d’étanchéité de l’orifice lors du choix du raccord.",
      "Les raccords M6×1 ont un corps en PPS noir. Les versions 1/4-28 UNF existent en PPS noir ou PEEK naturel. Les corps en PPS et PEEK illustrés mesurent respectivement 20 mm et 15,5 mm de long.",
      "Associez le raccord HSF6 à un kit CL-1S comprenant un manchon de compression en acier inoxydable et une rondelle d’étanchéité en PEEK. Les assemblages standard couvrent les diamètres extérieurs de 1,6, 2,0, 2,5, 3,0 et 3,2 mm. Choisissez le raccord selon le filetage et la gamme de tubes, puis le kit selon le diamètre extérieur réel du tube.",
    ],
  },
  "hard-tube-fittings/retaining-ring/hfl6-u40": entry("Raccord HFL6-U40 à bague de compression en PEEK, 6-40 UNF, pour tube de diamètre extérieur 1,6 mm", "Raccord miniature 6-40 UNF en PEEK naturel, de 4,2 mm de diamètre et 9 mm de long. Il s’associe à un kit miniature à bague de compression et à un tube rigide de diamètre extérieur de 1,6 mm pour former un ensemble compact."),
  "hard-tube-fittings/retaining-ring/cl-1": {
    title: "Kit à bague de compression CL-1 pour tubes rigides d’instruments",
    cardDescription: "Chaque kit contient un manchon de compression en acier inoxydable et une rondelle d’étanchéité en PEEK. Le CL-1S s’associe au HSF6 et couvre les diamètres extérieurs de 1,6, 2,0, 2,5, 3,0 et 3,2 mm. Le CL-1X-16 miniature s’associe au HFL6-U40 et à un tube de diamètre extérieur de 1,6 mm.",
    paragraphs: [
      "Les kits à bague de compression CL-1 servent à assembler des tubes rigides dans les circuits fluidiques d’instruments. Chaque kit inclut un manchon de compression en acier inoxydable qui fixe l’extrémité du tube et une rondelle d’étanchéité en PEEK qui porte contre l’orifice correspondant.",
      "Les kits CL-1S s’associent aux raccords HSF6 et existent pour des tubes de diamètre extérieur de 1,6, 2,0, 2,5, 3,0 et 3,2 mm. Le kit miniature CL-1X-16 s’associe au raccord HFL6-U40 à filetage 6-40 UNF pour les tubes de diamètre extérieur de 1,6 mm.",
      "Confirmez d’abord la série du raccord, puis choisissez le manchon et la rondelle selon le diamètre extérieur réel du tube. Suivez la procédure de montage du kit choisi et placez l’extrémité du tube au ras de la face de la rondelle d’étanchéité.",
    ],
  },
  "hard-tube-fittings/high-pressure/pnc": {
    ...entry("Raccord PNC haute pression monobloc en PEEK pour orifices coniques 10-32 UNF", "Raccord haute pression monobloc en PEEK à tête de 9,15 mm et longueur totale de 20,8 mm. Il relie un tube rigide de diamètre extérieur de 1,6 mm à un orifice conique 10-32 UNF compatible. La tenue en pression indiquée est de 25 MPa."),
    cardTitle: "Raccord HPLC PNC monobloc en PEEK pour orifices coniques 10-32 UNF",
  },
  "hard-tube-fittings/high-pressure/pnc6": {
    ...entry("Raccord PNC6 haute pression en PEEK à tête fine pour tube de diamètre extérieur 1,6 mm", "Raccord monobloc haute pression en PEEK, avec une tête fine de 7,33 mm et une longueur totale de 28,1 mm. Il relie un tube rigide de diamètre extérieur de 1,6 mm à un orifice conique 10-32 UNF compatible. La tête fine réduit l’encombrement radial autour de la liaison. La tenue en pression indiquée est de 25 MPa."),
    cardTitle: "Raccord HPLC PNC6 en PEEK à tête fine pour orifices coniques 10-32 UNF",
  },
  "hard-tube-fittings/high-pressure/pnf": {
    ...entry("Kit haute pression PNF avec raccord et férule en acier inoxydable, 10-32 UNF", "Kit haute pression constitué d’un raccord en acier inoxydable et d’une férule métallique séparée. La tête mesure 7,3 mm de diamètre et le corps mesure 18,4 mm de long. Il relie un tube rigide de diamètre extérieur de 1,6 mm à un orifice conique 10-32 UNF compatible. La tenue en pression indiquée est de 25 MPa."),
    cardTitle: "Kit HPLC PNF avec raccord et férule en acier inoxydable pour orifices coniques 10-32 UNF",
  },
  "hard-tube-fittings/high-pressure/pu": {
    ...entry("Union haute pression PU à filetages femelles et passage de 0,8 mm", "Union haute pression en acier inoxydable, avec une largeur de corps de 8 mm et un diamètre de passage de 0,8 mm. La version de 21,8 mm relie deux connexions 10-32 UNF. La version de 18,4 mm relie une connexion 10-32 UNF à une connexion 1/4-28 UNF. La tenue en pression indiquée pour les deux versions est de 25 MPa."),
    cardTitle: "Union haute pression PU à passage de 0,8 mm pour instruments d’analyse",
  },
  "hard-tube-fittings/high-pressure/put": {
    ...entry("Té haute pression PUT à trois orifices 10-32 UNF et passage de 0,5 mm", "Té haute pression en acier inoxydable, avec un corps de 23,4 mm de diamètre et un diamètre de passage de 0,5 mm. Les trois orifices femelles 10-32 UNF permettent de diviser une ligne en deux branches ou de réunir les débits de deux branches. La tenue en pression indiquée est de 25 MPa."),
    cardTitle: "Té haute pression PUT 10-32 UNF à passage de 0,5 mm pour instruments d’analyse",
  },
  "hard-tube-fittings/plugs/hbl": {
    ...entry("Bouchon fileté à tête moletée", "Bouchon en PVDF à tête moletée de 9,4 mm, pour fermer des orifices fluidiques inutilisés. La version M6×1 mesure 16,8 mm de long et la version 1/4-28 UNF mesure 16,5 mm. Vérifiez le filetage et la surface d’étanchéité de l’orifice."),
    cardTitle: "Bouchon fileté HBL moleté en PVDF pour orifices M6×1 ou 1/4-28 UNF",
  },
  "hard-tube-fittings/plugs/hbl6": {
    ...entry("Bouchon fileté compact", "Bouchon compact en PPS de 6,3 mm de diamètre extérieur et de 21,5 mm de longueur totale. Il est disponible en M6×1 et 1/4-28 UNF. Sa prise étroite convient aux orifices offrant peu d’espace radial. Vérifiez la profondeur de l’orifice et l’accès pour l’outil."),
    cardTitle: "Bouchon fileté HBL6 à tête fine en PPS pour orifices M6×1 ou 1/4-28 UNF",
  },
  "hard-tube-fittings/plugs/hbl6x": {
    ...entry("Bouchon d’orifice de type vis sans tête", "Bouchon fendu en PVDF de type vis sans tête, de longueur totale 6,5 mm. Il est disponible en M6×1 et 1/4-28 UNF. Le corps court convient aux montages avec peu d’espace axial. Vérifiez la profondeur de filetage disponible et l’accès pour un outil à lame plate."),
    cardTitle: "Bouchon fileté HBL6X fendu en PVDF pour orifices M6×1 ou 1/4-28 UNF",
  },
  "barbed-fittings/tee": entry("Té à embouts cannelés", "Les tés BT disposent de deux orifices en ligne et d’une dérivation perpendiculaire, ce qui permet de laisser la ligne principale droite. Choisissez un té à diamètres égaux si les trois tubes ont le même diamètre intérieur. Choisissez un té réducteur si le diamètre intérieur du tube diffère à la dérivation ou à l’un des orifices en ligne. Les tés à diamètres égaux conviennent aux tubes de diamètre intérieur de 1,6 à 12,7 mm. Les tés réducteurs couvrent des diamètres intérieurs de 1,6 à 9,5 mm en ligne et de 1,6 à 6,4 mm en dérivation. Les corps sont disponibles en PP ou PA.", "Les tés BT ajoutent une dérivation perpendiculaire à une ligne principale droite. Les versions à diamètres égaux conviennent aux tubes de diamètre intérieur de 1,6 à 12,7 mm sur les trois orifices. Les versions réductrices couvrent de 1,6 à 9,5 mm en ligne et de 1,6 à 6,4 mm en dérivation. Les corps sont en PP ou PA selon le diamètre."),
  "barbed-fittings/elbow": entry("Coude à embouts cannelés", "Les coudes BL permettent un changement de direction de 90° dans les angles des boîtiers, près des cloisons ou des parois. Choisissez un coude à diamètres égaux pour des tubes de même diamètre intérieur, ou un coude réducteur si les diamètres intérieurs diffèrent. Les modèles à diamètres égaux conviennent aux tubes de diamètre intérieur de 1,6 à 12,7 mm. Les combinaisons réductrices sont 1,6 × 2,4 mm, 1,6 × 3,2 mm et 2,4 × 3,2 mm. Les corps sont disponibles en PP ou PA. Prévoyez l’espace nécessaire au montage et à la dépose dans les deux directions.", "Les coudes BL dévient les tubes souples de 90°. Les versions à diamètres égaux conviennent aux tubes de diamètre intérieur de 1,6 à 12,7 mm. Les combinaisons réductrices sont 1,6 × 2,4 mm, 1,6 × 3,2 mm et 2,4 × 3,2 mm. Les corps sont en PP ou PA selon la dimension."),
  "barbed-fittings/y": entry("Raccord en Y à embouts cannelés", "Les raccords BY ont un orifice commun et deux branches inclinées. Ils permettent de diviser une ligne en deux ou de réunir deux lignes. Choisissez un Y à diamètres égaux si les trois tubes ont le même diamètre intérieur, ou un Y réducteur si la ligne commune est de plus grand diamètre que les branches, qui ont le même diamètre intérieur. Les Y à diamètres égaux conviennent aux tubes de diamètre intérieur de 1,6 à 12,7 mm. Les Y réducteurs relient une ligne commune de 2,4 ou 3,2 mm à deux branches de 1,6 mm, ou une ligne commune de 6,4 mm à deux branches de 3,2 mm. Les corps sont disponibles en PP ou PA.", "Les raccords BY séparent ou réunissent le débit par deux branches inclinées. Les Y à diamètres égaux conviennent aux tubes de diamètre intérieur de 1,6 à 12,7 mm sur les trois orifices. Les versions réductrices couvrent de 2,4 à 6,4 mm côté commun, avec des tubes de même diamètre intérieur, 1,6 ou 3,2 mm, sur les deux branches. Les corps sont en PP ou PA selon la dimension."),
  "barbed-fittings/straight": entry("Raccord droit à embouts cannelés", "Les raccords droits BA prolongent une ligne, remplacent un tronçon ou relient deux dimensions de tube sans changer de direction. Utilisez un raccord à diamètres égaux pour des tubes de même diamètre intérieur, ou un raccord réducteur pour des diamètres intérieurs différents. Les modèles à diamètres égaux conviennent aux tubes de diamètre intérieur de 1,6 à 6,4 mm. Les réducteurs couvrent de 1,6 à 6,4 mm côté petit diamètre et de 2,4 à 12,7 mm côté grand diamètre. Les corps sont généralement en PP ou PA. Certains réducteurs existent en PVDF.", "Les raccords droits BA prolongent une ligne ou relient deux dimensions de tube sans changer de direction. Les modèles à diamètres égaux conviennent aux tubes de diamètre intérieur de 1,6 à 6,4 mm. Les réducteurs couvrent de 1,6 à 6,4 mm côté petit diamètre et de 2,4 à 12,7 mm côté grand diamètre. Les corps sont en PP ou PA et certaines tailles existent en PVDF."),
  "barbed-fittings/plugs": entry("Bouchon cannelé pour tube souple", "Les bouchons BBL s’emmanchent à l’extrémité d’un tube souple pour fermer une dérivation inutilisée ou une ligne temporairement hors service. Les versions en PP et PA conviennent aux tubes de diamètre intérieur de 1,6, 2,4 ou 3,2 mm.", "Les bouchons BBL s’emmanchent à l’extrémité d’un tube souple pour fermer une dérivation inutilisée ou une ligne de vidange temporairement hors service. Les versions en PP et PA conviennent aux tubes de diamètre intérieur de 1,6, 2,4 ou 3,2 mm."),
  "barbed-fittings/tee/equal": entry("Té à embouts cannelés à diamètres égaux", "Les trois extrémités conviennent à des tubes de même diamètre intérieur pour une dérivation en té.", "Ce té ajoute une dérivation perpendiculaire de même diamètre intérieur que la ligne principale. Les trois orifices acceptent des tubes de diamètre intérieur de 1,6, 2,4, 3,2, 4,0, 6,4, 9,5 ou 12,7 mm. Les corps sont disponibles en PP ou PA, avec la taille 12,7 mm en PP."),
  "barbed-fittings/tee/reducing": entry("Té réducteur à embouts cannelés", "Permet de réaliser une liaison en té entre des tubes de diamètres intérieurs différents. Vérifiez le diamètre intérieur du tube à chaque orifice en ligne et sur la dérivation.", "Modifie le diamètre intérieur du tube sur la dérivation latérale ou sur l’un des orifices en ligne. Les orifices en ligne couvrent de 1,6 à 9,5 mm de diamètre intérieur et la dérivation de 1,6 à 6,4 mm. Les 11 combinaisons de dimensions existent en PP ou PA."),
  "barbed-fittings/elbow/equal": entry("Coude à embouts cannelés à diamètres égaux", "Les deux extrémités conviennent à des tubes de même diamètre intérieur pour un changement de direction à angle droit.", "Relie à 90° deux tubes souples de même diamètre intérieur. Les deux orifices conviennent aux tubes de diamètre intérieur de 1,6, 2,4, 3,2, 4,0, 6,4, 9,5 ou 12,7 mm. Les corps existent en PP ou PA, avec la taille 12,7 mm en PP."),
  "barbed-fittings/elbow/reducing": entry("Coude réducteur à embouts cannelés", "Les extrémités conviennent à des diamètres intérieurs différents pour changer de dimension lors d’un virage à angle droit.", "Relie à 90° des tubes souples de diamètres intérieurs différents. Les trois combinaisons, 1,6 × 2,4 mm, 1,6 × 3,2 mm et 2,4 × 3,2 mm, existent en PP et PA."),
  "barbed-fittings/y/equal": entry("Raccord en Y à embouts cannelés à diamètres égaux", "Les trois extrémités conviennent à des tubes de même diamètre intérieur sur un raccord en Y.", "Relie trois tubes de même diamètre intérieur pour séparer ou réunir le débit par deux branches inclinées. Les diamètres intérieurs de 1,6, 2,4, 3,2, 4,0, 4,8, 6,4, 9,5 et 12,7 mm existent en PP ou PA, avec la taille 12,7 mm en PP."),
  "barbed-fittings/y/reducing": entry("Raccord en Y réducteur à embouts cannelés", "Relie en Y des tubes de diamètres intérieurs différents. Vérifiez le diamètre intérieur au niveau de l’orifice commun et des deux branches.", "Relie une ligne commune à deux branches dont les tubes ont le même diamètre intérieur, inférieur à celui de la ligne commune. Les configurations relient une ligne commune de 2,4 ou 3,2 mm à deux branches de 1,6 mm, ou une ligne de 6,4 mm à deux branches de 3,2 mm. Les corps existent en PP ou PA."),
  "barbed-fittings/straight/equal": entry("Raccord droit à embouts cannelés à diamètres égaux", "Relie en ligne droite deux tronçons de tube souple de même diamètre intérieur.", "Relie en ligne droite deux tronçons de tube souple de même diamètre intérieur. Les deux extrémités conviennent aux tubes de diamètre intérieur de 1,6, 2,4, 3,2, 4,0 ou 6,4 mm. Les corps existent en PP ou PA."),
  "barbed-fittings/straight/reducing": entry("Raccord droit réducteur à embouts cannelés", "Relie en ligne droite des tubes de diamètres intérieurs différents. Choisissez le raccord selon le diamètre intérieur réel de chaque tube.", "Relie en ligne droite des tubes souples de diamètres intérieurs différents. La petite extrémité couvre des diamètres intérieurs de 1,6 à 6,4 mm et la grande de 2,4 à 12,7 mm. Les 11 combinaisons de dimensions sont disponibles en PP ou PA. La combinaison 1,6 × 2,4 mm existe également en PVDF."),
  "thread-to-barbed-fittings/thread-seal": entry("Adaptateur à filetage mâle et embout cannelé", "Les raccords SA relient en ligne droite un orifice fileté à un tube souple. Confirmez que l’étanchéité se fait au niveau du filetage, puis choisissez le raccord selon le filetage de l’orifice et le diamètre intérieur du tube.", "Les raccords droits SA relient un orifice à filetage femelle à un tube souple et assurent l’étanchéité au niveau des filetages assemblés. La version 1/4-28 UNF convient aux tubes de diamètre intérieur de 1,6 à 4,8 mm. La version 10-32 UNF convient aux tubes de diamètre intérieur de 3,2 mm et la version à filetage conique 3,4 aux tubes de 2,4 ou 3,2 mm. Les corps existent en PP ou PA selon le modèle."),
  "thread-to-barbed-fittings/bottom-seal": entry("Raccord fileté à embout cannelé pour orifice à fond plat", "Les raccords SB et SBS sont conçus pour les orifices d’instruments dont l’étanchéité s’effectue par appui sur le fond plat. Vérifiez le fond, le filetage, le joint associé et le diamètre intérieur du tube.", "Les SB et SBS droits relient des orifices filetés à fond plat à des tubes souples et assurent l’étanchéité par compression contre le fond. Les SB standard existent en M5×0,8, M6×1 ou 1/4-28 UNF pour des tubes de diamètre intérieur de 1,6 à 4,0 mm, en PP, PA ou POM selon le modèle. Les SBS courts possèdent un filetage M6×1 et conviennent aux tubes de diamètre intérieur de 2,4 ou 3,2 mm, en PP ou PA."),
  "thread-to-barbed-fittings/elbow": entry("Coude fileté à 90° avec embout cannelé", "Les coudes SAL modifient la direction de sortie du tube depuis un orifice fileté. Choisissez selon le filetage de l’orifice, le diamètre intérieur du tube et l’espace nécessaire au montage du coude.", "Les coudes SAL orientent à 90° le tube souple en sortie d’un orifice fileté et assurent l’étanchéité au niveau des filetages assemblés. Les filetages mâles 10-32 UNF et 1/4-28 UNF conviennent aux tubes de diamètre intérieur de 1,6 ou 3,2 mm, avec un corps en PP ou PA."),
  "thread-to-barbed-fittings/swivel": entry("Raccord fileté orientable à embout cannelé", "Les raccords SBR permettent de régler l’orientation de sortie du tube au montage. Vérifiez l’orifice complémentaire, le diamètre intérieur du tube et l’espace nécessaire au tube après serrage.", "Les raccords droits orientables SBR permettent de régler la position de l’embout cannelé au montage. L’extrémité filetée assure l’étanchéité contre le fond de l’orifice. Le corps en PP comporte un filetage mâle 1/4-28 UNF et convient aux tubes de diamètre intérieur de 1,6, 2,4 ou 3,2 mm."),
  "thread-to-barbed-fittings/female-thread": entry("Adaptateur à filetage femelle et embout cannelé", "Les raccords SC relient une connexion d’équipement à filetage mâle à un tube souple. Vérifiez les caractéristiques de raccordement aux deux extrémités et le mode d’étanchéité côté fileté.", "Les raccords SC adaptent un raccord pour tube rigide à filetage mâle à un tube souple. La version à filetage femelle 1/4-28 UNF convient aux tubes de diamètre intérieur de 1,6, 2,4 ou 3,2 mm. La version femelle M6×1 convient aux tubes de 1,6 ou 3,2 mm. Le corps est en PP."),
  "female-thread-adapters/straight": entry("Raccord droit à filetage femelle", "Relie deux lignes fluidiques d’instrument dans un axe droit. Choisissez le filetage M6×1 sur les deux orifices ou le filetage 1/4-28 UNF sur les deux, selon les raccords complémentaires.", "Les raccords droits U relient deux lignes fluidiques et ont un diamètre de passage de 2,0 mm. Choisissez M6×1 aux deux orifices ou 1/4-28 UNF aux deux. Les versions M6×1 sont disponibles en PP naturel ou en POM noir. La version 1/4-28 UNF est en PP naturel."),
  "female-thread-adapters/square": entry("Raccord droit à corps carré et filetage femelle", "Le corps carré convient aux liaisons droites pour lesquelles il faut vérifier l’espace de montage. Les deux orifices ont un filetage M6×1 et le diamètre de passage est de 0,5, 1,0 ou 1,5 mm.", "Les raccords US à corps carré relient deux lignes fluidiques dans un axe droit. Les deux orifices ont un filetage femelle M6×1. Les diamètres de passage de 0,5, 1,0 et 1,5 mm sont tous disponibles en PP naturel ou POM noir."),
  "female-thread-adapters/tee": entry("Té à filetage femelle", "Utilisez un té UT pour ajouter une dérivation latérale à une ligne principale droite, afin de séparer ou réunir le débit dans un instrument. Les trois orifices ont un filetage femelle 1/4-28 UNF.", "Le té UT ajoute une dérivation latérale à une ligne principale droite pour séparer ou réunir le débit. Les trois orifices ont un filetage femelle 1/4-28 UNF. Les diamètres de passage de 1,5 et 2,0 mm sont disponibles en PP naturel ou PPS noir."),
  "female-thread-adapters/y": entry("Raccord en Y à filetage femelle", "Utilisez un raccord UY pour séparer ou réunir le débit par deux branches inclinées. Les trois orifices ont un filetage femelle 1/4-28 UNF. Choisissez le diamètre de passage et vérifiez le cheminement des lignes adjacentes.", "Les raccords UY séparent ou réunissent le débit par deux branches inclinées. Les trois orifices ont un filetage femelle 1/4-28 UNF. Les diamètres de passage sont de 1,0, 1,5 et 2,0 mm. Le corps est en PP naturel."),
  "female-thread-adapters/bulkhead": pmu,
  "bulkhead-barbed-fittings/pmb": entry("Raccord passe-cloison à embouts cannelés", "Le filetage central et l’écrou fixent le raccord PMB au panneau et les embouts cannelés relient les tubes de part et d’autre. Vérifiez le diamètre intérieur des tubes des deux côtés, la découpe de montage, l’épaisseur maximale du panneau et l’écrou associé.", "Le raccord PMB fait passer une ligne fluidique à travers un panneau et se fixe par son filetage central et son écrou. Vérifiez le diamètre intérieur du tube, la découpe de montage et l’épaisseur maximale du panneau pour le modèle retenu."),
  "filters/inline-filter": entry("Filtre en ligne pour liquides dans les instruments", "Les filtres en ligne F-PE utilisent un média en PEHD dans un corps en PP et conviennent aux tubes de diamètre intérieur de 3,2 mm. Choisissez un seuil de 40–60 μm ou 80–100 μm selon la taille des particules à retenir, puis vérifiez la perte de charge au débit requis.", "Les filtres F-PE utilisent un média en PEHD dans un corps en PP et conviennent aux tubes de diamètre intérieur de 3,2 mm. Choisissez un seuil de 40–60 μm ou 80–100 μm selon la taille des particules à retenir et la perte de charge admissible."),
  "filters/diaphragm-check-valve": checkValve,
};

const directDetails: Record<string, FrenchFittingCatalogueCopy> = {
  "fittings/female-thread-adapters/pmu-m12-u28-20-pp-n": entry(pmu.title, pmuCard),
  "fittings/check-valves/cv-be-32-pp-n": checkValve,
  "fittings/degassing-modules/ef-ag3-b": degasser,
};

const selectionPrefix = "fittings/selection";

export const frenchFittingCatalogueCopySegments = Object.keys(selectionCopy).map(key =>
  key ? [...selectionPrefix.split("/"), ...key.split("/")] : selectionPrefix.split("/"),
);

export function getFrenchFittingCatalogueCopy(segments: readonly string[]): FrenchFittingCatalogueCopy | undefined {
  const path = segments.join("/");
  if (path === selectionPrefix) return selectionCopy[""];
  if (path.startsWith(`${selectionPrefix}/`)) return selectionCopy[path.slice(selectionPrefix.length + 1)];
  return directDetails[path];
}
