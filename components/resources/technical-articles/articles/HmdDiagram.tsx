import { Fragment } from "react";
import Image from "next/image";
import type { EngineeringArticleBlock } from "@/data/resources/technical-articles/diaphragm-pump-engineering-article.types";
import { hmdCopy, type HmdCopy, type HmdLocale } from "./HmdDiagram.copy";
import styles from "./HmdDiagram.module.css";

type Kind = NonNullable<Extract<EngineeringArticleBlock, { type: "figure" }>["hmdDiagram"]>;
const base = "/images/resources/technical-articles/oem-syringe-pump-communication-interfaces";

type DiagramProps = { copy: HmdCopy; locale: HmdLocale };

// The original 2700 × 2994 overview includes wiring in each equipment row.
// Keep the photos and thin lines intact, omitting the baked-in captions.
const equipment = [
  { protocol: "RS-232", top: 190, height: 565 },
  { protocol: "RS-485", top: 1120, height: 660 },
  { protocol: "CAN", top: 2150, height: 660 },
];

function Connections({ copy }: DiagramProps) {
  const labels = [
    [copy.controller, copy.hmd3],
    [copy.controller, ...copy.pumps],
    [copy.controller, copy.hmd6, copy.canModule],
  ];
  return <div className={styles.connections}>
    {equipment.map(({ protocol, top, height }, index) => (
      <div key={protocol}>
        <div className={styles.connectionTitle}>
          <b>{protocol}</b><strong>{copy.connections[index]}</strong>
        </div>
        <div className={styles.equipment} style={{ aspectRatio: `2700 / ${height}` }}>
          <Image src={base + "/foreach-hmd3-hmd6-rs232-rs485-can-zh-CN.webp"} width={2700} height={2994}
            style={{ top: `-${100 * top / height}%` }}
            alt={`${protocol} · ${labels[index].join(" — ")}`} />
        </div>
        <div className={styles.deviceLabels}>
          {labels[index].map(label => <span key={label}>{label}</span>)}
        </div>
      </div>
    ))}
  </div>;
}

// TD-SDRV-0032 v002 pp. 3, 5–6. Photos and the CAN capture are original embedded assets.
// UM-SDRV3-004 v004 pp. 10, 17, 21–22, 32, 48–49. DT switch settings differ from the wire addresses.
function Cascade({ copy }: DiagramProps) {
  return <>
    <div className={styles.chain}>
      <strong>{copy.controller}</strong><span>RS-232</span>
      <strong>{copy.pumps[0]}</strong><span>RS-485</span><strong>{copy.pumps[1]}</strong>
    </div>
    <div className={styles.address}>
      <div className={styles.board}>
        <Image src={base + "/hmd-address-switch.jpg"} width={497} height={553}
          alt={copy.switchAlt} />
      </div>
      <div>
        <div className={styles.dialTitle}>{copy.switchTitle}</div>
        <div className={styles.map}>
          {copy.switchHeader.map(label => <span key={label}>{label}</span>)}
          <b>{copy.pump.A}</b><code>0</code><code>1</code><code>31</code>
          <b>{copy.pump.B}</b><code>1</code><code>2</code><code>32</code>
        </div>
        <span className={styles.hint}>{copy.switchHint}</span>
      </div>
    </div>
  </>;
}

function Bytes({ title, fields }: { title: string; fields: [string, string, boolean?][] }) {
  return <div>
    <div className={styles.direction}>{title}</div>
    <div className={styles.bytes}>
      {fields.map(([bytes, meaning, highlight]) => (
        <div key={meaning} className={highlight ? styles.keyByte : undefined}>
          <code>{bytes}</code>
          <span>{meaning}</span>
        </div>
      ))}
    </div>
  </div>;
}

function DtQuery({ copy }: DiagramProps) {
  const [start, address, query, run, cr] = copy.requestBytes;
  const [prefix, replyStart, host, busy, end, replyCr, lf] = copy.replyBytes;
  return <div className={styles.packet}>
    <Bytes title={copy.question} fields={[
      ["2F", start], ["31", address, true], ["51", query, true], ["52", run], ["0D", cr],
    ]} />
    <Bytes title={copy.answer} fields={[
      ["FF", prefix], ["2F", replyStart], ["30", host], ["40", busy, true],
      ["03", end], ["0D", replyCr], ["0A", lf],
    ]} />
  </div>;
}

// Six consecutive rows of the ZCANPRO capture, in seconds, as recorded.
const timestamps = ["332.771500", "332.871500", "332.971500", "333.071500", "333.171500", "333.271500"];

function CanTrace({ copy, locale }: DiagramProps) {
  return <div className={styles.trace}>
    {locale === "zh-CN" ? (
      <div className={styles.traceCrop}>
        <Image src={base + "/hmd-can-startup-frames.png"} width={1562} height={744} alt={copy.traceAlt} />
      </div>
    ) : (
      <table className={styles.frames} aria-label={copy.traceAlt}>
        <thead><tr>
          <th scope="col">#</th><th scope="col">{copy.timestamp} (s)</th>
          <th scope="col">{copy.channel}</th><th scope="col">CAN ID</th>
        </tr></thead>
        <tbody>
          {timestamps.map((time, i) => <tr key={time}>
            <td>{3328 + i}</td><td>{time}</td><td>0</td><td>0x482</td>
          </tr>)}
        </tbody>
      </table>
    )}
    <div className={styles.interval}>
      <span>{copy.interval}</span>
      <strong>100 ms</strong>
      <code>332.871500 s</code>
      <code>− 332.771500 s</code>
      <code>0.100000 s</code>
    </div>
  </div>;
}

// The two unmodified image strips from PS-SDRV-007 v003 p. 7 each contain I, O, B
// from left to right. Each cell shows one drawing including its S label.
const valves = [
  { key: "w", model: "HMD3-1EIFWU28", width: 883, height: 308,
    paths: { B: "1 ↔ 2", I: "1 ↔ S", O: "2 ↔ S" } },
  { key: "t", model: "HMD3-1EIFTU28", width: 818, height: 271,
    paths: { B: "2 ↔ S", I: "1 ↔ S", O: "3 ↔ S" } },
] as const;
const commands = ["B", "I", "O"] as const;

function ValvePaths({ copy }: DiagramProps) {
  return <table className={styles.compare} aria-label={copy.valves}>
    <thead>
      <tr>
        <th scope="col">{copy.command}</th>
        {valves.map(valve => <th key={valve.key} scope="col">
          <b>{valve.model}</b>
          <span>{copy[valve.key]}</span>
        </th>)}
      </tr>
    </thead>
    <tbody>
      {commands.map(command => <tr key={command} data-command={command}>
        <th scope="row">{command}</th>
        {valves.map(valve => <td key={valve.key}>
          <div className={styles.route}>
            <div className={styles.valveCrop} data-valve={valve.key}>
              <Image src={base + "/hmd3-valve-" + valve.key + "-paths.png"} alt="" width={valve.width} height={valve.height} />
            </div>
            <strong>{valve.paths[command]}</strong>
          </div>
        </td>)}
      </tr>)}
    </tbody>
  </table>;
}

// Illustrative relative timing only; no measured durations. UM-SDRV3-004 v004 p. 44.
function Timing({ copy }: DiagramProps) {
  return <div className={styles.timing}>
    <span /><div className={styles.axis}>{copy.trigger}<span>{copy.time} →</span></div>
    {(["A", "B"] as const).map(pump => <Fragment key={pump}>
      <b>{copy.pump[pump]}</b>
      <div className={styles.track} data-pump={pump}>
        {copy.phases.map(phase => <span key={phase}>{phase}</span>)}
      </div>
    </Fragment>)}
  </div>;
}

const diagrams = { connections: Connections, cascade: Cascade, dt: DtQuery, can: CanTrace, valves: ValvePaths, timing: Timing };

export default function HmdDiagram({ kind, locale = "zh-CN" }: { kind: Kind; locale?: HmdLocale }) {
  const Diagram = diagrams[kind];
  return <div className={styles.diagram} lang={locale} data-localized={locale !== "zh-CN" || undefined}>
    <Diagram copy={hmdCopy[locale]} locale={locale} />
  </div>;
}
