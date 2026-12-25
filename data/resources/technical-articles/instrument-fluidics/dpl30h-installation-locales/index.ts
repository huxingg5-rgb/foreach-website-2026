import type { DraftLocale } from "@/lib/i18n/draft-language-identifiers";
import { datasheetEnItems } from "@/data/resources/datasheets.en";
import type { DiaphragmPumpEngineeringArticleCopy, EngineeringArticleBlock } from "../../diaphragm-pump-engineering-article.types";
import { anchors, products } from "../dpl30h-installation-models";
import { diagrams } from "../dpl30h-installation-media.zh";
import { en, type InstallationText } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { ko } from "./ko";
import { ru } from "./ru";
import { de } from "./de";
import { it } from "./it";
import { hi } from "./hi";

export const installationTexts = { en, es, fr, ko, ru, de, it, hi };
export type InstallationLocale = keyof typeof installationTexts;

const datasheet = datasheetEnItems.find(item => item.id === "dpl30h-diaphragm-pump")!;
const sheetHref = encodeURI(datasheet.downloadHref) + "#page=5";

export function installationProducts(locale: InstallationLocale, linkLocale: InstallationLocale = locale) {
  const { productNames } = installationTexts[locale];
  return products.map(item => {
    const title = productNames[item.id];
    return { ...item, href: "/" + linkLocale + item.href, title, imageAlt: title };
  });
}

type Block = EngineeringArticleBlock;
const paragraph = (text: string): Block => ({ type: "paragraph", text });
const emphasis = ([lead, body]: readonly [string, string]): Block => ({ type: "paragraph", lead, text: lead + " " + body });
const heading = (title: string): Block => ({ type: "subheading", title });
const notice = ([label, text]: readonly [string, string]): Block => ({ type: "notice", label, text });

function link(sentence: string, token: string, label: string, href: string, hrefLang?: string): Block {
  const [prefix, suffix] = sentence.split(token);
  return { type: "links", items: [{ prefix, label, href, suffix, hrefLang }] };
}

function review([title, body, label]: readonly [string, string, string], step: number): Block[] {
  return [heading(title), { type: "links", items: [{ prefix: body + " ", label, href: "#dh-step-" + step }] }];
}

export function getInstallationCopy(locale: InstallationLocale): DiaphragmPumpEngineeringArticleCopy {
  const t: InstallationText = installationTexts[locale];
  const [pump] = installationProducts(locale);
  const section = (index: number, blocks: Block[]) => ({ title: t.sections[index], tocLabel: t.toc[index], blocks });
  const figure = (number: number, [alt, caption]: readonly [string, string]): Block =>
    ({ ...diagrams[number - 1], alt, caption });
  const step = (number: number) => heading(t.steps[number - 1]);

  return {
    metadata: {
      title: t.title, seoTitle: t.seoTitle, seoDescription: t.description,
      coverImage: pump.imageSrc, coverAlt: pump.imageAlt,
    },
    deck: t.summary,
    leadBlocks: [paragraph(t.intro), link(t.example, "{pump}", "DPL30H-BS", pump.href)],
    sections: [
      section(0, [
        notice(t.protect), emphasis(t.ports), figure(1, t.fig1), emphasis(t.tubing), figure(2, t.fig2),
        link(t.sheet[1], "{sheet}", t.sheet[0], sheetHref, "en"),
      ]),
      section(1, [
        step(1), paragraph(t.takeOff), figure(3, t.fig3), paragraph(t.captive),
        step(2), paragraph(t.identify), figure(4, t.fig4), paragraph(t.inspect),
      ]),
      section(2, [step(3), paragraph(t.nut), figure(5, t.fig5), step(4), paragraph(t.ring), figure(6, t.fig6)]),
      section(3, [
        step(5), paragraph(t.insert), figure(7, t.fig7), emphasis(t.seat), figure(8, t.fig8),
        step(6), emphasis(t.tighten), figure(9, t.fig9), paragraph(t.thread),
      ]),
      section(4, [
        step(7), paragraph(t.outlet), figure(10, t.fig10), step(8), figure(11, t.fig11),
        { type: "list", items: t.checks }, emphasis(t.pressure), paragraph(t.test), notice(t.stop), paragraph(t.accept),
      ]),
      section(5, [
        paragraph(t.beforeInspection), ...review(t.obstructed, 5), ...review(t.skewed, 6),
        ...review(t.leaks, 4), ...review(t.dry, 7),
      ]),
    ],
    faqTitle: "", faqItems: [],
    cta: {
      title: t.contact[0], description: t.contact[1], contactLabel: t.contact[2],
      productsLabel: t.contact[3],
      // The German CTA adapter adds the product locale itself.
      productsHref: locale === "de" ? products[0].href : pump.href,
    },
  };
}

export function getInstallationEdition(locale: DraftLocale) {
  const copy = getInstallationCopy(locale);
  return {
    kind: "selection" as const, family: "instrument" as const, copy, faq: copy.faqItems,
    navigation: copy.sections.map((section, index) => ({ id: anchors[index], label: section.tocLabel ?? section.title })),
    subject: { about: [copy.metadata.title], mentions: ["DPL30H-BS"] },
  };
}
