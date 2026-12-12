import IndustrialInkjetReviewPage, { getInkjetPageMetadata } from '@/components/applications/IndustrialInkjetReviewPage';
import { getInkjetFiltrationPage } from '@/data/applications/industrial-inkjet-filtration';

const page = getInkjetFiltrationPage('zh-CN');

export const metadata = getInkjetPageMetadata(page);

export default function Page() {
  return <IndustrialInkjetReviewPage page={page} />;
}
