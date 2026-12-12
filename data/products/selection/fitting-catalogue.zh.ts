import { DEGASSING_TYPE_DETAIL_PATH } from "./fitting-selection-paths";
import { degassingModuleZh } from "../detail/degassing-module.zh";
import { localizeFittingCatalogueCardZh } from "./fitting-catalogue-card-copy.zh";
import { fittingSelectionTypes, getFittingTypeCatalogue } from "./fitting-group-selection.zh";

export const fittingCatalogueZh = [...fittingSelectionTypes.map(getFittingTypeCatalogue), {
  id: degassingModuleZh.typeId,
  groups: [localizeFittingCatalogueCardZh(degassingModuleZh.typeId, {
    name: degassingModuleZh.name,
    href: DEGASSING_TYPE_DETAIL_PATH,
    description: degassingModuleZh.typeDescription,
    image: degassingModuleZh.cardImage,
  })],
}];
