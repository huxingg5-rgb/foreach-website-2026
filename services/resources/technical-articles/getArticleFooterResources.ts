import { installationProducts } from "@/data/resources/technical-articles/instrument-fluidics/dpl30h-installation-locales";
import { getTubingMaterialArticle } from "@/data/resources/technical-articles/ptfe-tubing.article";
import { getVideoGuideDetail } from "@/data/resources/installation-guide/video-guide-details.en";
import { hasFittingOverviewVideo, isFittingOverviewVideo } from "@/data/resources/installation-guide/fitting-video-relations";
import { getSolenoidContent } from "@/data/products/detail/solenoid-content";
import { getSolenoidConfigurationImage } from "@/data/products/detail/solenoid-images";
import type { RelatedResourcesData } from "@/components/common/related-resources/related-resources.types";
import type { TechnicalArticleItem, TechnicalArticleLocale } from "@/data/resources/technical-articles/technical-articles.types";
import { FITTING_PUBLISHED_PRODUCTS } from "@/data/products/selection/fitting-publication.generated";
import { fittingSelectionTypes, getFittingTypeCatalogue } from "@/data/products/selection/fitting-group-selection.zh";
import { controlModuleSelectionProducts } from "@/data/products/selection/control-module-selection.generated";
import { getControlModulePath } from "@/data/products/selection/control-module-routes";
import { getTubingAssemblySelectionContent } from "@/data/products/tubing-assemblies/localized";
import { dpl30hInstallationIntlSlug, couplingPanelInstallationSlug, couplingSealLifeSlug } from "@/data/resources/technical-articles/technical-article-availability";
import { couplingSealLifeVideoId } from "@/data/resources/technical-articles/instrument-fluidics/coupling-seal-life-locales";
import { getInstrumentFluidicsArticle } from "@/data/resources/technical-articles/instrument-fluidics-articles.article";
import { getConnectorSelectionArticle } from "@/data/resources/technical-articles/connector-selection-articles.article";
import { getHardTubeGuideProducts } from "@/data/resources/technical-articles/hard-tube-fittings-related-products";
import { getFerruleFittingRelatedProducts } from "@/data/resources/technical-articles/what-is-a-ferrule-fitting.zh";
import { getLuerFittingRelatedProducts } from "@/data/resources/technical-articles/what-is-a-luer-fitting.zh";
import { getRplSelectionProducts } from "@/data/resources/technical-articles/rpl-valveless-metering-pump-selection.article";
import { getValvelessMeteringPumpOverviewProducts } from "@/data/resources/technical-articles/what-is-a-valveless-metering-pump.article";
import { getValveEngineeringArticle } from "@/data/resources/technical-articles/valve-engineering-articles.article";
import { pipettingBasicsRelatedProductIds } from "@/data/resources/technical-articles/what-is-pipetting.article";
import { getRelatedResourcesData } from "@/services/resources/getRelatedResourcesData";
import { applyDiaphragmPumpReferencePhoto } from "@/data/products/detail/diaphragm-pump-reference-models";

const featuredProductIds: Record<string, readonly string[]> = {
  "inkjet-printer-pumps-micro-diaphragm-pumps": ["diaphragm-dpl30-brushed", "diaphragm-dpl60-brushed", "diaphragm-dpl30h-brushed"],
  "ink-starvation-inkjet-troubleshooting": ["diaphragm-dpl30-brushed", "diaphragm-dpl60-brushed"],
  "what-is-pipetting": pipettingBasicsRelatedProductIds,
  // Pressure-drop articles cover the pump and restrictive flow-path components.
  "fluid-resistance-calculator-liquid-path-design-guide": ["diaphragm-dpl30-brushed", "6010-solenoid-valve", "mrv3-ceramic-rotary-valve"],
  "cv-kv-correction-for-microfluidics": ["6010-solenoid-valve", "mrv3-ceramic-rotary-valve"],
};

function selectArticleResources(data: RelatedResourcesData): RelatedResourcesData {
  const ids = new Set<string>();
  const hrefs = new Set<string>();
  const products = data.products.map(product => applyDiaphragmPumpReferencePhoto(product, data.locale)).filter(product => {
    const href = product.href?.replace(/\/$/, "");
    if (!href || !product.title || !product.imageSrc || ids.has(product.id) || hrefs.has(href)) return false;
    ids.add(product.id);
    hrefs.add(href);
    return true;
  }).slice(0, 10);
  // Articles link to one another in the body and pager, without a card carousel.
  return { ...data, products, articles: [] };
}

type PreviewLocale = "de" | "it" | "hi";
const panelCardTitles = {
  en: ["90° quick disconnects", "Straight hose barbs", "Male thread to hose barb", "Panel-mount quick disconnects", "Valved quick disconnects", "Luer locks with rotating collar"],
  es: ["Acoplamientos a 90°", "Uniones rectas de espiga", "Rosca macho a espiga", "Acoplamientos pasamuros", "Acoplamientos con válvula", "Luer Lock con collar giratorio"],
  fr: ["Raccords rapides coudés à 90°", "Raccords cannelés droits", "Filetage mâle vers embout cannelé", "Raccords passe-cloison", "Raccords rapides à clapet", "Luer Lock à bague tournante"],
  ko: ["90° 엘보형 퀵 커넥터", "직선형 호스 바브", "수나사–호스 바브 어댑터", "패널 장착형 퀵 커넥터", "밸브형 퀵 커넥터", "회전 칼라형 루어 락"],
  ru: ["Угловые БРС 90°", "Прямые штуцеры для шлангов", "Наружная резьба — ёлочка", "БРС для монтажа на панели", "БРС с клапаном", "Луер с вращающимся кольцом"],
  de: ["90°-Schnellkupplungen", "Gerade Schlauchverbinder", "Schlauchtüllen mit Außengewinde", "Schott-Schnellkupplungen", "Schnellkupplungen mit Ventil", "Luer-Lock mit Drehring"],
  it: ["Innesti rapidi a 90°", "Portagomma diritti", "Portagomma con filetto maschio", "Innesti rapidi a pannello", "Innesti rapidi con valvola", "Luer Lock con ghiera girevole"],
  hi: ["90° एल्बो कपलिंग", "सीधे होज़ बार्ब", "मेल थ्रेड से होज़ बार्ब", "पैनल-माउंट कपलिंग", "वाल्व वाली कपलिंग", "घूमने वाले कॉलर के साथ ल्यूअर लॉक"],
} as const;

function panelInstallationTypeCards(locale: TechnicalArticleLocale, preview?: PreviewLocale): RelatedResourcesData["products"] {
  // Use square gallery photos for types whose catalogue covers are landscape.
  const choices = [
    { typeId: "quick-connect-fittings", slug: "elbow" },
    { typeId: "barbed-fittings", slug: "straight", title: "直通倒刺接头",
      photo: "straight-reducing-barbed-fittings-black-background-group.webp", alt: "不同规格的直通变径倒刺接头实拍" },
    { typeId: "thread-to-barbed-fittings", slug: "thread-seal", title: "外螺纹转倒刺接头" },
    { typeId: "quick-connect-fittings", slug: "bulkhead" },
    { typeId: "quick-connect-fittings", slug: "valved" },
    { typeId: "luer-fittings", slug: "inline-rotating",
      photo: "male-luer-lock-fitting-assembly-group.webp", alt: "配有不同颜色旋转锁圈的公鲁尔接头实拍" },
  ];
  return choices.flatMap(({ typeId, slug, title, photo, alt }, index) => {
    const type = fittingSelectionTypes.find(item => item.id === typeId);
    const group = type && getFittingTypeCatalogue(type).groups.find(item => item.slug === slug);
    if (!group?.href) return [];
    const image = photo && alt
      ? { src: `/images/products/fittings/${typeId}/photos/${photo}`, alt }
      : group.catalogueImage ?? group.image;
    if (!image) return [];
    const localizedTitle = locale === "zh-CN" ? undefined : panelCardTitles[preview ?? locale][index];
    return [{
      id: `${typeId}-${slug}`, title: localizedTitle ?? title ?? group.name,
      href: locale === "zh-CN" ? group.href : `/${locale}${group.href}`,
      imageSrc: image.src, imageAlt: localizedTitle ?? image.alt, imageAspectRatio: 1,
    }];
  });
}

/** Shared footer selection for both editorial templates, independent of the sidebar. */
export function getArticleFooterResources(article: TechnicalArticleItem, locale: TechnicalArticleLocale, preview?: PreviewLocale): RelatedResourcesData {
  let data: RelatedResourcesData = { locale, products: [], articles: [], videos: [] };
  if (preview && article.slug === dpl30hInstallationIntlSlug) {
    return { ...data, products: installationProducts(preview, "en") };
  }
  const connector = getConnectorSelectionArticle(article.slug, locale)
    ?? getInstrumentFluidicsArticle(article.slug, locale)
    ?? getTubingMaterialArticle(article.slug, locale);
  if (connector) {
    data.products = article.slug === couplingPanelInstallationSlug
      ? panelInstallationTypeCards(locale, preview)
      : connector.products;
    if (article.slug.startsWith("quick-disconnect-coupling-")) {
      data.videos = getRelatedResourcesData({ sourceType: "article", sourceId: article.id,
        sourceSlug: article.slug, relationKeys: article.relationKeys, locale }).videos;
    }
  } else switch (article.slug) {
    case "what-is-a-solenoid-valve": {
      const productLocale = locale === "zh-CN" ? "zh" : locale;
      const configurations = ["2-way-nc-barbed", "3-way-barbed", "2-way-nc-base", "3-way-base", "2-way-nc-threaded", "3-way-threaded", "2-way-no-barbed", "2-way-no-base", "2-way-no-threaded"];
      data.products = configurations.map(slug => {
        const product = getSolenoidContent(slug, productLocale)!;
        const image = getSolenoidConfigurationImage(slug, productLocale)!;
        return { id: slug, title: `${product.modelName} · ${product.cardName}`,
          href: product.detailHref, imageSrc: image.src, imageAlt: image.alt, imageAspectRatio: 1 };
      });
      break;
    }
    case "what-is-a-luer-fitting": data = getLuerFittingRelatedProducts(locale); break;
    case "what-is-a-ferrule-fitting": data = getFerruleFittingRelatedProducts(locale); break;
    case "hard-tube-fittings-selection-guide": data = getHardTubeGuideProducts(locale); break;
    case "what-is-a-barbed-fitting": {
      // One published model for each straight, elbow, tee and Y family.
      data.products = ["ba", "bl", "bt", "by"].flatMap(series => {
        const product = FITTING_PUBLISHED_PRODUCTS.find(item => item.productTypeId === "barbed-fittings" && item.seriesId === series);
        return product ? [{ id: product.productCode, title: product.foreachModel,
          href: `${locale === "zh-CN" ? "" : `/${locale}`}${product.detailHref}/`,
          imageSrc: product.imageCard, imageAlt: `FOREACH ${product.foreachModel}` }] : [];
      });
      break;
    }
    case "flanged-tubing-assemblies-selection-guide":
    case "what-is-a-compression-ring-fitting": {
      // Assembly articles link to complete configurations, not individual fittings.
      const family = article.slug === "flanged-tubing-assemblies-selection-guide"
        ? "flanged-tubing" : "retaining-ring-kits";
      // Keep each family aligned even when its source photos have different ratios.
      const imageAspectRatio = family === "retaining-ring-kits" ? 4 / 3 : 1;
      data.products = getTubingAssemblySelectionContent(locale).cards
        .filter(card => card.productTypeId === family)
        .flatMap(card => card.detailHref && card.imageCard
          ? [{ id: card.productId, title: card.cardTitle, href: card.detailHref,
            imageSrc: card.imageCard, imageAlt: card.imageAlt || card.cardTitle,
            imageAspectRatio }] : []);
      break;
    }
    case "modbus-protocol-fluid-control": {
      // ABD explicitly supports Modbus RTU; an RS-485 label alone is not sufficient.
      const product = controlModuleSelectionProducts.find(item => item.productId === "control-abd-air-bubble-detector");
      const title = product?.cardTitle?.[locale === "zh-CN" ? "zh" : locale];
      if (product && title && product.imageCard && product.detailSlug) {
        data.products = [{ id: product.productId, title, href: getControlModulePath(product.detailSlug, locale),
          imageSrc: product.imageCard, imageAlt: title }];
      }
      break;
    }
    case "metering-pump-accuracy-repeatability-reagent-dispensing":
    case "rpl-valveless-metering-pump-selection-guide":
    case "what-is-a-valveless-metering-pump": {
      const products = article.slug === "what-is-a-valveless-metering-pump"
        ? getValvelessMeteringPumpOverviewProducts(locale) : getRplSelectionProducts(locale);
      data.products = products.map(product => ({ id: product.name, title: product.name,
        href: product.href, imageSrc: product.image, imageAlt: product.alt }));
      break;
    }
    default: data = getRelatedResourcesData({ sourceType: "article", sourceId: article.id,
      sourceSlug: article.slug, relationKeys: article.relationKeys, locale,
      featuredProductIds: featuredProductIds[article.slug] ?? getValveEngineeringArticle(article.slug, locale)?.productIds });
  }
  if (article.slug === "ink-starvation-inkjet-troubleshooting") {
    // This installation video supports the article's tubing-connection inspection.
    // Do not attach every motor, mounting or pressure demonstration for these series.
    data.videos = data.videos.filter(video =>
      video.id === "youtube-diaphragm-pump-hose-barb-protection" &&
      Boolean(getVideoGuideDetail(locale, video.id)));
  }
  if (article.slug === "inkjet-printer-pumps-micro-diaphragm-pumps") {
    data.products = data.products.map(product => ({ ...product, imageAspectRatio: 1 }));
    // The available selection video supports the final section, not an inkjet test claim.
    // Other locales remain empty until an actual localized video detail is available.
    data.videos = data.videos.filter(video =>
      video.id === "youtube-diaphragm-selection" &&
      Boolean(getVideoGuideDetail(locale, video.id)));
  }
  // Preserve each article's product selection while exposing the newly added fitting videos.
  if (hasFittingOverviewVideo(article.relationKeys)) {
    const fittingVideos = getRelatedResourcesData({
      sourceType: "article", sourceId: article.id, sourceSlug: article.slug,
      relationKeys: article.relationKeys, locale,
    }).videos.filter(video =>
      isFittingOverviewVideo(video.id));
    data.videos = [...data.videos, ...fittingVideos.filter(video =>
      !data.videos.some(existing => existing.id === video.id))];
  }
  if (article.slug === couplingSealLifeSlug) {
    data.videos = data.videos.filter(video => video.id === couplingSealLifeVideoId);
  }
  return selectArticleResources(data);
}
