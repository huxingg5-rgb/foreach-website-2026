import { getDiaphragmPumpReferenceRouteBySlug } from "@/data/products/detail/diaphragm-pump-routes";
import { getHmdCopy } from "@/data/products/selection/hmd-page-copy";
import { getPipettingModelLabel } from "@/data/products/selection/pipetting-pump-breadcrumbs";
import { getPipettingSeriesKey } from "@/data/products/selection/pipetting-pump-routes";
import { PISTON_SERIES_SLUGS } from "@/data/products/selection/piston-pump-series-copy";
import { syringeModelRoutes } from "@/data/products/selection/syringe-pump-routes";
import { getCatalogRoot, type CatalogLocale as Locale } from "./catalog-breadcrumb-root";
import { getLocalizedFilterOptionLabel } from "./selection/filter-option-i18n";

const pumps: Record<Locale, string> = {
  zh: "泵系列", en: "Pumps", es: "Bombas", fr: "Pompes", ko: "펌프",
  ru: "Насосы", de: "Pumpen", it: "Pompe", hi: "पंप",
};

// Core languages use the same terms as the pump filters. The three preview
// locales have their own labels and must never inherit English parent URLs.
const labels = {
  "piston-pump": ["柱塞泵", "Präzisionskolbenpumpen", "Pompa a pistone", "पिस्टन पंप"],
  "miniature-diaphragm-pumps": ["隔膜泵", "Miniatur-Membranpumpen", "Pompe a membrana miniaturizzate", "मिनिएचर डायफ्राम पंप"],
  "pipetting-pumps": ["移液泵", "Pipettierpumpen", "Pompe per pipettaggio", "पिपेटिंग पंप"],
  "valveless-metering-pump": ["无阀计量泵", "Ventillose Kolbendosierpumpen", "Pompa dosatrice a pistone senza valvole", "वाल्वरहित मीटरिंग पंप"],
  "syringe-pumps": ["注射泵", "Spritzenpumpen", "Pompe a siringa", "सिरिंज पंप"],
  ea: ["EA 常规柱塞泵", "EA Standard-Kolbenpumpen", "Pompa a pistone standard EA", "EA मानक पिस्टन पंप"],
  sm: ["SM 微型柱塞泵", "SM Miniatur-Kolbenpumpen", "Pompa a pistone miniaturizzata SM", "SM मिनिएचर पिस्टन पंप"],
  tm: ["TM 超微型柱塞泵", "TM Ultrakompakt-Kolbenpumpen", "Pompa a pistone ultracompatta TM", "TM अल्ट्रा-कॉम्पैक्ट पिस्टन पंप"],
  liquid: ["液泵", "Flüssigkeitspumpen", "Pompe per liquidi", "तरल पंप"],
  gasLiquid: ["气液混合泵", "Gas-Flüssigkeits-Pumpen", "Pompe per miscele gas-liquido", "गैस-तरल मिश्रण पंप"],
  smtp2: ["SMTP2 可编程气体置换式移液泵", "SMTP2 Programmierbare Luftverdränger-Pipettierpumpen", "Pompa di pipettaggio programmabile a spostamento d’aria SMTP2", "SMTP2 प्रोग्राम करने योग्य वायु विस्थापन पिपेटिंग पंप"],
  smtp4: ["SMTP4 气体置换式移液泵", "SMTP4 Luftverdränger-Pipettierpumpen", "Pompa di pipettaggio a spostamento d’aria SMTP4", "SMTP4 वायु विस्थापन पिपेटिंग पंप"],
  hmd: ["HMD 电磁阀系列注射泵", "HMD Spritzenpumpen mit Magnetventilen", "Pompe a siringa HMD con elettrovalvole", "सोलनॉइड वाल्व वाले HMD सिरिंज पंप"],
  hld: ["HLD 旋转阀系列注射泵", "HLD Spritzenpumpen mit Drehschaltventilen", "Pompe a siringa HLD con valvola rotativa", "रोटरी वाल्व वाले HLD सिरिंज पंप"],
} as const;
type Label = keyof typeof labels;
const pumpTypes = ["piston-pump", "miniature-diaphragm-pumps", "pipetting-pumps", "valveless-metering-pump", "syringe-pumps"] as const;
type PumpType = typeof pumpTypes[number];

function isPumpType(value: string): value is PumpType {
  return pumpTypes.some(type => type === value);
}

function localize(key: Label, locale: Locale) {
  const [filter, de, it, hi] = labels[key];
  if (locale === "de") return de;
  if (locale === "it") return it;
  if (locale === "hi") return hi;
  return getLocalizedFilterOptionLabel(filter, locale);
}

const pistonSeries = Object.entries(PISTON_SERIES_SLUGS);
const liquid = "liquid-diaphragm-pumps";
const gasLiquid = "gas-liquid-diaphragm-pumps";

// Some model URLs sit beside their series pages. Resolve their actual catalogue
// parent rather than treating every URL segment as a breadcrumb level.
function resolveSeries(type: PumpType, slug: string, model: string | undefined, locale: Locale) {
  switch (type) {
    case "piston-pump": {
      const series = pistonSeries.find(([path, code]) => slug === path || slug.startsWith(code + "-"));
      if (!series || series[1] === "category" || model) return;
      return { path: series[0], label: localize(series[1], locale), model: slug === series[0] ? undefined : slug.toUpperCase() };
    }
    case "miniature-diaphragm-pumps": {
      const source = getDiaphragmPumpReferenceRouteBySlug(slug)?.sourceSeriesSlug ?? slug;
      const mixed = source === gasLiquid || source.endsWith("-gas-liquid-diaphragm-pump");
      if (model || (!mixed && source !== liquid && !source.endsWith("-liquid-diaphragm-pump"))) return;
      const path = mixed ? gasLiquid : liquid;
      const name = slug.replace(/-(?:gas-liquid|liquid)-diaphragm-pump$/, "").toUpperCase();
      return { path, label: localize(mixed ? "gasLiquid" : "liquid", locale), model: slug === path ? undefined : name };
    }
    case "valveless-metering-pump": {
      const [series] = slug.split("-");
      if (model || (series !== "rpl" && series !== "drpl")) return;
      const name = slug === "rpl-p635" ? "RPL-P6.35" : slug.toUpperCase();
      return { path: series, label: series.toUpperCase(), model: slug === series ? undefined : name };
    }
    case "pipetting-pumps": {
      const key = getPipettingSeriesKey(slug);
      const name = model && getPipettingModelLabel(model);
      if (!key || (model && (!model.startsWith(key + "-") || !name))) return;
      return { path: slug, label: localize(key, locale), model: name };
    }
    case "syringe-pumps": {
      const route = syringeModelRoutes.find(r => r.series === slug && (!model || r.model === model));
      if (!route) return;
      const name = model && (getHmdCopy(model, locale)?.label ?? model.toUpperCase());
      return { path: slug, label: localize(route.model.startsWith("hmd") ? "hmd" : "hld", locale), model: name };
    }
  }
}

export function getPumpBreadcrumbs(pathname: string | null) {
  const root = getCatalogRoot(pathname);
  if (root?.category === "pumps") return buildPumpBreadcrumbs(root);
}

export function buildPumpBreadcrumbs(root: NonNullable<ReturnType<typeof getCatalogRoot>>) {
  const { locale, type, slug, model, base, items, compact } = root;
  items.push({ label: pumps[locale], href: base });
  if (type) {
    if (!isPumpType(type)) return;
    const typePath = base + type + "/";
    items.push({ label: localize(type, locale), href: typePath });
    if (slug) {
      const series = resolveSeries(type, slug, model, locale);
      if (!series) return;
      items.push({ label: series.label, href: typePath + series.path + "/" });
      if (series.model) items.push({ label: series.model });
    }
  }
  delete items[items.length - 1].href;
  return { items, compact, kind: "pump" };
}
