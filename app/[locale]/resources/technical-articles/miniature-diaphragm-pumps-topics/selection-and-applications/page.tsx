import { withPublishedTranslationMetadata } from "@/lib/seo/published-translation-metadata";
import { notFound } from "next/navigation";
import DiaphragmTopic, { publishedTranslations, topicMetadata } from "@/components/resources/technical-articles/topics/DiaphragmTopic";
import { languageDraftsEnabled } from "@/lib/i18n/draft-languages";

const locales = [...publishedTranslations, ...(languageDraftsEnabled ? ["de", "it", "hi"] as const : [])];
type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

async function getLocale({ params }: Props) {
  const { locale } = await params;
  return locales.find(code => code === locale) ?? notFound();
}

async function getPageMetadata(props: Props) {
  return topicMetadata(await getLocale(props));
}

export default async function TopicPage(props: Props) {
  return <DiaphragmTopic locale={await getLocale(props)} />;
}

export const generateMetadata = withPublishedTranslationMetadata("/resources/technical-articles/miniature-diaphragm-pumps-topics/selection-and-applications/", getPageMetadata);
