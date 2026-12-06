import QuickConnectCollectionZh, { getQuickConnectCollectionMetadata } from "@/components/products/selection/QuickConnectCollectionZh";
import "../../../../products.css";

export function generateMetadata() {
  return getQuickConnectCollectionMetadata("overview");
}

export default function QuickConnectCategoryOverviewPage() {
  return <QuickConnectCollectionZh slug="overview" />;
}
