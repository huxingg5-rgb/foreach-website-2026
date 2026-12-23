import type { ArticleInquiryLocale } from "../article-inquiry-copy";
import en from "./en.json";
import es from "./es.json";
import fr from "./fr.json";
import ko from "./ko.json";
import ru from "./ru.json";
import de from "./de.json";
import it from "./it.json";
import hi from "./hi.json";

export type TopicLocale = ArticleInquiryLocale;
export type TopicCopy = typeof en;
export type TopicIndex = TopicCopy["index"];

// Only server components and the offline search indexer load the full translations.
const copies: Record<Exclude<TopicLocale, "zh-CN">, TopicCopy> = {
  en, es, fr, ko, ru, de, it, hi,
};

export function getTopicCopy(locale: TopicLocale): TopicCopy {
  if (locale === "zh-CN") throw new Error("This guide is available in translation only.");
  return copies[locale];
}
