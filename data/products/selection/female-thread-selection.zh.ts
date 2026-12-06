export const femaleThreadPath = "/products/fittings/female-thread-adapters/";

export const femaleThreadOverviewZh = {
  title: "仪器液路内螺纹接头",
  paragraphs: [
    "恒永达仪器液路内螺纹接头用于分析仪器、体外诊断设备和实验室自动化设备的管路对接、分流与汇流。二通可选标准直通和方形本体，三通可选 T 型和 Y 型。",
    "先按布管方向选结构，再核对配套端接的螺纹和密封面。M6×1 与 1/4-28 UNF 是不同的端口螺纹规格，内部流道通径另按型号选择。这里的标准型号各液路端口采用同一螺纹规格。",
  ],
};

export const femaleThreadStructuresZh = [
  {
    slug: "straight",
    series: "u",
    label: "标准直通",
    title: "标准直通二通内螺纹接头",
    description: "用于两段仪器液路的直线对接。按配套端接选择两端均为 M6×1 或均为 1/4-28 UNF 的型号。",
  },
  {
    slug: "square",
    series: "us",
    label: "方形二通",
    title: "方形二通内螺纹接头",
    description: "方形本体适用于需要核对装配空间的直通连接。两端均为 M6×1，可选 0.5、1.0 或 1.5 mm 通径。",
  },
  {
    slug: "tee",
    series: "ut",
    label: "T 型三通",
    title: "T 型三通内螺纹接头",
    description: "用于直线主路带侧向支路的布管，可在仪器内部做分流或汇流。三个端口均为 1/4-28 UNF。",
  },
  {
    slug: "y",
    series: "uy",
    label: "Y 型三通",
    title: "Y 型三通内螺纹接头",
    description: "用于两路管线斜向分开或汇入的布管。三个端口均为 1/4-28 UNF，按通径和相邻管线走向选型。",
  },
] as const;

type FemaleThreadStructure = (typeof femaleThreadStructuresZh)[number];

export const femaleThreadGroupsZh: readonly {
  slug: string;
  title: string;
  description: string;
  structures: readonly FemaleThreadStructure[];
}[] = [
  {
    slug: "two-way",
    title: "二通内螺纹接头",
    description: "连接两段仪器液路。标准直通可选 M6×1 或 1/4-28 UNF。方形款采用 M6×1，提供三种流道通径。",
    structures: femaleThreadStructuresZh.slice(0, 2),
  },
  {
    slug: "three-way",
    title: "1/4-28 UNF T 型与 Y 型内螺纹三通接头",
    description: "三个端口均为 1/4-28 UNF。直线主路带侧向支路选 T 型，两侧斜向分开或汇入选 Y 型。",
    structures: femaleThreadStructuresZh.slice(2),
  },
];

export function getFemaleThreadSelectionHref(structure: string) {
  return `${femaleThreadPath}?structure=${encodeURIComponent(structure)}#product-selection-results`;
}
