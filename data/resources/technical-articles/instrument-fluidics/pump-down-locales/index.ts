import type { DraftLocale } from "@/lib/i18n/draft-language-identifiers";
import type { DiaphragmPumpEngineeringArticleCopy, EngineeringArticleBlock } from "../../diaphragm-pump-engineering-article.types";
import { pumpDownAnchors, pumpDownCopy } from "../vacuum-pump-down-time-calculator.zh";
import de from "./de.json";
import es from "./es.json";
import fr from "./fr.json";
import hi from "./hi.json";
import it from "./it.json";
import ko from "./ko.json";
import ru from "./ru.json";

export const pumpDownTranslations = { de, es, fr, hi, it, ko, ru } satisfies Record<string, typeof es>;

function paragraph(text: string, lead?: string): EngineeringArticleBlock {
  return { type: "paragraph", text: lead ? lead + " " + text : text, lead };
}

function heading(title: string): EngineeringArticleBlock {
  return { type: "subheading", title };
}

export function getPumpDownCopy(locale: keyof typeof pumpDownTranslations): DiaphragmPumpEngineeringArticleCopy {
  const t = pumpDownTranslations[locale];
  // The draft article renderers resolve English links to their local counterparts.
  const route = locale === "de" || locale === "hi" || locale === "it" ? "en" : locale;
  const product = `/${route}/products/pumps/miniature-diaphragm-pumps/dpgl800-bs/`;
  const guide = `/${route}/resources/technical-articles/dpgl800-gas-liquid-diaphragm-pump-selection-guide/`;
  const number = new Intl.NumberFormat(locale, { useGrouping: false });
  const n = number.format;
  const row = (from: number, to: number, duration: number, elapsed: number) => [
    `${from} ${t.to} ${to} kPa`, `${n(duration)} min`, `${n(elapsed)} min`,
  ];

  return {
    metadata: {
      title: t.title, seoTitle: t.seo + " | FOREACH", seoDescription: t.description,
      coverImage: pumpDownCopy.metadata.coverImage, coverAlt: t.cover,
    },
    deck: t.deck,
    leadBlocks: [paragraph(t.intro, t.lead)],
    sections: [
      {
        title: t.formulaTitle, tocLabel: t.formulaToc,
        blocks: [
          paragraph(t.formulaIntro),
          { type: "formula", expression: "t ≈ (V / S) × ln(p₀ / p₁)", note: t.symbols },
          paragraph(t.molecules, t.why),
          { type: "notice", label: t.check, text: t.limit },
        ],
      },
      {
        title: t.inputTitle, tocLabel: t.inputToc,
        blocks: [
          heading(t.volumeLabel), paragraph(t.volume),
          heading(t.gaugeLabel), paragraph(t.gauge, t.gaugeLead),
          heading(t.speedLabel), paragraph(t.speed),
        ],
      },
      {
        title: t.exampleTitle, tocLabel: t.exampleToc,
        blocks: [
          paragraph(t.example),
          { type: "formula", expression: `t ≈ ${n(2.5)} × ln(100 ÷ 20) ≈ ${n(4.02)} min ≈ ${n(241.4)} s` },
          paragraph(t.tableTitle),
          {
            type: "table", headers: [t.range, t.interval, t.elapsed],
            rows: [row(100, 50, 1.73, 1.73), row(50, 25, 1.73, 3.47), row(25, 20, 0.56, 4.02)],
          },
          paragraph(t.explain),
        ],
      },
      {
        title: t.slowTitle, tocLabel: t.slowToc,
        blocks: [
          paragraph(t.slow),
          heading(t.earlyLabel), paragraph(t.early),
          heading(t.lateLabel), paragraph(t.late),
          heading(t.loadLabel), paragraph(t.load),
        ],
      },
      {
        title: t.testTitle, tocLabel: t.testToc,
        blocks: [
          { type: "links", items: [{ prefix: t.prefix, label: t.pump, href: product, suffix: t.suffix }] },
          {
            type: "figure", src: "/images/products/pumps/diaphragm-pumps/selection/dpgl800-5l-vacuum-build-up-time-curve-intl.svg",
            width: 960, height: 510, alt: t.alt, caption: t.caption, captionDescription: t.axes,
          },
          paragraph(t.testReason),
          { type: "notice", label: t.compare, text: t.conditions },
        ],
      },
      {
        title: t.sizeTitle, tocLabel: t.sizeToc,
        blocks: [
          paragraph(t.size),
          { type: "formula", expression: "S ≈ (V / t) × ln(p₀ / p₁)", note: `5 ÷ ${n(1.5)} × ln(100 ÷ 20) ≈ ${n(5.36)} L/min` },
          paragraph(t.selection),
          { type: "links", items: [{ prefix: t.guideBefore, label: t.guide, href: guide, suffix: t.guideAfter }] },
        ],
      },
    ],
    faqTitle: t.faqTitle, faqTocLabel: t.faqToc,
    faqItems: [
      { question: t.headsQ, answer: t.headsA },
      { question: t.intervalQ, answer: t.intervalA },
      { question: t.resinQ, answer: t.resinA },
    ],
    cta: {
      title: t.ctaTitle, description: t.ctaBody, contactLabel: t.contact,
      productsLabel: t.product, productsHref: product,
    },
  };
}

export function getPumpDownEdition(locale: DraftLocale) {
  const copy = getPumpDownCopy(locale);
  return {
    kind: "selection" as const,
    family: "instrument" as const,
    copy,
    faq: copy.faqItems,
    navigation: copy.sections.map((section, index) => ({
      id: pumpDownAnchors[index], label: section.tocLabel ?? section.title,
    })),
    subject: { about: [copy.metadata.title], mentions: ["DPGL800"] },
  };
}
