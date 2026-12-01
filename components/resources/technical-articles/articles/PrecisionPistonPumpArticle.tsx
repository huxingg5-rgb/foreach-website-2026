import Image from "next/image";
import Link from "next/link";

import { getPistonPumpGuide, getPistonPumpSpecs } from "@/data/products/detail/piston-pump-guide.zh";

import styles from "./TechnicalArticleBody.module.css";

export const precisionPistonPumpArticleSlug = "micro-plunger-pump-selection" as const;

// The former questions are now answered in the six main sections.
export const precisionPistonPumpArticleFaqZh = [] as const;

export const precisionPistonPumpArticleCtaZh = {
  title: "需要确认微型柱塞泵的容量、材料和控制配置？",
  description: "提供最小、常用和最大单次加液量，以及介质、允许偏差、重复性、背压、管路、运行节拍和安装空间，便于评估 EA、SM、TM 系列及对应配置。",
  contactLabel: "联系工程师",
  productsLabel: "查看柱塞泵产品",
  productsHref: "/products/pumps/piston-pump/",
} as const;

// Reuse the same source-backed configuration fields as the Chinese SKU pages.
const selectionExamples = ["ea-500-pmma", "sm-100-pmma", "tm-100-pmma"].flatMap((slug) => {
  const guide = getPistonPumpGuide(slug);
  if (!guide) return [];
  const specs = getPistonPumpSpecs(guide);
  const wettedParts = specs.find((spec) => spec.label === "柱塞 / 密封" || spec.label === "柱塞材质");
  const wettedPartsLabel = wettedParts?.value.replace(/（[^）]*）/g, "") ?? "柱塞与密封按所选配置核对";
  return [[guide.model, `${guide.capacity} μL`, `${guide.material} 泵头；${wettedPartsLabel}`, guide.ports, guide.mounting]];
});

function ArticleTable({ headers, rows }: {
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div className={styles.technicalTableWrap}>
      <table className={styles.technicalTable}>
        <thead><tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
        <tbody>{rows.map((row, rowIndex) => (
          <tr key={`${row[0]}-${rowIndex}`}>
            {row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

export default function PrecisionPistonPumpArticle() {
  return (
    <div className={styles.technicalArticleBody}>
      <section className={styles.contentBlock}>
        <p>微型柱塞泵通过柱塞往复运动改变泵腔容积，配合阀路完成吸液和定量加液。电机指令决定柱塞的理论位移，而最终进入反应杯或接收容器的液量，还取决于泵是否充分充液、阀门时序、管路阻力和出口液滴释放。因此，选型需要同时看实际工作液量、准确性、重复性和完整运行节拍。</p>
        <p id="micro-plunger-pump-selection-section-5">在生化分析、免疫分析、生命科学和实验室自动化设备中，试剂添加、样本定量转移、稀释和标准液加注都可能使用这类泵。本文从一次试剂加液任务出发，解释工作原理、容量与性能指标，再说明怎样匹配恒永达 EA、SM、TM 系列及验证装机结果。</p>
        <figure className={styles.figure}>
          <Image
            src="/images/products/pumps/product-types/plunger-pumps/foreach-plunger-pumps-product-type-intro.webp"
            alt="恒永达 EA、SM、TM 三个系列柱塞泵产品合照"
            width={1200}
            height={800}
            sizes="(max-width: 760px) 100vw, 900px"
            className={styles.photo}
          />
          <figcaption>恒永达 EA、SM、TM 三系列柱塞泵，容量、接口与安装尺寸按所选型号核对。</figcaption>
        </figure>
        <p id="micro-plunger-pump-selection-section-2">本文讨论的是仪器内置、用于液体计量的微型柱塞泵。液压动力柱塞泵、气体活塞泵和液相色谱高压输液主泵的结构与任务不同，选型指标不能直接套用。</p>
      </section>

      <section className={styles.contentBlock}>
        <h2 id="micro-plunger-pump-selection-section-1" data-toc-label="工作原理">微型柱塞泵如何完成吸液与定量加液？</h2>
        <p>一套典型的电机驱动柱塞泵包含电机、传动机构、柱塞、泵腔和液路接口。传动机构将电机转动转换为柱塞的直线运动；柱塞后退时泵腔容积增大，形成吸液压差，柱塞前进时泵腔容积减小，将液体排出。液体从哪里进入、向哪里排出，由配套阀路决定。</p>
        <p>泵头提供容纳液体的腔体与接口，柱塞形成可控的容积变化，密封则限制液体沿柱塞运动配合处泄漏。密封摩擦、传动间隙和机构变形会影响小位移动作的实际响应，因此既要核对接液材料，也要核对换向后的运动状态。初始位置传感器用于建立行程参考；如需运动位置反馈，还应确认是否选配相应编码器，不能把找零信号或电机指令完成等同于加液量合格。</p>
        <ol className={styles.technicalRuleList}>
          <li><strong>吸液：</strong>连通试剂源与泵腔，隔离出液支路；柱塞后退，使试剂进入泵腔。</li>
          <li><strong>换路：</strong>按所选泵阀组件的要求停止计量运动，切换至目标出口，并给阀门动作留出完成时间。</li>
          <li><strong>加液：</strong>连通泵腔与出液针，隔离试剂源；柱塞前进，将设定液量送往接收容器。</li>
          <li><strong>补液与清洗：</strong>剩余可用容量不足时重新吸液；更换试剂或执行清洗时，将冲洗液导向规定的排放路径。</li>
        </ol>
        <figure className={styles.figure}>
          <Image src="/images/resources/technical-articles/piston-pump/micro-piston-pump-aspiration-dispensing.zh.svg"
            alt="吸液时试剂源经阀路连通泵腔，排液时泵腔经阀路连通接收容器，两阶段分别隔离另一支路"
            width={960} height={680} sizes="(max-width: 760px) 100vw, 900px" className={styles.photo} />
          <figcaption>吸液与排液的液路逻辑示意；不代表具体型号的阀型、端口编号或内部结构。</figcaption>
        </figure>
        <p>在理想充液、无泄漏且有效截面积不变的条件下，理论排量等于柱塞有效截面积与运动距离的乘积。阀门切换、液体可压缩性、气泡和管路变形会改变实际交付液量，不能用运动指令已经完成来代替加液结果的测量。</p>
        <div className={styles.technicalNotice}>
          <strong>理论排量换算</strong>
          <span className={styles.formula}>V理论 = A有效 × Δx</span>
          <span className={styles.formulaNote}>A有效为柱塞有效截面积，Δx为本次运动距离。采用 mm² 和 mm 时，计算结果为 mm³，数值上等于 μL；有效面积和行程应来自对应型号资料。</span>
        </div>
        <p id="micro-plunger-pump-selection-section-3">柱塞计量的价值在于可以把吸液、分次排液和补液组织成可重复执行的程序。泵还需要与阀、管路、出液针和控制系统配合，才能完成仪器中的完整定量任务。</p>
      </section>

      <section className={styles.contentBlock}>
        <h2 id="capacity-selection" data-toc-label="容量选择">微型柱塞泵的标称容量与单次加液量有什么区别？</h2>
        <p>标称容量通常描述规定完整行程对应的排量，单次加液量则是本次动作需要送到目标位置的体积。选泵时应先列出最小、常用和最大剂量，再确认一次吸液后需要排出几份、允许多久补液。只用最大单次液量去覆盖容量，会漏掉小剂量性能和整机节拍要求。</p>
        <div className={styles.technicalNotice}><strong>行程比例算例：</strong>假设排量与行程成正比，20 μL 指令在 100 μL 标称容量下占满行程的 20%，在 500 μL 标称容量下占 4%。这只是理论行程占比，不是两种泵的实测误差比较，也不能据此直接断定某一型号更准确。</div>
        <p>小剂量只使用较短行程时，换向间隙、阀门动作和液滴残留等影响可能占更大比例；较大容量虽然可以减少吸液次数，也需要核对最小关键剂量。一次吸液后分多份排出，还应为预充、排气及方法需要的预留液量留出容量，不能简单用标称容量除以单份体积来承诺可用份数。</p>
        <p id="micro-plunger-pump-selection-section-8">柱塞泵具有有限行程，吸液、换路和补液会占用时间。需要持续输送、快速清洗或循环时，应同时评估相应的输送泵；需要定量分配时，则要把吸液、阀切换、等待、排液和补液一起计入完整周期。</p>
        <h3 className={styles.sectionSubtitle}>以每份 20 μL、连续分配 8 份为例，怎样初选容量？</h3>
        <p>下面是假设任务的计算演示，不是产品实测。假设每轮需要连续分配 8 份、每份 20 μL，有效交付总量为 160 μL；再假设每次充液后有 20 μL 作为该方法的预留液量，不参与有效分配。这个预留量只用于说明计算方式，实际值由预充、排气和方法验证确定。</p>
        <ArticleTable headers={["初选步骤", "本算例怎样计算或核对", "得到什么判断"]} rows={[
          ["计算可分配容量", "100 μL 配置：100 − 20 = 80 μL；500 μL 配置：500 − 20 = 480 μL", "100 μL 配置每次充液理论可分 4 份；500 μL 配置可覆盖本轮 8 份"],
          ["核对完整节拍", "100 μL 配置需至少 2 次充液；500 μL 配置理论上 1 次即可覆盖本轮", "把所有吸液、换阀、排液和等待时间相加，判断是否允许中途补液"],
          ["验证关键工作点", "100 μL 与 500 μL 配置分别在实际 20 μL 工作点测试", "比较平均偏差、重复性和首中末份，不能用行程占比判定优劣"],
          ["形成候选配置", "核对实际试剂、清洗液、接口、安装空间与驱动要求", "容量合适后仍需确认材料与装机条件，再决定对应型号和配置"],
        ]} />
        <p>因此，同一个任务可以同时保留 100 μL 与 500 μL 两类候选：前者需要核对补液占用的时间，后者需要核对较短计量行程的实液表现。能否达到要求，应由同一液路、同一工作剂量下的测试决定。</p>
        <div className={styles.linkList}><p>具体容量比较可继续阅读<Link href="/resources/technical-articles/clinical-chemistry-piston-pump-100-250-500-ul-selection/">《生化分析仪加样，100、250、500 μL 柱塞泵怎么选？》</Link>。</p></div>
      </section>

      <section className={styles.contentBlock}>
        <h2 id="micro-plunger-pump-selection-section-4" data-toc-label="性能指标">微型柱塞泵的精度、重复性和分辨率怎样区分？</h2>
        <p>“精度”需要拆成可测量的指标。平均交付液量偏离目标多少，与同一动作重复执行时结果分散多少，是两个不同的问题；电机能够接收多小的位移指令，又是第三个问题。三者应在相同工作液量和测试条件下分别核对。</p>
        <ArticleTable headers={["指标", "说明什么", "怎样用于选型"]} rows={[
          ["准确性", "实际交付体积与目标体积的接近程度", "检查平均偏差、误差定义和对应测试液量"],
          ["重复性", "相同条件下多次加液结果的一致程度", "按约定方法查看标准差或变异系数，并记录重复次数"],
          ["分辨率", "控制指令对应的理论位移或体积增量", "结合容量、有效行程和驱动方式计算，不能代替实液测试"],
        ]} />
        <p>当满行程被等分控制时，标称容量除以对应指令数可以估算理论体积增量，但细分步数增加不会自动消除背隙、密封摩擦或液路滞后。满行程测试结果也不能直接外推到任意小剂量；如果仪器最关注低液量，应要求对应工作点的测试依据。</p>
        <div className={styles.linkList}><p>指标定义与测试条件见<Link href="/resources/technical-articles/piston-pump-accuracy-repeatability-resolution/">柱塞泵准确性、重复性与分辨率专题</Link>；换向影响可参考<Link href="/resources/technical-articles/precision-piston-pump-backlash-compensation/">柱塞泵背隙补偿方法</Link>。</p></div>
      </section>

      <section className={styles.contentBlock}>
        <h2 id="fluid-path-matching" data-toc-label="液路匹配">试剂、背压和管路怎样影响柱塞泵加液？</h2>
        <p>同样的柱塞行程，在不同液路中未必得到相同的加液结果。例如，黏稠试剂通过较细或较长的入口管路时，充液速度可能跟不上运动指令；气泡会先被压缩，软管也可能随压力变化储存和释放一部分体积。这些变化会表现为吸液不足、出液延迟或停机后滴液。</p>
        <ArticleTable headers={["液路条件", "可能怎样影响结果", "核对与验证重点"]} rows={[
          ["黏度与温度", "充液、流动和压力平衡速度改变", "用实际试剂核对吸排速度、等待时间和温度范围"],
          ["气泡与入口密封", "位移先压缩气体，或吸入空气后中断液柱", "检查液位、接头和吸液条件，完成预充与排气"],
          ["背压与管路弹性", "部分位移用于管路变形，出口响应和滴液状态改变", "保留实际阀、过滤器、管长、管径和出液针进行测量"],
          ["试剂与清洗液", "接液件可能发生溶胀、磨损、析出或结晶", "同时核对泵头、柱塞、密封、阀、接头与管路材料"],
        ]} />
        <p>材料评估需要包含浓度、温度、接触时间、清洗与停机保存方式。只看到泵头材料名称，不能判定整条液路都兼容；同一种试剂在短时试验与长期循环中的影响也可能不同。压力同样要区分正常背压、吸液负载和瞬时峰值，按所选配置的允许范围检查。</p>
        <div className={styles.linkList}><p>进一步核对<Link href="/resources/technical-articles/piston-pump-head-material-selection/">柱塞泵泵头材料选择</Link>、<Link href="/resources/technical-articles/piston-pump-air-bubbles-dispensing-error/">气泡与加液偏差</Link>，以及<Link href="/resources/technical-articles/piston-pump-viscous-liquid-aspiration-speed/">黏稠试剂的吸液速度与等待时间</Link>。</p></div>
      </section>

      <section className={styles.contentBlock}>
        <h2 id="micro-plunger-pump-selection-section-6" data-toc-label="系列选择">EA、SM、TM 微型柱塞泵怎样按任务选择？</h2>
        <p>恒永达 EA、SM、TM 系列分别提供不同容量和结构选择。初选时先用实际剂量与节拍筛选，再核对安装空间、接口、接液材料和控制配置；不要仅凭“精密”“微型”或“超微型”的名称排列性能高低。</p>
        <ArticleTable headers={["系列", "适合优先评估的任务", "选型时重点核对"]} rows={[
          ["EA 精密柱塞泵", "需要在多个容量配置中选择的试剂定量与分配任务", "所选容量下的工作行程、材料、阀路和安装尺寸"],
          ["SM 微型柱塞泵", "需要兼顾微量加液与紧凑安装的仪器液路", "关键小剂量的实液表现、接口、驱动和安装空间"],
          ["TM 超微型柱塞泵", "空间受限的仪器模块与微量定量任务", "对应型号的外形、容量、接口和配套控制要求"],
        ]} />
        <h3 className={styles.sectionSubtitle}>三个具体型号的容量、接口和安装连接怎样比较？</h3>
        <p>以下列出当前中文产品页中的三个 PMMA 泵头配置，作为初选入口；不代表整个系列的容量范围，也不用于比较不同系列的准确性。安装连接中的孔距单位为 mm，实际孔位、螺孔深度和外形尺寸需核对对应型号与支架版本。</p>
        <ArticleTable headers={["候选型号", "标称容量", "泵头与柱塞／密封", "液路接口", "安装连接"]} rows={selectionExamples} />
        <p>表中 EA、SM 配置的密封材料随对应规格列出；TM 此处仅列已确认的泵头与柱塞材料，其密封材料应另行核对。裸泵还需要匹配步进驱动器；集成阀、通信接口与位置反馈均按实际配置确认，不能由型号名称推定已经包含。</p>
        <h3 id="piston-pump-dimension-drawing" className={styles.sectionSubtitle}>柱塞泵尺寸图需要核对哪些安装空间？</h3>
        <p>下面以 EA-500 产品详情页中的二维图纸为例。核对外形长、宽、高之外，还要检查安装孔距、孔型与紧固方式、液路接口朝向，以及接头装配和线束引出的空间。机架即使容得下泵体，也可能没有足够位置锁紧接头、安排软管弯曲或拆换部件。图中尺寸对应所示配置，其他容量、支架或系列应使用各自型号的图纸。</p>
        <figure className={styles.figure}>
          <Image src="/images/resources/technical-articles/piston-pump/ea-500-product-dimension-drawing.webp"
            alt="EA-500 柱塞泵产品尺寸图，包含三视图、外形尺寸和安装孔位尺寸，图纸标识为 EA-0500UL"
            width={2200} height={1556} sizes="(max-width: 760px) 100vw, 900px" className={styles.photo} />
          <figcaption>EA-500 产品页现有尺寸图，图纸标识 EA-0500UL，版本 001；尺寸单位为 mm。<a href="/images/resources/technical-articles/piston-pump/ea-500-product-dimension-drawing.webp" target="_blank" rel="noopener noreferrer">查看大图</a> · <a href="/assets/products/ea/2d-drawings/EA-0500UL.pdf" target="_blank" rel="noopener noreferrer">查看原 PDF 图纸</a></figcaption>
        </figure>
        <p>例如，可以从 EA-500-PMMA、SM-100-PMMA 和 TM-100-PMMA 的具体页面核对结构与配置。型号中的容量有助于定位候选，但不能据此比较不同液体下的准确性，也不能把一个系列的材料、压力、寿命或反馈功能套给另一个系列。</p>
        <div className={styles.linkList}><p>查看<Link href="/products/pumps/piston-pump/ea-500-pmma/">EA-500-PMMA</Link>、<Link href="/products/pumps/piston-pump/sm-100-pmma/">SM-100-PMMA</Link>、<Link href="/products/pumps/piston-pump/tm-100-pmma/">TM-100-PMMA</Link>，或进入<Link href="/products/pumps/piston-pump/">柱塞泵产品选型</Link>比较其他配置。</p></div>
      </section>

      <section className={styles.contentBlock}>
        <h2 id="micro-plunger-pump-selection-section-7" data-toc-label="装机验证">如何验证微型柱塞泵在仪器中的加液性能？</h2>
        <p>验证对象应是泵、阀、管路和出液端组成的完整液路。先固定液体、吸排速度和动作时序，再分别测量最小、常用和最大工作剂量；若实际仪器有液位、温度或背压变化，还应覆盖会影响结果的边界工况。</p>
        <ol className={styles.technicalRuleList}>
          <li><strong>明确判定指标：</strong>为每个关键剂量分别约定平均偏差、重复性、测试次数和判定方法。</li>
          <li><strong>建立一致的初始状态：</strong>检查入口密封，完成预充与排气，记录试剂液位、温度、管路和出液针状态。</li>
          <li><strong>测量实际交付液量：</strong>采用适合该剂量与液体的测量方法。使用称重法时，应考虑密度换算、蒸发和环境条件。</li>
          <li><strong>验证完整动作序列：</strong>分别观察启动后的首份、稳定运行中的分配，以及一次吸液后分多份排液的首、中、末份，并测量补液后的恢复情况。</li>
          <li><strong>复核长期运行：</strong>在具有代表性的清洗、换液和运行循环后复测，检查泄漏、残留及加液偏差是否变化。</li>
        </ol>
        <h3 className={styles.sectionSubtitle}>怎样记录工作剂量的偏差与重复性？</h3>
        <p>每组记录先写明型号与配置、液体与温度、背压或压力测点、阀管与出液针、吸排速度、换阀及等待时间、重复次数和测量方法。各阶段使用相同的目标液量，并保留每一次的原始结果；如采用称重法，还要记录所用密度与换算条件。</p>
        <ArticleTable headers={["测试阶段", "目标液量／μL", "逐次实测液量／μL", "平均偏差／%", "CV／%"]} rows={[
          ["启动后的首份", "按任务填写", "保留多次独立启动的首份结果", "测量后计算", "测量后计算"],
          ["稳定运行中的分配", "按任务填写", "V1、V2…Vn", "测量后计算", "测量后计算"],
          ["一次充液后的末份", "按任务填写", "保留多轮的末份结果", "测量后计算", "测量后计算"],
          ["重新补液后的首份", "按任务填写", "保留多次补液后的首份结果", "测量后计算", "测量后计算"],
        ]} />
        <p>上表是记录模板，不是产品测试结果。平均偏差按“（平均交付液量 − 目标液量）÷ 目标液量 × 100%”计算，并保留正负号；变异系数 CV 按“标准差 ÷ 平均交付液量 × 100%”计算。测试次数、标准差计算方法和合格界限应在测试前约定，不把不同剂量或不同阶段的结果混成一组。</p>
        <p id="micro-plunger-pump-selection-section-9">每次改变一个主要变量，并保留调整前后的原始数据。出现偏差时，先区分平均液量偏移与重复性变差，再结合气泡、阀门时序、管路和机械状态定位原因。规格书用于筛选候选，装机测试用于判断这套液路是否满足实际任务。</p>
        <div className={styles.linkList}><p>如果加液量随运行时间逐渐偏移，可继续检查<Link href="/resources/technical-articles/piston-pump-dispensing-drift-diagnosis/">柱塞泵加液漂移的原因</Link>；如果提速后出现失步、振动或不稳定，可核对<Link href="/resources/technical-articles/piston-pump-acceleration-deceleration-curves/">柱塞泵驱动的加减速曲线</Link>。</p></div>
        <p id="micro-plunger-pump-selection-section-10">选型资料至少应包含工作剂量范围、一次吸液后的分配序列、节拍、试剂与清洗液、压力条件、管路、接口和安装尺寸。把这些条件与对应型号的规格书、图纸和控制资料逐项核对，才能形成可以进入样机验证的配置。</p>
      </section>
    </div>
  );
}
