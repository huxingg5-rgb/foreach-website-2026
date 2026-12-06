import type { Metadata } from "next";
import { Suspense } from "react";
import ProductPageSkeleton from "@/components/common/ProductPageSkeleton";
import ProductSelectionClient from "@/components/products/selection/ProductSelectionClient";
import { fittingCatalogueZh } from "@/data/products/selection/fitting-catalogue.zh";
import { getFittingCatalogueIndexMetadata } from "@/lib/seo/fitting-catalogue-metadata";

const fittingCatalogueIntro = {
  title: "微型接头与仪器液路配件选型",
  paragraphs: [
    "选接头时，先确定管路两端接什么、液路往哪里走。两段软管需要对接、转向或分流时，按各端软管内径选结构。硬管连接时，核对管外径和端口密封面。泵、阀上的螺纹口要接入软管时，先确认螺纹和密封位置，再按软管内径匹配倒刺端。管路穿过机箱或隔板时，按安装孔、板厚和两侧接管尺寸选择穿板结构。",
    "经常更换试剂瓶、清洗液桶或废液桶的管路，可按锁紧方式及断开后是否需要止液，选择合适的可拆接头。液路中有颗粒时可选在线过滤器，需要限制回流时可选单向阀，需去除溶解气体、减少析气形成的气泡时可选脱气膜组件。",
  ],
};

const description = "按对接、转向、分流、螺纹转软管、穿板和快拆等连接方式查找小口径管路接头，对照管径、端口密封、安装空间和维护要求选型。";

export const metadata: Metadata = {
  title: { absolute: `${fittingCatalogueIntro.title} | 恒永达` },
  description,
  ...getFittingCatalogueIndexMetadata("zh"),
};

export default function FittingSelectionPage() {
  return (
    <Suspense fallback={<ProductPageSkeleton variant="selection" />}>
      <ProductSelectionClient
        locale="zh"
        initialCategoryId="fittings"
        fittingCatalogue={fittingCatalogueZh}
        fittingCatalogueRootIntro={fittingCatalogueIntro}
      />
    </Suspense>
  );
}
