import { LocalizedDegassingPage, localizedDegassingMetadata, type DegassingLocaleProps } from "@/components/products/detail/DegassingModulePage";
import { getDegassingStaticParams } from "@/data/products/detail/degassing-module-locales";
import { withPublishedTranslationMetadata } from "@/lib/seo/published-translation-metadata";
import { DEGASSING_TYPE_DETAIL_PATH } from "@/data/products/selection/fitting-selection-paths";

export const dynamicParams = false;
export function generateStaticParams() {
  return getDegassingStaticParams();
}

export const generateMetadata = withPublishedTranslationMetadata(DEGASSING_TYPE_DETAIL_PATH,
  (props: DegassingLocaleProps) => localizedDegassingMetadata(props, "type"));

export default function Page(props: DegassingLocaleProps) {
  return <LocalizedDegassingPage {...props} view="type" />;
}
