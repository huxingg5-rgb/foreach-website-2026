import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ProductPageSkeleton from "@/components/common/ProductPageSkeleton";
import ProductSelectionClient from "@/components/products/selection/ProductSelectionClient";
import { degassingModuleZh } from "@/data/products/detail/degassing-module.zh";
import { fittingCatalogueZh } from "@/data/products/selection/fitting-catalogue.zh";
import { fittingIntrosZh, fittingSelectionIntrosZh, hardTubeSelectionIntroZh } from "@/data/products/selection/fitting-headings.zh";
import type { FittingTypeSelectionId } from "@/data/products/selection/fitting-selection-paths";
import { fittingSelectionTypes } from "@/data/products/selection/fitting-group-selection.zh";
import { getFittingSelectionRootBreadcrumbs } from "@/lib/seo/fitting-breadcrumbs";
import { getFittingCatalogueIndexMetadata } from "@/lib/seo/fitting-catalogue-metadata";

function getSelectionType(typeId: FittingTypeSelectionId) {
  const catalogue = fittingCatalogueZh.find(item => item.id === typeId);
  const intro = typeId === "hard-tube-fittings"
    ? hardTubeSelectionIntroZh
    : fittingSelectionIntrosZh[typeId] ?? fittingIntrosZh[typeId];
  if (!catalogue || !intro) notFound();
  const label = fittingSelectionTypes.find(item => item.id === typeId)?.name
    ?? (typeId === degassingModuleZh.typeId ? degassingModuleZh.name : intro.title);
  return { catalogue, intro, label };
}

export function getFittingTypeSelectionMetadata(typeId: FittingTypeSelectionId): Metadata {
  const { intro } = getSelectionType(typeId);
  const heading = typeId === "hard-tube-fittings" ? "微型硬管接头" : intro.title;
  const title = heading.endsWith("选型") ? heading : heading + "选型";
  return {
    title: { absolute: `${title} | 恒永达` },
    description: intro.paragraphs[0]?.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
    ...getFittingCatalogueIndexMetadata("zh", typeId),
  };
}

export default function FittingTypeSelectionPage({ typeId }: { typeId: FittingTypeSelectionId }) {
  const { catalogue, intro, label } = getSelectionType(typeId);

  return (
    <Suspense fallback={<ProductPageSkeleton variant="selection" />}>
      <ProductSelectionClient
        locale="zh"
        initialCategoryId="fittings"
        initialProductTypeId={typeId}
        fittingCatalogue={[catalogue]}
        fittingCataloguePage={{
          intro,
          breadcrumbs: [
            ...getFittingSelectionRootBreadcrumbs("zh"),
            { label },
          ],
        }}
      />
    </Suspense>
  );
}
