const frenchLuerPhotoAlts: Readonly<Record<string, string>> = {
  "LP one-piece male Luer fittings in multiple colors, shown in a row": "Rangée de raccords Luer mâles monoblocs LP de différentes couleurs",
  "LP one-piece male Luer fittings connected to mating fittings, assembled color options shown in a row": "Rangée d’assemblages de différentes couleurs avec raccords Luer mâles monoblocs LP accouplés",
  "Side view of LP one-piece male Luer fitting assemblies showing the hose barb connections": "Vue latérale des raccords Luer mâles monoblocs LP assemblés, avec leurs embouts cannelés pour tube",
  "Male Luer fittings with colored locking collars, assembled color options shown in a row": "Rangée de raccords Luer mâles assemblés avec des bagues de verrouillage de différentes couleurs",
  "Male Luer fitting and locking collar assembly examples in multiple colors": "Exemples d’assemblages de raccords Luer mâles avec bagues de verrouillage en plusieurs couleurs",
  "Luer locking collar assembly example connected to bulkhead fittings on a panel": "Exemple d’assemblage Luer à bague de verrouillage avec des raccords traversants montés sur un panneau",
  "Luer plug inserted into a mating Luer fitting, assembly example": "Exemple de montage d’un bouchon Luer inséré dans le raccord correspondant",
  "Luer plugs shown alongside an assembled plug and mating fitting": "Bouchons Luer à côté d’un bouchon monté dans son raccord",
};

export function getFrenchLuerPhotoAlt(source: string): string | undefined {
  return frenchLuerPhotoAlts[source];
}
