import type { FittingCatalogueType } from "@/components/products/selection/FittingCatalogueZh";
import { getBarbedDiameterGroups } from "./barbed-diameter-selection.zh";
import { localizeFittingCatalogueCardZh } from "./fitting-catalogue-card-copy.zh";
import { getHardTubeSeries } from "./hard-tube-series.zh";
import type { getFittingGroupPage } from "./fitting-group-selection.zh";

export const BBL_CATALOGUE_CARD_TITLE_ZH = "BBL 系列倒刺堵头";

export function getFittingSubgroups({ type, group, products }: NonNullable<ReturnType<typeof getFittingGroupPage>>) {
  if (type.id === "hard-tube-fittings") return getHardTubeSeries(group.slug, products);
  if (type.id === "barbed-fittings") return getBarbedDiameterGroups(group.slug, products);
  return [];
}

export function isVisibleFittingSubgroup(card: { slug: string; hideFromCatalogue?: boolean }) {
  return !card.hideFromCatalogue;
}

export function toFittingSubgroupCard(
  typeId: string,
  groupSlug: string,
  subgroup: ReturnType<typeof getFittingSubgroups>[number],
): FittingCatalogueType["groups"][number] {
  const { slug, name, description, href, image } = subgroup;
  const cardTitle = "cardTitle" in subgroup ? subgroup.cardTitle : undefined;

  return localizeFittingCatalogueCardZh(typeId, {
    slug,
    name: cardTitle ?? name,
    description,
    href,
    image,
    compactImage: "compactImage" in subgroup ? subgroup.compactImage : undefined,
    photoBackdrop: "photoBackdrop" in subgroup ? subgroup.photoBackdrop : undefined,
    photoBackground: "photoBackground" in subgroup ? subgroup.photoBackground : undefined,
  }, groupSlug);
}
