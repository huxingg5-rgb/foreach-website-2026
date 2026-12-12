import en from "./degassing-module-locales/en.json";
import de from "./degassing-module-locales/de.json";
import it from "./degassing-module-locales/it.json";
import hi from "./degassing-module-locales/hi.json";
import es from "./degassing-module-locales/es.json";
import fr from "./degassing-module-locales/fr.json";
import ko from "./degassing-module-locales/ko.json";
import ru from "./degassing-module-locales/ru.json";
import { degassingModuleZh } from "./degassing-module.zh";
import { degassingHero } from "./degassing-hero";
import { isLocalizedHindiDraftPath, isLocalizedItalianDraftPath, languageDraftsEnabled } from "@/lib/i18n/draft-languages";

export const degassingModuleLocales = ["en", "es", "fr", "ko", "ru"] as const;
export type DegassingModuleLocale = (typeof degassingModuleLocales)[number] | "de" | "it" | "hi";
export type DegassingModuleCopy = typeof en & { title: string; seoTitle: string; description: string; introduction: string };

const copies: Record<DegassingModuleLocale, typeof en> = { en, es, fr, ko, ru, de, it, hi };

export function isItalianDegassingModulePublished() {
  return isLocalizedItalianDraftPath("/it" + degassingModuleZh.href);
}

export function isHindiDegassingModulePublished() {
  return isLocalizedHindiDraftPath("/hi" + degassingModuleZh.href);
}

export function isDegassingModuleLocale(locale: string): locale is DegassingModuleLocale {
  return (locale === "it" && isItalianDegassingModulePublished())
    || (locale === "hi" && isHindiDegassingModulePublished())
    || (locale === "de" && languageDraftsEnabled)
    || degassingModuleLocales.includes(locale as (typeof degassingModuleLocales)[number]);
}

export function getDegassingModuleCopy(locale: DegassingModuleLocale): DegassingModuleCopy {
  const { title, description, paragraphs } = degassingHero[locale].model;
  return { ...copies[locale], title, seoTitle: `${title} | FOREACH`, description, introduction: paragraphs.join(" ") };
}

export function getDegassingModulePath(locale: string) {
  return `${isDegassingModuleLocale(locale) ? `/${locale}` : ""}${degassingModuleZh.href}`;
}

export function getDegassingStaticParams() {
  return Object.keys(copies).filter(isDegassingModuleLocale).map(locale => ({ locale }));
}

export function getDegassingModuleLanguageAlternates(path: string = degassingModuleZh.href) {
  return {
    "zh-CN": path,
    ...Object.fromEntries(getDegassingStaticParams().map(({ locale }) => [locale, `/${locale}${path}`])),
    "x-default": path,
  };
}
