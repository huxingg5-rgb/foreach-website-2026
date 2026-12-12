import DegassingModulePage, { getDegassingMetadata } from "@/components/products/detail/DegassingModulePage";

export const metadata = getDegassingMetadata("zh", "type");

export default function Page() {
  return <DegassingModulePage locale="zh" view="type" />;
}
