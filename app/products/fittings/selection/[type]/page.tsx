import { notFound } from "next/navigation";
import FittingTypeSelectionPage, { getFittingTypeSelectionMetadata } from "@/components/products/selection/FittingTypeSelectionPage";
import { FITTING_TYPE_SELECTION_IDS } from "@/data/products/selection/fitting-selection-paths";

type Props = { params: Promise<{ type: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return FITTING_TYPE_SELECTION_IDS.map(type => ({ type }));
}

async function getTypeId({ params }: Props) {
  const { type } = await params;
  const typeId = FITTING_TYPE_SELECTION_IDS.find(id => id === type);
  if (!typeId) notFound();
  return typeId;
}

export async function generateMetadata(props: Props) {
  return getFittingTypeSelectionMetadata(await getTypeId(props));
}

export default async function FittingSelectionPage(props: Props) {
  return <FittingTypeSelectionPage typeId={await getTypeId(props)} />;
}
