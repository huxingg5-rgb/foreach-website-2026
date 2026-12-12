import { selectionTaxonomyItems } from "./product-selection.generated";
import type { SelectionLocale } from "./product-selection.types";

export const categoryTabTranslations: Record<Exclude<SelectionLocale, "zh" | "en">, Record<string, string>> = {
  es: { Pumps: "Bombas", Valves: "Válvulas", Probes: "Sondas", Fittings: "Racores", Tubing: "Tubos", Control: "Control", "Tubing Assemblies": "Conjuntos de tubos" },
  fr: { Pumps: "Pompes", Valves: "Vannes", Probes: "Sondes", Fittings: "Raccords", Tubing: "Tubes", Control: "Commande", "Tubing Assemblies": "Ensembles de tubes" },
  ko: { Pumps: "펌프", Valves: "밸브", Probes: "프로브", Fittings: "피팅", Tubing: "튜빙", Control: "제어", "Tubing Assemblies": "튜빙 어셈블리" },
  ru: { Pumps: "Насосы", Valves: "Клапаны", Probes: "Зонды", Fittings: "Фитинги", Tubing: "Трубки", Control: "Управление", "Tubing Assemblies": "Трубные сборки" },
};

const categories = [
  ...selectionTaxonomyItems.filter(item => item.type === "category"),
  { id: "tubing-assemblies", sortOrder: 100, label: { zh: "管组件", en: "Tubing Assemblies", es: "", fr: "", ko: "", ru: "" } },
].sort((a, b) => a.sortOrder - b.sortOrder);

export function getProductCategoryTabs(locale: SelectionLocale) {
  const translations = locale === "zh" || locale === "en" ? undefined : categoryTabTranslations[locale];
  return categories.map(({ id, label, sortOrder }) => ({
    id, sortOrder,
    label: label[locale] || translations?.[label.en] || label.en || label.zh,
  }));
}
