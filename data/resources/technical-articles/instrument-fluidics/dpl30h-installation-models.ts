import primaryPhotos from "@/data/products/detail/diaphragm-pump-primary-photos.json";
import { getDiaphragmPumpPath } from "@/data/products/detail/diaphragm-pump-routes";

export const anchors = ["sec1", "sec2", "sec3", "sec4", "sec5", "sec6"] as const;
const pump = getDiaphragmPumpPath("zh", "dpl30h-bs");
export const products = [
  {
    id: "dpl30h-bs" as const, title: "DPL30H-BS 无刷高压液体隔膜泵", href: pump,
    imageSrc: primaryPhotos["dpl30h-brushless"].main, imageAlt: "DPL30H-BS 无刷高压液体隔膜泵实拍", imageAspectRatio: 1,
  },
  {
    id: "dpl30h-ds" as const, title: "DPL30H-DS 有刷高压液体隔膜泵", href: getDiaphragmPumpPath("zh", "dpl30h-ds"),
    imageSrc: primaryPhotos["dpl30h-brushed"].main, imageAlt: "DPL30H-DS 有刷高压液体隔膜泵实拍", imageAspectRatio: 1,
  },
];
