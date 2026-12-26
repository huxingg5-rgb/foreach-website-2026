import { breadcrumbOverflowLabels } from "@/components/common/breadcrumb-overflow-labels";
import { PRODUCT_CENTER_BREADCRUMB_LABELS } from "@/lib/seo/product-breadcrumb-label";

const home = {
  zh: "首页", en: "Home", es: "Inicio", fr: "Accueil", ko: "홈", ru: "Главная",
  de: "Startseite", it: "Home", hi: "होम",
};
export type CatalogLocale = keyof typeof home;

const products: Record<string, string> = { ...PRODUCT_CENTER_BREADCRUMB_LABELS, de: "Produkte", it: "Prodotti", hi: "उत्पाद" };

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
  return { locale, category, type, slug, model, base, items, compact: { overflowLabel: breadcrumbOverflowLabels[locale] } };
}
