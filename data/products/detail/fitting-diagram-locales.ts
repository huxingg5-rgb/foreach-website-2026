import { hasCompleteFittingCatalogue } from "@/lib/i18n/fitting-category-detail-paths";

const englishDiagrams = new Map<string, string>([
  ...[
    "bulkhead-barbed-fittings/details-zh/pmb-panel-assembly.webp",
    "check-valves/details-zh/check-valve-flow-direction.webp",
    "female-thread-adapters/details-zh/female-thread-bore-match.webp",
    "female-thread-adapters/details-zh/female-two-way-selection.webp",
    "female-thread-adapters/details-zh/pmu-panel-assembly.webp",
    "female-thread-adapters/details-zh/uy-structure-selection.webp",
    "filters/details-zh/filter-flow-direction.webp",
    "hard-tube-fittings/details-zh/ferrule-structure.webp",
    "luer-fittings/details-zh/luer-core-collar-parts.webp",
    "luer-fittings/details-zh/luer-female-port-plug.webp",
    "luer-fittings/details-zh/luer-fixed-collar-cutaway.webp",
    "luer-fittings/details-zh/luer-panel-cutout-dimensions.webp",
    "luer-fittings/details-zh/luer-panel-mounting-stack.webp",
  ].map(src => [src, src.replace("/details-zh/", "/details-en/")] as const),
  ["hard-tube-fittings/hfl-m6-16-pv-n/details/flanged-tubing-assembly-options.webp", "hard-tube-fittings/details-en/flanged-tubing-assembly-options.webp"],
]);

const diagramsRoot = "/images/products/fittings/";

export function localizedFittingDiagramPath(src: string, locale: string): string {
  if ((locale !== "en" && !hasCompleteFittingCatalogue(locale)) || !src.startsWith(diagramsRoot)) return src;
  const translated = englishDiagrams.get(src.slice(diagramsRoot.length));
  if (!translated) return src;
  return diagramsRoot + translated.replace("/details-en/", `/details-${locale}/`);
}
