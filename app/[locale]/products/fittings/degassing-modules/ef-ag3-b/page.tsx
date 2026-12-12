import { LocalizedDegassingPage, localizedDegassingMetadata, type DegassingLocaleProps } from "@/components/products/detail/DegassingModulePage";
import { getDegassingStaticParams } from "@/data/products/detail/degassing-module-locales";
import { withPublishedTranslationMetadata } from "@/lib/seo/published-translation-metadata";
import { degassingModuleZh } from "@/data/products/detail/degassing-module.zh";

export const dynamicParams = false;
export function generateStaticParams() {
  return getDegassingStaticParams();
}

export const generateMetadata = withPublishedTranslationMetadata(degassingModuleZh.href,
  (props: DegassingLocaleProps) => localizedDegassingMetadata(props, "model"));

export default function Page(props: DegassingLocaleProps) {
  return <LocalizedDegassingPage {...props} view="model" />;
}
