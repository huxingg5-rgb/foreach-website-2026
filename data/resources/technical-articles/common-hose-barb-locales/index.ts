import { translateFittingArticle } from "../fitting-selection-locales";
import source from "./source.json";
import en from "./en.json";
import es from "./es.json";
import fr from "./fr.json";
import ko from "./ko.json";
import ru from "./ru.json";
import de from "./de.json";
import it from "./it.json";
import hi from "./hi.json";

const dictionaries = { en, es, fr, ko, ru, de, it, hi };
type TranslationLocale = keyof typeof dictionaries;

export function localizeCommonHoseBarb<T>(article: T, locale: TranslationLocale) {
  return translateFittingArticle(article, "common-hose-barb", locale, source, dictionaries[locale]);
}

export function getHoseBarbInquiry(locale: TranslationLocale | "zh-CN") {
  const copy = locale === "zh-CN" ? source : dictionaries[locale];
  return { productName: copy[123], messagePlaceholder: copy[140] };
}

export function getHoseBarbTagLabels(locale: "de" | "it" | "hi"): Record<string, string> {
  const keys = [123, 124, 126, 127, 128, 129] as const;
  return Object.fromEntries(keys.map(key => [en[key], dictionaries[locale][key]]));
}
