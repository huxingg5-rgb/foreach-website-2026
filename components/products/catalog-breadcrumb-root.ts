import { PRODUCT_CENTER_BREADCRUMB_LABELS } from "@/lib/seo/product-breadcrumb-label";

const home = {
  zh: "首页", en: "Home", es: "Inicio", fr: "Accueil", ko: "홈", ru: "Главная",
  de: "Startseite", it: "Home", hi: "होम",
};
export type CatalogLocale = keyof typeof home;

const products: Record<string, string> = { ...PRODUCT_CENTER_BREADCRUMB_LABELS, de: "Produkte", it: "Prodotti", hi: "उत्पाद" };
const overflowLabels: Record<CatalogLocale, string> = {
  zh: "展开上级面包屑", en: "Show earlier breadcrumb links",
  es: "Mostrar niveles anteriores", fr: "Afficher les niveaux précédents",
  ko: "상위 경로 보기", ru: "Показать предыдущие уровни",
  de: "Übergeordnete Seiten anzeigen", it: "Mostra i livelli precedenti",
  hi: "पिछले स्तर दिखाएँ",
};

/** Navigation and schema must use the public locale, even when a draft borrows English content. */
export function getCatalogRoot(pathname: string | null) {
  const match = pathname?.split(/[?#]/, 1)[0].match(/^\/(?:(en|es|fr|ko|ru|de|it|hi)\/)?products\/(pumps|valves|probes|tubing|control)(?:\/([^/]+))?(?:\/([^/]+))?(?:\/([^/]+))?\/?$/);
  if (!match) return;
  const [, language, category, type, slug, model] = match;
  const locale = (language || "zh") as CatalogLocale;
  const prefix = language ? "/" + language : "";
  const base = prefix + "/products/" + category + "/";
  const items: { label: string; href?: string }[] = [
    { label: home[locale], href: prefix + "/" },
    { label: products[locale], href: prefix + "/products/" },
  ];
  return { locale, category, type, slug, model, base, items, compact: { overflowLabel: overflowLabels[locale] } };
}
