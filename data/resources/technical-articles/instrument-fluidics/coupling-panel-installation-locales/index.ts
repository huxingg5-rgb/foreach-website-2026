import en from "./en.json";
import es from "./es.json";
import fr from "./fr.json";
import ko from "./ko.json";
import ru from "./ru.json";
import de from "./de.json";
import it from "./it.json";
import hi from "./hi.json";
import titles from "./titles.json";
import { FITTING_PUBLISHED_PRODUCTS } from "@/data/products/selection/fitting-publication.generated";
import { getQuickConnectCollectionHref } from "@/data/products/selection/quick-connect-collections.zh";
import { panelInstallationAnchors, panelInstallationModels } from "../quick-disconnect-coupling-panel-installation.zh";
import { couplingPanelInstallationSlug, couplingSealLifeSlug, luerFittingSlug, quickDisconnectFittingSlug } from "../../technical-article-availability";
import type { DiaphragmPumpEngineeringArticleCopy, EngineeringArticleBlock } from "../../diaphragm-pump-engineering-article.types";
import { paragraph, table, list, productPath } from "../../quick-disconnect-fitting-locales/shared";

const copies = { en, es, fr, ko, ru, de, it, hi } satisfies Record<keyof typeof titles, typeof en>;
type Locale = keyof typeof copies;

const figures = "/images/resources/technical-articles/" + couplingPanelInstallationSlug + "/";
const drawings = "/downloads/products/fittings/quick-connect-fittings/";
const photoNames = [
  ["bulkhead", "bulkhead"], ["valved", "hose-barb"], ["90-degree-elbow", "elbow"], ["npt-thread", "npt"],
] as const;
const productPaths = panelInstallationModels.map(model => {
  const product = FITTING_PUBLISHED_PRODUCTS.find(row => row.foreachModel === model);
  if (!product) throw new Error("Missing Q60 installation example: " + model);
  return product.detailHref.replace(/\/$/, "") + "/";
});

// Translators place [[link text]] within a sentence. URLs stay in one place.
function links(text: string, ...hrefs: string[]): EngineeringArticleBlock {
  const parts = text.split(/\[\[([^\]]+)\]\]/g);
  if (parts.length !== hrefs.length * 2 + 1) throw new Error("Invalid Q60 link count: " + text);
  return {
    type: "links",
    items: hrefs.map((href, i) => ({
      href, prefix: i === 0 ? parts[0] : "", label: parts[2 * i + 1], suffix: parts[2 * i + 2],
    })),
  };
}

function figure(file: string, width: number, height: number, alt: string, caption: string): EngineeringArticleBlock {
  return { type: "figure", src: figures + file, width, height, alt, caption };
}

export function getPanelInstallationCopy(locale: Locale): DiaphragmPumpEngineeringArticleCopy {
  const t = copies[locale];
  const { parts: p, operation: o, routing: r, mount: m, clearance: c, comparison: l } = t;
  // The three preview renderers resolve site links from their English paths.
  const prefix = ["de", "it", "hi"].includes(locale) ? "/en" : "/" + locale;
  const articles = prefix + "/resources/technical-articles/";
  const [straight, , plug, inline] = productPaths.map(path => prefix + path);
  const [straightModel, elbowModel] = panelInstallationModels;
  const mm = (value: string) => {
    const formatted = ["es", "fr", "de", "it", "ru"].includes(locale) ? value.replace(".", ",") : value;
    return formatted + (locale === "ru" ? " мм" : " mm");
  };
  return {
    metadata: {
      ...titles[locale], seoDescription: t.seoDescription, coverAlt: t.coverAlt,
      coverImage: figures + locale + "/cover.webp",
    },
    deck: t.deck,
    leadBlocks: [paragraph(t.lead + " " + t.intro, t.lead), paragraph(t.options)],
    sections: [
      { title: p.title, tocLabel: p.toc, blocks: [
        figure("pair.webp", 1920, 1000, p.alt, p.caption),
        links(p.pair, plug, straight),
        paragraph(p.nut),
        ...photoNames.map(([file, collection], i): EngineeringArticleBlock => ({
          type: "figure", width: 1500, height: 1500,
          src: "/images/products/fittings/quick-connect-fittings/photos/" + file + "-quick-connect-fittings-photo.webp",
          alt: p.photos[i].alt, caption: p.photos[i].caption, captionDescription: p.photos[i].description,
          captionHref: prefix + getQuickConnectCollectionHref(collection),
        })),
      ] },
      { title: o.title, tocLabel: o.toc, blocks: [
        paragraph(o.connect),
        figure("connect.webp", 1088, 544, o.connectAlt, o.connectCaption),
        { type: "subheading", title: o.leakTitle }, paragraph(o.leak),
        figure("section.webp", 1920, 1000, o.sectionAlt, o.sectionCaption),
        { type: "subheading", title: o.valveTitle }, paragraph(o.valves),
        figure(locale + "/valve-flow.gif", 1280, 900, o.flowAlt, o.flowCaption),
        links(o.residue, articles + couplingSealLifeSlug + "/"),
      ] },
      { title: r.title, tocLabel: r.toc, blocks: [
        paragraph(r.route),
        figure(locale + "/routing.webp", 2400, 1820, r.alt, r.caption),
        paragraph(r.table),
        table(r.headers, [
          [r.model, straightModel, elbowModel],
          [r.diameter, mm("12.7"), mm("12.7")],
          [r.length, mm("71.3"), mm("73.3")],
          r.direction, r.check,
        ]),
        paragraph(r.lead + " " + r.depth, r.lead),
        links(r.drawings, drawings + "q6008-smv-sppe.pdf", drawings + "q6008-smv-lppe.pdf"),
        links(r.pressure, articles + "quick-disconnect-coupling-flow-pressure-drop/"),
      ] },
      { title: m.title, tocLabel: m.toc, blocks: [
        paragraph(m.choice),
        figure("mount.webp", 1800, 900, m.alt, m.caption),
        links(m.inline, inline), links(m.panel, straight),
        links(m.hole, articles + quickDisconnectFittingSlug + "/#panel-mount"),
      ] },
      { title: c.title, tocLabel: c.toc, blocks: [
        paragraph(c.assembly),
        figure("space.webp", 2400, 1510, c.alt, c.caption),
        list(c.steps, true),
        { type: "subheading", title: c.spacingTitle }, paragraph(c.example),
        { type: "notice", label: c.notice, text: c.test },
      ] },
      { title: l.title, tocLabel: l.toc, blocks: [
        paragraph(l.lock),
        figure("compare.webp", 1800, 840, l.alt, l.caption),
        table(l.headers, l.rows),
        links(l.related, articles + luerFittingSlug + "/", prefix + productPath),
      ] },
    ],
    faqTitle: "", faqItems: [],
    cta: { ...t.cta, productsHref: prefix + productPath },
  };
}

export function getPanelInstallationEdition(locale: "de" | "it" | "hi") {
  const copy = getPanelInstallationCopy(locale);
  return {
    kind: "selection" as const,
    family: "instrument" as const,
    copy,
    navigation: copy.sections.map((section, i) => ({
      id: panelInstallationAnchors[i], label: section.tocLabel ?? section.title,
    })),
    subject: { about: [copy.metadata.title], mentions: ["Q60", ...panelInstallationModels] },
  };
}
