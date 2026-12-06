import { Fragment } from "react";
import { QUICK_CONNECT_SERIES } from "@/data/products/detail/quick-connect-model-guidance";
import { getQuickConnectCollection, getQuickConnectCollectionRows, type QuickConnectCategory } from "@/data/products/selection/quick-connect-collections.zh";
import { GuideBlock } from "./InstrumentGuideBlock";
import QuickConnectCategoryEngineeringGuide from "./QuickConnectCategoryEngineeringGuide";
import selectionStyles from "./PipettingSelectionContent.module.css";
import figureStyles from "./InstrumentProductSections.module.css";
import categoryStyles from "./QuickConnectCategoryProductView.module.css";

type Message = readonly [zh: string, en: string];

const categories = {
  overview: {
    advantage: [
      "公端插入母端即可锁定，按下母端按键即可拆接。换试剂瓶、清洗液容器或液路模块时，两侧软管和设备端口可以留在各自的接头上。",
      "The male insert locks into the female body and releases with the button. Tubing and equipment ports can stay attached to their respective ends when a reservoir or fluidic module is removed.",
    ],
    installation: [
      "先确定维护时从哪一侧拆接。两端分别选倒刺或 NPT 尾端，有固定安装位置时按面板图确认开孔和板厚。预留母端按键和插拔所需空间。",
      "First identify which side is removed for service. Select a hose barb or NPT termination for each end. For a fixed panel connection, verify the cutout and panel thickness against the drawing. Allow room for the release button and the disconnect stroke.",
    ],
  },
  "hose-barb": {
    advantage: [
      "倒刺把软管固定在各自的接头上，换瓶或拆模块时直接分开公母端。直通适合沿原方向布管，弯头便于侧向出管。",
      "The barbs keep each tube attached during disconnection, so reservoirs or modules can be removed at the coupling. Choose a straight body for an in-line route or an elbow for a side outlet.",
    ],
    installation: [
      "按两端各自的软管内径选倒刺，并核对壁厚与材质。管口切平后沿倒刺轴线装到位，按工况确定是否需要夹持件。预留弯曲空间，装好后检查软管抗拔和密封。",
      "Match each barb to its tubing ID, wall thickness and material. Cut the tubing square and push it straight onto the barb. Determine whether a clamp is needed for the application. Allow room to bend the tubing and check retention and sealing after installation.",
    ],
  },
  npt: {
    advantage: [
      "NPT 外螺纹固定在设备内螺纹端口，另一侧成为可重复拆接的快插接口。维护时从公母端分离，设备上的螺纹接头可以留在原位。",
      "The male NPT thread anchors the fitting at an equipment port. The quick-disconnect ends separate during service, leaving the threaded fitting in place.",
    ],
    installation: [
      "核对设备侧 NPT 内螺纹规格和旋入深度，在规定的扳手受力位置拧紧。根据介质与接口要求选择螺纹密封方式，并避免密封材料进入流道。装好后检查螺纹连接处的密封。",
      "Verify the equipment-side female NPT thread and engagement depth. Tighten at the designated wrenching surface and use a thread sealing method compatible with the fluid and port. Keep sealing material out of the flow path and check the threaded connection for leaks.",
    ],
  },
  bulkhead: {
    advantage: [
      "接头挡肩和配套螺母夹紧面板，把拆接位置固定在设备外壳上。外侧可拆接管路，背面软管可以保持原有布置。",
      "The fitting shoulder and matching nut clamp the panel, creating a fixed disconnect point. The external line can be removed while the tubing behind the panel stays in place.",
    ],
    installation: [
      "按对应系列和端别核对开孔及板厚。Q20、Q40 的开孔带平边，Q60 穿板母端使用圆孔。固定后检查夹持、插拔行程和按键空间。",
      "Use the cutout and panel thickness for the selected series and coupling end. Q20 and Q40 use a cutout with a flat. The Q60 panel-mount female uses a round hole. Check retention, disconnect travel, and access to the button.",
    ],
  },
  valved: {
    advantage: [
      "分离后，带阀的一侧自动关闭，减少该侧持续出液。两侧都要保留液体时，配用同系列的带阀公端和带阀母端。",
      "A valved end closes automatically after separation to limit continued outflow from that side. Pair valved male and female ends of the same series when both sides need to retain liquid.",
    ],
    installation: [
      "装配前识别两端的阀门配置，并按需要截止的方向安装。拆接前停流并泄压。换接后检查实际残液量、空气带入和密封。",
      "Identify the shutoff configuration on each end and orient the pair so the required line closes. Stop flow and relieve pressure before disconnecting. Check residual spillage, trapped air, and sealing after changeover.",
    ],
  },
  "1-4-inch-hose-barb": {
    advantage: [
      "Q20 和 Q40 都提供适配 1/4″（6.4 mm）内径软管的倒刺款。可在保持软管规格的同时，根据目标流量和允许压降在两个系列之间选型。",
      "Both Q20 and Q40 offer barbs for 1/4-inch (6.4 mm) ID tubing. Keep the tubing size and choose the coupling series to suit the target flow and allowable pressure drop.",
    ],
    installation: [
      "核对软管壁厚、夹持和抗拔要求。Q20 通径为 1/8″，Q40 通径为 1/4″。在所选系列内配公母端，按布管方向选择直通或弯头，按安装位置选择是否穿板。装好后检查软管连接处的密封。",
      "Check tubing wall thickness, clamping and retention. Q20 has a 1/8-inch nominal bore and Q40 has a 1/4-inch nominal bore. Pair both ends within the selected series, choose a straight body or elbow for the routing, and check whether panel mounting is needed. Verify sealing at the tubing connections after installation.",
    ],
  },
} satisfies Record<QuickConnectCategory, { advantage: Message; installation: Message }>;

function cutoutDimensions(value: string) {
  return value.split("，")[0].replaceAll("（", "(").replaceAll("）", ")");
}

export function getQuickConnectCategorySpecifications(category: QuickConnectCategory, locale: "zh-CN" | "en") {
  const zh = locale === "zh-CN";
  const text = (cn: string, en: string) => zh ? cn : en;
  const rows = getQuickConnectCollectionRows(getQuickConnectCollection(category));
  const series = [...new Set(rows.flatMap(row => row.series ? [row.series] : []))].sort();
  const sizes = [...new Set(rows.map(row => row.tubeOrThread))].sort((left, right) =>
    left.localeCompare(right, zh ? "zh-CN" : "en", { numeric: true })).map(value => value.replace('"', "″"));
  const materialPairs = [...new Set(rows.map(row => row.housingMaterial + " / " + row.sealingRingMaterial))].sort();
  const list = (values: readonly string[]) => values.join(zh ? "、" : ", ");
  const threadSizes = sizes.filter(size => size.includes("NPT"));
  const hoseSizes = sizes.filter(size => !size.includes("NPT"));
  return [
    { label: text("配对系列", "Mating series"), value: list(series) },
    ...(hoseSizes.length ? [{ label: text("适配软管内径", "Compatible hose ID"), value: list(hoseSizes) }] : []),
    ...(threadSizes.length ? [{ label: text("设备侧 NPT 外螺纹", "Equipment-side male NPT"), value: list(threadSizes) }] : []),
    { label: text("本体 / 密封圈材质", "Body / seal material"), value: list(materialPairs) },
  ];
}

export function getQuickConnectSelectionGuideSections(category: QuickConnectCategory, locale: "zh-CN" | "en") {
  const zh = locale === "zh-CN";
  const text = (cn: string, en: string) => zh ? cn : en;
  const columns = [text("核对项目", "Selection item"), text("配置与确认", "Configuration and checks")] as const;
  const { advantage, installation } = categories[category];
  const specs = getQuickConnectCategorySpecifications(category, locale).map(({ label, value }) => [label, value, ""] as const);
  const specials = Object.entries(QUICK_CONNECT_SERIES);
  const panelRows = specials.map(([name, spec]) => [
    name,
    text(spec.cutout, spec.height ? "D-shaped cutout" : "Round cutout") + " · " + cutoutDimensions(spec.diameter) +
      (spec.height ? text("，孔高 ", ", cutout height ") + cutoutDimensions(spec.height) : ""),
    (spec.panelMax.P !== null ? text("公端板厚 ≤", "Male panel thickness ≤") + spec.panelMax.P + " mm" + text("，", ", ") : "") +
      text("母端板厚 ≤", "female panel thickness ≤") + spec.panelMax.S + " mm.",
  ] as const);
  const shutoffRows = [
    [text("仅公端带阀", "Male only"), text("断开后公端关闭，母端保持敞开。", "The male side closes. The female side stays open."), ""],
    [text("仅母端带阀", "Female only"), text("断开后母端关闭，公端保持敞开。", "The female side closes. The male side stays open."), ""],
    [text("公母端都带阀", "Both ends"), text("断开后两侧都关闭。", "Both sides close."), ""],
  ] as const;
  const documentRoot = (zh ? "" : "/en") + "/resources/";
  const overviewShutoffRows = [...shutoffRows, [
    text("两端均不带阀", "Neither end valved"),
    text("断开后两侧均保持敞开。", "Both sides stay open after disconnection."),
    "",
  ] as const];

  return {
    configuration: <section key="configuration" className={selectionStyles.phase}>
      <h2>{text("1 选型与配置", "1 Selection and configuration")}</h2>
      <GuideBlock number="1.1" locale={locale} section={{
        id: "quick-connect-category-advantages", title: text("结构与优势", "Design and benefits"), intro: text(...advantage),
      }} />
      <GuideBlock number="1.2" locale={locale} columns={[text("核对项目", "Selection item"), text("分类规格", "Category specifications")]} section={{
        id: "quick-connect-category-options", title: text("本分类规格参考", "Specifications for this category"),
        intro: text(
          "新增配置时先带入本分类的代表组合。选型器提供全部在售快插型号，公端和母端须在同一系列内配对。",
          "A new configuration starts with this category's example pair. The configurator includes all published quick-disconnect models. Choose a male and a female end from the same series.",
        ),
        rows: specs,
      }} />
      <QuickConnectCategoryEngineeringGuide category={category} locale={locale} />
    </section>,
    installation: <GuideBlock key="installation-checks" number="2.1" locale={locale} columns={columns} section={{
      id: "quick-connect-category-installation", title: text("安装要点", "Installation checks"),
      intro: text(...installation),
      rows: category === "bulkhead" ? panelRows : category === "valved" ? shutoffRows : category === "overview" ? overviewShutoffRows : undefined,
    }}>
      {category === "bulkhead" && <div className={figureStyles.figures + " " + figureStyles.figuresPaired + " " + categoryStyles.figureGrid}>
        {specials.map(([name]) => {
          const slug = name.toLowerCase();
          const src = "/images/products/fittings/quick-connect-fittings/" + slug + "/" + slug + "-panel-cutout-dimensions.webp";
          const label = name + text(" 穿板开孔图", " panel cutout");
          return <figure className={figureStyles.figure} key={name}>
            <a href={src} target="_blank" rel="noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={label} width={1500} height={1500} loading="lazy" />
            </a>
            <figcaption>{label}</figcaption>
          </figure>;
        })}
      </div>}
    </GuideBlock>,
    checks: <Fragment key="checks">
      <GuideBlock number="3" heading="h2" locale={locale} section={{
        id: "quick-connect-category-check", title: text("装配与密封检查", "Assembly and seal checks"),
        intro: "",
        steps: [
          [text("停流与泄压", "Stop flow and relieve pressure"), text("连接或断开前，先停流并释放残余压力。无阀端断开后保持敞开，需事先隔离或排空液体。",
            "Stop flow and release residual pressure before connecting or disconnecting. An unvalved end stays open after disconnection. Isolate or drain that line first.")],
          [text("插合与锁定", "Connect and lock"), text("沿轴线对正公母端，插合到位并确认锁扣回位。断开时操作母端按键。",
            "Align the male and female ends on the same axis, push them together fully, and confirm that the latch engages. Operate the release button on the female body to disconnect.")],
          [text("恢复通液检查", "Check after restoring flow"), text("检查公母端配合处以及软管或螺纹连接处的密封，并核对流量。带阀组合还需在泄压后验证断开的截止状态。",
            "Check for leaks at the coupling and at the tubing or threaded connections, then verify flow. For a valved pair, depressurize again before checking shutoff on disconnection.")],
        ],
        links: [{ href: documentRoot + "installation-guide/", label: text("安装指南", "Installation guides") }],
      }} />
      <GuideBlock number="4" heading="h2" locale={locale} section={{
        id: "quick-connect-category-maintenance", title: text("日常检查与维护", "Routine inspection and maintenance"),
        intro: text("定期检查母端锁扣回位、密封圈磨损和软管的固定情况。更换磨损件后，按实际工作液和清洗条件复核密封。仪器换液时，观察断开后的残液和空气带入情况。",
          "Check that the female latch returns freely. Inspect the seal for wear and check tubing retention. After replacing worn parts, verify sealing with the intended process fluid and cleaning conditions. Observe residual liquid and air ingress during fluid changeover."),
        links: [{
          href: documentRoot + "technical-articles/quick-disconnect-coupling-seal-life/",
          label: text("快插接头插拔寿命与密封", "Quick-disconnect cycle life and sealing"),
        }],
      }} />
    </Fragment>,
  };
}
