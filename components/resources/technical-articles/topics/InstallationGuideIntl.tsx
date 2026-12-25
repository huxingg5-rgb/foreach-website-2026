import Image from "next/image";
import { dpl30hInstallationIntlSlug } from "@/data/resources/technical-articles/technical-article-availability";
import { getTopicPath } from "@/data/resources/technical-articles/topics/diaphragm-pump";
import { installationHeadings } from "@/data/resources/technical-articles/topics/installation-headings";
import { installationCopy, type InstallationLocale } from "@/data/resources/technical-articles/topics/installation";
import { getTopicCopy } from "@/data/resources/technical-articles/topics/topic-copy";
import { BrushedPumpFigure, Dpl30RearMounting } from "./Dpl30Installation";
import { ArticleLink, Chapter, PumpDatasheets, ResourceList, topicClip } from "./TopicElements";
import { VideoGroup, type TopicClip } from "./TopicTools";
import topic from "./DiaphragmTopic.module.css";
import styles from "./InstallationGuideIntl.module.css";

type Props = { locale: InstallationLocale };
const assets = "/images/resources/technical-articles/topics/installation/";
const readings = [
  "300-ml-min-micro-liquid-diaphragm-pump-epdm-ptfe-ffkm",
  "barbed-fitting-expansion-ratio",
  dpl30hInstallationIntlSlug,
  "miniature-diaphragm-pump-noise-vibration-reduction",
  "brushless-diaphragm-pump-2-wire-vs-5-wire",
  null, null,
  "self-priming-miniature-liquid-diaphragm-pump-selection",
  "ivd-waste-aspiration-liquid-pump-vs-vacuum-pump",
  "dpgl800-gas-liquid-diaphragm-pump-selection-guide",
  "vacuum-pump-down-time-calculator",
  "diaphragm-pump-flow-pressure-curve-guide",
  "diaphragm-pump-multiple-wash-nozzles-flow-balance",
  "diaphragm-pump-flow-meter-totalizer-error",
];

const checks = [
  "#ch3",
  "300-ml-min-micro-liquid-diaphragm-pump-motor-runs-no-flow",
  "diaphragm-pump-flow-drop-reservoir-venting",
  "tube-inner-diameter-affects-diaphragm-pump-flow",
  "suction-vs-discharge-resistance-diaphragm-pump",
  readings[12]!,
  readings[2]!,
  readings[9]!,
  "miniature-diaphragm-pump-backflow-check-valve",
  readings[3]!,
];

const videos = [
  "youtube-diaphragm-installation", "youtube-diaphragm-pump-hose-barb-protection",
  "dpl30h-hard-tube-installation", "youtube-five-wire-brushless-control-wires",
  "youtube-dpgl800-vacuum-test", "youtube-dpl60-brushless-flow-rate-test",
];

export function InstallationIntro({ locale }: Props) {
  return installationCopy[locale].intro.map((paragraph, n) => (
    <p key={n}>{paragraph.split(/(\[[1-6]\].*?\[\/[1-6]\])/g).map((part, i) => {
      const match = /^\[([1-6])\](.*?)\[\/\1\]$/.exec(part);
      return match ? <a key={i} href={"#ch" + match[1]}>{match[2]}</a> : part;
    })}</p>
  ));
}

function ReadingGroup({ locale, group, start, count }: Props & { group: number; start: number; count: number }) {
  const copy = installationCopy[locale];
  return (
    <ResourceList title={copy.groups[group]}>
      <ol>
        {copy.readings.slice(start, start + count).map(([title, summary], i) => {
          const slug = readings[start + i];
          return (
            <li key={title}>
              {slug ? <ArticleLink locale={locale} slug={slug}>{title}</ArticleLink> :
                <span className={styles.inlineTitle}>{title}</span>}
              <span className={styles.summary}>{summary}</span>
            </li>
          );
        })}
      </ol>
    </ResourceList>
  );
}

function VideoList({ locale, id, group, items }: Props & { id: string; group: number; items: number[] }) {
  const copy = installationCopy[locale];
  const { play, close, watch } = getTopicCopy(locale).video;
  const clips = items.map((i): TopicClip => {
    const title = copy.videos[i];
    // The short demonstration has no separate watch page in these languages.
    if (i === 2) return { title, src: "/videos/technical-articles/topics/dpl30h-outlet.mp4", seconds: 15, label: "" };
    return topicClip(locale, { id: videos[i], title, label: copy.watch });
  });
  return (
    <ResourceList id={id} title={copy.groups[group]}>
      <VideoGroup id={id} clips={clips} text={{ play, close, watch }} />
    </ResourceList>
  );
}

function Diagram({ locale, index }: Props & { index: 1 | 2 | 4 | 5 }) {
  const { figures, legend } = installationCopy[locale];
  const [caption, alt] = figures[index];
  const [src, width, height] = ({
    1: [assets + "flow.webp", 1600, 460],
    2: [assets + "dpl60-wire-functions.webp", 1800, 1233],
    4: [assets + "dpl30-priming-bench.webp", 1800, 1071],
    5: ["/images/resources/technical-articles/diaphragm-pump-flow-pressure-curve-guide/installed-flow-test-loop-en.webp", 1774, 887],
  } as const)[index];
  return (
    <figure className={topic.diagram + " " + styles.figure}>
      <div className={styles.illustration} style={{ maxWidth: 320 * width / height }}>
        <Image src={src} width={width} height={height} alt={alt} unoptimized />
        {index !== 5 && (
          <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} textAnchor="middle" fontWeight="600" fontSize="46" fill="#142e51">
            {index === 1 && <>
              <g fill="white"><rect x="620" y="60" width="250" height="85" /><rect x="1230" y="60" width="300" height="85" /><rect y="392" width="1600" height="68" /></g>
              <text x="748" y="120">OUT</text><text x="1386" y="120">IN</text>
              <text x="800" y="440" fontSize="38">DPL30H-BS</text>
            </>}
            {index === 2 && <>
              <rect width="1800" height="103" fill="#9ca3ab" />
              <rect x="620" y="707" width="230" height="158" rx="10" fill="#e6ebef" />
              <rect x="1435" y="705" width="295" height="225" rx="10" fill="#e6ebef" />
              <text x="735" y="770">2</text><text x="735" y="831">DC</text>
              <text x="1582" y="765">5</text><text x="1582" y="825" fontSize="36">PWM, DIR IN</text><text x="1582" y="887" fontSize="36">FG OUT</text>
            </>}
            {index === 4 && [[1193,402,170],[665,400,170],[577,646,212],[1517,587,252],[1193,623,166]].map(([x,y,w], i) => (
              <g key={i}><rect x={x-w/2} y={y-42} width={w} height="82" rx="8" fill="white" /><text x={x} y={y+18} fontSize="60">{i+1}</text></g>
            ))}
          </svg>
        )}
      </div>
      <figcaption>{caption}{index === 4 && <span className={styles.legend}>{legend.map((label, i) => <span key={label}>{i+1}. {label}</span>)}</span>}</figcaption>
    </figure>
  );
}

export function InstallationChapters({ locale }: Props) {
  const { h2 } = installationHeadings[locale];
  const { body, figures, original, polarity, table, faults, more } = installationCopy[locale];
  return (
    <>
      <Chapter locale={locale} n={1} title={h2[0]} readings={[]}>
        <p>{body[0]}</p>
        <figure className={topic.datasheetFigure}>
          <PumpDatasheets locale={locale} />
          <figcaption>{figures[0][0]}</figcaption>
        </figure>
        <ReadingGroup locale={locale} group={0} start={0} count={2} />
      </Chapter>
      <Chapter locale={locale} n={2} title={h2[1]} readings={[]}>
        <Dpl30RearMounting locale={locale} />
        <p id="hard-tube" className={styles.legacy}>{body[1]}</p>
        <Diagram locale={locale} index={1} />
        <ReadingGroup locale={locale} group={1} start={2} count={2} />
        <VideoList locale={locale} id="installation-videos" group={2} items={[0,1,2]} />
      </Chapter>
      <Chapter locale={locale} n={3} title={h2[2]} readings={[]}>
        <p>{body[2]}</p>
        <Diagram locale={locale} index={2} />
        <BrushedPumpFigure id="dpl30-polarity" view="top" originalTitle={original} alt={figures[3][1]} caption={figures[3][0]}>
          <g color="#c02e20">
            <text x="675" y="51" fontSize="37">{polarity[0]} +</text>
            <path d="M606 96 635 67H785" /><circle cx="580" cy="122" r="37" />
          </g>
          <g color="#134b93">
            <text x="12" y="363" textAnchor="start" fontSize="31">{polarity[1]} −</text>
            <path d="M16 379H312" /><circle cx="349" cy="379" r="37" />
          </g>
        </BrushedPumpFigure>
        <ReadingGroup locale={locale} group={3} start={4} count={3} />
        <VideoList locale={locale} id="control-videos" group={4} items={[3]} />
      </Chapter>
      <Chapter locale={locale} n={4} title={h2[3]} readings={[]}>
        <p>{body[3]}</p>
        <Diagram locale={locale} index={4} />
        <ReadingGroup locale={locale} group={5} start={7} count={4} />
        <VideoList locale={locale} id="vacuum-video" group={6} items={[4]} />
      </Chapter>
      <Chapter locale={locale} n={5} title={h2[4]} readings={[]}>
        <p className={styles.legacy} id="ch7">{body[4]}</p>
        <Diagram locale={locale} index={5} />
        <ReadingGroup locale={locale} group={7} start={11} count={3} />
        <VideoList locale={locale} id="flow-video" group={8} items={[5]} />
      </Chapter>
      <Chapter locale={locale} n={6} title={h2[5]} readings={[]}>
        <p className={styles.legacy} id="ch8">{body[5]}</p>
        <div className={"tableWrap " + styles.faults}>
          <table>
            <caption>{table[0]}</caption>
            <thead><tr><th scope="col">{table[1]}</th><th scope="col">{table[2]}</th></tr></thead>
            <tbody>
              {faults.map(([symptom, check], i) => (
                <tr key={symptom}>
                  <th scope="row">{symptom}</th>
                  <td data-label={table[2]}>{checks[i].startsWith("#") ? <a href={checks[i]}>{check}</a> :
                    <ArticleLink locale={locale} slug={checks[i]}>{check}</ArticleLink>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{body[6]}</p>
      </Chapter>
      <section id="selection-guide" aria-labelledby="chapter-title-7">
        <p id="chapter-title-7"><strong>{more[0]}</strong></p>
        <p>{more[1]}</p>
        <p><a href={getTopicPath(locale)} target="_blank" rel="noopener">{more[2]}</a></p>
      </section>
    </>
  );
}
