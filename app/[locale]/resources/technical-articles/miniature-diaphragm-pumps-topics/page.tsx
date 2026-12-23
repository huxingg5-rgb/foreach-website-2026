import { withPublishedTranslationMetadata } from "@/lib/seo/published-translation-metadata";
import PumpGuideDirectory, { guideLocale, guideMetadata, guideParams, type GuideParams } from "@/components/resources/technical-articles/PumpGuideDirectory";

export function generateStaticParams() {
  return guideParams();
}

async function getPageMetadata(props: GuideParams) {
  return guideMetadata(await guideLocale(props));
}

export default async function Page(props: GuideParams) {
  return <PumpGuideDirectory locale={await guideLocale(props)} />;
}

export const generateMetadata = withPublishedTranslationMetadata("/resources/technical-articles/miniature-diaphragm-pumps-topics/", getPageMetadata);
