import type { DraftLocale } from "@/lib/i18n/draft-language-identifiers";
import type { DiaphragmPumpEngineeringArticleCopy, EngineeringArticleBlock } from "../diaphragm-pump-engineering-article.types";
import { pipettingPumpVolumeErrorCopy } from "../pipetting-pump-volume-error-troubleshooting.zh";
import { pipettingPumpVolumeErrorSlug } from "../technical-article-availability";
import type { TechnicalArticleLocale } from "../technical-articles.types";
import en from "./en.json";
import es from "./es.json";
import fr from "./fr.json";
import ko from "./ko.json";
import ru from "./ru.json";
import de from "./de.json";
import it from "./it.json";
import hi from "./hi.json";

export const pipettingPumpVolumeErrorAnchors = [
  "stroke-and-volume", "tip-seal-and-geometry", "prewetting",
  "pressure-and-immersion", "troubleshooting", "smtp2-and-smtp4",
] as const;

const translations = { en, es, fr, ko, ru, de, it, hi };
type Locale = TechnicalArticleLocale | DraftLocale;
const imageRoot = `/images/resources/technical-articles/${pipettingPumpVolumeErrorSlug}`;
const adapterRoot = "/images/resources/technical-articles/what-is-a-programmable-pipetting-pump";

export function getPipettingPumpVolumeErrorDraftProductAlt(locale: DraftLocale, name: string) {
  const descriptions = {
    de: "Pipettiermodul mit Luftpolster",
    it: "modulo di pipettaggio a spostamento d’aria",
    hi: "एयर-डिस्प्लेसमेंट पाइपेटिंग मॉड्यूल",
  };
  return `FOREACH ${name} · ${descriptions[locale]}`;
}

export function getPipettingPumpVolumeErrorCopy(locale: Locale): DiaphragmPumpEngineeringArticleCopy {
  if (locale === "zh-CN") return pipettingPumpVolumeErrorCopy;
  const copy = translations[locale].copy as DiaphragmPumpEngineeringArticleCopy;
  const draft = locale === "de" || locale === "it" || locale === "hi";
  // Preview renderers already resolve English internal paths against their draft route registries.
  const localizeHref = (href: string) => /^\/(?:products|resources)\//.test(href) ? `/${draft ? "en" : locale}${href}` : href;
  const postureSrc = `${imageRoot}/tip-immersion-angle.${locale}.svg`;
  const figures: Record<string, { src: string; width: number; height: number }> = {
    "air-displacement-errors.webp": { src: `${imageRoot}/air-displacement-errors.${locale}.svg`, width: 1400, height: 1740 },
    "lte045-tip-interface.webp": { src: `${adapterRoot}/tip-interface-reference-${locale}.${draft ? "svg" : "png"}`, width: 2032, height: 774 },
    "tip-immersion-angle.webp": { src: postureSrc, width: 1600, height: 874 },
  };
  function localizeBlock(block: EngineeringArticleBlock): EngineeringArticleBlock {
    if (block.type === "links") {
      return { ...block, items: block.items.map(item => ({ ...item, href: localizeHref(item.href) })) };
    }
    if (block.type === "figure") {
      const asset = figures[block.src.split("/").at(-1)!];
      if (!asset) return block;
      return { ...block, ...asset, ...(block.link ? { link: { ...block.link, href: asset.src } } : {}) };
    }
    return block;
  }
  return {
    ...copy,
    // The same language-specific pressure schematic is used for the list and social cover.
    metadata: { ...copy.metadata, coverImage: postureSrc },
    leadBlocks: copy.leadBlocks.map(localizeBlock),
    sections: copy.sections.map(section => ({ ...section, blocks: section.blocks.map(localizeBlock) })),
    cta: { ...copy.cta, productsHref: copy.cta.productsHref && localizeHref(copy.cta.productsHref) },
  };
}

export function getPipettingPumpVolumeErrorEdition(locale: DraftLocale) {
  const copy = getPipettingPumpVolumeErrorCopy(locale);
  return {
    kind: "selection" as const,
    family: "instrument" as const,
    copy,
    navigation: copy.sections.map((section, index) => ({
      id: pipettingPumpVolumeErrorAnchors[index],
      label: section.tocLabel ?? section.title,
    })),
    subject: { about: [copy.metadata.title], mentions: ["SMTP2", "SMTP4", "LTE045", "LTE008"] },
  };
}
