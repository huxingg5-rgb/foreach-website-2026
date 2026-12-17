import { getSyringeModelPath } from "@/data/products/selection/syringe-pump-routes";
import type { DraftLocale } from "@/lib/i18n/draft-language-identifiers";
import type { DiaphragmPumpEngineeringArticleCopy, EngineeringArticleBlock } from "../../diaphragm-pump-engineering-article.types";
import type { TechnicalArticleLocale } from "../../technical-articles.types";
import {
  syringePumpCommunicationAnchors,
  syringePumpCommunicationCopy,
  syringePumpCommunicationModels,
} from "../oem-syringe-pump-communication-interfaces.zh";
import en from "./en.json";
import es from "./es.json";
import fr from "./fr.json";
import ko from "./ko.json";
import ru from "./ru.json";
import de from "./de.json";
import it from "./it.json";
import hi from "./hi.json";

type Locale = Exclude<TechnicalArticleLocale, "zh-CN"> | DraftLocale;
const translations: Record<Locale, typeof en> = { en, es, fr, ko, ru, de, it, hi };
const readingSlugs = [
  "what-is-a-programmable-syringe-pump",
  "what-is-a-solenoid-valve",
  "modbus-protocol-fluid-control",
  "what-is-pipetting",
];

function table([headers, ...rows]: string[][]): EngineeringArticleBlock {
  return { type: "table", headers, rows };
}

function diagram(
  hmdDiagram: NonNullable<Extract<EngineeringArticleBlock, { type: "figure" }>["hmdDiagram"]>,
  [alt, caption, captionDescription]: string[],
): EngineeringArticleBlock {
  return { type: "figure", src: "", width: 720, height: 300, hmdDiagram, alt, caption, captionDescription };
}

export function getSyringePumpCommunicationCopy(locale: Locale): DiaphragmPumpEngineeringArticleCopy {
  const t = translations[locale];
  // Preview renderers resolve English paths to their local draft equivalents.
  const routeLocale = locale === "de" || locale === "it" || locale === "hi" ? "en" : locale;
  const [hmd3, hmd6] = syringePumpCommunicationModels.map(model => getSyringeModelPath(routeLocale, model)!);
  const reading = readingSlugs.map((slug, i) => ({
    href: `/${routeLocale}/resources/technical-articles/${slug}/`,
    label: t.links[i],
  }));
  return {
    metadata: {
      title: t.title,
      seoTitle: t.title + " | FOREACH",
      seoDescription: t.description,
      coverImage: syringePumpCommunicationCopy.metadata.coverImage,
      coverAlt: t.cover,
    },
    deck: t.deck,
    leadBlocks: [
      { type: "paragraph", text: t.question },
      { type: "paragraph", lead: t.yes, text: t.answer },
    ],
    sections: [
      {
        title: t.interfaceTitle, tocLabel: t.toc[0],
        blocks: [
          { type: "paragraph", text: t.direct },
          diagram("connections", t.connections),
          table(t.interfaces),
          { type: "subheading", title: t.cascadeTitle },
          { type: "paragraph", text: t.cascadeText },
          diagram("cascade", t.cascade),
          { type: "notice", label: t.uart[0], text: t.uart[1] },
        ],
      },
      {
        title: t.statusTitle, tocLabel: t.toc[1],
        blocks: [
          { type: "links", items: [{ prefix: t.modbus[0], label: t.modbus[1], suffix: t.modbus[2], href: reading[2].href }] },
          { type: "paragraph", text: t.poll },
          { type: "subheading", title: t.waitTitle },
          diagram("dt", t.dt),
          { type: "paragraph", text: t.decode },
          { type: "paragraph", text: t.responses },
          table(t.status),
          { type: "paragraph", text: t.bits },
        ],
      },
      {
        title: t.settingsTitle, tocLabel: t.toc[2],
        blocks: [
          { type: "links", items: [
            { prefix: t.models[0], label: t.models[1], suffix: t.models[2], href: hmd3 },
            { label: t.models[3], suffix: t.models[4], href: hmd6 },
          ] },
          table(t.settings),
          { type: "paragraph", text: t.format },
          { type: "subheading", title: t.canTitle },
          { type: "paragraph", text: t.canExample },
          diagram("can", t.can),
          { type: "paragraph", text: t.startup },
          { type: "paragraph", text: t.ack },
          { type: "subheading", title: t.valveTitle },
          { type: "paragraph", text: t.valveText },
          diagram("valves", t.valves),
        ],
      },
      {
        title: t.syncTitle, tocLabel: t.toc[3],
        blocks: [
          { type: "paragraph", text: t.capacity },
          { type: "paragraph", text: t.trigger },
          diagram("timing", t.timing),
          { type: "paragraph", text: t.measure },
          { type: "links", items: [{ prefix: t.channels[0], label: t.channels[1], suffix: t.channels[2], href: reading[0].href }] },
        ],
      },
      {
        title: t.testTitle, tocLabel: t.toc[4],
        blocks: [
          { type: "notice", label: t.request[0], text: t.request[1] },
          { type: "paragraph", text: t.setup },
          {
            type: "figure", src: "", width: 1200, height: 300, alt: t.flow[0], caption: t.flow[1],
            flowNodes: t.steps.map(([label, detail]) => ({ label, detail })),
          },
          { type: "list", ordered: true, items: t.checks },
        ],
      },
      { title: t.reading, blocks: [{ type: "links", ordered: true, items: reading }] },
    ],
    faqTitle: "",
    faqItems: [],
    cta: {
      title: t.cta[0], description: t.cta[1], contactLabel: t.cta[2], productsLabel: t.cta[3],
      productsHref: `/${routeLocale}/products/pumps/syringe-pumps/`,
    },
  };
}

export function getSyringePumpCommunicationEdition(locale: DraftLocale) {
  const copy = getSyringePumpCommunicationCopy(locale);
  return {
    kind: "selection" as const,
    family: "instrument" as const,
    copy,
    navigation: copy.sections.map((section, index) => ({
      id: syringePumpCommunicationAnchors[index],
      label: section.tocLabel ?? section.title,
    })),
    subject: { about: [copy.metadata.title], mentions: ["HMD3", "HMD6", "RS-232", "RS-485", "CAN"] },
  };
}
