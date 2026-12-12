import QuickConnectCollectionZh, { getQuickConnectCollectionMetadata } from "@/components/products/selection/QuickConnectCollectionZh";
import "../../../../products.css";

export function generateMetadata() {
  return getQuickConnectCollectionMetadata("elbow");
}

export default function QuickConnectElbowCategoryPage() {
  return <QuickConnectCollectionZh slug="elbow" />;
}
