type ItalianFittingCatalogueCopy = {
  title: string;
  paragraphs: string[];
  cardTitle?: string;
  cardDescription?: string;
};

const entry = (title: string, paragraph: string, cardDescription?: string): ItalianFittingCatalogueCopy => ({
  title,
  paragraphs: [paragraph],
  cardDescription,
});

const pmuCard = "Il raccordo diritto passaparete PMU si fissa al pannello con il dado abbinato e unisce le linee del fluido sui due lati. Entrambe le porte hanno filettatura femmina 1/4-28 UNF e il passaggio ha diametro 2,0 mm. Il filetto di montaggio è M12×1,5 e lo spessore massimo del pannello è 12,5 mm. Il corpo è in PP naturale.";

const pmu = entry(
  "Raccordo diritto passaparete con filettatura femmina",
  "Il raccordo PMU si fissa al pannello tramite filettatura maschio M12×1,5 e dado. Entrambe le porte del fluido hanno filettatura femmina 1/4-28 UNF e il passaggio ha diametro 2,0 mm. Prima del montaggio, verificare nel disegno il foro e lo spessore del pannello.",
  pmuCard,
);

const checkValve = entry(
  "Valvola di non ritorno a membrana con portagomma",
  "La valvola di non ritorno CV-BE ha il corpo in PP e la membrana in EPDM. Entrambe le estremità sono adatte a tubi con diametro interno di 3,2 mm. Installare la valvola nel verso di flusso indicato sul corpo e verificare la pressione di apertura, la portata in avanti e la tenuta in senso inverso.",
  "La CV-BE impedisce il riflusso nelle linee del fluido. Ha il corpo in PP e la membrana in EPDM. Entrambi i portagomma sono adatti a tubi con diametro interno di 3,2 mm. Verificare la pressione di apertura, la portata in avanti e la tenuta in senso inverso nelle condizioni di esercizio effettive.",
);

const degasser = entry(
  "Modulo di degasaggio a membrana a fibre cave per inchiostri da stampa a getto",
  "L’EF-AG3-B rimuove il gas disciolto dall’inchiostro nella linea di alimentazione mediante membrane a fibre cave. Le due porte per il liquido e la porta del vuoto hanno tutte filettatura femmina 1/8 NPT.",
);

const selectionCopy: Record<string, ItalianFittingCatalogueCopy> = {
  "": {
    title: "Raccordi microfluidici e accessori per circuiti fluidici",
    paragraphs: [
      "Individuare prima i componenti da collegare a ciascuna estremità e il percorso della linea. Per unire, deviare o diramare tubi flessibili, scegliere la geometria del raccordo e abbinare ogni estremità al diametro interno del tubo (ID). Per tubi rigidi verificare il diametro esterno (OD) e la superficie di tenuta della porta. Per collegare un tubo flessibile a una porta filettata di una pompa o valvola, verificare filetto e posizione della tenuta, quindi abbinare il portagomma al diametro interno del tubo. Per attraversare un involucro o una parete divisoria, scegliere un raccordo passaparete in base al foro di montaggio, allo spessore del pannello e alle dimensioni dei tubi sui due lati.",
      "Nelle linee in cui si sostituiscono spesso flaconi dei reagenti, serbatoi del liquido di lavaggio o contenitori di scarico, scegliere un raccordo rimovibile in base al meccanismo di bloccaggio e alla necessità di interrompere il flusso al momento dello scollegamento. Usare un filtro in linea per trattenere le particelle, una valvola di non ritorno per limitare il riflusso o un degasatore a membrana per rimuovere il gas disciolto e ridurre le bolle che si formano quando il gas esce dalla soluzione.",
    ],
  },
  "hard-tube-fittings": {
    title: "Raccordi per tubi rigidi nei sistemi microfluidici",
    paragraphs: [
      "I raccordi FOREACH collegano i [tubi rigidi](/it/products/tubing/) alle porte di strumenti di analisi, sistemi di diagnostica in vitro e apparecchiature per l’automazione di laboratorio. Sono disponibili raccordi per estremità flangiate e porte a fondo piatto, raccordi a ogiva senza flangia, raccordi con anello di compressione e raccordi ad alta pressione. Un tappo filettato chiude le porte inutilizzate. Verificare filettatura della porta, geometria di tenuta e diametro esterno del tubo prima di scegliere la rondella, l’ogiva o il kit con anello di compressione.",
      "A seconda del modello, i diametri esterni più comuni del tubo sono 1,6, 2,0, 2,5, 3,0 e 3,2 mm. Le filettature più comuni per le porte a fondo piatto sono M6×1 e 1/4-28 UNF. I modelli ad alta pressione includono raccordi per tubi con diametro esterno di 1,6 mm e porte coniche 10-32 UNF, oltre a raccordi diritti e a T con filettatura femmina. Verificare la pressione nominale del modello scelto e del collegamento assemblato.",
    ],
  },
  "barbed-fittings": entry("Raccordi portagomma per tubi flessibili", "I raccordi portagomma collegano tubi flessibili. Usare un raccordo diritto per mantenere la direzione, un gomito a 90° per cambiare direzione, un raccordo a T per aggiungere una derivazione laterale, un raccordo a Y per dividere o riunire il flusso in due rami obliqui, oppure un tappo portagomma per chiudere un’estremità aperta. Scegliere in base al diametro interno del tubo (ID). Raccordi diritti, gomiti, raccordi a T e a Y coprono complessivamente diametri interni da 1,6 a 12,7 mm. I corpi sono generalmente in PP o PA. Alcune misure dei raccordi diritti ridotti sono disponibili anche in PVDF."),
  "thread-to-barbed-fittings": {
    title: "Raccordi filettati con portagomma",
    paragraphs: [
      "Per collegare un tubo flessibile a una porta filettata di una pompa, valvola o collettore, individuare prima la sede di tenuta. I raccordi diritti SA e i gomiti SAL a 90° fanno tenuta sui filetti accoppiati. I raccordi SB, SBS e SBR fanno tenuta sul fondo piatto della porta. Usare un raccordo diritto se c’è spazio davanti alla porta, un gomito a 90° se il tubo deve uscire lateralmente, oppure un SBR se occorre orientare l’uscita del tubo durante il montaggio. Usare un adattatore SC con filettatura femmina e portagomma se l’attacco da collegare ha un filetto maschio.",
      "Le filettature disponibili variano con il tipo di raccordo e comprendono M5×0,8, M6×1, 1/4-28 UNF, 10-32 UNF e una filettatura conica dedicata. I portagomma sono adatti a tubi con diametri interni da 1,6 a 4,8 mm. I corpi sono in PP, PA o POM a seconda del modello.",
    ],
  },
  "luer-fittings": {
    title: "Raccordi Luer Lock per circuiti fluidici di strumenti",
    paragraphs: [
      "Abbinare un Luer maschio monoblocco LP a un Luer femmina LS per unire in linea due tratti di tubo flessibile. Se il tubo è già fissato, scegliere un Luer maschio LPR con ghiera di bloccaggio serrabile separatamente. Per il montaggio a pannello, abbinare un Luer femmina PMLS a un Luer maschio con ghiera di bloccaggio girevole o fissa. Chiudere una porta Luer femmina LS inutilizzata con un tappo Luer maschio LPBL.",
      "Scegliere separatamente ogni lato per un tubo con diametro interno di 1,6, 2,4 o 3,2 mm. Il Luer femmina PMLS passaparete ha filettatura di montaggio 1/4-28 UNF e si installa su pannelli fino a 3,5 mm di spessore. Il corpo è in PP o PA a seconda del modello. I raccordi maschi sono disponibili in naturale, bianco, nero, rosso, verde, blu, arancione e giallo.",
    ],
  },
  "quick-connect-fittings": {
    title: "Innesti rapidi per circuiti fluidici di strumenti",
    paragraphs: [
      "Usare questi innesti su flaconi dei reagenti, serbatoi del liquido di lavaggio, contenitori di scarico e moduli fluidici rimovibili. Durante la manutenzione, separare le due metà lasciando il tubo o la porta dell’apparecchiatura collegati alla propria metà dell’innesto.",
      "I portagomma sono adatti a tubi con diametro interno di 1,6, 3,2, 4,8, 6,4, 7,9, 9,5, 12,7 o 19,0 mm. Le estremità maschio NPT sono disponibili con 1/8-27 NPT, 1/4-18 NPT, 3/8-18 NPT e 1/2-14 NPT.",
      "Q20 e Q40 sono disponibili con corpo bianco in POM e O-ring in NBR, oppure con corpo avorio in PP e O-ring in EPDM. Q60 usa un corpo grigio in PP e O-ring in EPDM.",
      "Scegliere un portagomma per un tubo flessibile o un’estremità NPT adatta alla porta filettata dell’apparecchiatura. Scegliere un raccordo diritto, a gomito o passaparete in base al percorso e al punto di fissaggio, poi abbinare due metà maschio e femmina della stessa serie. Usare una metà con valvola sul lato dove il flusso deve interrompersi allo scollegamento. Per chiudere entrambi i lati, scegliere una metà maschio e una metà femmina entrambe con valvola.",
    ],
  },
  "female-thread-adapters": {
    title: "Raccordi con filettatura femmina per circuiti fluidici di strumenti",
    paragraphs: [
      "Per prolungare una linea senza cambiare direzione, scegliere un raccordo diritto standard U o un raccordo US a corpo quadrato. Usare un raccordo a T UT per aggiungere una derivazione laterale alla linea principale diritta, oppure un raccordo UY per dividere o riunire il flusso in due rami obliqui. Scegliere un raccordo diritto passaparete PMU per fissare al pannello un collegamento passante.",
      "Tutte le porte del fluido di uno stesso modello hanno la stessa filettatura femmina, M6×1 o 1/4-28 UNF. Il diametro di passaggio è 0,5, 1,0, 1,5 o 2,0 mm a seconda della geometria del raccordo. Il corpo è in PP naturale, POM nero o PPS nero a seconda del modello. Il PMU ha due porte femmina 1/4-28 UNF e un passaggio di diametro 2,0 mm. Il filetto di montaggio M12×1,5 e il dado lo fissano a un pannello fino a 12,5 mm di spessore.",
    ],
  },
  "bulkhead-barbed-fittings": {
    title: "Raccordi portagomma passaparete",
    paragraphs: [
      "La spalla del corpo e il dado abbinato fissano il raccordo PMB all’involucro o alla parete divisoria dello strumento, unendo in linea retta i tubi sui due lati. I tubi di alimentazione, lavaggio o scarico si possono montare e rimuovere separatamente su ciascun lato del pannello.",
      "Entrambe le estremità sono adatte a tubi con lo stesso diametro interno, scegliendo fra 1,6, 2,4 o 3,2 mm. Il corpo è disponibile in PP naturale o PA bianco. Il filetto di montaggio centrale è 1/4-28 UNF e lo spessore massimo del pannello è 3,5 mm. Consultare il disegno per le dimensioni e la forma del foro. Lasciare spazio per serrare il dado e montare i tubi.",
    ],
  },
  "filters": {
    title: "Filtri in linea e valvole di non ritorno per circuiti fluidici di strumenti",
    paragraphs: [
      "Usare un filtro in linea F-PE per trattenere le particelle in una linea di alimentazione e verificarne la perdita di carico alla portata richiesta. Se la differenza di livello del liquido può causare riflusso in una derivazione all’arresto della pompa, installare una valvola di non ritorno a membrana CV-BE nel verso di flusso indicato. Verificare che la pressione differenziale all’avviamento apra la valvola e che la valvola faccia tenuta in senso inverso dopo l’arresto.",
      "Entrambi i tipi sono adatti a tubi con diametro interno di 3,2 mm. I filtri F-PE usano un mezzo filtrante in HDPE in un corpo in PP, con gradi di filtrazione da 40–60 μm o 80–100 μm. Le valvole CV-BE hanno il corpo in PP e la membrana in EPDM.",
    ],
  },
  "degassing-modules": {
    title: degasser.title,
    paragraphs: [
      "Installare l’EF-AG3-B in linea sull’alimentazione dell’inchiostro di un sistema di stampa industriale a getto d’inchiostro. L’inchiostro scorre all’esterno delle fibre cave in PMP. Il gas disciolto attraversa le pareti delle fibre ed è aspirato attraverso una porta del vuoto separata, riducendo le bolle che si formano quando il gas esce dalla soluzione.",
      "Ingresso del liquido, uscita del liquido e porta del vuoto hanno tutti filettatura femmina 1/8 NPT. La pressione massima relativa sul lato del liquido è 200 kPa. Verificare le prestazioni di degasaggio e la perdita di carico sul lato del liquido alla portata e alla temperatura effettive dell’inchiostro e alla pressione assoluta effettiva sul lato del vuoto. Confermare la compatibilità dell’inchiostro e del liquido di lavaggio con i materiali a contatto con il fluido.",
    ],
  },
  "barbed-fittings/straight": entry("Raccordo diritto portagomma", "I raccordi diritti BA prolungano una linea, ne sostituiscono un tratto o uniscono tubi di dimensioni diverse senza cambiare direzione. Usare un raccordo a diametri uguali per tubi con lo stesso diametro interno, oppure un raccordo ridotto se i diametri interni sono diversi. I raccordi a diametri uguali sono adatti a tubi con diametro interno da 1,6 a 6,4 mm. I ridotti coprono da 1,6 a 6,4 mm sul lato piccolo e da 2,4 a 12,7 mm sul lato grande. I corpi sono generalmente in PP o PA, con versioni in PVDF per alcune misure ridotte.", "I raccordi diritti BA prolungano una linea o uniscono tubi di dimensioni diverse senza cambiarne la direzione. I raccordi a diametri uguali sono adatti a tubi con diametro interno da 1,6 a 6,4 mm. I ridotti coprono da 1,6 a 6,4 mm sul lato piccolo e da 2,4 a 12,7 mm sul lato grande. Il corpo è in PP o PA, con alcune misure anche in PVDF."),
  "barbed-fittings/straight/equal": entry("Raccordo diritto portagomma a diametri uguali", "Unisce in linea retta due tratti di tubo flessibile con lo stesso diametro interno.", "Unisce in linea retta due tratti di tubo flessibile con lo stesso diametro interno. Entrambe le estremità sono adatte a un diametro interno di 1,6, 2,4, 3,2, 4,0 o 6,4 mm. Il corpo è disponibile in PP o PA."),
  "barbed-fittings/straight/reducing": entry("Raccordo diritto portagomma ridotto", "Unisce in linea retta tubi con diametri interni diversi. Scegliere il raccordo in base al diametro interno effettivo del tubo su ciascun lato.", "Unisce in linea retta tubi flessibili di diametri interni diversi. Il lato piccolo copre diametri interni da 1,6 a 6,4 mm e il lato grande da 2,4 a 12,7 mm. Ci sono 11 combinazioni di misure in PP o PA. La combinazione 1,6 × 2,4 mm è disponibile anche in PVDF."),
  "barbed-fittings/elbow": entry("Gomito portagomma", "I gomiti BL deviano i tubi flessibili di 90° in corrispondenza di angoli dell’involucro, pareti divisorie o superfici vicine. Scegliere il gomito a diametri uguali se i diametri interni dei tubi coincidono, oppure un gomito ridotto se sono diversi. I gomiti a diametri uguali sono adatti a diametri interni da 1,6 a 12,7 mm. I ridotti sono disponibili nelle combinazioni 1,6 × 2,4 mm, 1,6 × 3,2 mm e 2,4 × 3,2 mm. I corpi sono in PP o PA. Lasciare spazio in entrambe le direzioni per montare e rimuovere i tubi.", "I gomiti BL deviano i tubi flessibili di 90°. I modelli a diametri uguali sono adatti a diametri interni da 1,6 a 12,7 mm. I ridotti sono disponibili nelle combinazioni 1,6 × 2,4 mm, 1,6 × 3,2 mm e 2,4 × 3,2 mm. Il corpo è in PP o PA, a seconda della misura."),
  "barbed-fittings/elbow/equal": entry("Gomito portagomma a diametri uguali", "Entrambe le estremità accolgono tubi con lo stesso diametro interno per un cambio di direzione ad angolo retto.", "Unisce due tubi flessibili dello stesso diametro interno a 90°. Entrambi gli attacchi sono adatti a un diametro interno di 1,6, 2,4, 3,2, 4,0, 6,4, 9,5 o 12,7 mm. Il corpo è in PP o PA, con la misura 12,7 mm in PP."),
  "barbed-fittings/elbow/reducing": entry("Gomito portagomma ridotto", "Le due estremità accolgono tubi con diametri interni diversi per cambiare misura e direzione ad angolo retto.", "Unisce tubi flessibili con diametri interni diversi a 90°. Tutte e tre le combinazioni, 1,6 × 2,4 mm, 1,6 × 3,2 mm e 2,4 × 3,2 mm, sono disponibili in PP e PA."),
  "barbed-fittings/tee": entry("Raccordo a T portagomma", "I raccordi a T BT hanno due attacchi sul tratto diritto e una derivazione perpendicolare. Permettono di aggiungere un ramo laterale mantenendo diritta la linea principale. Scegliere un raccordo a T a diametri uguali quando tutti e tre i diametri interni coincidono, o uno ridotto se la derivazione o una delle estremità della linea principale richiedono un diametro interno diverso. I modelli a diametri uguali sono adatti a tubi con diametro interno da 1,6 a 12,7 mm. Nei ridotti, i diametri interni vanno da 1,6 a 9,5 mm sul tratto diritto e da 1,6 a 6,4 mm sulla derivazione. Il corpo è disponibile in PP o PA.", "I raccordi a T BT aggiungono una derivazione perpendicolare a una linea principale diritta. I raccordi a diametri uguali sono adatti a diametri interni identici da 1,6 a 12,7 mm su tutti e tre gli attacchi. I ridotti coprono diametri interni da 1,6 a 9,5 mm sul tratto diritto e da 1,6 a 6,4 mm sulla derivazione. Il corpo è in PP o PA, a seconda della misura."),
  "barbed-fittings/tee/equal": entry("Raccordo a T portagomma a diametri uguali", "Tutte e tre le estremità accolgono tubi con lo stesso diametro interno per una derivazione a T.", "Aggiunge una derivazione perpendicolare con lo stesso diametro interno del tubo della linea principale. I tre attacchi sono adatti a un diametro interno di 1,6, 2,4, 3,2, 4,0, 6,4, 9,5 o 12,7 mm. Il corpo è in PP o PA, con la misura 12,7 mm in PP."),
  "barbed-fittings/tee/reducing": entry("Raccordo a T portagomma ridotto", "Consente un collegamento a T fra tubi di diametri interni diversi. Verificare i diametri interni sui due attacchi del tratto diritto e sulla derivazione laterale.", "Cambia il diametro interno del tubo sulla derivazione o su un’estremità del tratto diritto. Gli attacchi del tratto diritto coprono diametri interni da 1,6 a 9,5 mm e la derivazione da 1,6 a 6,4 mm. Ci sono 11 combinazioni di misure in PP o PA."),
  "barbed-fittings/y": entry("Raccordo a Y portagomma", "I raccordi BY hanno un attacco comune e due rami obliqui. Possono dividere una linea in due o riunire due linee. Scegliere un raccordo a Y a diametri uguali se i tre diametri interni coincidono, oppure un raccordo a Y ridotto se la linea comune è più grande e i due rami usano lo stesso diametro interno più piccolo. Le versioni a diametri uguali sono adatte a tubi con diametro interno da 1,6 a 12,7 mm. Le versioni ridotte collegano una linea comune da 2,4 o 3,2 mm a due rami da 1,6 mm, oppure una linea comune da 6,4 mm a due rami da 3,2 mm. Il corpo è in PP o PA.", "I raccordi BY dividono o riuniscono il flusso attraverso due rami obliqui. Le versioni a diametri uguali sono adatte allo stesso diametro interno, da 1,6 a 12,7 mm, su tutti e tre gli attacchi. Le versioni ridotte coprono diametri interni da 2,4 a 6,4 mm sull’attacco comune, con tubi uguali da 1,6 o 3,2 mm su entrambi i rami. Il corpo è in PP o PA, a seconda della misura."),
  "barbed-fittings/y/equal": entry("Raccordo a Y portagomma a diametri uguali", "Tutte e tre le estremità accolgono tubi dello stesso diametro interno per un collegamento a Y.", "Collega tre tubi con lo stesso diametro interno per dividere o riunire il flusso attraverso due rami obliqui. Sono disponibili diametri interni di 1,6, 2,4, 3,2, 4,0, 4,8, 6,4, 9,5 e 12,7 mm in PP o PA, con la misura 12,7 mm in PP."),
  "barbed-fittings/y/reducing": entry("Raccordo a Y portagomma ridotto", "Consente un collegamento a Y fra tubi di diametri interni diversi. Verificare il diametro interno del tubo all’attacco comune e su entrambi i rami.", "Collega una linea comune a due rami dello stesso diametro interno più piccolo. Sono disponibili una linea comune da 2,4 o 3,2 mm con due rami da 1,6 mm, oppure una linea comune da 6,4 mm con due rami da 3,2 mm. Il corpo è in PP o PA."),
  "barbed-fittings/plugs": entry("Tappo portagomma", "Inserire a pressione i tappi BBL all’estremità di un tubo flessibile per chiudere una derivazione libera o una linea temporaneamente inutilizzata. Sono disponibili in PP e PA per diametri interni di 1,6, 2,4 o 3,2 mm.", "Inserire a pressione i tappi BBL all’estremità di un tubo flessibile per chiudere una derivazione libera o una linea di scarico temporaneamente inutilizzata. Sono disponibili in PP e PA per diametri interni di 1,6, 2,4 o 3,2 mm."),
  "thread-to-barbed-fittings/thread-seal": entry("Adattatore con filettatura maschio e portagomma", "I raccordi SA uniscono in linea retta una porta filettata a un tubo flessibile. Verificare che la porta faccia tenuta sul filetto, quindi abbinare la filettatura della porta e il diametro interno del tubo.", "I raccordi diritti SA uniscono una porta femmina dell’apparecchiatura a un tubo flessibile e fanno tenuta sui filetti accoppiati. La versione 1/4-28 UNF copre diametri interni da 1,6 a 4,8 mm, quella 10-32 UNF è adatta a un diametro interno di 3,2 mm e quella con filetto conico 3,4 a diametri interni di 2,4 o 3,2 mm. Il corpo è in PP o PA, a seconda del modello."),
  "thread-to-barbed-fittings/bottom-seal": entry("Raccordo filettato con portagomma per porte a fondo piatto", "I raccordi SB e SBS sono progettati per porte di strumenti che fanno tenuta contro un fondo piatto. Verificare il fondo della porta, il filetto, la tenuta dell’accoppiamento e il diametro interno del tubo.", "I raccordi diritti SB e SBS collegano porte filettate a fondo piatto a tubi flessibili e fanno tenuta per compressione contro il fondo della porta. I raccordi SB standard sono disponibili con M5×0,8, M6×1 o 1/4-28 UNF e coprono diametri interni da 1,6 a 4,0 mm. Il corpo SB è in PP, PA o POM a seconda del modello. I raccordi corti SBS hanno un filetto M6×1 e sono adatti a tubi con diametro interno di 2,4 o 3,2 mm. Il corpo SBS è in PP o PA."),
  "thread-to-barbed-fittings/elbow": entry("Gomito filettato a 90° con portagomma", "I gomiti SAL cambiano il verso di uscita del tubo da una porta filettata. Scegliere in base alla filettatura della porta, al diametro interno del tubo e allo spazio necessario per montare il gomito.", "I gomiti SAL portano il tubo flessibile a 90° rispetto alla porta filettata e fanno tenuta sui filetti accoppiati. Le versioni con filetto maschio 10-32 UNF e 1/4-28 UNF sono entrambe disponibili in PP o PA per tubi con diametro interno di 1,6 o 3,2 mm."),
  "thread-to-barbed-fittings/swivel": entry("Raccordo filettato orientabile con portagomma", "I raccordi SBR consentono di orientare l’uscita del tubo durante il montaggio. Verificare la porta di accoppiamento, il diametro interno del tubo e lo spazio necessario dopo il serraggio.", "I raccordi diritti orientabili SBR permettono di regolare la posizione del portagomma durante il montaggio. L’estremità filettata fa tenuta contro il fondo della porta. Il corpo in PP ha una filettatura maschio 1/4-28 UNF e si adatta a tubi con diametro interno di 1,6, 2,4 o 3,2 mm."),
  "thread-to-barbed-fittings/female-thread": entry("Adattatore con filettatura femmina e portagomma", "I raccordi SC collegano un attacco maschio dell’apparecchiatura a un tubo flessibile. Verificare la compatibilità alle due estremità e il metodo di tenuta sul lato filettato.", "I raccordi SC abbinano raccordi maschio per tubi rigidi a tubi flessibili. La versione con filettatura femmina 1/4-28 UNF è adatta a tubi con diametro interno di 1,6, 2,4 o 3,2 mm, quella M6×1 a tubi con diametro interno di 1,6 o 3,2 mm. Il corpo è in PP."),
  "female-thread-adapters/straight": entry("Raccordo diritto con filettatura femmina", "Unisce in linea retta due linee fluidiche dello strumento. Scegliere M6×1 su entrambe le porte oppure 1/4-28 UNF su entrambe, in base agli attacchi da abbinare.", "I raccordi della serie U uniscono in linea retta due linee del fluido e hanno un diametro di passaggio di 2,0 mm. Scegliere M6×1 su entrambe le porte o 1/4-28 UNF su entrambe. Le versioni M6×1 sono in PP naturale o POM nero. La versione 1/4-28 UNF usa PP naturale."),
  "female-thread-adapters/square": entry("Raccordo diritto a corpo quadrato con filettatura femmina", "Il corpo quadrato è destinato a collegamenti diritti per i quali occorre verificare lo spazio di montaggio. Entrambe le porte sono M6×1 con passaggio di diametro 0,5, 1,0 o 1,5 mm.", "I raccordi US a corpo quadrato uniscono in linea retta due linee del fluido. Entrambe le porte hanno filettatura femmina M6×1. Il passaggio ha diametro 0,5, 1,0 o 1,5 mm, in ciascun caso con corpo in PP naturale o POM nero."),
  "female-thread-adapters/tee": entry("Raccordo a T con filettatura femmina", "Usare un raccordo a T UT per aggiungere una derivazione laterale a una linea diritta e dividere o riunire il flusso all’interno dello strumento. Tutte e tre le porte hanno filettatura femmina 1/4-28 UNF.", "Un raccordo a T della serie UT aggiunge una derivazione laterale a una linea diritta per dividere o riunire il flusso. Tutte e tre le porte hanno filettatura femmina 1/4-28 UNF. Entrambi i diametri di passaggio di 1,5 e 2,0 mm sono disponibili in PP naturale o PPS nero."),
  "female-thread-adapters/y": entry("Raccordo a Y con filettatura femmina", "Usare un raccordo UY per dividere o riunire il flusso attraverso rami obliqui. Tutte e tre le porte hanno filettatura femmina 1/4-28 UNF. Scegliere il diametro di passaggio e verificare il percorso delle linee adiacenti.", "I raccordi UY dividono o riuniscono il flusso attraverso due rami obliqui. Tutte e tre le porte hanno filettatura femmina 1/4-28 UNF. I diametri di passaggio sono 1,0, 1,5 e 2,0 mm. Il corpo è in PP naturale."),
  "female-thread-adapters/bulkhead": pmu,
  "bulkhead-barbed-fittings/pmb": entry("Raccordo diritto portagomma passaparete", "Il filetto di montaggio centrale e il dado fissano il raccordo PMB al pannello. I portagomma collegano i tubi sui due lati. Verificare i diametri interni dei tubi sui due lati, il foro di montaggio, lo spessore massimo del pannello e il dado abbinato.", "Il raccordo PMB porta la linea del fluido attraverso un pannello e si fissa con filetto centrale e dado. Verificare il diametro interno del tubo, le dimensioni del foro e lo spessore massimo del pannello per il modello scelto."),
  "filters/inline-filter": entry("Filtro per liquidi in linea per circuiti fluidici di strumenti", "I filtri in linea F-PE hanno un mezzo filtrante in HDPE in un corpo in PP e sono adatti a tubi di 3,2 mm di diametro interno. Scegliere il grado 40–60 μm o 80–100 μm in base alle particelle da trattenere, quindi verificare la perdita di carico alla portata richiesta.", "I filtri F-PE hanno un mezzo filtrante in HDPE e un corpo in PP e sono adatti a tubi di 3,2 mm di diametro interno. Scegliere il grado 40–60 μm o 80–100 μm in base alle particelle da trattenere e alla perdita di carico ammessa."),
  "filters/diaphragm-check-valve": checkValve,
  "hard-tube-fittings/flat-bottom": entry("Raccordi per tubi con estremità flangiata", "Collegare un tubo già flangiato a una porta filettata a fondo piatto. Abbinare diametro esterno del tubo, filetto della porta e rondella di appoggio per il raccordo standard o compatto."),
  "hard-tube-fittings/ferrule": entry("Raccordi a ogiva senza flangia per tubi rigidi", "Un’ogiva compatibile serra e sigilla il tubo senza flangiarlo in precedenza. Verificare diametro esterno del tubo, filetto della porta, ogiva e spazio per la chiave."),
  "hard-tube-fittings/retaining-ring": entry("Raccordi e kit con anello di compressione per tubi rigidi", "Collegare il tubo rigido preparato usando un kit con anello di compressione compatibile. Verificare il filetto della porta e il diametro esterno del tubo prima di scegliere raccordo e kit."),
  "hard-tube-fittings/high-pressure": entry("Raccordi ad alta pressione per strumenti di analisi", "PNC e PNC6 sono raccordi monoblocco in PEEK. PNF è un kit composto da raccordo in acciaio inossidabile e ogiva. Alcune versioni sono adatte a tubi con diametro esterno di 1,6 mm e a porte coniche 10-32 UNF. I raccordi diritti PU e i raccordi a T PUT consentono collegamenti in linea e derivazioni. Verificare pressione nominale, diametro di passaggio e geometria della porta del modello prescelto."),
  "hard-tube-fittings/plugs": entry("Tappi filettati M6×1 e 1/4-28 UNF per porte fluidiche di strumenti", "I tappi HBL, HBL6 e HBL6X chiudono porte inutilizzate con filetto M6×1 o 1/4-28 UNF. L’HBL zigrinato in PVDF ha la testa da 9,4 mm e misura 16,8 mm in M6×1 o 16,5 mm in 1/4-28 UNF. L’HBL6 sottile in PPS misura 6,3 mm di diametro esterno e 21,5 mm di lunghezza. L’HBL6X in PVDF con intaglio misura 6,5 mm di lunghezza."),
  "hard-tube-fittings/flat-bottom/hf": {
    title: "Raccordo standard HF in PEEK, PVDF o PPS per estremità flangiate",
    cardDescription: "Raccordo standard per tubo con estremità flangiata, disponibile in PEEK, PVDF o PPS. La testa ha diametro 8,2 mm e la lunghezza totale è 20,5 mm. Le versioni M6×1 e 1/4-28 UNF sono adatte a tubi con diametro esterno di 1,6, 2,0, 2,5, 3,0 o 3,2 mm. Si abbina a una rondella di appoggio e a un tubo rigido per formare un collegamento flangiato.",
    paragraphs: [
      "La serie HF è un raccordo standard per estremità flangiate, con testa a zigrinatura diritta. Il diametro della testa è 8,2 mm e la lunghezza totale è 20,5 mm. Collega tubi rigidi a pompe, valvole e moduli fluidici negli strumenti di analisi e nelle apparecchiature automatizzate per la gestione dei liquidi. La porta deve avere un filetto compatibile e una superficie di tenuta piana sul fondo.",
      "I corpi sono disponibili in PEEK, PVDF o PPS con filetto M6×1 o 1/4-28 UNF. La serie copre diametri esterni del tubo di 1,6, 2,0, 2,5, 3,0 e 3,2 mm. È possibile ordinare il raccordo da solo o con una rondella di appoggio compatibile in acciaio inossidabile, PEEK o PTFE. La disponibilità della rondella dipende dal filetto e dal diametro esterno effettivo del tubo.",
      "Raccordo, rondella di appoggio compatibile e tubo rigido con estremità già flangiata formano un collegamento flangiato. Durante il serraggio, la rondella sostiene la flangia del tubo mentre questa viene premuta contro la superficie di tenuta della porta.",
    ],
  },
  "hard-tube-fittings/flat-bottom/hfl": {
    title: "Raccordi HFL in PVDF per tubi flangiati e porte a fondo piatto",
    cardDescription: "Raccordo corto in PVDF con testa di diametro 10 mm e lunghezza totale 16,5 mm. È disponibile con M6×1 e 1/4-28 UNF per tubi con diametro esterno di 1,6, 2,0, 2,5, 3,0 o 3,2 mm. Il corpo corto si adatta ai collegamenti flangiati con spazio assiale limitato alla porta.",
    paragraphs: [
      "La serie HFL è un raccordo corto per estremità flangiate con testa zigrinata di 10 mm e lunghezza totale di 16,5 mm. Il corpo corto è adatto ai tubi rigidi con spazio assiale limitato in strumenti di analisi e apparecchiature automatizzate per la gestione dei liquidi. La porta deve avere un filetto compatibile e una superficie di tenuta piana sul fondo.",
      "Il corpo è in PVDF, con filetto M6×1 o 1/4-28 UNF. Scegliere il raccordo in base al diametro esterno effettivo del tubo, pari a 1,6, 2,0, 2,5, 3,0 o 3,2 mm. A seconda del filetto e della misura del tubo, è possibile ordinare il raccordo da solo o con una rondella di appoggio compatibile in acciaio inossidabile, PEEK o PTFE.",
      "Il raccordo si abbina a una rondella di appoggio compatibile e a un tubo rigido con estremità già flangiata per formare un collegamento flangiato con corpo corto.",
    ],
  },
  "hard-tube-fittings/flat-bottom/hf6": {
    title: "Raccordi compatti HF6 per estremità flangiate e porte ravvicinate",
    cardDescription: "Raccordo compatto per estremità flangiate in PEEK, PVDF o PPS. La testa ha diametro 6,4 mm e la lunghezza totale è 17,6 mm. Le versioni M6×1 e 1/4-28 UNF sono adatte a tubi con diametro esterno di 1,6, 2,0, 2,5, 3,0 o 3,2 mm. Abbinato a una rondella di appoggio e a un tubo rigido, il corpo stretto è adatto a collegamenti flangiati su porte ravvicinate.",
    paragraphs: [
      "La serie HF6 è un raccordo compatto per estremità flangiate con testa di diametro 6,4 mm e lunghezza totale 17,6 mm. La testa piccola e il corpo corto sono adatti a porte ravvicinate negli strumenti di analisi e nei moduli fluidici automatizzati. La porta di accoppiamento deve avere un filetto compatibile e una superficie di tenuta piana sul fondo.",
      "I corpi sono disponibili in PEEK, PVDF o PPS con filetto M6×1 o 1/4-28 UNF. La serie copre diametri esterni del tubo di 1,6, 2,0, 2,5, 3,0 e 3,2 mm. È possibile ordinare il raccordo da solo o con una rondella di appoggio compatibile in acciaio inossidabile, PEEK o PTFE. La disponibilità della rondella dipende dal filetto e dal diametro esterno effettivo del tubo.",
      "Raccordo, rondella di appoggio compatibile e tubo rigido con estremità già flangiata formano un collegamento flangiato compatto per porte ravvicinate.",
    ],
  },
  "hard-tube-fittings/flat-bottom/hfl6": {
    title: "Raccordi HFL6 con testa sottile per estremità flangiate e porte a fondo piatto",
    cardDescription: "Le versioni M6×1 e 1/4-28 UNF hanno il corpo in PPS, la testa da 6 mm e una lunghezza totale di 20 mm. La versione miniatura 6-40 UNF ha un corpo in PEEK di 4,2 mm di diametro e 9 mm di lunghezza, per tubi con diametro esterno di 1,6 mm. Entrambe le costruzioni si abbinano a rondella di appoggio e tubo rigido per collegamenti flangiati su porte a fondo piatto.",
    paragraphs: [
      "La serie HFL6 è un raccordo a testa sottile per estremità flangiate. Le versioni M6×1 e 1/4-28 UNF hanno testa di diametro 6 mm e lunghezza totale 20 mm. La versione miniatura 6-40 UNF ha il corpo di diametro 4,2 mm e lunghezza 9 mm. La serie è adatta a collegamenti di tubi rigidi in strumenti di analisi e apparecchiature automatizzate per liquidi con spazio limitato intorno alla porta. La porta deve avere filetto compatibile e superficie di tenuta piana sul fondo.",
      "Le versioni M6×1 e 1/4-28 UNF hanno un corpo in PPS. M6×1 è adatto a tubi con diametro esterno di 1,6, 2,0, 3,0 o 3,2 mm e 1/4-28 UNF a 2,5, 3,0 o 3,2 mm. La versione miniatura 6-40 UNF ha un corpo in PEEK ed è adatta a tubi con diametro esterno di 1,6 mm. È possibile ordinare il raccordo da solo o con una rondella di appoggio abbinata al filetto e al diametro esterno del tubo. Nella configurazione flangiata, la versione miniatura 6-40 UNF usa la rondella di appoggio WS-27 in acciaio inossidabile.",
      "Il raccordo e la rondella di appoggio scelti si abbinano a un tubo rigido con estremità già flangiata per formare il collegamento flangiato.",
    ],
  },
  "hard-tube-fittings/ferrule/hn": {
    title: "Raccordi HN a ogiva senza flangia con corpo in POM, PEEK, PVDF o PPS",
    cardDescription: "Raccordo standard senza flangia con testa di diametro 8,2 mm e lunghezza totale 18,1 mm. È disponibile con filetto M6×1 o 1/4-28 UNF. I modelli in PEEK e PVDF sono a catalogo online. Le specifiche della serie comprendono anche POM e PPS. Si abbina a un’ogiva e a un tubo rigido per una connessione senza flangia.",
    paragraphs: [
      "La serie HN è un raccordo standard a ogiva senza flangia, con testa zigrinata di 8,2 mm di diametro e lunghezza totale di 18,1 mm. Collega tubi rigidi a pompe, valvole e moduli fluidici negli strumenti di analisi e di automazione di laboratorio. La porta deve avere filetto compatibile e superficie di tenuta piana.",
      "Il configuratore online offre corpi in PEEK o PVDF con filettatura M6×1 o 1/4-28 UNF. Una misura del corpo si adatta a tubi con diametro esterno di 1,6 mm, l’altra a 2,0, 2,5, 3,0 o 3,2 mm. Scegliere il raccordo da solo o con un’ogiva CL-0X in ETFE o PP adatta al diametro esterno effettivo del tubo.",
      "Montare raccordo e ogiva sull’estremità del tubo tagliata perpendicolarmente per creare una connessione senza flangia. Il serraggio comprime l’ogiva, che stringe l’esterno del tubo e fa tenuta sulla superficie della porta.",
    ],
  },
  "hard-tube-fittings/ferrule/hnf": {
    title: "Raccordi HNF in PVDF a ogiva senza flangia per porte M6×1 o 1/4-28 UNF",
    cardDescription: "Raccordo corto in PVDF senza flangia, con testa da 10 mm e lunghezza totale 16,5 mm. Entrambe le versioni M6×1 e 1/4-28 UNF coprono diametri esterni del tubo di 1,6, 2,0, 2,5, 3,0 e 3,2 mm. Si abbina a un’ogiva e a un tubo rigido per collegamenti con spazio assiale limitato.",
    paragraphs: [
      "La serie HNF è un raccordo corto a ogiva senza flangia, con testa zigrinata da 10 mm e lunghezza totale di 16,5 mm. È adatta a collegamenti di tubi rigidi con spazio assiale limitato. Prima del montaggio, verificare filetto, profondità e superficie piana di tenuta della porta.",
      "Il corpo è in PVDF e disponibile con filetto M6×1 o 1/4-28 UNF. Per entrambe le filettature ci sono raccordi dedicati a tubi con diametro esterno di 1,6, 2,0, 2,5, 3,0 e 3,2 mm. Il configuratore online consente di scegliere il raccordo da solo o con un’ogiva CL-0 in ETFE o PP della misura adatta.",
      "Montare il corpo corto e l’ogiva compatibile sull’estremità del tubo tagliata perpendicolarmente. Il serraggio comprime l’ogiva intorno al tubo e la porta in appoggio sulla superficie di tenuta della porta.",
    ],
  },
  "hard-tube-fittings/ferrule/hn6": {
    title: "Raccordi compatti HN6 a ogiva senza flangia per porte fluidiche ravvicinate",
    cardDescription: "Raccordo compatto senza flangia, con testa da 6,4 mm e lunghezza totale 15,5 mm. Le versioni a catalogo in PEEK o PVDF coprono porte M6×1 e 1/4-28 UNF. Il corpo stretto si adatta a collegamenti con ogiva e tubo rigido su porte ravvicinate.",
    paragraphs: [
      "La serie HN6 è un raccordo compatto a ogiva senza flangia, con testa di diametro 6,4 mm e lunghezza totale di 15,5 mm. La testa piccola e il corpo corto si adattano a porte ravvicinate negli strumenti di analisi e nei moduli fluidici automatizzati.",
      "Il configuratore online offre corpi in PEEK e PVDF. Le versioni M6×1 coprono diametri esterni del tubo di 1,6, 2,0, 2,5, 3,0 e 3,2 mm. Le versioni 1/4-28 UNF attualmente a catalogo sono adatte a tubi con diametro esterno di 1,6 mm. Scegliere il raccordo da solo o con un’ogiva CL-0X in ETFE o PP adatta al diametro esterno effettivo del tubo.",
      "Montare raccordo e ogiva sull’estremità del tubo tagliata perpendicolarmente per una connessione compatta senza flangia. Il serraggio comprime l’ogiva intorno al tubo e la porta in appoggio sulla superficie di tenuta della porta.",
    ],
  },
  "hard-tube-fittings/ferrule/hnf6": {
    title: "Raccordi HNF6 a ogiva senza flangia con testa sottile in PPS per tubi rigidi",
    cardDescription: "Raccordo ad ogiva senza flangia in PPS, con testa sottile da 6 mm e lunghezza totale 20 mm. La serie è adatta a porte M6×1 e 1/4-28 UNF. La testa sottile lascia più spazio attorno alla porta con ogiva e tubo rigido montati.",
    paragraphs: [
      "La serie HNF6 è un raccordo a ogiva senza flangia con testa sottile di diametro 6 mm e lunghezza totale 20 mm. La testa stretta lascia più spazio intorno a porte e componenti vicini. Durante la scelta, verificare lo spazio assiale e la profondità della porta.",
      "Il corpo è in PPS. Le versioni M6×1 si adattano a tubi con diametro esterno di 1,6, 2,0, 2,5, 3,0 o 3,2 mm. Le versioni 1/4-28 UNF attualmente a catalogo si adattano a tubi con diametro esterno di 2,5, 3,0 o 3,2 mm. Nel configuratore online si può scegliere il raccordo da solo o con un’ogiva CL-0 in ETFE o PP della misura adatta.",
      "Montare il raccordo e l’ogiva compatibile sull’estremità del tubo rigido tagliata perpendicolarmente. Il serraggio comprime l’ogiva che afferra il tubo e fa tenuta sulla superficie della porta.",
    ],
  },
  "hard-tube-fittings/ferrule/hne": {
    title: "Raccordo lungo HNE a ogiva in PP con 1/4-28 UNF per tubo di diametro esterno 3,2 mm",
    paragraphs: [
      "La serie HNE è un raccordo lungo a ogiva con zigrinatura e corpo in PP naturale. Collega tubi rigidi in strumenti di analisi e di automazione di laboratorio. Verificare lo spazio assiale e l’accesso al serraggio presso la porta.",
      "L’HNE-U28-32-PP-N ha filettatura 1/4-28 UNF e si adatta a un tubo rigido con diametro esterno di 3,2 mm. L’ogiva compatibile è la CL-0E-32-ET-N in ETFE.",
      "Montare il corpo allungato e l’ogiva sull’estremità del tubo tagliata perpendicolarmente per formare una connessione senza flangia. Serrando il raccordo, l’ogiva stringe l’esterno del tubo e fa tenuta sulla porta compatibile.",
    ],
  },
  "hard-tube-fittings/ferrule/hne6": {
    title: "Raccordo HNE6 a ogiva in PPS con testa esagonale e 1/4-28 UNF per tubo di diametro esterno 3,2 mm",
    paragraphs: [
      "La serie HNE6 è un raccordo compatto a ogiva con testa esagonale e corpo in PPS nero. La testa esagonale offre superfici di presa per la chiave. Verificare che la chiave raggiunga il raccordo e abbia spazio per ruotare.",
      "L’HNE6-U28-32-PS-B ha filettatura 1/4-28 UNF e si adatta a un tubo rigido con diametro esterno di 3,2 mm. L’ogiva compatibile è la CL-0E-32-ET-N in ETFE.",
      "Montare raccordo e ogiva sull’estremità del tubo tagliata perpendicolarmente e inserirli nella porta compatibile. Il serraggio della testa esagonale comprime l’ogiva, che stringe il tubo e forma la tenuta.",
    ],
  },
  "hard-tube-fittings/retaining-ring/hsf6": {
    title: "Raccordo HSF6 senza flangia con anello di compressione per porte M6×1 o 1/4-28 UNF",
    cardDescription: "Raccordo con anello di compressione in PPS nero per M6×1 e in PPS nero o PEEK naturale per 1/4-28 UNF. I corpi in PPS e PEEK illustrati sono lunghi rispettivamente 20 mm e 15,5 mm. Il kit CL-1S abbina una bussola di compressione in acciaio inossidabile a una rondella di tenuta in PEEK per il montaggio su tubi rigidi. Gli assemblaggi standard coprono tubi con diametro esterno di 1,6, 2,0, 2,5, 3,0 e 3,2 mm.",
    paragraphs: [
      "La serie HSF6 usa un anello di compressione per collegare tubi rigidi in strumenti di analisi e apparecchiature fluidiche automatizzate. È disponibile con filettatura M6×1 e 1/4-28 UNF. Nella scelta del raccordo, verificare il filetto e la superficie di tenuta della porta.",
      "I raccordi M6×1 hanno il corpo in PPS nero. Le versioni 1/4-28 UNF sono in PPS nero o PEEK naturale. I corpi illustrati in PPS e PEEK misurano rispettivamente 20 mm e 15,5 mm di lunghezza.",
      "Abbinare il raccordo HSF6 a un kit CL-1S che comprende una bussola di compressione in acciaio inossidabile e una rondella di tenuta in PEEK. Gli assemblaggi standard coprono tubi con diametro esterno di 1,6, 2,0, 2,5, 3,0 e 3,2 mm. Scegliere il raccordo in base al filetto e alla gamma di misure dei tubi, quindi abbinare il kit al diametro esterno effettivo del tubo.",
    ],
  },
  "hard-tube-fittings/retaining-ring/hfl6-u40": entry("Raccordo HFL6-U40 in PEEK con anello di compressione e 6-40 UNF per tubo da 1,6 mm di diametro esterno", "Raccordo miniatura 6-40 UNF con corpo in PEEK naturale di 4,2 mm di diametro e 9 mm di lunghezza. Si abbina a un kit miniatura con anello di compressione e a un tubo rigido con diametro esterno di 1,6 mm per formare un collegamento compatto."),
  "hard-tube-fittings/retaining-ring/cl-1": {
    title: "Kit CL-1 con anello di compressione per tubi rigidi di strumenti",
    cardDescription: "Ogni kit comprende una bussola di compressione in acciaio inossidabile e una rondella di tenuta in PEEK. Il CL-1S si abbina all’HSF6 e copre tubi con diametro esterno di 1,6, 2,0, 2,5, 3,0 e 3,2 mm. Il kit miniatura CL-1X-16 si abbina all’HFL6-U40 e a un tubo con diametro esterno di 1,6 mm.",
    paragraphs: [
      "La serie CL-1 comprende kit con anello di compressione per tubi rigidi nei circuiti fluidici degli strumenti. Ogni kit include una bussola di compressione in acciaio inossidabile che fissa l’estremità del tubo e una rondella di tenuta in PEEK che si appoggia contro la porta di accoppiamento.",
      "I kit CL-1S si abbinano ai raccordi HSF6 e sono disponibili per tubi con diametro esterno di 1,6, 2,0, 2,5, 3,0 e 3,2 mm. Il kit miniatura CL-1X-16 si abbina a un raccordo HFL6-U40 con filetto 6-40 UNF e a un tubo con diametro esterno di 1,6 mm.",
      "Verificare prima la serie del raccordo, quindi abbinare bussola e rondella al diametro esterno effettivo del tubo. Seguire la procedura di montaggio del kit scelto e portare l’estremità del tubo a filo con la superficie della rondella di tenuta.",
    ],
  },
  "hard-tube-fittings/high-pressure/pnc": {
    ...entry("Raccordo monoblocco PNC ad alta pressione in PEEK per porte coniche 10-32 UNF", "Raccordo monoblocco ad alta pressione in PEEK con testa da 9,15 mm e lunghezza totale 20,8 mm. Collega un tubo rigido con diametro esterno di 1,6 mm a una porta conica compatibile 10-32 UNF. La resistenza alla pressione indicata è 25 MPa."),
    cardTitle: "Raccordo monoblocco PNC in PEEK per HPLC e porte coniche 10-32 UNF",
  },
  "hard-tube-fittings/high-pressure/pnc6": {
    ...entry("Raccordo PNC6 ad alta pressione in PEEK con testa sottile per tubi da 1,6 mm di diametro esterno", "Raccordo monoblocco ad alta pressione in PEEK con testa sottile da 7,33 mm e lunghezza totale 28,1 mm. Collega un tubo rigido con diametro esterno di 1,6 mm a una porta conica compatibile 10-32 UNF. La testa più piccola riduce l’ingombro radiale attorno al collegamento. La resistenza alla pressione indicata è 25 MPa."),
    cardTitle: "Raccordo PNC6 in PEEK con testa sottile per HPLC e porte coniche 10-32 UNF",
  },
  "hard-tube-fittings/high-pressure/pnf": {
    ...entry("Kit PNF di raccordo ad alta pressione in acciaio inossidabile con ogiva per 10-32 UNF", "Kit ad alta pressione con raccordo in acciaio inossidabile e ogiva metallica separata. La testa ha diametro 7,3 mm e il corpo del raccordo è lungo 18,4 mm. Collega un tubo rigido con diametro esterno di 1,6 mm a una porta conica compatibile 10-32 UNF. La resistenza alla pressione indicata è 25 MPa."),
    cardTitle: "Kit PNF di raccordo e ogiva in acciaio inossidabile per HPLC e porte coniche 10-32 UNF",
  },
  "hard-tube-fittings/high-pressure/pu": {
    ...entry("Raccordo diritto PU ad alta pressione con filettatura femmina e passaggio da 0,8 mm", "Raccordo diritto ad alta pressione in acciaio inossidabile con corpo largo 8 mm e diametro di passaggio di 0,8 mm. La versione da 21,8 mm unisce due attacchi 10-32 UNF. Quella da 18,4 mm unisce un attacco 10-32 UNF a un attacco 1/4-28 UNF. La resistenza alla pressione indicata è 25 MPa per entrambe."),
    cardTitle: "Raccordo diritto PU ad alta pressione con passaggio da 0,8 mm per strumenti di analisi",
  },
  "hard-tube-fittings/high-pressure/put": {
    ...entry("Raccordo a T PUT ad alta pressione con tre porte 10-32 UNF e passaggio da 0,5 mm", "Raccordo a T ad alta pressione in acciaio inossidabile con corpo di diametro 23,4 mm e diametro di passaggio di 0,5 mm. Le tre porte femmina 10-32 UNF permettono di dividere una linea in due rami o riunire due rami in una linea. La resistenza alla pressione indicata è 25 MPa."),
    cardTitle: "Raccordo a T PUT ad alta pressione 10-32 UNF con passaggio da 0,5 mm per strumenti di analisi",
  },
  "hard-tube-fittings/plugs/hbl": {
    ...entry("Tappo filettato con testa zigrinata", "Tappo in PVDF con testa zigrinata da 9,4 mm per chiudere porte fluidiche inutilizzate degli strumenti. La versione M6×1 misura 16,8 mm di lunghezza e quella 1/4-28 UNF misura 16,5 mm. Verificare filetto e superficie di tenuta della porta."),
    cardTitle: "Tappo filettato HBL zigrinato in PVDF per porte M6×1 o 1/4-28 UNF",
  },
  "hard-tube-fittings/plugs/hbl6": {
    ...entry("Tappo filettato compatto", "Tappo compatto in PPS con diametro esterno di 6,3 mm e lunghezza totale di 21,5 mm. È disponibile con M6×1 e 1/4-28 UNF. La presa sottile è adatta a porte con spazio radiale limitato. Verificare la profondità della porta e l’accesso per l’utensile."),
    cardTitle: "Tappo filettato HBL6 in PPS con testa sottile per porte M6×1 o 1/4-28 UNF",
  },
  "hard-tube-fittings/plugs/hbl6x": {
    ...entry("Tappo filettato tipo vite senza testa", "Tappo in PVDF con intaglio, tipo vite senza testa, di lunghezza totale 6,5 mm. È disponibile con M6×1 e 1/4-28 UNF. Il corpo corto è adatto a montaggi con spazio assiale limitato. Verificare la profondità di filettatura disponibile e l’accesso per un utensile a lama piatta."),
    cardTitle: "Tappo filettato HBL6X in PVDF con intaglio per porte M6×1 o 1/4-28 UNF",
  },
};

const directDetails: Record<string, ItalianFittingCatalogueCopy> = {
  "fittings/female-thread-adapters/pmu-m12-u28-20-pp-n": entry(pmu.title, pmuCard),
  "fittings/check-valves/cv-be-32-pp-n": checkValve,
  "fittings/degassing-modules/ef-ag3-b": degasser,
};

const selectionPrefix = "fittings/selection";

export const italianFittingCatalogueCopySegments = Object.keys(selectionCopy).map(key =>
  key ? [...selectionPrefix.split("/"), ...key.split("/")] : selectionPrefix.split("/"),
);

export function getItalianFittingCatalogueCopy(segments: readonly string[]): ItalianFittingCatalogueCopy | undefined {
  const path = segments.join("/");
  if (path === selectionPrefix) return selectionCopy[""];
  if (path.startsWith(`${selectionPrefix}/`)) return selectionCopy[path.slice(selectionPrefix.length + 1)];
  return directDetails[path];
}
