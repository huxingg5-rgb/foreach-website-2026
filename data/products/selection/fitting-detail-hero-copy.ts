import { getBarbedSeriesIntroduction } from "./barbed-series-detail-copy";
import { threadToBarbedDetailCopy } from "./thread-to-barbed-detail-copy";
import { femaleThreadAdapterDetailCopy } from "./female-thread-adapter-detail-copy";
import { fluidicAccessoryDetailCopy } from "./fluidic-accessory-detail-copy";
import de from "./fitting-detail-hero-locales/de.json";
import es from "./fitting-detail-hero-locales/es.json";
import fr from "./fitting-detail-hero-locales/fr.json";
import it from "./fitting-detail-hero-locales/it.json";
import ko from "./fitting-detail-hero-locales/ko.json";
import ru from "./fitting-detail-hero-locales/ru.json";
import hi from "./fitting-detail-hero-locales/hi.json";

type HeroCopy = { zh: readonly string[]; en: readonly string[] };
const remainingCopy: Record<string, Record<string, HeroCopy>> = {
  "thread-to-barbed": threadToBarbedDetailCopy,
  "female-thread": femaleThreadAdapterDetailCopy,
  accessory: fluidicAccessoryDetailCopy,
};
const translatedCopy: Partial<Record<string, Record<string, readonly string[]>>> = { de, es, fr, hi, it, ko, ru };

export function getFittingDetailHeroCopy(key: string, locale: string): readonly string[] | undefined {
  const [type, group, ports] = key.split(":");
  const language = locale === "zh-CN" || locale === "zh" ? "zh" : locale;
  if (language !== "zh" && language !== "en") return translatedCopy[language]?.[key];
  return type === "barbed"
    ? getBarbedSeriesIntroduction(group, ports, language)
    : remainingCopy[type]?.[group]?.[language];
}
