import {
  FITTINGS_PATH,
  FITTING_SELECTION_PATH,
  FITTING_TYPE_SELECTION_IDS,
  getFittingGroupHref,
  getFittingSubgroupHref,
  getFittingTypeSelectionHref,
  type FittingTypeSelectionId,
} from "@/data/products/selection/fitting-selection-paths";
import { PRODUCT_CENTER_BREADCRUMB_LABELS } from "./product-breadcrumb-label";

type Locale = "zh" | "en";
type LocalizedLabel = readonly [zh: string, en: string];
type Breadcrumb = { label: string; href?: string };
type ModelDetail = { path: string; model: string };
type Group = {
  label: LocalizedLabel;
  series?: readonly string[];
  modelDetails?: Partial<Record<Locale, ModelDetail>>;
};
type Family = {
  label: LocalizedLabel;
  groups?: Record<string, Group>;
  modelDetail?: ModelDetail;
};
type Detail = {
  locale: Locale;
  family: FittingTypeSelectionId;
  group?: string;
  leaf?: string;
};

const locales = ["zh", "en"] as const;
const prefixByLocale = { zh: "", en: "/en" };
const byTypeLabel: LocalizedLabel = ["接头按类型", "Fittings by Type"];
const variants: Readonly<Record<string, LocalizedLabel>> = {
  equal: ["等径", "Equal Size"],
  reducing: ["变径", "Reducing"],
};
const barbSizes = Object.keys(variants);

// Each listed endpoint is a detail destination linked from the reviewed By Type cards.
// A group with series is an ancestor of those details, not a detail destination itself.
const taxonomy: Record<FittingTypeSelectionId, Family> = {
  "hard-tube-fittings": {
    label: ["硬管接头", "Hard Tube Fittings"],
    groups: {
      "flat-bottom": { label: ["平底接头", "Flat-Bottom Fittings"], series: ["hf", "hfl", "hf6", "hfl6"] },
      ferrule: { label: ["卡箍接头", "Ferrule Fittings"], series: ["hn", "hnf", "hn6", "hnf6"] },
      "retaining-ring": { label: ["卡环接头", "Compression Rings & Kits"], series: ["hsf6", "hfl6-u40", "cl-1"] },
      "high-pressure": { label: ["高压接头", "High-Pressure Fittings"], series: ["pnc", "pnc6", "pnf", "pu", "put"] },
      plugs: { label: ["堵头", "Threaded Plugs"], series: ["hbl", "hbl6", "hbl6x"] },
    },
  },
  "barbed-fittings": {
    label: ["倒刺接头", "Hose Barb Fittings"],
    groups: {
      straight: { label: ["直通", "Straight"], series: barbSizes },
      elbow: { label: ["L 型", "Elbows"], series: barbSizes },
      tee: { label: ["T 型", "Tees"], series: barbSizes },
      y: { label: ["Y 型", "Y-Fittings"], series: barbSizes },
      plugs: {
        label: ["倒刺堵头", "Barbed Plugs"],
        modelDetails: { zh: { path: "barbed-fittings/bbl-16d-pp-n/", model: "BBL-16D-PP-N" } },
      },
    },
  },
  "thread-to-barbed-fittings": {
    label: ["螺纹转倒刺接头", "Thread-to-Barb Fittings"],
    groups: {
      "thread-seal": { label: ["螺纹密封", "Thread Seal"] },
      "bottom-seal": { label: ["底面密封", "Bottom Seal"] },
      elbow: { label: ["L 型", "Elbows"] },
      swivel: { label: ["可旋转式", "Swivel"] },
      "female-thread": { label: ["内螺纹", "Female Thread"] },
    },
  },
  "luer-fittings": {
    label: ["鲁尔接头", "Luer Fittings"],
    groups: {
      "inline-integral": { label: ["一体式组合", "Integral Luer Pair"] },
      "inline-rotating": { label: ["旋转锁圈组合", "Rotating-Collar Pair"] },
      "panel-rotating": { label: ["穿板旋转锁圈", "Panel-Mount Rotating Collar"] },
      "panel-fixed": { label: ["穿板固定锁圈", "Panel-Mount Fixed Collar"] },
      "female-port-plug": { label: ["母口封堵", "Female Port Plug"] },
    },
  },
  "quick-connect-fittings": {
    label: ["快插接头", "Quick-Connect Fittings"],
    groups: {
      overview: { label: ["选型总览", "Overview"] },
      elbow: { label: ["L 型快速连接接头", "Elbow Quick-Disconnect Couplings"] },
      "hose-barb": { label: ["软管倒刺", "Hose Barb"] },
      npt: { label: ["NPT", "NPT"] },
      bulkhead: { label: ["穿板", "Bulkhead"] },
      valved: { label: ["带阀", "Valved"] },
      "1-4-inch-hose-barb": { label: ["1/4″ 软管倒刺", "1/4″ Hose Barb"] },
    },
  },
  "female-thread-adapters": {
    label: ["内螺纹互转接头", "Female Thread Adapters"],
    groups: {
      straight: { label: ["直通", "Straight"] },
      square: { label: ["方形", "Square"] },
      tee: { label: ["T 型", "Tees"] },
      y: { label: ["Y 型", "Y-Fittings"] },
      bulkhead: {
        label: ["穿板内螺纹", "Female Bulkhead"],
        modelDetails: { en: { path: "female-thread-adapters/pmu-m12-u28-20-pp-n/", model: "PMU-M12-U28-20-PP-N" } },
      },
    },
  },
  "bulkhead-barbed-fittings": {
    label: ["穿板倒刺接头", "Bulkhead Barbed Fittings"],
    groups: { pmb: { label: ["PMB", "PMB"] } },
  },
  filters: {
    label: ["过滤器与单向阀", "Filters & Check Valves"],
    groups: {
      "inline-filter": { label: ["管路过滤器", "Inline Filters"] },
      "diaphragm-check-valve": {
        label: ["膜片式单向阀", "Diaphragm Check Valves"],
        modelDetails: { en: { path: "check-valves/cv-be-32-pp-n/", model: "CV-BE-32-PP-N" } },
      },
    },
  },
  "degassing-modules": {
    label: ["膜式脱气模块", "Membrane Degassers"],
    modelDetail: { path: "degassing-modules/ef-ag3-b/", model: "EF-AG3-B" },
  },
};

const byPath = new Map<string, Detail>();
for (const locale of locales) {
  const prefix = prefixByLocale[locale];
  for (const family of FITTING_TYPE_SELECTION_IDS) {
    const { groups, modelDetail } = taxonomy[family];
    if (modelDetail) {
      byPath.set(prefix + FITTINGS_PATH + modelDetail.path, { locale, family, leaf: modelDetail.model });
    }
    for (const [group, entry] of Object.entries(groups ?? {})) {
      if (entry.series) {
        for (const series of entry.series) {
          byPath.set(prefix + getFittingSubgroupHref(family, group, series), { locale, family, group, leaf: series });
        }
        continue;
      }
      const model = entry.modelDetails?.[locale];
      if (model) {
        byPath.set(prefix + FITTINGS_PATH + model.path, { locale, family, group, leaf: model.model });
        continue;
      }
      const groupPath = family === "quick-connect-fittings"
        ? FITTINGS_PATH + family + "/options/" + group + "/"
        : getFittingGroupHref(family, group);
      byPath.set(prefix + groupPath, { locale, family, group });
    }
  }
}

export function getByTypeFittingDetailBreadcrumbs(pathname: string | null | undefined): Breadcrumb[] | null {
  if (!pathname) return null;
  const path = pathname.split(/[?#]/)[0].replace(/\/+$/, "") + "/";
  const detail = byPath.get(path);
  if (!detail) return null;

  const { locale, family, group, leaf } = detail;
  const prefix = prefixByLocale[locale];
  const language = locale === "zh" ? 0 : 1;
  const familyEntry = taxonomy[family];
  const crumbs: Breadcrumb[] = [
    { label: locale === "zh" ? "首页" : "Home", href: prefix + "/" },
    { label: PRODUCT_CENTER_BREADCRUMB_LABELS[locale], href: prefix + "/products/" },
    { label: byTypeLabel[language], href: prefix + FITTING_SELECTION_PATH },
    { label: familyEntry.label[language], href: prefix + getFittingTypeSelectionHref(family) },
  ];
  if (group && familyEntry.groups) {
    const label = familyEntry.groups[group].label[language];
    crumbs.push(leaf ? { label, href: prefix + getFittingGroupHref(family, group) } : { label });
  }
  if (leaf) {
    const variant = family === "barbed-fittings" ? variants[leaf] : undefined;
    crumbs.push({ label: variant?.[language] ?? leaf.toUpperCase() });
  }
  return crumbs;
}
