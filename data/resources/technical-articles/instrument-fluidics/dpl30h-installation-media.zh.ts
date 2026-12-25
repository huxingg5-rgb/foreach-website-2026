import type { EngineeringArticleBlock } from "../diaphragm-pump-engineering-article.types";

export const artRoot = "/images/resources/technical-articles/dpl30h-hard-tube-installation";

type Diagram = Extract<EngineeringArticleBlock, { type: "figure" }> & { pair?: boolean; tutorial?: boolean };

function diagram(file: string, height: number, alt: string, caption: string, pair = false): Diagram {
  return { type: "figure", src: `${artRoot}/${file}.webp`, width: 1600, height, alt, caption, pair };
}

// Each paired image has two equal panels. Stack them at narrow widths without changing their order.
export const diagrams: readonly Diagram[] = [
  diagram("flow", 460, "无刷款 DPL30H 和泵头正视图，右侧进液，左侧出液", "图 1　泵头流向标记与进出液口"),
  diagram("tube", 490, "硬管截面尺寸、垂直平口与倾斜切口的对比", "图 2　硬管尺寸与管口切面"),
  diagram("parts", 539, "接头拆开后的外螺纹、接管柱、黑色卡套和黑色螺帽", "图 3　拆下的卡套和螺帽。不要拔接管柱或拆泵头螺钉。"),
  diagram("faces", 360, "螺帽有内螺纹的大口、穿管小孔，卡套的窄端和宽边", "图 4　螺帽的两面与卡套的宽窄端"),
  diagram("nut", 406, "硬管从螺帽的小孔穿入并穿出大口的前后对照", "图 5　从接泵的管端往回看，应能看到内螺纹。", true),
  diagram("ring", 406, "管口从卡套宽边穿入，卡套窄端朝向露出的管口", "图 6　卡套的宽边应与螺帽的大口相对。", true),
  diagram("insert", 406, "管孔对准接管柱，沿轴线向泵头推入", "图 7　接管柱进入管孔，管壁进入环形间隙。", true),
  diagram("seat", 380, "管端未到位有间隙与到位后端面贴合的剖面对照", "图 8　管端未到位与到位的剖面对比", true),
  diagram("lock", 411, "小卡套推到接头处，螺帽旋回盖住卡套", "图 9　锁紧时硬管应保持平直，管端不能后退。", true),
  { ...diagram("mirror", 455, "两侧硬管的装配方向对照，左管卡套窄端向右，右管卡套窄端向左", "图 10　两侧卡套的窄端都朝向泵头。"), tutorial: true },
  diagram("both", 396, "高压隔膜泵装好后的液路，液体从右边储液瓶流向左边用液设备", "图 11　储液瓶、泵与用液设备的连接"),
];
