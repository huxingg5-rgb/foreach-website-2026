type GermanFittingCatalogueCopy = {
  title: string;
  paragraphs: string[];
  cardTitle?: string;
  cardDescription?: string;
};

const entry = (title: string, paragraph: string, cardDescription?: string): GermanFittingCatalogueCopy => ({
  title,
  paragraphs: [paragraph],
  cardDescription,
});

const pmuCard = "Die PMU-Schottverschraubung verbindet die Fluidikleitungen auf beiden Seiten einer Montageplatte und wird mit einer passenden Mutter befestigt. Beide Anschlüsse besitzen ein Innengewinde 1/4-28 UNF. Der Durchlass hat einen Durchmesser von 2,0 mm. Das Montagegewinde ist M12×1,5 und die Platte darf bis zu 12,5 mm dick sein. Das Gehäuse besteht aus naturfarbenem PP.";

const pmu = entry(
  "Schottverschraubung mit Innengewinde",
  "Der PMU-Verbinder wird mit einem Außengewinde M12×1,5 und einer Mutter an einer Montageplatte befestigt. Beide Fluidikanschlüsse besitzen ein Innengewinde 1/4-28 UNF. Der Durchlass hat einen Durchmesser von 2,0 mm. Prüfen Sie vor dem Einbau die Einbauöffnung und die Plattendicke anhand der Zeichnung.",
  pmuCard,
);

const checkValve = entry(
  "Membran-Rückschlagventil mit Schlauchtüllen",
  "Das Rückschlagventil CV-BE hat ein Gehäuse aus PP und eine Membran aus EPDM. Beide Schlauchtüllen passen zu Schläuchen mit 3,2 mm Innendurchmesser. Montieren Sie das Ventil in der am Gehäuse angegebenen Durchflussrichtung. Prüfen Sie Öffnungsdruck, Durchfluss in Vorwärtsrichtung und Dichtheit in Sperrrichtung.",
  "Das CV-BE verhindert den Rückfluss in Fluidikleitungen. Das Gehäuse besteht aus PP, die Membran aus EPDM. Beide Schlauchtüllen passen zu Schläuchen mit 3,2 mm Innendurchmesser. Prüfen Sie den Öffnungsdruck, den Durchfluss in Vorwärtsrichtung und die Dichtheit in Sperrrichtung unter den tatsächlichen Betriebsbedingungen.",
);

const degasser = entry(
  "Hohlfaser-Membranentgaser für Tintenstrahltinte",
  "Der EF-AG3-B entfernt gelöste Gase aus der durch die Zuleitung strömenden Tinte mithilfe von Hohlfasermembranen. Beide Flüssigkeitsanschlüsse und der Vakuumanschluss haben ein Innengewinde 1/8 NPT.",
);

const selectionCopy: Record<string, GermanFittingCatalogueCopy> = {
  "": {
    title: "Mikrofluidik-Fittings und Fluidikzubehör",
    paragraphs: [
      "Klären Sie zuerst, was an beiden Enden angeschlossen wird und wie die Leitung verläuft. Wählen Sie zum Verbinden, Umlenken oder Verzweigen flexibler Schläuche die passende Bauform und stimmen Sie jedes Ende auf den Schlauchinnendurchmesser (ID) ab. Prüfen Sie bei starren Leitungen den Außendurchmesser (OD) und die Dichtfläche am Anschluss. Wenn ein flexibler Schlauch an eine Pumpe oder ein Ventil angeschlossen wird, prüfen Sie Gewinde und Dichtstelle. Wählen Sie danach die Schlauchtülle passend zum Schlauchinnendurchmesser. Für Leitungen durch Gehäuse oder Trennwände wählen Sie die Schottdurchführung anhand der Einbauöffnung, der Plattendicke und der Leitungsabmessungen auf beiden Seiten.",
      "Für Leitungen mit häufigem Wechsel von Reagenzflaschen, Spülflüssigkeitsbehältern oder Abfallbehältern wählen Sie eine lösbare Verbindung anhand der Verriegelung und der Frage, ob der Durchfluss beim Trennen unterbrochen werden muss. Ein Inline-Filter hält Partikel zurück. Ein Rückschlagventil begrenzt den Rückfluss. Ein Membranentgaser entfernt gelöste Gase und verringert die Blasenbildung beim Austreten des Gases aus der Flüssigkeit.",
    ],
  },
  "hard-tube-fittings": {
    title: "Fittings für starre Leitungen in Mikrofluidiksystemen",
    paragraphs: [
      "FOREACH-Fittings verbinden [starre Leitungen](/de/products/tubing/) mit Geräteanschlüssen in Analysensystemen, der In-vitro-Diagnostik und der Laborautomation. Zur Auswahl stehen Flachboden-Fittings für aufgebördelte Leitungsenden, bördellose Fittings mit Klemmkonus, Klemmring-Fittings und Hochdruck-Fittings. Verschließen Sie freie Anschlüsse mit einem Gewindestopfen. Prüfen Sie das Anschlussgewinde, die Dichtgeometrie und den Leitungsaußendurchmesser, bevor Sie Stützscheibe, Klemmkonus oder Klemmringsatz auswählen.",
      "Je nach Modell sind Außendurchmesser von 1,6, 2,0, 2,5, 3,0 und 3,2 mm üblich. Bei Flachbodenanschlüssen kommen häufig M6×1 und 1/4-28 UNF zum Einsatz. Zum Hochdrucksortiment gehören Fittings für Leitungen mit 1,6 mm Außendurchmesser und konische Anschlüsse 10-32 UNF sowie gerade Verbinder und T-Stücke mit Innengewinde. Prüfen Sie den zulässigen Druck für das konkrete Modell und die montierte Verbindung.",
    ],
  },
  "barbed-fittings": entry("Schlauchtüllen für flexible Schläuche", "Schlauchtüllen, auch Tüllen-Schlauchverbinder genannt, verbinden flexible Schläuche. Verwenden Sie einen geraden Verbinder für eine gerade Leitungsführung, ein 90°-Winkelstück zum Umlenken, ein T-Stück für einen seitlichen Abzweig oder ein Y-Stück zum Aufteilen oder Zusammenführen unter einem Winkel. Ein Tüllen-Verschlussstopfen verschließt ein offenes Schlauchende. Wählen Sie nach Schlauchinnendurchmesser (ID). Gerade Verbinder, Winkelstücke, T-Stücke und Y-Stücke decken zusammen Schlauchinnendurchmesser von 1,6 bis 12,7 mm ab. Die Gehäuse bestehen meist aus PP oder PA. Einzelne gerade Reduzierverbinder sind auch aus PVDF erhältlich."),
  "thread-to-barbed-fittings": {
    title: "Gewindeanschlüsse mit Schlauchtülle",
    paragraphs: [
      "Klären Sie beim Anschluss eines flexiblen Schlauchs an das Gewinde einer Pumpe, eines Ventils oder eines Verteilers zuerst die Dichtstelle. Gerade SA-Fittings und SAL-Winkelstücke mit 90° dichten am Gewinde ab. SB, SBS und SBR dichten am flachen Anschlussboden ab. Verwenden Sie ein gerades Fitting, wenn vor dem Anschluss ausreichend Platz vorhanden ist, ein 90°-Winkelstück für einen seitlichen Abgang oder ein SBR-Fitting, wenn der Abgang bei der Montage ausgerichtet werden muss. Bei einem Gegenanschluss mit Außengewinde verwenden Sie einen SC-Adapter mit Innengewinde und Schlauchtülle.",
      "Je nach Bauform stehen M5×0,8, M6×1, 1/4-28 UNF, 10-32 UNF und ein spezielles Kegelgewinde zur Verfügung. Die Schlauchtüllen passen zu Schläuchen mit Innendurchmessern von 1,6 bis 4,8 mm. Die Gehäuse bestehen je nach Modell aus PP, PA oder POM.",
    ],
  },
  "luer-fittings": {
    title: "Luer-Lock-Verbinder für Gerätefluidik",
    paragraphs: [
      "Kombinieren Sie einen einteiligen männlichen Luer-Anschluss LP mit einem weiblichen Luer-Anschluss LS, um zwei flexible Schläuche gerade zu verbinden. Bei bereits fixiertem Schlauch eignet sich ein männlicher Luer-Anschluss LPR mit unabhängig anziehbarem Verriegelungsring. Kombinieren Sie für den Schalttafeleinbau einen weiblichen Luer-Anschluss PMLS mit einem männlichen Luer-Anschluss mit drehbarem oder festem Verriegelungsring. Verschließen Sie einen freien weiblichen LS-Anschluss mit dem männlichen Luer-Verschlussstopfen LPBL.",
      "Wählen Sie jede Seite separat für einen Schlauchinnendurchmesser von 1,6, 2,4 oder 3,2 mm. Die weiblichen PMLS-Anschlüsse zur Schalttafelmontage haben das Montagegewinde 1/4-28 UNF und passen zu Platten bis 3,5 mm Dicke. Die Gehäuse bestehen je nach Modell aus PP oder PA. Männliche Anschlüsse gibt es in Naturfarbe, Weiß, Schwarz, Rot, Grün, Blau, Orange und Gelb.",
    ],
  },
  "quick-connect-fittings": {
    title: "Schnellkupplungen für Gerätefluidik",
    paragraphs: [
      "Verwenden Sie diese Kupplungen an Reagenzflaschen, Spülflüssigkeitsbehältern, Abfallbehältern und abnehmbaren Fluidikmodulen. Bei der Wartung trennen Sie die beiden Kupplungshälften, während Schlauch oder Geräteanschluss mit ihrer jeweiligen Hälfte verbunden bleiben.",
      "Die Schlauchtüllen passen zu Innendurchmessern von 1,6, 3,2, 4,8, 6,4, 7,9, 9,5, 12,7 oder 19,0 mm. Als NPT-Außengewinde stehen 1/8-27 NPT, 1/4-18 NPT, 3/8-18 NPT und 1/2-14 NPT zur Verfügung.",
      "Q20 und Q40 sind mit weißem POM-Gehäuse und NBR-O-Ringen oder mit elfenbeinfarbenem PP-Gehäuse und EPDM-O-Ringen erhältlich. Q60 hat ein graues PP-Gehäuse und EPDM-O-Ringe.",
      "Wählen Sie für flexible Schläuche eine Schlauchtülle und für einen Geräteanschluss mit Gewinde den passenden NPT-Anschluss. Wählen Sie je nach Leitungsführung und Montagepunkt eine gerade, gewinkelte oder für den Schalttafeleinbau ausgelegte Bauform. Kombinieren Sie dann kompatible Stecker und Kupplungen derselben Serie. Verwenden Sie auf jeder Seite, die beim Trennen schließen soll, eine Hälfte mit Absperrventil. Für beidseitiges Absperren benötigen Sie einen Stecker und eine Kupplung mit je einem Absperrventil.",
    ],
  },
  "female-thread-adapters": {
    title: "Verbinder mit Innengewinde für Gerätefluidik",
    paragraphs: [
      "Verlängern Sie eine gerade Leitung mit einem Standardverbinder U oder mit einem quadratischen Verbinder US. Verwenden Sie ein UT-T-Stück für einen seitlichen Abzweig in einer geraden Hauptleitung oder ein Y-Stück UY zum Aufteilen oder Zusammenführen über zwei schräge Abzweige. Eine PMU-Schottverschraubung befestigt eine gerade Durchführung an der Montageplatte.",
      "Alle Fluidikanschlüsse eines Modells haben dasselbe Innengewinde, M6×1 oder 1/4-28 UNF. Die Durchlassdurchmesser betragen je nach Bauform 0,5, 1,0, 1,5 oder 2,0 mm. Als Gehäusewerkstoffe stehen je nach Modell naturfarbenes PP, schwarzes POM oder schwarzes PPS zur Verfügung. Der PMU-Verbinder hat zwei Anschlüsse mit Innengewinde 1/4-28 UNF und einen Durchlass von 2,0 mm. Befestigen Sie ihn mit dem Gewinde M12×1,5 und der Mutter an einer Platte bis 12,5 mm Dicke.",
    ],
  },
  "bulkhead-barbed-fittings": {
    title: "Schott-Tüllen für flexible Schläuche",
    paragraphs: [
      "Die Gehäuseschulter und die passende Mutter befestigen den PMB-Verbinder an einem Gerätegehäuse oder einer Trennwand und stellen eine gerade Verbindung zwischen den Schläuchen auf beiden Seiten her. Zuleitungen, Spülleitungen oder Ablaufleitungen lassen sich auf jeder Seite separat montieren und abziehen.",
      "Beide Enden passen zum selben Schlauchinnendurchmesser von 1,6, 2,4 oder 3,2 mm. Das Gehäuse besteht aus naturfarbenem PP oder weißem PA. Das mittige Montagegewinde ist 1/4-28 UNF und die maximale Plattendicke beträgt 3,5 mm. Prüfen Sie Größe und Form der Einbauöffnung anhand der Zeichnung. Planen Sie Platz zum Anziehen der Mutter und zum Aufschieben der Schläuche ein.",
    ],
  },
  "filters": {
    title: "Inline-Filter und Rückschlagventile für Gerätefluidik",
    paragraphs: [
      "Verwenden Sie einen Inline-Filter F-PE, um Partikel in einer Zuleitung zurückzuhalten. Prüfen Sie den Druckverlust beim gewünschten Durchfluss. Kann eine Flüssigkeit nach dem Abschalten der Pumpe aufgrund unterschiedlicher Füllstände durch eine Abzweigung zurückfließen, installieren Sie ein Membran-Rückschlagventil CV-BE in der angegebenen Durchflussrichtung. Prüfen Sie, ob die Druckdifferenz beim Anlaufen zum Öffnen ausreicht und das Ventil nach dem Abschalten in Sperrrichtung dicht hält.",
      "Beide Produkttypen passen zu Schläuchen mit 3,2 mm Innendurchmesser. F-PE-Filter verwenden ein HDPE-Filtermedium in einem Gehäuse aus PP und sind mit Filterfeinheiten von 40–60 μm oder 80–100 μm erhältlich. CV-BE-Rückschlagventile haben ein Gehäuse aus PP und eine Membran aus EPDM.",
    ],
  },
  "degassing-modules": {
    title: degasser.title,
    paragraphs: [
      "Bauen Sie den EF-AG3-B in die Tintenzuleitung eines industriellen Tintenstrahlsystems ein. Die Tinte strömt außen an den PMP-Hohlfasern vorbei. Gelöste Gase treten durch die Faserwände und werden über einen separaten Vakuumanschluss abgesaugt. Dadurch entstehen weniger Blasen, wenn sich Gase aus der Tinte lösen.",
      "Flüssigkeitseinlass, Flüssigkeitsauslass und Vakuumanschluss haben ein Innengewinde 1/8 NPT. Der maximale flüssigkeitsseitige Überdruck beträgt 200 kPa. Prüfen Sie die Entgasungsleistung und den flüssigkeitsseitigen Druckverlust beim tatsächlichen Tintendurchfluss, bei der tatsächlichen Tintentemperatur und beim vorliegenden absoluten Druck auf der Vakuumseite. Prüfen Sie die Verträglichkeit von Tinte und Reinigungsflüssigkeit mit den medienberührten Werkstoffen.",
    ],
  },
  "barbed-fittings/straight": entry("Gerader Schlauchverbinder mit Schlauchtüllen", "Gerade BA-Verbinder verlängern eine Leitung, ersetzen einen Abschnitt oder verbinden Schläuche unterschiedlicher Größe ohne Richtungswechsel. Verwenden Sie bei gleichem Innendurchmesser einen gleich großen Verbinder, bei unterschiedlichen Innendurchmessern einen Reduzierverbinder. Die Ausführungen mit gleich großen Tüllen passen zu Schlauchinnendurchmessern von 1,6 bis 6,4 mm. Reduzierverbinder decken auf der kleineren Seite 1,6 bis 6,4 mm und auf der größeren 2,4 bis 12,7 mm ab. Die Gehäuse bestehen meist aus PP oder PA. Einzelne Reduziergrößen sind auch aus PVDF erhältlich.", "Gerade BA-Verbinder verlängern eine Leitung oder verbinden Schläuche verschiedener Größen ohne Richtungswechsel. Die Ausführungen mit gleich großen Tüllen passen zu Schlauchinnendurchmessern von 1,6 bis 6,4 mm. Reduzierverbinder passen auf der kleineren Seite zu Innendurchmessern von 1,6 bis 6,4 mm und auf der größeren zu 2,4 bis 12,7 mm. Die Gehäuse bestehen aus PP oder PA. Einzelne Größen sind auch aus PVDF erhältlich."),
  "barbed-fittings/straight/equal": entry("Gerader Schlauchverbinder mit gleich großen Schlauchtüllen", "Verbindet zwei flexible Schläuche mit gleichem Innendurchmesser geradlinig.", "Verbindet zwei flexible Schläuche mit gleichem Innendurchmesser geradlinig. Beide Enden passen zu einem Schlauchinnendurchmesser von 1,6, 2,4, 3,2, 4,0 oder 6,4 mm. Das Gehäuse besteht aus PP oder PA."),
  "barbed-fittings/straight/reducing": entry("Gerader Reduzierverbinder mit Schlauchtüllen", "Verbindet Schläuche mit unterschiedlichen Innendurchmessern geradlinig. Wählen Sie den Verbinder nach dem tatsächlichen Schlauchinnendurchmesser auf jeder Seite.", "Verbindet flexible Schläuche mit unterschiedlichen Innendurchmessern geradlinig. Die kleinere Tülle passt zu Schlauchinnendurchmessern von 1,6 bis 6,4 mm, die größere zu 2,4 bis 12,7 mm. Es gibt 11 Größenkombinationen aus PP oder PA. Die Kombination 1,6 × 2,4 mm ist auch aus PVDF erhältlich."),
  "barbed-fittings/elbow": entry("Winkelstück mit Schlauchtüllen", "BL-Winkelstücke führen flexible Schläuche an Gehäuseecken, Trennwänden oder Wänden um 90° um. Bei passenden Innendurchmessern wählen Sie ein Winkelstück mit gleich großen Tüllen, bei unterschiedlichen Innendurchmessern ein Reduzierwinkelstück. Gleich große Tüllen passen zu Innendurchmessern von 1,6 bis 12,7 mm. Reduzierwinkelstücke sind in den Kombinationen 1,6 × 2,4 mm, 1,6 × 3,2 mm und 2,4 × 3,2 mm erhältlich. Das Gehäuse besteht aus PP oder PA. Planen Sie auf beiden Seiten Platz für die Montage und Demontage ein.", "BL-Winkelstücke lenken flexible Schläuche um 90° um. Ausführungen mit gleich großen Tüllen passen zu Schlauchinnendurchmessern von 1,6 bis 12,7 mm. Reduzierwinkelstücke sind in den Kombinationen 1,6 × 2,4 mm, 1,6 × 3,2 mm und 2,4 × 3,2 mm erhältlich. Das Gehäuse besteht je nach Größe aus PP oder PA."),
  "barbed-fittings/elbow/equal": entry("Winkelstück mit gleich großen Schlauchtüllen", "Beide Enden passen zu Schläuchen mit gleichem Innendurchmesser für eine rechtwinklige Umlenkung.", "Verbindet zwei flexible Schläuche mit gleichem Innendurchmesser im 90°-Winkel. Beide Anschlüsse passen zu Innendurchmessern von 1,6, 2,4, 3,2, 4,0, 6,4, 9,5 oder 12,7 mm. Das Gehäuse besteht aus PP oder PA, die Größe 12,7 mm aus PP."),
  "barbed-fittings/elbow/reducing": entry("Reduzierwinkelstück mit Schlauchtüllen", "Verbindet unterschiedliche Schlauchinnendurchmesser an einer rechtwinkligen Umlenkung.", "Verbindet flexible Schläuche mit verschiedenen Innendurchmessern im 90°-Winkel. Alle drei Größenkombinationen 1,6 × 2,4 mm, 1,6 × 3,2 mm und 2,4 × 3,2 mm sind in PP und PA erhältlich."),
  "barbed-fittings/tee": entry("T-Stück mit Schlauchtüllen", "BT-T-Stücke haben zwei Anschlüsse im geraden Durchgang und einen rechtwinkligen Abzweig. Die Hauptleitung kann gerade weitergeführt werden, während ein seitlicher Abzweig hinzukommt. Verwenden Sie gleich große Tüllen bei drei gleichen Schlauchinnendurchmessern und ein Reduzier-T-Stück, wenn der Abzweig oder ein Ende des Durchgangs einen anderen Durchmesser benötigt. Gleich große Tüllen passen zu Innendurchmessern von 1,6 bis 12,7 mm. Reduzier-T-Stücke passen im Durchgang zu 1,6 bis 9,5 mm und am Abzweig zu 1,6 bis 6,4 mm. Die Gehäuse bestehen aus PP oder PA.", "BT-T-Stücke ergänzen eine gerade Hauptleitung um einen senkrechten Abzweig. Ausführungen mit gleich großen Tüllen passen an allen drei Anschlüssen zu übereinstimmenden Schlauchinnendurchmessern von 1,6 bis 12,7 mm. Reduzierausführungen passen im Durchgang zu 1,6 bis 9,5 mm und am Abzweig zu 1,6 bis 6,4 mm. Das Gehäuse besteht je nach Größe aus PP oder PA."),
  "barbed-fittings/tee/equal": entry("T-Stück mit gleich großen Schlauchtüllen", "Alle drei Enden passen zu Schläuchen mit demselben Innendurchmesser für einen T-Abzweig.", "Fügt der Hauptleitung einen rechtwinkligen Abzweig mit gleichem Schlauchinnendurchmesser hinzu. Alle drei Anschlüsse passen zu einem Innendurchmesser von 1,6, 2,4, 3,2, 4,0, 6,4, 9,5 oder 12,7 mm. Die Gehäuse bestehen aus PP oder PA, die Größe 12,7 mm aus PP."),
  "barbed-fittings/tee/reducing": entry("Reduzier-T-Stück mit Schlauchtüllen", "Verbindet Schläuche mit unterschiedlichen Innendurchmessern in T-Form. Prüfen Sie den Schlauchinnendurchmesser an beiden Durchgangsanschlüssen und am seitlichen Abzweig.", "Ändert den Schlauchinnendurchmesser am seitlichen Abzweig oder an einem Durchgangsanschluss. Die Durchgangsanschlüsse passen zu Innendurchmessern von 1,6 bis 9,5 mm, der seitliche Abzweig zu 1,6 bis 6,4 mm. Es gibt 11 Größenkombinationen aus PP oder PA."),
  "barbed-fittings/y": entry("Y-Stück mit Schlauchtüllen", "BY-Verbinder haben einen gemeinsamen Anschluss und zwei schräge Abzweige. Sie teilen eine Leitung in zwei auf oder führen zwei Leitungen zusammen. Wählen Sie ein Y-Stück mit gleich großen Tüllen, wenn alle drei Schlauchinnendurchmesser übereinstimmen, oder ein Reduzier-Y-Stück, wenn die gemeinsame Leitung größer ist und beide Abzweige denselben kleineren Schlauchinnendurchmesser haben. Gleich große Tüllen passen zu Innendurchmessern von 1,6 bis 12,7 mm. Reduzierausführungen verbinden eine gemeinsame Leitung mit 2,4 oder 3,2 mm Innendurchmesser mit zwei Abzweigen von je 1,6 mm, oder eine gemeinsame Leitung mit 6,4 mm mit zwei Abzweigen von je 3,2 mm. Die Gehäuse bestehen aus PP oder PA.", "BY-Verbinder teilen den Durchfluss über zwei schräge Abzweige auf oder führen ihn zusammen. Die Ausführungen mit gleich großen Tüllen passen an allen drei Anschlüssen zu Schlauchinnendurchmessern von 1,6 bis 12,7 mm. Reduzierausführungen passen am gemeinsamen Anschluss zu Innendurchmessern von 2,4 bis 6,4 mm und an beiden Abzweigen zu Schläuchen mit je 1,6 oder 3,2 mm Innendurchmesser. Das Gehäuse besteht je nach Größe aus PP oder PA."),
  "barbed-fittings/y/equal": entry("Y-Stück mit gleich großen Schlauchtüllen", "Alle drei Enden passen zu Schläuchen mit gleichem Innendurchmesser für eine Y-Verbindung.", "Verbindet drei Schläuche mit gleichem Innendurchmesser, um den Durchfluss über zwei schräge Abzweige aufzuteilen oder zusammenzuführen. Die Größen 1,6, 2,4, 3,2, 4,0, 4,8, 6,4, 9,5 und 12,7 mm Innendurchmesser sind in PP oder PA erhältlich, die Größe 12,7 mm in PP."),
  "barbed-fittings/y/reducing": entry("Reduzier-Y-Stück mit Schlauchtüllen", "Verbindet Schläuche mit unterschiedlichen Innendurchmessern in Y-Form. Prüfen Sie den Schlauchinnendurchmesser am gemeinsamen Anschluss und an beiden Abzweigen.", "Verbindet einen gemeinsamen Leitungsabschnitt mit zwei Abzweigen desselben kleineren Innendurchmessers. Verfügbar sind eine gemeinsame Leitung mit 2,4 oder 3,2 mm Innendurchmesser und zwei Abzweige mit je 1,6 mm oder eine gemeinsame Leitung mit 6,4 mm und zwei Abzweige mit je 3,2 mm. Das Gehäuse besteht aus PP oder PA."),
  "barbed-fittings/plugs": entry("Verschlussstopfen mit Schlauchtülle", "BBL-Stopfen werden in ein flexibles Schlauchende gedrückt, um einen freien Abzweig oder eine vorübergehend unbenutzte Leitung zu verschließen. Sie sind aus PP oder PA für Schlauchinnendurchmesser von 1,6, 2,4 oder 3,2 mm erhältlich.", "BBL-Stopfen werden in ein flexibles Schlauchende gedrückt, um einen freien Abzweig oder eine vorübergehend unbenutzte Ablaufleitung zu verschließen. Sie sind aus PP oder PA für Schlauchinnendurchmesser von 1,6, 2,4 oder 3,2 mm erhältlich."),
  "thread-to-barbed-fittings/thread-seal": entry("Adapter mit Außengewinde und Schlauchtülle", "SA-Fittings verbinden einen Gewindeanschluss geradlinig mit einem flexiblen Schlauch. Prüfen Sie, ob die Dichtung am Gewinde erfolgt, und stimmen Sie dann Anschlussgewinde und Schlauchinnendurchmesser ab.", "Gerade SA-Fittings verbinden einen Geräteanschluss mit Innengewinde mit einem flexiblen Schlauch und dichten am Gewindeübergang ab. Die Ausführung 1/4-28 UNF passt zu Innendurchmessern von 1,6 bis 4,8 mm. Die Ausführung 10-32 UNF passt zu 3,2 mm Innendurchmesser und die mit Kegelgewinde 3,4 zu 2,4 oder 3,2 mm. Die Gehäuse bestehen je nach Modell aus PP oder PA."),
  "thread-to-barbed-fittings/bottom-seal": entry("Gewindeanschluss mit Schlauchtülle für Flachbodenanschlüsse", "SB- und SBS-Fittings sind für Geräteanschlüsse bestimmt, die am flachen Boden abdichten. Prüfen Sie Anschlussboden, Gewinde, Gegenabdichtung und Schlauchinnendurchmesser.", "Gerade SB- und SBS-Fittings verbinden Flachbodenanschlüsse mit Gewinde mit flexiblen Schläuchen. Die Dichtung entsteht durch Anpressen am Anschlussboden. Standard-SB-Fittings haben M5×0,8, M6×1 oder 1/4-28 UNF und passen zu Schlauchinnendurchmessern von 1,6 bis 4,0 mm. SB-Gehäuse bestehen je nach Modell aus PP, PA oder POM. Kurze SBS-Fittings haben ein Gewinde M6×1 und passen zu 2,4 oder 3,2 mm Schlauchinnendurchmesser. Die SBS-Gehäuse bestehen aus PP oder PA."),
  "thread-to-barbed-fittings/elbow": entry("90°-Winkelstück mit Gewinde und Schlauchtülle", "SAL-Winkelstücke ändern die Abgangsrichtung des Schlauchs an einem Gewindeanschluss. Wählen Sie nach Anschlussgewinde, Schlauchinnendurchmesser und dem für die Montage benötigten Freiraum.", "SAL-Winkelstücke führen einen flexiblen Schlauch im 90°-Winkel aus dem Gewindeanschluss heraus und dichten am Gewindeübergang ab. Die beiden Außengewindevarianten 10-32 UNF und 1/4-28 UNF passen zu Schläuchen mit 1,6 oder 3,2 mm Innendurchmesser und sind aus PP oder PA erhältlich."),
  "thread-to-barbed-fittings/swivel": entry("Ausrichtbare Gewinde-Schlauchtülle", "Bei SBR-Fittings lässt sich die Richtung des Schlauchabgangs während der Montage einstellen. Prüfen Sie den Gegenanschluss, den Schlauchinnendurchmesser und den nach dem Festziehen erforderlichen Platz für den Schlauch.", "Bei geraden, ausrichtbaren SBR-Fittings lässt sich die Lage der Schlauchtülle bei der Montage einstellen. Das Gewindeende dichtet am Anschlussboden. Der PP-Körper hat ein Außengewinde 1/4-28 UNF und passt zu Schläuchen mit 1,6, 2,4 oder 3,2 mm Innendurchmesser."),
  "thread-to-barbed-fittings/female-thread": entry("Adapter mit Innengewinde und Schlauchtülle", "SC-Fittings verbinden einen Geräteanschluss mit Außengewinde mit einem flexiblen Schlauch. Prüfen Sie die Anschlussmaße an beiden Enden und die Dichtmethode an der Gewindeseite.", "SC-Fittings verbinden starre Leitungsfittings mit Außengewinde mit flexiblen Schläuchen. Die Ausführung mit Innengewinde 1/4-28 UNF passt zu Schläuchen mit 1,6, 2,4 oder 3,2 mm Innendurchmesser. Die Ausführung mit Innengewinde M6×1 passt zu 1,6 oder 3,2 mm Innendurchmesser. Das Gehäuse besteht aus PP."),
  "female-thread-adapters/straight": entry("Gerader Verbinder mit Innengewinde", "Verbindet zwei Fluidikleitungen eines Geräts geradlinig. Wählen Sie je nach Gegenanschluss eine Ausführung mit M6×1 an beiden Anschlüssen oder 1/4-28 UNF an beiden Anschlüssen.", "Verbinder der Serie U verbinden zwei Fluidikleitungen gerade und haben einen Durchlassdurchmesser von 2,0 mm. Wählen Sie M6×1 an beiden Anschlüssen oder 1/4-28 UNF an beiden Anschlüssen. M6×1 ist aus naturfarbenem PP oder schwarzem POM erhältlich. Die Ausführung 1/4-28 UNF besteht aus naturfarbenem PP."),
  "female-thread-adapters/square": entry("Verbinder mit Innengewinde und quadratischem Gehäuse", "Das quadratische Gehäuse ist für gerade Verbindungen vorgesehen, bei denen der Einbauplatz geprüft werden muss. Beide Anschlüsse haben M6×1. Die Durchlassdurchmesser betragen 0,5, 1,0 oder 1,5 mm.", "US-Verbinder verbinden mit einem quadratischen Gehäuse zwei Fluidikleitungen geradlinig. Beide Anschlüsse haben ein Innengewinde M6×1. Es gibt Durchlassdurchmesser von 0,5, 1,0 oder 1,5 mm, jeweils aus naturfarbenem PP oder schwarzem POM."),
  "female-thread-adapters/tee": entry("T-Stück mit Innengewinde", "Ein UT-T-Stück ergänzt eine gerade Hauptleitung um einen seitlichen Abzweig, um Ströme innerhalb eines Geräts aufzuteilen oder zusammenzuführen. Alle drei Anschlüsse besitzen ein Innengewinde 1/4-28 UNF.", "Ein T-Stück der Serie UT ergänzt eine gerade Hauptleitung um einen seitlichen Abzweig, um Ströme aufzuteilen oder zusammenzuführen. Alle drei Anschlüsse besitzen ein Innengewinde 1/4-28 UNF. Die Durchlassdurchmesser von 1,5 und 2,0 mm sind jeweils aus naturfarbenem PP oder schwarzem PPS erhältlich."),
  "female-thread-adapters/y": entry("Y-Stück mit Innengewinde", "UY-Verbinder teilen den Durchfluss über schräge Abzweige auf oder führen ihn zusammen. Alle drei Anschlüsse haben ein Innengewinde 1/4-28 UNF. Wählen Sie den Durchlassdurchmesser und prüfen Sie die Verlegung benachbarter Leitungen.", "UY-Verbinder teilen den Durchfluss über zwei schräge Abzweige auf oder führen ihn zusammen. Alle drei Anschlüsse haben ein Innengewinde 1/4-28 UNF. Die Durchlassdurchmesser betragen 1,0, 1,5 und 2,0 mm. Das Gehäuse besteht aus naturfarbenem PP."),
  "female-thread-adapters/bulkhead": pmu,
  "bulkhead-barbed-fittings/pmb": entry("Gerade Schott-Tülle für flexible Schläuche", "Das mittige Montagegewinde und die Mutter befestigen den PMB-Verbinder an der Montageplatte. Die beiden Schlauchtüllen verbinden die Schläuche auf beiden Seiten. Prüfen Sie beide Schlauchinnendurchmesser, die Einbauöffnung, die maximale Plattendicke und die passende Mutter.", "Der PMB-Verbinder führt eine Fluidikleitung durch eine Montageplatte und wird mit dem mittigen Montagegewinde und einer Mutter befestigt. Prüfen Sie beim ausgewählten Modell den Schlauchinnendurchmesser, die Größe der Einbauöffnung und die maximale Plattendicke."),
  "filters/inline-filter": entry("Inline-Flüssigkeitsfilter für Gerätefluidik", "F-PE-Inline-Filter haben ein Filtermedium aus HDPE in einem Gehäuse aus PP und passen zu Schläuchen mit 3,2 mm Innendurchmesser. Wählen Sie 40–60 μm oder 80–100 μm nach der Größe der zurückzuhaltenden Partikel. Prüfen Sie danach den Druckverlust beim erforderlichen Durchfluss.", "F-PE-Filter haben ein Filtermedium aus HDPE in einem Gehäuse aus PP und passen zu Schläuchen mit 3,2 mm Innendurchmesser. Wählen Sie eine Filterfeinheit von 40–60 μm oder 80–100 μm anhand der zu entfernenden Partikel und des zulässigen Druckverlusts."),
  "filters/diaphragm-check-valve": checkValve,
  "hard-tube-fittings/flat-bottom": entry("Fittings für aufgebördelte Leitungsenden", "Schließen Sie eine vorgebördelte Leitung an einen Gewindeanschluss mit flachem Boden an. Stimmen Sie für das Standard- oder Kompakt-Fitting Leitungsaußendurchmesser, Anschlussgewinde und Stützscheibe ab."),
  "hard-tube-fittings/ferrule": entry("Bördellose Fittings mit Klemmkonus für starre Leitungen", "Ein passender Klemmkonus (Ferrule) hält die Leitung und dichtet sie ohne vorheriges Aufbördeln ab. Prüfen Sie Leitungsaußendurchmesser, Anschlussgewinde, Klemmkonus und Freiraum für den Schlüssel."),
  "hard-tube-fittings/retaining-ring": entry("Klemmring-Fittings und Klemmringsätze für starre Leitungen", "Schließen Sie eine vorbereitete starre Leitung mit einem passenden Klemmringsatz an. Prüfen Sie das Anschlussgewinde und den Leitungsaußendurchmesser, bevor Sie Fitting und Satz wählen."),
  "hard-tube-fittings/high-pressure": entry("Hochdruck-Fittings für Analysengeräte", "PNC und PNC6 sind einteilige PEEK-Fittings. Der PNF-Satz besteht aus einem Edelstahlfitting und einem Klemmkonus. Es gibt Ausführungen für Leitungen mit 1,6 mm Außendurchmesser und konische Anschlüsse 10-32 UNF. PU-Verbinder und PUT-T-Stücke eignen sich für gerade Verbindungen und Verzweigungen. Prüfen Sie Nenndruck, Durchlassdurchmesser und Anschlussgeometrie des jeweiligen Modells."),
  "hard-tube-fittings/plugs": entry("Gewindestopfen M6×1 und 1/4-28 UNF für Fluidikanschlüsse", "HBL, HBL6 und HBL6X verschließen unbenutzte Geräteanschlüsse mit M6×1 oder 1/4-28 UNF. Der gerändelte HBL aus PVDF hat einen Kopfdurchmesser von 9,4 mm. Er ist mit M6×1 16,8 mm lang und mit 1/4-28 UNF 16,5 mm. Der schlanke HBL6 aus PPS hat einen Außendurchmesser von 6,3 mm und ist 21,5 mm lang. Der geschlitzte HBL6X aus PVDF ist 6,5 mm lang."),
  "hard-tube-fittings/flat-bottom/hf": {
    title: "HF-Standardfitting aus PEEK, PVDF oder PPS für aufgebördelte Leitungen",
    cardDescription: "Standardfitting aus PEEK, PVDF oder PPS für aufgebördelte Leitungsenden. Der Kopf misst 8,2 mm im Durchmesser und die Gesamtlänge beträgt 20,5 mm. Die Ausführungen M6×1 und 1/4-28 UNF passen zu Leitungen mit 1,6, 2,0, 2,5, 3,0 oder 3,2 mm Außendurchmesser. Mit Stützscheibe und starrer Leitung bildet das Fitting eine Bördelverbindung.",
    paragraphs: [
      "Die HF-Serie ist ein Standardfitting für aufgebördelte Leitungsenden mit längs gerändeltem Kopf. Der Kopfdurchmesser beträgt 8,2 mm, die Gesamtlänge 20,5 mm. Das Fitting verbindet starre Leitungen mit Pumpen, Ventilen und Fluidikmodulen in Analysengeräten und automatisierten Flüssigkeitssystemen. Der Gegenanschluss braucht ein passendes Gewinde und eine flache Dichtfläche am Boden.",
      "Die Gehäuse sind aus PEEK, PVDF oder PPS mit M6×1 oder 1/4-28 UNF erhältlich. Sie decken Leitungsaußendurchmesser von 1,6, 2,0, 2,5, 3,0 und 3,2 mm ab. Das Fitting lässt sich einzeln oder mit einer passenden Stützscheibe aus Edelstahl, PEEK oder PTFE bestellen. Welche Scheibe verfügbar ist, hängt vom Gewinde und vom tatsächlichen Leitungsaußendurchmesser ab.",
      "Fitting, passende Stützscheibe und vorgebördelte starre Leitung bilden eine Bördelverbindung. Beim Anziehen stützt die Scheibe die Aufbördelung der Leitung, während diese gegen die Dichtfläche des Anschlusses gedrückt wird.",
    ],
  },
  "hard-tube-fittings/flat-bottom/hfl": {
    title: "HFL-Fittings aus PVDF für aufgebördelte Leitungen und Flachbodenanschlüsse",
    cardDescription: "Kurzes PVDF-Fitting mit 10 mm Kopfdurchmesser und 16,5 mm Gesamtlänge. Die Ausführungen M6×1 und 1/4-28 UNF passen zu Leitungen mit 1,6, 2,0, 2,5, 3,0 oder 3,2 mm Außendurchmesser. Der kurze Körper eignet sich für Bördelverbindungen mit wenig axialem Platz am Anschluss.",
    paragraphs: [
      "HFL ist ein kurzes Fitting für aufgebördelte Leitungsenden mit gerändeltem Kopf von 10 mm Durchmesser und einer Gesamtlänge von 16,5 mm. Der kurze Körper eignet sich für starre Leitungen mit begrenztem axialem Freiraum in Analysengeräten und automatisierten Flüssigkeitssystemen. Der Gegenanschluss braucht ein passendes Gewinde und eine flache Dichtfläche am Boden.",
      "Das Gehäuse besteht aus PVDF und ist mit M6×1 oder 1/4-28 UNF erhältlich. Stimmen Sie das Fitting auf den tatsächlichen Leitungsaußendurchmesser von 1,6, 2,0, 2,5, 3,0 oder 3,2 mm ab. Je nach Gewinde und Leitungsgröße können Sie es einzeln oder mit einer passenden Stützscheibe aus Edelstahl, PEEK oder PTFE bestellen.",
      "Das Fitting bildet mit einer passenden Stützscheibe und einer vorgebördelten starren Leitung eine Bördelverbindung mit kurzem Fittingkörper.",
    ],
  },
  "hard-tube-fittings/flat-bottom/hf6": {
    title: "Kompakte HF6-Fittings für aufgebördelte Leitungen und eng benachbarte Anschlüsse",
    cardDescription: "Kompaktes Fitting für aufgebördelte Leitungsenden aus PEEK, PVDF oder PPS. Der Kopfdurchmesser beträgt 6,4 mm, die Gesamtlänge 17,6 mm. Die Ausführungen M6×1 und 1/4-28 UNF passen zu Leitungen mit 1,6, 2,0, 2,5, 3,0 oder 3,2 mm Außendurchmesser. Mit Stützscheibe und starrer Leitung eignet sich der schmale Körper für Bördelverbindungen an eng benachbarten Anschlüssen.",
    paragraphs: [
      "HF6 ist ein kompaktes Fitting für aufgebördelte Leitungsenden mit 6,4 mm Kopfdurchmesser und 17,6 mm Gesamtlänge. Kleiner Kopf und kurzer Körper eignen sich für eng benachbarte Anschlüsse in Analysengeräten und automatisierten Fluidikmodulen. Der Gegenanschluss braucht ein passendes Gewinde und eine flache Dichtfläche am Boden.",
      "Die Gehäuse sind aus PEEK, PVDF oder PPS mit M6×1 oder 1/4-28 UNF erhältlich. Sie decken Leitungsaußendurchmesser von 1,6, 2,0, 2,5, 3,0 und 3,2 mm ab. Das Fitting lässt sich einzeln oder mit einer passenden Stützscheibe aus Edelstahl, PEEK oder PTFE bestellen. Welche Scheibe verfügbar ist, hängt vom Gewinde und vom tatsächlichen Leitungsaußendurchmesser ab.",
      "Fitting, passende Stützscheibe und vorgebördelte starre Leitung bilden eine kompakte Bördelverbindung für eng benachbarte Anschlüsse.",
    ],
  },
  "hard-tube-fittings/flat-bottom/hfl6": {
    title: "HFL6-Fittings mit schlankem Kopf für aufgebördelte Leitungen und Flachbodenanschlüsse",
    cardDescription: "Die Ausführungen M6×1 und 1/4-28 UNF haben einen PPS-Körper, einen Kopfdurchmesser von 6 mm und eine Gesamtlänge von 20 mm. Die Miniaturausführung 6-40 UNF aus PEEK hat 4,2 mm Körperdurchmesser und ist 9 mm lang. Sie passt zu Leitungen mit 1,6 mm Außendurchmesser. Beide Bauformen bilden mit Stützscheibe und starrer Leitung eine Bördelverbindung für Flachbodenanschlüsse.",
    paragraphs: [
      "HFL6 ist ein Fitting mit schlankem Kopf für aufgebördelte Leitungsenden. Die Ausführungen M6×1 und 1/4-28 UNF haben einen Kopfdurchmesser von 6 mm und sind insgesamt 20 mm lang. Die Miniaturausführung 6-40 UNF hat einen Körperdurchmesser von 4,2 mm und ist 9 mm lang. Die Serie eignet sich für starre Leitungen bei wenig Platz um Geräteanschlüsse in Analysengeräten und automatisierten Flüssigkeitssystemen. Der Gegenanschluss braucht ein passendes Gewinde und eine flache Dichtfläche am Boden.",
      "Die Ausführungen M6×1 und 1/4-28 UNF haben ein Gehäuse aus PPS. M6×1 passt zu Leitungen mit 1,6, 2,0, 3,0 oder 3,2 mm Außendurchmesser, 1/4-28 UNF zu 2,5, 3,0 oder 3,2 mm. Die Miniaturausführung 6-40 UNF hat ein PEEK-Gehäuse und passt zu Leitungen mit 1,6 mm Außendurchmesser. Das Fitting lässt sich einzeln oder mit einer zu Gewinde und Leitungsaußendurchmesser passenden Stützscheibe bestellen. Die Miniaturausführung 6-40 UNF verwendet in der Bördelkonfiguration eine Edelstahl-Stützscheibe WS-27.",
      "Das gewählte Fitting und die passende Stützscheibe bilden mit der vorgebördelten starren Leitung eine Bördelverbindung.",
    ],
  },
  "hard-tube-fittings/ferrule/hn": {
    title: "Bördellose HN-Fittings mit Gehäuse aus POM, PEEK, PVDF oder PPS",
    cardDescription: "Bördelloses Standardfitting mit 8,2 mm Kopfdurchmesser und 18,1 mm Gesamtlänge. Verfügbar als M6×1 und 1/4-28 UNF. Online sind PEEK- und PVDF-Modelle gelistet, die Spezifikation der Serie umfasst auch POM und PPS. Mit Klemmkonus und starrer Leitung entsteht eine bördellose Verbindung.",
    paragraphs: [
      "HN ist ein bördelloses Standardfitting mit Klemmkonus (Ferrule), einem gerändelten Kopf von 8,2 mm Durchmesser und einer Gesamtlänge von 18,1 mm. Es verbindet starre Leitungen mit Pumpen, Ventilen und Fluidikmodulen in Analysengeräten und Anlagen zur Laborautomation. Der Gegenanschluss benötigt ein passendes Gewinde und eine flache Dichtfläche.",
      "Der Online-Konfigurator bietet PEEK- und PVDF-Gehäuse mit M6×1 oder 1/4-28 UNF. Eine Gehäusegröße passt zu Leitungen mit 1,6 mm Außendurchmesser, die andere zu 2,0, 2,5, 3,0 oder 3,2 mm. Wählen Sie das Fitting einzeln oder gemeinsam mit einem Klemmkonus CL-0X aus ETFE oder PP passend zum tatsächlichen Leitungsaußendurchmesser.",
      "Fitting und Klemmkonus werden auf ein rechtwinklig abgeschnittenes Leitungsende montiert. Beim Anziehen wird der Klemmkonus zusammengedrückt, hält die Außenseite der Leitung und dichtet an der Dichtfläche des Anschlusses ab.",
    ],
  },
  "hard-tube-fittings/ferrule/hnf": {
    title: "Bördellose PVDF-Fittings HNF für Fluidikanschlüsse M6×1 oder 1/4-28 UNF",
    cardDescription: "Kurzes, bördelloses PVDF-Fitting mit 10 mm Kopfdurchmesser und 16,5 mm Gesamtlänge. Die Ausführungen M6×1 und 1/4-28 UNF decken Leitungsaußendurchmesser von 1,6, 2,0, 2,5, 3,0 und 3,2 mm ab. Es wird mit einem Klemmkonus und einer starren Leitung bei wenig axialem Platz eingesetzt.",
    paragraphs: [
      "HNF ist ein kurzes, bördelloses Fitting mit Klemmkonus, einem gerändelten Kopf von 10 mm Durchmesser und einer Gesamtlänge von 16,5 mm. Es eignet sich für starre Leitungen mit wenig axialem Freiraum. Prüfen Sie vor dem Einbau Gewinde, Tiefe und flache Dichtfläche des Gegenanschlusses.",
      "Das Gehäuse aus PVDF ist mit M6×1 oder 1/4-28 UNF erhältlich. Für jedes Gewinde gibt es passende Fittings für Leitungsaußendurchmesser von 1,6, 2,0, 2,5, 3,0 und 3,2 mm. Im Online-Konfigurator können Sie das Fitting einzeln oder mit einem passenden Klemmkonus CL-0 aus ETFE oder PP wählen.",
      "Der kurze Fittingkörper und der passende Klemmkonus werden auf das rechtwinklig abgeschnittene Leitungsende montiert. Beim Anziehen wird der Klemmkonus um die Leitung zusammengedrückt und an die Dichtfläche des Anschlusses angepresst.",
    ],
  },
  "hard-tube-fittings/ferrule/hn6": {
    title: "Kompakte bördellose HN6-Fittings für eng benachbarte Fluidikanschlüsse",
    cardDescription: "Kompaktes bördelloses Fitting mit 6,4 mm Kopfdurchmesser und 15,5 mm Gesamtlänge. Die gelisteten Varianten aus PEEK oder PVDF passen zu M6×1 oder 1/4-28 UNF. Der schmale Körper eignet sich für Klemmkonus und starre Leitung an eng benachbarten Anschlüssen.",
    paragraphs: [
      "HN6 ist ein kompaktes, bördelloses Fitting mit Klemmkonus. Der Kopfdurchmesser beträgt 6,4 mm, die Gesamtlänge 15,5 mm. Kleiner Kopf und kurzer Körper eignen sich für eng benachbarte Anschlüsse in Analysengeräten und automatisierten Fluidikmodulen.",
      "Der Online-Konfigurator bietet PEEK- und PVDF-Gehäuse. M6×1 deckt 1,6, 2,0, 2,5, 3,0 und 3,2 mm Leitungsaußendurchmesser ab. Die aktuell gelisteten Varianten 1/4-28 UNF passen zu Leitungen mit 1,6 mm Außendurchmesser. Wählen Sie das Fitting einzeln oder gemeinsam mit einem Klemmkonus CL-0X aus ETFE oder PP passend zum tatsächlichen Außendurchmesser.",
      "Für die kompakte bördellose Verbindung werden Fitting und Klemmkonus auf einem rechtwinklig abgeschnittenen Leitungsende montiert. Beim Anziehen wird der Klemmkonus um die Leitung zusammengedrückt und an die Dichtfläche des Anschlusses angepresst.",
    ],
  },
  "hard-tube-fittings/ferrule/hnf6": {
    title: "Bördellose PPS-Fittings HNF6 mit schlankem Kopf für starre Geräteleitungen",
    cardDescription: "Bördelloses PPS-Fitting mit schlankem Kopf von 6 mm Durchmesser und 20 mm Gesamtlänge. Die Serie deckt Anschlüsse mit M6×1 und 1/4-28 UNF ab. Bei der Montage mit Klemmkonus und starrer Leitung lässt der schmale Kopf mehr Platz um den Anschluss.",
    paragraphs: [
      "HNF6 ist ein bördelloses Fitting mit Klemmkonus, einem schlanken Kopf von 6 mm Durchmesser und 20 mm Gesamtlänge. Der schmale Kopf lässt Platz für benachbarte Anschlüsse und Komponenten. Prüfen Sie bei der Auswahl des Fittings den axialen Freiraum und die Anschlusstiefe.",
      "Das Gehäuse besteht aus PPS. Die Ausführungen M6×1 passen zu Leitungen mit 1,6, 2,0, 2,5, 3,0 oder 3,2 mm Außendurchmesser. Die aktuell gelisteten Ausführungen 1/4-28 UNF passen zu Leitungen mit 2,5, 3,0 oder 3,2 mm Außendurchmesser. Im Online-Konfigurator können Sie das Fitting einzeln oder mit einem passenden Klemmkonus CL-0 aus ETFE oder PP wählen.",
      "Fitting und passender Klemmkonus werden auf eine rechtwinklig abgeschnittene starre Leitung montiert. Beim Anziehen wird der Klemmkonus zusammengedrückt, hält die Leitung und dichtet an der Dichtfläche des Anschlusses ab.",
    ],
  },
  "hard-tube-fittings/ferrule/hne": {
    title: "Verlängertes HNE-Klemmkonus-Fitting aus PP mit 1/4-28 UNF für Leitungen mit 3,2 mm Außendurchmesser",
    paragraphs: [
      "HNE ist ein verlängertes, gerändeltes Fitting mit Klemmkonus und einem Gehäuse aus naturfarbenem PP. Es verbindet starre Leitungen in Analysengeräten und Anlagen zur Laborautomation. Prüfen Sie den axialen Freiraum und den Zugang zum Anziehen am Anschluss.",
      "HNE-U28-32-PP-N hat ein Gewinde 1/4-28 UNF und passt zu starren Leitungen mit 3,2 mm Außendurchmesser. Der passende Klemmkonus ist CL-0E-32-ET-N aus ETFE.",
      "Der verlängerte Fittingkörper und der Klemmkonus werden für eine bördellose Verbindung auf ein rechtwinklig abgeschnittenes Leitungsende montiert. Beim Anziehen hält der Klemmkonus die Leitung außen fest und dichtet am passenden Anschluss ab.",
    ],
  },
  "hard-tube-fittings/ferrule/hne6": {
    title: "PPS-Fitting HNE6 mit Klemmkonus, Sechskantkopf und 1/4-28 UNF für Leitungen mit 3,2 mm Außendurchmesser",
    paragraphs: [
      "HNE6 ist ein kompaktes Fitting mit Klemmkonus, Sechskantkopf und schwarzem PPS-Gehäuse. Der Kopf bietet Schlüsselflächen für die Montage. Prüfen Sie, ob der Schlüssel das Fitting erreicht und genug Platz zum Drehen hat.",
      "HNE6-U28-32-PS-B hat ein Gewinde 1/4-28 UNF und passt zu starren Leitungen mit 3,2 mm Außendurchmesser. Der passende Klemmkonus ist CL-0E-32-ET-N aus ETFE.",
      "Montieren Sie Fitting und Klemmkonus auf ein rechtwinklig abgeschnittenes Leitungsende und setzen Sie sie in den passenden Anschluss ein. Beim Anziehen des Sechskantkopfs wird der Klemmkonus zusammengedrückt, hält die Leitung und bildet die Dichtung.",
    ],
  },
  "hard-tube-fittings/retaining-ring/hsf6": {
    title: "Bördelloses HSF6-Fitting mit Klemmring für Anschlüsse M6×1 oder 1/4-28 UNF",
    cardDescription: "Klemmring-Fitting mit schwarzem PPS für M6×1 und mit schwarzem PPS oder naturfarbenem PEEK für 1/4-28 UNF. Die abgebildeten Gehäuse aus PPS und PEEK sind 20 mm beziehungsweise 15,5 mm lang. Für die Montage an starren Leitungen umfasst der CL-1S-Satz eine Edelstahl-Klemmhülse und eine Dichtscheibe aus PEEK. Die Standardausführungen decken Außendurchmesser von 1,6, 2,0, 2,5, 3,0 und 3,2 mm ab.",
    paragraphs: [
      "Die Serie HSF6 verbindet starre Leitungen in Analysengeräten und automatisierten Fluidiksystemen mit einem Klemmring. Sie ist mit M6×1 und 1/4-28 UNF erhältlich. Prüfen Sie beim Auswählen des Fittings das Gewinde und die Dichtfläche des Gegenanschlusses.",
      "Fittings mit M6×1 haben einen Körper aus schwarzem PPS. Ausführungen mit 1/4-28 UNF sind aus schwarzem PPS oder naturfarbenem PEEK erhältlich. Die abgebildeten PPS- und PEEK-Gehäuse sind 20 mm beziehungsweise 15,5 mm lang.",
      "Kombinieren Sie das HSF6-Fitting mit einem CL-1S-Satz aus Edelstahl-Klemmhülse und PEEK-Dichtscheibe. Die Standardverbindungen decken Leitungsaußendurchmesser von 1,6, 2,0, 2,5, 3,0 und 3,2 mm ab. Wählen Sie das Fitting nach Gewinde und Größenbereich und den Satz nach dem tatsächlichen Außendurchmesser der Leitung.",
    ],
  },
  "hard-tube-fittings/retaining-ring/hfl6-u40": entry("PEEK-Klemmring-Fitting HFL6-U40 mit 6-40 UNF für Leitungen mit 1,6 mm Außendurchmesser", "Miniaturfitting 6-40 UNF mit einem Gehäuse aus naturfarbenem PEEK von 4,2 mm Durchmesser und 9 mm Länge. Es bildet mit einem Miniatur-Klemmringsatz und einer starren Leitung mit 1,6 mm Außendurchmesser eine kompakte Verbindung."),
  "hard-tube-fittings/retaining-ring/cl-1": {
    title: "Klemmringsatz CL-1 für starre Leitungen in Geräten",
    cardDescription: "Jeder Satz enthält eine Klemmhülse aus Edelstahl und eine Dichtscheibe aus PEEK. CL-1S passt zu HSF6 und zu Leitungen mit 1,6, 2,0, 2,5, 3,0 und 3,2 mm Außendurchmesser. Der Miniatursatz CL-1X-16 passt zu HFL6-U40 und zu Leitungen mit 1,6 mm Außendurchmesser.",
    paragraphs: [
      "Die Serie CL-1 bietet Klemmringsätze für starre Leitungen in der Gerätefluidik. Jeder Satz enthält eine Edelstahl-Klemmhülse, die das Leitungsende fixiert, und eine PEEK-Dichtscheibe, die am Gegenanschluss anliegt.",
      "CL-1S-Sätze passen zu HSF6-Fittings und sind für Leitungsaußendurchmesser von 1,6, 2,0, 2,5, 3,0 und 3,2 mm erhältlich. Der Miniatursatz CL-1X-16 passt zu einem HFL6-U40-Fitting mit 6-40 UNF und einer Leitung mit 1,6 mm Außendurchmesser.",
      "Prüfen Sie zuerst die Fittingserie, und stimmen Sie Hülse und Scheibe danach auf den tatsächlichen Leitungsaußendurchmesser ab. Halten Sie die Montageanleitung des gewählten Satzes ein und richten Sie das Leitungsende bündig zur Fläche der Dichtscheibe aus.",
    ],
  },
  "hard-tube-fittings/high-pressure/pnc": {
    ...entry("Einteiliges PEEK-Hochdruck-Fitting PNC für konische Anschlüsse 10-32 UNF", "Einteiliges PEEK-Hochdruck-Fitting mit 9,15 mm Kopfdurchmesser und 20,8 mm Gesamtlänge. Es verbindet eine starre Leitung mit 1,6 mm Außendurchmesser mit einem passenden konischen Anschluss 10-32 UNF. Die angegebene Druckbeständigkeit beträgt 25 MPa."),
    cardTitle: "Einteiliges PEEK-HPLC-Fitting PNC für konische Anschlüsse 10-32 UNF",
  },
  "hard-tube-fittings/high-pressure/pnc6": {
    ...entry("PEEK-Hochdruck-Fitting PNC6 mit schlankem Kopf für Leitungen mit 1,6 mm Außendurchmesser", "Einteiliges PEEK-Hochdruck-Fitting mit schlankem Kopf von 7,33 mm Durchmesser und einer Gesamtlänge von 28,1 mm. Es verbindet eine starre Leitung mit 1,6 mm Außendurchmesser mit einem passenden konischen Anschluss 10-32 UNF. Der kleinere Kopf reduziert den radialen Platzbedarf um die Verbindung. Die angegebene Druckbeständigkeit beträgt 25 MPa."),
    cardTitle: "PEEK-HPLC-Fitting PNC6 mit schlankem Kopf für konische Anschlüsse 10-32 UNF",
  },
  "hard-tube-fittings/high-pressure/pnf": {
    ...entry("Edelstahl-Hochdruck-Fitting-Satz PNF mit Klemmkonus für 10-32 UNF", "Der Hochdrucksatz besteht aus einem Edelstahlfitting und einem separaten Klemmkonus aus Metall. Der Kopfdurchmesser beträgt 7,3 mm, der Fittingkörper ist 18,4 mm lang. Er verbindet eine starre Leitung mit 1,6 mm Außendurchmesser mit einem passenden konischen Anschluss 10-32 UNF. Die angegebene Druckbeständigkeit beträgt 25 MPa."),
    cardTitle: "PNF-Satz aus Edelstahl-HPLC-Fitting und Klemmkonus für konische Anschlüsse 10-32 UNF",
  },
  "hard-tube-fittings/high-pressure/pu": {
    ...entry("Hochdruckverbinder PU mit Innengewinde und 0,8 mm Durchlassdurchmesser", "Edelstahl-Hochdruckverbinder mit 8 mm Gehäusebreite und 0,8 mm Durchlassdurchmesser. Die 21,8 mm lange Ausführung verbindet zwei Anschlüsse 10-32 UNF. Die 18,4 mm lange Ausführung verbindet einen Anschluss 10-32 UNF mit einem Anschluss 1/4-28 UNF. Die angegebene Druckbeständigkeit beträgt bei beiden 25 MPa."),
    cardTitle: "Hochdruckverbinder PU mit 0,8 mm Durchlassdurchmesser für Analysengeräte",
  },
  "hard-tube-fittings/high-pressure/put": {
    ...entry("Hochdruck-T-Stück PUT mit drei Anschlüssen 10-32 UNF und 0,5 mm Durchlassdurchmesser", "Edelstahl-Hochdruck-T-Stück mit einem Gehäusedurchmesser von 23,4 mm und einem Durchlassdurchmesser von 0,5 mm. Drei Innengewindeanschlüsse 10-32 UNF teilen eine Leitung auf zwei Abzweige auf oder führen zwei Abzweige zusammen. Die angegebene Druckbeständigkeit beträgt 25 MPa."),
    cardTitle: "Hochdruck-T-Stück PUT mit 10-32 UNF und 0,5 mm Durchlassdurchmesser für Analysengeräte",
  },
  "hard-tube-fittings/plugs/hbl": {
    ...entry("Gerändelter Gewindestopfen", "PVDF-Gewindestopfen mit gerändeltem Kopf von 9,4 mm Durchmesser für freie Fluidikanschlüsse an Geräten. Die Ausführung M6×1 ist 16,8 mm lang, die Ausführung 1/4-28 UNF 16,5 mm. Prüfen Sie Gewinde und Dichtfläche des Gegenanschlusses."),
    cardTitle: "Gerändelter PVDF-Gewindestopfen HBL für Anschlüsse M6×1 oder 1/4-28 UNF",
  },
  "hard-tube-fittings/plugs/hbl6": {
    ...entry("Kompakter Gewindestopfen", "Kompakter PPS-Gewindestopfen mit 6,3 mm Außendurchmesser und 21,5 mm Gesamtlänge. Er ist mit M6×1 und 1/4-28 UNF erhältlich. Die schmale Grifffläche eignet sich für Anschlüsse mit wenig radialem Platz. Prüfen Sie Tiefe und Werkzeugzugang."),
    cardTitle: "Schlanker PPS-Gewindestopfen HBL6 für Anschlüsse M6×1 oder 1/4-28 UNF",
  },
  "hard-tube-fittings/plugs/hbl6x": {
    ...entry("Gewindestopfen in Madenschraubenform", "Geschlitzter PVDF-Gewindestopfen in Madenschraubenform mit 6,5 mm Gesamtlänge. Er ist mit M6×1 und 1/4-28 UNF erhältlich. Der kurze Körper eignet sich für Montagen mit wenig axialem Platz. Prüfen Sie die verfügbare Gewindetiefe und den Zugang für ein Schlitzwerkzeug."),
    cardTitle: "Geschlitzter PVDF-Gewindestopfen HBL6X für Anschlüsse M6×1 oder 1/4-28 UNF",
  },
};

const directDetails: Record<string, GermanFittingCatalogueCopy> = {
  "fittings/female-thread-adapters/pmu-m12-u28-20-pp-n": entry(pmu.title, pmuCard),
  "fittings/check-valves/cv-be-32-pp-n": checkValve,
  "fittings/degassing-modules/ef-ag3-b": degasser,
};

const selectionPrefix = "fittings/selection";

export const germanFittingCatalogueCopySegments = Object.keys(selectionCopy).map(key =>
  key ? [...selectionPrefix.split("/"), ...key.split("/")] : selectionPrefix.split("/"),
);

export function getGermanFittingCatalogueCopy(segments: readonly string[]): GermanFittingCatalogueCopy | undefined {
  const path = segments.join("/");
  if (path === selectionPrefix) return selectionCopy[""];
  if (path.startsWith(`${selectionPrefix}/`)) return selectionCopy[path.slice(selectionPrefix.length + 1)];
  return directDetails[path];
}
