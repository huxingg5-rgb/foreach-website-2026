import { withPublishedTranslationMetadata } from "@/lib/seo/published-translation-metadata";
import PumpInstallationGuide from "@/components/resources/technical-articles/PumpInstallationGuide";
import { guideLocale, guideMetadata, guideParams, type GuideParams } from "@/components/resources/technical-articles/PumpGuideDirectory";

export function generateStaticParams() {
  return guideParams();
}

async function getPageMetadata(props: GuideParams) {
  return guideMetadata(await guideLocale(props), true);
}

export default async function Page(props: GuideParams) {
  return <PumpInstallationGuide locale={await guideLocale(props)} />;
}

export const generateMetadata = withPublishedTranslationMetadata("/resources/technical-articles/miniature-diaphragm-pumps-topics/installation-and-commissioning/", getPageMetadata);
