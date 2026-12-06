import { notFound } from "next/navigation";
import QuickConnectCollectionZh, { getQuickConnectCollectionMetadata } from "@/components/products/selection/QuickConnectCollectionZh";
import { quickConnectCollectionsZh, type QuickConnectCollectionSlug } from "@/data/products/selection/quick-connect-collections.zh";
import "../../../../products.css";

type Props = { params: Promise<{ collection: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(quickConnectCollectionsZh).map(collection => ({ collection }));
}

async function resolveSlug(params: Props["params"]): Promise<QuickConnectCollectionSlug> {
  const { collection } = await params;
  if (!Object.hasOwn(quickConnectCollectionsZh, collection)) notFound();
  return collection as QuickConnectCollectionSlug;
}

export async function generateMetadata({ params }: Props) {
  return getQuickConnectCollectionMetadata(await resolveSlug(params));
}

export default async function QuickConnectOptionPage({ params }: Props) {
  return <QuickConnectCollectionZh slug={await resolveSlug(params)} />;
}
