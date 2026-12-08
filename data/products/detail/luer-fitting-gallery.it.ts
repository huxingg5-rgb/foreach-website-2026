const italianLuerPhotoAlts: Readonly<Record<string, string>> = {
  "LP one-piece male Luer fittings in multiple colors, shown in a row": "Raccordi Luer maschio monoblocco LP in diversi colori, disposti in fila",
  "LP one-piece male Luer fittings connected to mating fittings, assembled color options shown in a row": "Raccordi Luer maschio monoblocco LP in diversi colori accoppiati ai raccordi corrispondenti",
  "Side view of LP one-piece male Luer fitting assemblies showing the hose barb connections": "Vista laterale degli assiemi con raccordo Luer maschio monoblocco LP e attacchi portagomma",
  "Male Luer fittings with colored locking collars, assembled color options shown in a row": "Raccordi Luer maschio montati con ghiere di bloccaggio in diversi colori, disposti in fila",
  "Male Luer fitting and locking collar assembly examples in multiple colors": "Esempi di assemblaggio di raccordi Luer maschio e ghiere di bloccaggio in diversi colori",
  "Luer locking collar assembly example connected to bulkhead fittings on a panel": "Esempio di assemblaggio Luer con ghiera di bloccaggio e raccordi passaparete montati su un pannello",
  "Luer plug inserted into a mating Luer fitting, assembly example": "Esempio di montaggio di un tappo Luer nel raccordo compatibile",
  "Luer plugs shown alongside an assembled plug and mating fitting": "Tappi Luer accanto a un tappo montato nel raccordo compatibile",
};

export function getItalianLuerPhotoAlt(source: string): string | undefined {
  return italianLuerPhotoAlts[source];
}
