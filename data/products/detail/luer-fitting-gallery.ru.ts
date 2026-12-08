const russianLuerPhotoAlts: Readonly<Record<string, string>> = {
  "LP one-piece male Luer fittings in multiple colors, shown in a row": "Цельные штекеры Луер LP разных цветов в ряд",
  "LP one-piece male Luer fittings connected to mating fittings, assembled color options shown in a row": "Цельные штекеры Луер LP разных цветов в сборе с ответными фитингами, расположенные в ряд",
  "Side view of LP one-piece male Luer fitting assemblies showing the hose barb connections": "Вид сбоку на соединения с цельными штекерами Луер LP и штуцерами «ёлочка» для трубок",
  "Male Luer fittings with colored locking collars, assembled color options shown in a row": "Штекеры Луер с фиксирующими кольцами разных цветов в ряд",
  "Male Luer fitting and locking collar assembly examples in multiple colors": "Примеры штекеров Луер с фиксирующими кольцами разных цветов в сборе",
  "Luer locking collar assembly example connected to bulkhead fittings on a panel": "Соединение Луер с фиксирующим кольцом и фитингами, установленными через панель",
  "Luer plug inserted into a mating Luer fitting, assembly example": "Пример установки заглушки Луер в ответный фитинг",
  "Luer plugs shown alongside an assembled plug and mating fitting": "Заглушки Луер рядом с заглушкой, установленной в ответный фитинг",
};

export function getRussianLuerPhotoAlt(source: string): string | undefined {
  return russianLuerPhotoAlts[source];
}
