const spanishLuerPhotoAlts: Readonly<Record<string, string>> = {
  "LP one-piece male Luer fittings in multiple colors, shown in a row": "Fila de racores Luer macho monobloque LP en varios colores",
  "LP one-piece male Luer fittings connected to mating fittings, assembled color options shown in a row": "Racores Luer macho monobloque LP acoplados a sus racores correspondientes, en una fila de conjuntos de distintos colores",
  "Side view of LP one-piece male Luer fitting assemblies showing the hose barb connections": "Vista lateral de conjuntos con racores Luer macho monobloque LP y sus conexiones de tubo con espiga",
  "Male Luer fittings with colored locking collars, assembled color options shown in a row": "Fila de racores Luer macho montados con anillos de bloqueo de distintos colores",
  "Male Luer fitting and locking collar assembly examples in multiple colors": "Ejemplos de montaje de racores Luer macho y anillos de bloqueo en varios colores",
  "Luer locking collar assembly example connected to bulkhead fittings on a panel": "Ejemplo de un conjunto con anillo de bloqueo Luer acoplado a racores montados en un panel",
  "Luer plug inserted into a mating Luer fitting, assembly example": "Ejemplo de montaje de un tapón Luer insertado en su racor correspondiente",
  "Luer plugs shown alongside an assembled plug and mating fitting": "Tapones Luer junto a un conjunto montado de tapón y racor",
};

export function getSpanishLuerPhotoAlt(source: string): string | undefined {
  return spanishLuerPhotoAlts[source];
}
