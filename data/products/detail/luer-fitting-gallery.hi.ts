const hindiLuerPhotoAlts: Readonly<Record<string, string>> = {
  "LP one-piece male Luer fittings in multiple colors, shown in a row": "एक कतार में रखी अलग-अलग रंगों की LP एक-टुकड़ा मेल लुअर फिटिंग",
  "LP one-piece male Luer fittings connected to mating fittings, assembled color options shown in a row": "साथ लगने वाली फिटिंग से जुड़ी अलग-अलग रंगों की LP एक-टुकड़ा मेल लुअर फिटिंग की कतार",
  "Side view of LP one-piece male Luer fitting assemblies showing the hose barb connections": "जुड़ी हुई LP एक-टुकड़ा मेल लुअर फिटिंग का बगल से दृश्य, जिसमें ट्यूब के बार्ब दिख रहे हैं",
  "Male Luer fittings with colored locking collars, assembled color options shown in a row": "अलग-अलग रंगों के लॉकिंग कॉलर के साथ एक कतार में रखी मेल लुअर फिटिंग",
  "Male Luer fitting and locking collar assembly examples in multiple colors": "अलग-अलग रंगों में मेल लुअर फिटिंग और लॉकिंग कॉलर की असेंबली के उदाहरण",
  "Luer locking collar assembly example connected to bulkhead fittings on a panel": "पैनल के आर-पार लगने वाली फिटिंग से जुड़ी लॉकिंग कॉलर वाली लुअर असेंबली का उदाहरण",
  "Luer plug inserted into a mating Luer fitting, assembly example": "साथ लगने वाली लुअर फिटिंग में लगे लुअर प्लग का उदाहरण",
  "Luer plugs shown alongside an assembled plug and mating fitting": "साथ लगने वाली फिटिंग में लगे एक प्लग के बगल में रखे अलग-अलग लुअर प्लग",
};

export function getHindiLuerPhotoAlt(source: string): string | undefined {
  return hindiLuerPhotoAlts[source];
}
