import { controlLabels, getControlSelectionPath, resolveControlPage } from "@/data/products/selection/control-catalog";
import { getTubingSelectionPath, resolveTubingPage } from "@/data/products/selection/tubing-selection-routes";
import { getTubingLabels } from "@/data/products/tubing/content";
import { getProbeSelectionPath, isProbeSlug, probeLabels } from "@/data/products/selection/probe-routes";
import { getMrv3SeriesLabel, mrv3Configurations } from "@/data/products/detail/mrv3-content";
import { getSolenoidSeriesLabel } from "@/data/products/detail/solenoid-content";
import { getSolenoidConfiguration } from "@/data/products/detail/solenoid-configurations";
import { valveBreadcrumbLabels } from "@/data/products/selection/valve-routes";
import { getCatalogRoot, type CatalogLocale } from "./catalog-breadcrumb-root";
import { buildPumpBreadcrumbs } from "./pump-breadcrumbs";

function valveSeries(type: string, slug: string | undefined, locale: CatalogLocale) {
  switch (type) {
    case "solenoid-valves":
      // Also resolve the former combined two-way pages that remain accessible.
      return { label: getSolenoidSeriesLabel(locale), model: slug && getSolenoidConfiguration(slug)?.model };
    case "rotary-valves":
      return { label: getMrv3SeriesLabel(locale), model: mrv3Configurations.find(c => c.slug === slug)?.slug.toUpperCase() };
    case "high-pressure-valves":
      return { label: valveBreadcrumbLabels[locale].hp, model: slug === "hp" ? "HP" : undefined };
  }
}

export function getCatalogBreadcrumbs(pathname: string | null) {
  const root = getCatalogRoot(pathname);
  if (!root) return;
  if (root.category === "pumps") return buildPumpBreadcrumbs(root);

  const { locale, type, slug, model, base, items, compact } = root;
  if (model) return;
  if (root.category === "control") {
    const labels = controlLabels[locale];
    items.push({ label: labels.category, href: base });
    if (type) {
      const page = resolveControlPage(type, slug);
      if (!page) return;
      items.push({ label: labels[page.category], href: getControlSelectionPath(locale, page.category) });
      if (page.model) items.push({ label: page.model });
    }
    delete items[items.length - 1].href;
    return { items, compact: { ...compact, keepNearest: "ifFits" } as const, kind: "control" };
  }
  if (root.category === "tubing") {
    const page = resolveTubingPage(pathname ?? "");
    if (type && !page) return;
    const labels = getTubingLabels(locale, page?.material);
    items.push({ label: labels.category, href: base });
    if (page) {
      items.push({ label: labels.material, href: getTubingSelectionPath(locale, page.material) });
      if (page.detail) items.push({ label: labels.detail });
    }
    delete items[items.length - 1].href;
    return { items, compact: { ...compact, keepNearest: "ifFits" } as const, kind: "tubing" };
  }
  if (root.category === "probes") {
    const labels = probeLabels[locale];
    const isSelection = type === "selection";
    const product = isSelection ? slug : type;
    items.push({ label: labels.category, href: base });
    if (type) {
      if (!isProbeSlug(product) || (!isSelection && slug)) return;
      const label = labels.types[product];
      items.push({ label, href: getProbeSelectionPath(locale, product) });
      if (!isSelection) items.push({ label: labels.detail(label) });
    }
    delete items[items.length - 1].href;
    return { items, compact: { ...compact, keepNearest: "ifFits" } as const, kind: "probe" };
  }
  items.push({ label: valveBreadcrumbLabels[locale].category, href: base });
  if (type) {
    const series = valveSeries(type, slug, locale);
    if (!series || (slug && !series.model)) return;
    items.push({ label: series.label, href: base + type + "/" });
    if (series.model) items.push({ label: series.model });
  }
  delete items[items.length - 1].href;
  return { items, compact: { ...compact, keepNearest: slug ? true : "ifFits" } as const, kind: "valve" };
}
