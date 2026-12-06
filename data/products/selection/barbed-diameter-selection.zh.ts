import barbedDetails from "@/data/products/generated/fittings/barbed-fittings/detail/index.json";
import type { FITTING_PUBLISHED_PRODUCTS } from "./fitting-publication.generated";
import { getFittingSubgroupHref } from "./fitting-group-selection.zh";

type PublishedProduct = (typeof FITTING_PUBLISHED_PRODUCTS)[number];

const imageRoot = "/images/products/fittings/barbed-fittings/";
type BarbedFormPhoto = { filename: string; background?: string };

type BarbedShape = {
  name: string;
  end: string;
  nameEn: string;
  equal: string;
  reducing: string;
  photos: Record<"equal" | "reducing", BarbedFormPhoto>;
};
const portFormByCode = new Map(barbedDetails.map(detail => [
  detail.productCode,
  detail.specs.find(spec => spec.label === "接口形式")?.value,
]));

const shapes: Readonly<Partial<Record<string, BarbedShape>>> = {
  tee: {
    name: "T 型", end: "倒刺接头", nameEn: "Tee Barbed Fittings",
    photos: {
      equal: { filename: "equal-tee-barbed-fittings-seven-piece-mixed-lineup.webp" },
      reducing: { filename: "aab-reducing-tee-barbed-fittings-mixed-material-group.webp" },
    },
    equal: "三个接管端适配相同内径的软管，用于 T 形分支。",
    reducing: "用于不同内径软管的 T 形连接。分别核对直通两端和侧支路的接管内径。",
  },
  elbow: {
    name: "L 型", end: "倒刺接头", nameEn: "Elbow Barbed Fittings",
    photos: {
      equal: {
        filename: "elbow-barbed-fittings-size-lineup.webp",
        background: "linear-gradient(#000, #000)",
      },
      reducing: {
        filename: "reducing-elbow-barbed-fittings-mixed-material-group.webp",
        background: "linear-gradient(#242425, #2b2b2d)",
      },
    },
    equal: "两端适配相同内径的软管，用于直角转向。",
    reducing: "两端适配不同内径的软管，用于直角转向时的口径过渡。",
  },
  y: {
    name: "Y 型", end: "倒刺接头", nameEn: "Y Barbed Fittings",
    photos: {
      equal: {
        filename: "y-equal-barbed-fittings-six-piece-dark-lineup.webp",
        background: "linear-gradient(#48474c, #3f3e42)",
      },
      reducing: {
        filename: "y-reducing-barbed-fittings-mixed-material-group.webp",
        background: "linear-gradient(#444247, #3a383c)",
      },
    },
    equal: "三个接管端适配相同内径的软管，用于 Y 形分支。",
    reducing: "用于不同内径软管的 Y 形连接。分别核对主端和两个支路的接管内径。",
  },
  straight: {
    name: "I 型", end: "直通倒刺接头", nameEn: "Straight Barbed Fittings",
    photos: {
      equal: {
        filename: "equal-straight-barbed-fittings-mixed-lineup-dark.webp",
        background: "linear-gradient(#1c1c1e, #1c1c1d)",
      },
      reducing: {
        filename: "straight-reducing-barbed-fittings-black-background-group.webp",
        background: "linear-gradient(#202022, #1e1d1f)",
      },
    },
    equal: "用于相同内径软管之间的直线连接。",
    reducing: "用于不同内径软管之间的直线过渡。按两端实际接管内径选型。",
  },
};

const diameterForms = [
  { id: "equal", spec: "等径", name: "等径" },
  { id: "reducing", spec: "异径", name: "变径" },
] as const;

export function getBarbedDiameterGroupTitleEn(groupTitle: string, form: string) {
  return `${form === "equal" ? "Equal-Size" : "Reducing"} ${groupTitle}`;
}

export function getBarbedDiameterGroups(group: string, products: readonly PublishedProduct[]) {
  const shape = shapes[group];
  if (!shape) return [];

  const groups = diameterForms.flatMap(form => {
    const matches = products.filter(product => portFormByCode.get(product.productCode)?.endsWith(form.spec));
    const representative = matches[0];
    if (!representative) return [];
    const name = `${shape.name}${form.name}${shape.end}`;
    const photo = shape.photos[form.id];
    const galleryCover = `${imageRoot}photos/${photo.filename}`;

    return [{
      slug: form.id,
      name,
      description: shape[form.id],
      href: getFittingSubgroupHref("barbed-fittings", group, form.id),
      image: {
        src: `${imageRoot}selection/${group}-${form.id}-photo-cover.webp`,
        alt: `${name}系列实拍合照`,
      },
      imageAltEn: `${getBarbedDiameterGroupTitleEn(shape.nameEn, form.id)} family photo`,
      photoBackdrop: photo.background ? undefined : galleryCover,
      photoBackground: photo.background,
      galleryCover,
      models: matches.map(product => ({
        name: product.foreachModel,
        href: product.detailHref.replace(/\/?$/, "/"),
        productCode: product.productCode,
      })),
    }];
  });

  return groups.reduce((total, item) => total + item.models.length, 0) === products.length ? groups : [];
}
