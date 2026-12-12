import DegassingModulePage, { getDegassingMetadata } from "@/components/products/detail/DegassingModulePage";

export const metadata = getDegassingMetadata("zh", "model");

export default function Page() {
  return <DegassingModulePage locale="zh" view="model" />;
}
