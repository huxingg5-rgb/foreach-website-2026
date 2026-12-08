const germanLuerPhotoAlts: Readonly<Record<string, string>> = {
  "LP one-piece male Luer fittings in multiple colors, shown in a row": "Einteilige männliche Luer-Verbinder der Baureihe LP in mehreren Farben nebeneinander",
  "LP one-piece male Luer fittings connected to mating fittings, assembled color options shown in a row": "Einteilige männliche Luer-Verbinder LP in mehreren Farben mit passenden Gegenstücken nebeneinander",
  "Side view of LP one-piece male Luer fitting assemblies showing the hose barb connections": "Seitenansicht montierter einteiliger männlicher Luer-Verbinder LP mit den Schlauchtüllen",
  "Male Luer fittings with colored locking collars, assembled color options shown in a row": "Montierte männliche Luer-Verbinder mit Verriegelungsringen in mehreren Farben nebeneinander",
  "Male Luer fitting and locking collar assembly examples in multiple colors": "Montagebeispiele für männliche Luer-Verbinder und Verriegelungsringe in mehreren Farben",
  "Luer locking collar assembly example connected to bulkhead fittings on a panel": "Montagebeispiel einer Luer-Verbindung mit Verriegelungsring und Verbindern zur Schalttafeldurchführung",
  "Luer plug inserted into a mating Luer fitting, assembly example": "Montagebeispiel eines Luer-Verschlussstopfens im passenden Verbinder",
  "Luer plugs shown alongside an assembled plug and mating fitting": "Einzelne Luer-Verschlussstopfen neben einem Stopfen, der im passenden Verbinder montiert ist",
};

export function getGermanLuerPhotoAlt(source: string): string | undefined {
  return germanLuerPhotoAlts[source];
}
