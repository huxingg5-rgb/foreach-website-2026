import type { LocaleCode } from '@/data/languages';
import { getLocalizedSiteHref } from '@/lib/seo/site-url';
import inkjetRoutes from './industrial-inkjet-routes.json';

export const INK_SUPPLY_DEGASSING_SECTION_ID = 'ink-supply-inline-degassing';

export function getInkSupplyDegassingGuideHref(locale: LocaleCode) {
  const page = locale === 'zh-CN' ? inkjetRoutes.inkFiltration : inkjetRoutes.supply;
  return getLocalizedSiteHref(page, locale) + '#' + INK_SUPPLY_DEGASSING_SECTION_ID;
}
