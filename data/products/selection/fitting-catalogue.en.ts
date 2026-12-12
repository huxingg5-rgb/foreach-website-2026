import type { FittingCatalogueType } from "@/components/products/selection/FittingCatalogueZh";
import type { FittingSelectionPresentation } from "@/components/products/detail/ProductDetailClient";
import { getBarbedDiameterGroupTitleEn } from "./barbed-diameter-selection.zh";
import { LUER_PAIR_QUERY } from "@/data/products/configurator/luer-combination";
import { degassingModuleZh } from "@/data/products/detail/degassing-module.zh";
import { getDegassingModuleCopy } from "@/data/products/detail/degassing-module-locales";
import { fittingIntroductionLocales } from "./fitting-catalogue-introductions.locales";
import { fittingSelectionCardDescriptionsEn, fittingSelectionGroupParagraphsEn, fittingSelectionParagraphsEn } from "./fitting-selection-copy.en";
import { hardTubeSeriesCopy } from "./hard-tube-series.en";
import { getHardTubeSeriesIntroduction } from "./hard-tube-series-detail-copy";
import { fittingSelectionTypes, getFittingGroupPage, getFittingSelectionImage, getFittingTypeCatalogue } from "./fitting-group-selection.zh";
import { DEGASSING_TYPE_DETAIL_PATH, FITTING_SELECTION_PATH, getFittingGroupHref, getFittingTypeSelectionHref } from "./fitting-selection-paths";
import { getFittingSubgroups, isVisibleFittingSubgroup } from "./fitting-subgroups.zh";
import { getQuickConnectCollectionHref, type QuickConnectCategory } from "./quick-connect-collections.zh";
import { getThreadToBarbedCataloguePhotoAlt } from "./thread-to-barbed-catalogue-photos";
import { getQuickConnectCataloguePhotoAlt } from "./quick-connect-catalogue-photos";

type Intro = { title: string; paragraphs: string[] };
type Card = FittingCatalogueType["groups"][number];
type CataloguePage = Intro & {
  type?: string;
  group?: string;
  catalogue?: FittingCatalogueType[];
  groupOptions?: { value: string; label: string }[];
  products?: { id: string; href?: string }[];
  hardTubeDetail?: { series: string; modelSlug: string; models: string[] };
  fittingDetail?: {
    modelHref: string;
    selection: Pick<FittingSelectionPresentation, "selector" | "galleryCover" | "galleryCoverAlt" | "luerPair">;
  };
  seriesOverviewImage?: NonNullable<Card["image"]>;
  quickConnectCategory?: QuickConnectCategory;
  quickConnectCover?: Card["image"];
  parent?: { href: string; label: string };
};

const copy = fittingIntroductionLocales.en;
const pages = new Map<string, CataloguePage>();

const groupCopy: Record<string, [string, string]> = {
  "luer-fittings/panel-rotating": ["Panel-Mount Luer Lock Pair with Rotating Collar", "Pair a panel-mounted PMLS female Luer with an LPR rotating-collar male Luer. Check the cutout, panel thickness and tubing sizes."],
  "luer-fittings/panel-fixed": ["Panel-Mount Luer Lock Pair with Fixed Collar", "Pair a panel-mounted PMLS female Luer with an LPS fixed-collar male Luer. Leave room to turn the male fitting and attached tubing during locking."],
  "female-thread-adapters/straight": ["Straight Female-Threaded Union", "Join two instrument liquid lines in line. Choose a union with two M6×1 ports or two 1/4-28 UNF ports to match the mating fittings."],
  "female-thread-adapters/square": ["Square-Body Female-Threaded Union", "Check body clearance in straight liquid lines. Both ports are M6×1, with 0.5, 1.0 or 1.5 mm bore options."],
  "female-thread-adapters/tee": ["Female-Threaded Tee Fitting", "Use a UT fitting to add a side branch to a straight liquid line. All three ports are 1/4-28 UNF."],
  "female-thread-adapters/y": ["Female-Threaded Y Fitting", "Use a UY fitting to route two branches in a Y layout. All three ports are 1/4-28 UNF. Check the bore and clearance for adjacent lines."],
  "bulkhead-barbed-fittings/pmb": ["Bulkhead Hose Barb Union", "A PMB union routes a liquid line through a panel. Its centre mounting thread and nut hold the fitting in place. Match the tubing ID, cutout and maximum panel thickness to the model."],
};

function localizeCard(card: Card, name: string, description: string, href?: string, imageAlt = name): Card {
  return {
    ...card, name, description, href,
    image: card.image && { ...card.image, alt: getThreadToBarbedCataloguePhotoAlt(card.image.src, "en") ?? imageAlt },
    catalogueImage: card.catalogueImage && { ...card.catalogueImage, alt: getQuickConnectCataloguePhotoAlt(card.catalogueImage.src, "en") ?? imageAlt },
  };
}

function englishGroupIntro(type: string, slug: string): Intro {
  const key = `${type}/${slug}`;
  const alternate = groupCopy[key];
  const group = copy[type]?.groups?.find(entry => entry.slug === slug);
  return {
    title: alternate?.[0] ?? group!.title,
    paragraphs: fittingSelectionGroupParagraphsEn[key] ?? [alternate?.[1] ?? group!.description],
  };
}

function registerTypeSelection(catalogue: FittingCatalogueType, groupOptions?: CataloguePage["groupOptions"]) {
  const type = catalogue.id;
  const intro = copy[type]!;
  pages.set(getFittingTypeSelectionHref(type), {
    ...intro,
    paragraphs: fittingSelectionParagraphsEn[type] ?? intro.paragraphs,
    type,
    catalogue: [catalogue],
    groupOptions,
  });
  return catalogue;
}

function buildCatalogueType(type: (typeof fittingSelectionTypes)[number]): FittingCatalogueType {
  const { groups: sourceCards } = getFittingTypeCatalogue(type);
  if (type.id === "quick-connect-fittings") {
    const overviewImage = getFittingSelectionImage(type.id);
    pages.set(getQuickConnectCollectionHref("overview"), {
      ...copy[type.id]!,
      type: type.id,
      quickConnectCategory: "overview",
      quickConnectCover: overviewImage && { ...overviewImage, alt: copy[type.id]!.title },
    });
    const groups = sourceCards.map(card => {
      const slug = card.slug as QuickConnectCategory;
      const intro = slug === "overview" ? copy[type.id]! : englishGroupIntro(type.id, slug);
      const href = getQuickConnectCollectionHref(slug);
      const description = fittingSelectionCardDescriptionsEn[`${type.id}/${slug}`] ?? intro.paragraphs[0];
      const localizedCard = localizeCard(card, intro.title, description, `/en${href}`);
      pages.set(href, {
        ...intro,
        type: type.id,
        quickConnectCategory: slug,
        quickConnectCover: localizedCard.image,
      });
      return localizedCard;
    });
    return registerTypeSelection({ id: type.id, groups });
  }

  const groupOptions = type.groups.filter(group => !group.hideFromCatalogue).map(group => ({
    value: group.slug, label: englishGroupIntro(type.id, group.slug).title,
  }));
  const isHardTube = type.id === "hard-tube-fittings";
  const showGroupOptions = isHardTube || type.id === "barbed-fittings";
  const groupCards = new Map<string, Card>();
  const seriesCards = new Map<string, Card>();

  for (const { value: slug } of groupOptions) {
    const page = getFittingGroupPage(type.id, slug)!;
    const intro = englishGroupIntro(type.id, slug);
    const card = sourceCards.find(card => card.slug === slug);
    const href = getFittingGroupHref(type.id, slug);
    const subgroups = getFittingSubgroups(page);
    const parent = {
      href: getFittingTypeSelectionHref(type.id),
      label: copy[type.id]!.title,
    };
    if (subgroups.length) {
      const cards = subgroups.flatMap(card => {
        const [title, description, cardTitle] = isHardTube ? hardTubeSeriesCopy[card.slug]
          : [getBarbedDiameterGroupTitleEn(intro.title, card.slug), card.slug === "equal"
            ? "Match each barb to tubing of the same inside diameter."
            : "Join tubing of different inside diameters. Check each port size separately."];
        const imageAlt = "imageAltEn" in card ? card.imageAltEn : undefined;
        const key = `${type.id}/${slug}/${card.slug}`;
        const cardDescription = fittingSelectionCardDescriptionsEn[key] ?? description;
        const localized = localizeCard(card, title, cardDescription, card.href && `/en${card.href}`, imageAlt);
        const [representative] = card.models;
        if (card.href && representative) {
          const hardTubeDetail = isHardTube ? {
            series: card.slug.toUpperCase(),
            modelSlug: representative.href.split("/").filter(Boolean).at(-1)!,
            models: card.models.map(model => model.name),
          } : undefined;
          const fittingDetail: CataloguePage["fittingDetail"] = type.id === "barbed-fittings" ? {
            modelHref: representative.href,
            selection: {
              selector: { productTypeId: type.id, models: card.models.map(model => model.name) },
              galleryCover: "galleryCover" in card ? card.galleryCover : undefined,
            },
          } : undefined;
          pages.set(card.href, { title, paragraphs: fittingSelectionGroupParagraphsEn[key] ?? [description], type: type.id,
            products: fittingDetail ? undefined : card.models.map(model => ({ id: model.productCode })),
            parent: { href, label: intro.title }, hardTubeDetail, fittingDetail });
        } else if (card.href && isHardTube && localized.image) {
          const paragraphs = getHardTubeSeriesIntroduction(card.slug, "en");
          if (paragraphs) {
            pages.set(card.href, {
              title,
              paragraphs: [...paragraphs],
              type: type.id,
              parent: { href, label: intro.title },
              seriesOverviewImage: localized.image,
            });
          }
        }
        if (!isVisibleFittingSubgroup(card)) return [];
        const catalogueCard = cardTitle ? { ...localized, name: cardTitle } : localized;
        seriesCards.set(card.slug, catalogueCard);
        return [catalogueCard];
      });
      pages.set(href, { ...intro, type: type.id, group: slug, catalogue: [{ id: type.id, groups: cards }], groupOptions, parent });
    } else if (page.products.length) {
      const preset = page.group.luerPair;
      const products = page.products.map(product => ({ id: product.productCode,
        href: preset ? `${product.detailHref.replace(/\/?$/, "/")}?${LUER_PAIR_QUERY}=${preset}` : undefined,
      }));
      const fittingDetail: CataloguePage["fittingDetail"] = !isHardTube && (page.group.selector || preset) ? {
        modelHref: page.products[0].detailHref,
        selection: {
          selector: page.group.selector ? {
            productTypeId: page.group.selector,
            models: page.products.map(product => product.foreachModel),
          } : undefined,
          luerPair: preset,
          galleryCover: preset ? card?.image?.src : undefined,
          galleryCoverAlt: preset && card?.image ? intro.title : undefined,
        },
      } : undefined;
      pages.set(href, { ...intro, type: type.id, products: fittingDetail ? undefined : products, parent, fittingDetail });
    }

    if (card) {
      const onlyProduct = page.products.length === 1 && page.products[0];
      const detail = onlyProduct && !page.group.luerPair ? onlyProduct.detailHref : undefined;
      const description = fittingSelectionCardDescriptionsEn[`${type.id}/${slug}`] ?? intro.paragraphs[0];
      groupCards.set(slug, localizeCard(card, intro.title, description, detail ? `/en${detail}` : pages.has(href) ? `/en${href}` : undefined));
    }
  }

  const catalogue = { id: type.id, groups: sourceCards.flatMap(card => {
    const localized = card.slug && (groupCards.get(card.slug) ?? seriesCards.get(card.slug));
    return localized ? [localized] : [];
  }) };
  return registerTypeSelection(catalogue, showGroupOptions ? groupOptions : undefined);
}

const englishCatalogue = fittingSelectionTypes.map(buildCatalogueType);
const degassing = getDegassingModuleCopy("en");
englishCatalogue.push(registerTypeSelection({
  id: degassingModuleZh.typeId,
  groups: [{ name: "Hollow Fiber Membrane Degassing Modules", href: `/en${DEGASSING_TYPE_DETAIL_PATH}`, description: fittingSelectionCardDescriptionsEn[degassingModuleZh.typeId] ?? copy[degassingModuleZh.typeId]!.paragraphs[0],
    image: { src: degassingModuleZh.cardImage.src, alt: degassing.cardAlt } }],
}));
pages.set(FITTING_SELECTION_PATH, {
  ...copy.fittings!,
  paragraphs: fittingSelectionParagraphsEn.fittings ?? copy.fittings!.paragraphs,
  catalogue: englishCatalogue,
});

export const englishFittingCatalogueSegments = [...pages.keys()].map(path => path.split("/").filter(Boolean).slice(1));

export function getEnglishFittingCataloguePage(segments: readonly string[]) {
  return pages.get(`/products/${segments.join("/")}/`);
}

export function getEnglishFittingCatalogueParents(page: CataloguePage) {
  const parents: NonNullable<CataloguePage["parent"]>[] = [];
  for (let parent = page.parent; parent; parent = pages.get(parent.href)?.parent) {
    parents.unshift(parent);
  }
  return parents;
}
