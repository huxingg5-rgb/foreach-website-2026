import { getSyringePumpCommunicationCopy } from "./instrument-fluidics/syringe-pump-communication-locales";
import { getCouplingSealLifeCopy, couplingSealLifeAnchors, couplingSealLifeModels } from "./instrument-fluidics/coupling-seal-life-locales";
import { panelInstallationCopy, panelInstallationAnchors, panelInstallationModels } from "./instrument-fluidics/quick-disconnect-coupling-panel-installation.zh";
import { getPanelInstallationCopy } from "./instrument-fluidics/coupling-panel-installation-locales";
import { couplingPanelInstallationSlug, couplingSealLifeSlug, syringePumpCommunicationSlug } from "./technical-article-availability";
import { flowTranslations } from "./instrument-fluidics/flow-locales";
import { getPumpDownCopy } from "./instrument-fluidics/pump-down-locales";
import { pumpDownEnCopy } from "./instrument-fluidics/vacuum-pump-down-time-calculator.en";
import { pumpDownAnchors, pumpDownCopy } from "./instrument-fluidics/vacuum-pump-down-time-calculator.zh";
import * as dpl30hInstallation from "./instrument-fluidics/dpl30h-hard-tube-installation.zh";
import { dpl30hInstallationSlug, dpl30hInstallationIntlSlug, vacuumPumpDownSlug, isTechnicalArticleLocaleAvailable, pipettingPumpVolumeErrorSlug, samplingProbeSectionIds, samplingProbeSelectionSlug, tubingAssemblyConfiguratorSlug } from "./technical-article-availability";
import { probeIntrosZh } from "@/data/products/selection/probe-selection.zh";
import { samplingProbeSelectionCopy } from "./sampling-probe-selection.zh";
import { samplingProbeMentions, samplingProbeProductNames, samplingProbeTranslations } from "./sampling-probe-selection-locales";
import { tubingAssemblyConfiguratorCopy } from "./tubing-assembly-configurator-guide.zh";
import { tubingAssemblyConfiguratorTranslations } from "./tubing-assembly-configurator-locales";
import { assemblyText } from "@/data/products/configurator/tubing-assembly.intl";
import { getTubingAssemblySelectionContent } from "@/data/products/tubing-assemblies/localized";
import { tubingAssemblyCard } from "./tubing-article-support";
import { pressureTranslations } from "./instrument-fluidics/pressure-locales";
import { diaphragmOverviewTranslations } from "./instrument-fluidics/diaphragm-overview-locales";
import { copy as flow } from "./instrument-fluidics/quick-disconnect-coupling-flow-pressure-drop.zh";
import { copy as pressure } from "./instrument-fluidics/quick-disconnect-coupling-pressure-rating.zh";
import type { RelatedResourcesData } from "@/components/common/related-resources/related-resources.types";
import { FITTING_PUBLISHED_PRODUCTS } from "@/data/products/selection/fitting-publication.generated";
import { diaphragmPumpSelectionProducts } from "@/data/products/selection/diaphragm-pump-selection.generated";
import { getDiaphragmPumpCardPhoto, getDiaphragmPumpReferenceByProductId } from "@/data/products/detail/diaphragm-pump-reference-models";
import { getDiaphragmPumpPath } from "@/data/products/detail/diaphragm-pump-routes";
import type { DiaphragmPumpEngineeringArticleCopy, EngineeringArticleBlock } from "./diaphragm-pump-engineering-article.types";
import type { TechnicalArticleItem, TechnicalArticleLocale } from "./technical-articles.types";
import { copy as noise } from "./instrument-fluidics/noise-test.zh";
import { copy as application } from "./instrument-fluidics/chemiluminescence.zh";
import { copy as diaphragmOverview } from "./instrument-fluidics/what-is-a-diaphragm-pump.zh";
import { copy as virtualLeaks, virtualLeaksArticleSlug } from "./instrument-fluidics/virtual-leaks-causes-diagnosis-prevention.zh";
import { virtualLeaksTranslations } from "./instrument-fluidics/virtual-leaks-locales";
import { virtualLeaksMentions } from "./instrument-fluidics/virtual-leaks-locales/shared";
import { getHardTubeGuideProducts } from "./hard-tube-fittings-related-products";
import { getPipettingModelPath } from "@/data/products/selection/pipetting-pump-routes";
import { pipettingPumpSelectionProducts } from "@/data/products/selection/pipetting-pump-selection.generated";
import { getSyringeModelPath } from "@/data/products/selection/syringe-pump-routes";
import { syringePumpSelectionProducts } from "@/data/products/selection/syringe-pump-selection.generated";
import {
  syringePumpCommunicationAnchors,
  syringePumpCommunicationCopy,
  syringePumpCommunicationModels,
} from "./instrument-fluidics/oem-syringe-pump-communication-interfaces.zh";
import { pipettingPumpVolumeErrorModels } from "./pipetting-pump-volume-error-troubleshooting.zh";
import { getPipettingPumpVolumeErrorCopy, pipettingPumpVolumeErrorAnchors } from "./pipetting-pump-volume-error-locales";

import { getInstallationCopy, installationProducts } from "./instrument-fluidics/dpl30h-installation-locales";
import { anchors as installationAnchors } from "./instrument-fluidics/dpl30h-installation-models";

// Model cards are configuration examples, not the unidentified catalogue test samples.
const definitions = [
  { slug: dpl30hInstallationSlug, copy: dpl30hInstallation.copy, category: "pumps-valves", series: "dpl30h", date: "2026-12-23",
    models: [], pumpIds: [], anchors: dpl30hInstallation.anchors },
  { slug: dpl30hInstallationIntlSlug, copy: getInstallationCopy("en"), category: "pumps-valves", series: "dpl30h", date: "2026-12-23",
    models: [], pumpIds: [], anchors: installationAnchors },
  {
    slug: vacuumPumpDownSlug,
    copy: pumpDownCopy,
    category: "pumps-valves",
    series: "dpgl800",
    date: "2026-12-19",
    models: [],
    pumpIds: ["diaphragm-dpgl800-ff"],
    anchors: pumpDownAnchors,
  },
  {
    slug: syringePumpCommunicationSlug,
    copy: syringePumpCommunicationCopy,
    category: "pumps-valves",
    series: "hmd3,hmd6",
    date: "2026-12-17",
    models: [],
    pumpIds: [],
    syringeModels: syringePumpCommunicationModels,
    anchors: syringePumpCommunicationAnchors,
  },
  {
    slug: couplingPanelInstallationSlug,
    copy: panelInstallationCopy,
    category: "fittings-tubing",
    series: "q60",
    date: "2026-12-16",
    models: panelInstallationModels,
    pumpIds: [],
    anchors: panelInstallationAnchors,
  },
  {
    slug: pipettingPumpVolumeErrorSlug,
    copy: getPipettingPumpVolumeErrorCopy("zh-CN"),
    category: "pumps-valves",
    series: "smtp2,smtp4",
    date: "2026-12-06",
    models: [],
    pumpIds: [],
    pipettingModels: pipettingPumpVolumeErrorModels,
    anchors: pipettingPumpVolumeErrorAnchors,
  },
  { slug: couplingSealLifeSlug, copy: getCouplingSealLifeCopy("zh-CN"), category: "fittings-tubing", series: "q20,q40,q60", date: "2026-11-30",
    models: couplingSealLifeModels, pumpIds: [], anchors: couplingSealLifeAnchors },
  {
    slug: samplingProbeSelectionSlug,
    copy: samplingProbeSelectionCopy,
    category: "applications",
    series: "",
    date: "2026-11-26",
    models: [],
    pumpIds: [],
    probeIds: ["sampling-probes", "piercing-probes"],
    anchors: samplingProbeSectionIds,
  },
  {
    slug: tubingAssemblyConfiguratorSlug,
    copy: tubingAssemblyConfiguratorCopy,
    category: "fittings-tubing",
    series: "",
    date: "2026-11-20",
    models: [],
    pumpIds: [],
    assemblyMaterials: ["fep", "ptfe", "pfa"],
    anchors: ["configuration-parameters", "end-connections", "generate-drawing", "sample-review"],
  },
  { slug: virtualLeaksArticleSlug, copy: virtualLeaks, category: "fittings-tubing", series: "", date: "2026-11-17",
    models: [], pumpIds: [],
    anchors: ["leak-types", "gas-load", "trapped-volumes", "materials-outgassing", "field-diagnosis", "design-prevention", "further-reading"] },
  { slug: "quick-disconnect-coupling-flow-pressure-drop", copy: flow, category: "fittings-tubing", series: "q20,q40,q60", date: "2026-10-27",
    models: ["Q2002-PNV-SPPE", "Q2004-PNV-SPPE", "Q4004-PNV-SPPE", "Q4006-PNV-SPPE", "Q6006-SNV-SPPE", "Q6008-PNV-SPPE"], pumpIds: [],
    anchors: ["flow-factors", "read-curves", "flow-tables", "kv-cv-calculation", "valve-pressure-drop", "model-size-codes", "suction-side", "parallel-branches", "fluid-properties", "sample-validation", "further-reading"] },
  { slug: "quick-disconnect-coupling-pressure-rating", copy: pressure, category: "fittings-tubing", series: "q20,q40,q60", date: "2026-10-27",
    models: ["Q6006-SNV-SPPE", "Q6008-PNV-SPPE", "Q6012-SNV-SPPE", "Q4006-PNV-SPPE", "Q2002-PNV-SACN"], pumpIds: [],
    anchors: ["pressure-ratings", "size-vs-pressure", "pressure-vs-drop", "pressure-checks", "temperature", "disconnect-safely", "q60-installation", "sample-validation", "further-reading"] },
  { slug: "diaphragm-pump-noise-test-conditions", copy: noise, category: "pumps-valves", series: "", date: "2026-10-22",
    models: [], pumpIds: ["diaphragm-dpl30-brushless", "diaphragm-dpl60-brushless"],
    anchors: ["noise-sources", "installation-noise", "test-setup", "test-results", "video-method"] },
  { slug: "chemiluminescence-analyzer-diaphragm-pump-wash-waste", copy: application, category: "applications", series: "", date: "2026-10-22",
    models: [], pumpIds: ["diaphragm-dpl60-brushless", "diaphragm-dpgl800-ff", "diaphragm-dpl30-brushless"],
    anchors: ["fluid-path", "wash-supply", "waste-aspiration", "wetted-materials", "integration", "sample-validation"] },
  { slug: "what-is-a-diaphragm-pump", copy: diaphragmOverview, category: "pumps-valves", series: "", date: "2026-11-03",
    models: [], pumpIds: ["diaphragm-dpl30-brushless", "diaphragm-dpgl800-ff", "diaphragm-dpl60-brushless"],
    anchors: ["working-principle", "types", "pros-cons", "applications", "selection", "summary"] },
] as const;

function blockText(block: EngineeringArticleBlock): string {
  switch (block.type) {
    case "paragraph": return block.text;
    case "notice": return `${block.label ?? ""} ${block.text}`;
    case "table": return [block.headers, ...block.rows].map(row => row.join(" | ")).join("\n");
    case "figure": return [block.alt, block.caption, block.captionDescription].filter(Boolean).join(" ");
    case "formula": return `${block.expression} ${block.note ?? ""}`;
    case "subheading": return block.title;
    case "list": return block.items.join("\n");
    case "links": return block.items.map(item => item.label).join(" · ");
  }
}

function relationKeys(item: Pick<typeof definitions[number], "series" | "pumpIds"> & { probeIds?: readonly string[] }): string[] {
  if (item.probeIds) return item.probeIds.map(id => `category:${id}`);
  // Relate only to concrete candidate series; do not claim these are tested samples.
  return item.series ? item.series.split(",").map(series => `series:${series}`) : item.pumpIds.flatMap(id => {
    const product = diaphragmPumpSelectionProducts.find(product => product.productId === id);
    return product?.relationKeys?.filter(key => key.startsWith("series:")) ?? [];
  });
}

// Guides available in all supported translations. Partial editions are handled below.
const translatedArticles = {
  [samplingProbeSelectionSlug]: samplingProbeTranslations,
  [tubingAssemblyConfiguratorSlug]: tubingAssemblyConfiguratorTranslations,
  [virtualLeaksArticleSlug]: virtualLeaksTranslations,
  "quick-disconnect-coupling-flow-pressure-drop": flowTranslations,
  "quick-disconnect-coupling-pressure-rating": pressureTranslations,
  "what-is-a-diaphragm-pump": diaphragmOverviewTranslations,
} as const;

function definitionsForLocale(locale: TechnicalArticleLocale) {
  return definitions
    .filter(item => isTechnicalArticleLocaleAvailable(item.slug, locale))
    .filter(item => locale === "zh-CN" || item.slug === dpl30hInstallationIntlSlug || item.slug === vacuumPumpDownSlug
      || item.slug === couplingPanelInstallationSlug
      || item.slug === syringePumpCommunicationSlug || item.slug === couplingSealLifeSlug || item.slug === pipettingPumpVolumeErrorSlug || item.slug in translatedArticles)
    .map(item => ({ ...item, copy: locale === "zh-CN" ? item.copy
      : item.slug === dpl30hInstallationIntlSlug ? getInstallationCopy(locale)
      : item.slug === vacuumPumpDownSlug ? (locale === "en" ? pumpDownEnCopy : getPumpDownCopy(locale))
      : item.slug === syringePumpCommunicationSlug ? getSyringePumpCommunicationCopy(locale)
      : item.slug === couplingPanelInstallationSlug ? getPanelInstallationCopy(locale)
      : item.slug === couplingSealLifeSlug ? getCouplingSealLifeCopy(locale)
      : item.slug === pipettingPumpVolumeErrorSlug ? getPipettingPumpVolumeErrorCopy(locale)
      : translatedArticles[item.slug as keyof typeof translatedArticles]?.[locale] ?? item.copy }));
}

export function getInstrumentFluidicsArticles(locale: TechnicalArticleLocale): TechnicalArticleItem[] {
  return definitionsForLocale(locale).map(item => ({
    id: item.slug, slug: item.slug, category: item.category,
    ...item.copy.metadata, summary: item.copy.deck, date: item.date,
    // Detail pages add this guide explicitly. Sampling-probe filters also use the category relation.
    relationKeys: item.slug === samplingProbeSelectionSlug && locale !== "zh-CN" ? [] : [...new Set(relationKeys(item))],
    relationPriority: item.slug === couplingSealLifeSlug ? 160 : 150,
    content: [
      { title: "", content: item.copy.leadBlocks.map(blockText).join("\n\n") },
      ...item.copy.sections.map(section => ({ title: section.title, content: section.blocks.map(blockText).join("\n\n") })),
    ],
  }));
}

const pumpNames = {
  en: "miniature diaphragm pump", es: "bomba de diafragma miniatura", fr: "pompe à membrane miniature",
  ko: "소형 다이어프램 펌프", ru: "миниатюрный мембранный насос",
} as const;

const pumpMentions: Record<TechnicalArticleLocale, string[]> = {
  "zh-CN": ["隔膜泵", "仪器液路"], en: ["diaphragm pump", "instrument fluidics"],
  es: ["bomba de diafragma", "circuitos de fluidos de instrumentos"], fr: ["pompe à membrane", "circuits fluidiques d’instruments"],
  ko: ["다이어프램 펌프", "기기 유로"], ru: ["мембранный насос", "жидкостные системы приборов"],
};

const couplingNames = {
  en: "quick disconnect coupling", es: "acoplamiento rápido", fr: "raccord rapide",
  ko: "퀵 디스커넥트 커플링", ru: "быстроразъёмное соединение",
} as const;

export function getInstrumentFluidicsArticle(slug: string, locale: TechnicalArticleLocale) {
  const article = definitionsForLocale(locale).find(item => item.slug === slug);
  if (!article) return null;
  const fittings: RelatedResourcesData["products"] = article.models.flatMap(model => {
    const product = FITTING_PUBLISHED_PRODUCTS.find(item => item.foreachModel === model);
    return product ? [{ id: product.productCode, title: model, href: `${locale === "zh-CN" ? "" : `/${locale}`}${product.detailHref}/`,
      imageSrc: `/images/resources/technical-articles/instrument-fluidics/products/${model.toLowerCase()}.webp`, imageAlt: locale === "zh-CN" ? `恒永达 ${model} 快插接头` : `FOREACH ${model} — ${couplingNames[locale]}`, imageAspectRatio: 1 }] : [];
  });
  const useCategoryCards = article.slug === "what-is-a-diaphragm-pump" || article.slug === vacuumPumpDownSlug;
  const pumps: RelatedResourcesData["products"] = article.pumpIds.flatMap(id => {
    const product = diaphragmPumpSelectionProducts.find(item => item.productId === id);
    const ref = getDiaphragmPumpReferenceByProductId(id);
    const pumpLocale = locale === "zh-CN" ? "zh" : locale;
    return product && ref && product.imageCard ? [{ id,
      title: locale === "zh-CN" ? `${ref.model} ${ref.localized.zh.cardSubtitle.split("，")[0]}`
        : `${ref.model} ${ref.localized[pumpLocale].cardSubtitle.split(/\s*[|｜]\s*/)[0]}`,
      href: getDiaphragmPumpPath(pumpLocale, ref.slug),
      imageSrc: (useCategoryCards ? getDiaphragmPumpCardPhoto(ref.copyKey) : undefined) ?? `/images/resources/technical-articles/instrument-fluidics/products/${ref.slug}.webp`,
      imageAlt: !useCategoryCards ? `恒永达 ${ref.model} 隔膜泵产品照片，非本文实测样本记录`
        : locale === "zh-CN" ? `恒永达 ${ref.model} 微型隔膜泵` : `FOREACH ${ref.model} — ${pumpNames[locale]}`,
      imageAspectRatio: useCategoryCards && ref.copyKey !== "dpgl800-brushless" ? 4 / 3 : 1 }] : [];
  });
  // Connection examples do not imply a high-vacuum rating or a measured leak rate.
  const isVirtualLeaksArticle = article.slug === virtualLeaksArticleSlug;
  const probes: RelatedResourcesData["products"] = "probeIds" in article
    ? article.probeIds.map((id, index) => {
        const probe = probeIntrosZh[id];
        const title = locale === "zh-CN" ? probe.title : samplingProbeProductNames[locale][index];
        const localePrefix = locale === "zh-CN" ? "" : `/${locale}`;
        return {
          id,
          title,
          href: `${localePrefix}/products/probes/${id}/`,
          imageSrc: probe.image.src,
          imageAlt: locale === "zh-CN" ? probe.image.alt : `FOREACH · ${title}`,
          imageAspectRatio: 1,
        };
      })
    : [];
  const pipettingPumps: RelatedResourcesData["products"] = "pipettingModels" in article
    ? article.pipettingModels.flatMap(model => {
        const product = pipettingPumpSelectionProducts.find(item => item.detailSlug === model);
        const href = getPipettingModelPath(locale, model);
        if (!product?.imageCard || !href) return [];
        const productLocale = locale === "zh-CN" ? "zh" : locale;
        const title = product.cardTitle[productLocale];
        return [{
          id: product.productId,
          title,
          href,
          imageSrc: product.imageCard,
          imageAlt: product.imageAlt?.[productLocale] ?? title,
          imageAspectRatio: 1,
        }];
      })
    : [];
  const syringePumps: RelatedResourcesData["products"] = "syringeModels" in article
    ? article.syringeModels.flatMap(model => {
        const product = syringePumpSelectionProducts.find(item => item.detailSlug === model);
        const href = getSyringeModelPath(locale, model);
        if (!product?.imageCard || !href) return [];
        const title = product.cardTitle[locale === "zh-CN" ? "zh" : locale];
        return [{
          id: product.productId,
          title,
          href,
          imageSrc: product.imageCard,
          imageAlt: title,
          imageAspectRatio: 1,
        }];
      })
    : [];
  const products = article.slug === dpl30hInstallationSlug ? dpl30hInstallation.products
    : article.slug === dpl30hInstallationIntlSlug && locale !== "zh-CN" ? installationProducts(locale)
    : "assemblyMaterials" in article
    ? article.assemblyMaterials.map(material => tubingAssemblyCard(material, locale))
    : isVirtualLeaksArticle
      ? getHardTubeGuideProducts(locale).products.map(product => ({ ...product, imageAspectRatio: 1 }))
      : [...fittings, ...pumps, ...probes, ...pipettingPumps, ...syringePumps];
  const sidebarProducts = isVirtualLeaksArticle
    ? products.filter((_, index) => index === 0 || index === 2).map(product => ({ ...product, imageFill: true }))
    : products.slice(0, 2).map(product => article.slug === couplingSealLifeSlug ? { ...product, imageFill: true } : product);
  if (article.slug === tubingAssemblyConfiguratorSlug) {
    const card = getTubingAssemblySelectionContent(locale).cards.find(
      product => product.productId === "tubing-assembly-retaining-ring-black-ptfe",
    );
    if (card?.detailHref && card.imageCard) {
      sidebarProducts[0] = {
        id: card.productId,
        title: card.cardTitle,
        href: card.detailHref,
        imageSrc: card.imageCard,
        imageAlt: card.imageAlt,
        imageAspectRatio: 1,
      };
    }
  }
  const copy: DiaphragmPumpEngineeringArticleCopy = article.copy;
  const anchors = article.slug === samplingProbeSelectionSlug && (locale === "en" || locale === "zh-CN")
    ? [samplingProbeSectionIds[0], "surface-finish", ...samplingProbeSectionIds.slice(1)] : article.anchors;
  return { ...article, anchors, products, sidebarProducts, footerProducts: products,
    subject: { about: [article.copy.metadata.title], mentions: isVirtualLeaksArticle
      ? virtualLeaksMentions[locale]
      : "assemblyMaterials" in article ? ["FEP", assemblyText("管组件", locale), assemblyText("选型图纸", locale)]
        : "probeIds" in article ? samplingProbeMentions[locale]
        : article.series ? article.series.toUpperCase().split(",") : pumpMentions[locale] },
    navigation: copy.sections.map((section, index) => ({
      id: anchors[index],
      label: article.slug === dpl30hInstallationSlug || article.slug === dpl30hInstallationIntlSlug || article.slug === vacuumPumpDownSlug || article.slug === syringePumpCommunicationSlug || article.slug === couplingPanelInstallationSlug || article.slug === couplingSealLifeSlug || article.slug === pipettingPumpVolumeErrorSlug
        ? section.tocLabel ?? section.title
        : section.title,
    })),
  };
}
