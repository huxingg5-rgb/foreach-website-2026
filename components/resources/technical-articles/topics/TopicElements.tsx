import Image from "next/image";
import Link from "next/link";
import { cache, Fragment, type ReactNode } from "react";
import { datasheetEnItems } from "@/data/resources/datasheets.en";
import { getTopicCopy, type TopicLocale } from "@/data/resources/technical-articles/topics/topic-copy";
import { pumpCycleLabels } from "@/data/resources/technical-articles/topics/pump-cycle-labels";
import { getGermanTechnicalArticlesPageData } from "@/services/resources/technical-articles/getGermanTechnicalArticlesPageData";
import { getItalianTechnicalArticlesPageData } from "@/services/resources/technical-articles/getItalianTechnicalArticlesPageData";
import { getHindiTechnicalArticlesPageData } from "@/services/resources/technical-articles/getHindiTechnicalArticlesPageData";
import { datasheetZhItems } from "@/data/resources/datasheets.zh";
import { diaphragmPumpReferenceModels, getDiaphragmPumpCardPhoto } from "@/data/products/detail/diaphragm-pump-reference-models";
import { getDiaphragmPumpPath } from "@/data/products/detail/diaphragm-pump-routes";
import { getVideoGuideDetail } from "@/data/resources/installation-guide/video-guide-details.en";
import { getTechnicalArticlesPageData } from "@/services/resources/technical-articles/getTechnicalArticlesPageData";
import { TopicArticleLink } from "./TopicNavigation";
import { PumpCycle, VideoGroup, type TopicClip } from "./TopicTools";
import editorial from "../articles/RplSelectionArticle.module.css";
import styles from "./DiaphragmTopic.module.css";

export { TubeCase, TestChecklist } from "./TopicTools";

// Translations can move the emphasis and link within a sentence. URLs stay in the template.
export function rich(text: string, link?: (label: string) => ReactNode) {
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(/<(strong|i|a)>(.*?)<\/\1>/g)) {
    const [token, tag, label] = match;
    const start = match.index!;
    parts.push(text.slice(cursor, start));
    const content = tag === "a" ? link?.(label) ?? label
      : tag === "i" ? <i>{label}</i> : <strong>{label}</strong>;
    parts.push(<Fragment key={start}>{content}</Fragment>);
    cursor = start + token.length;
  }
  return [...parts, text.slice(cursor)];
}

type LocalProps = { locale: TopicLocale };
const prefix = (locale: TopicLocale) => locale === "zh-CN" ? "" : "/" + locale;

const videoGroups = {
  "pressure-motor-videos": {
    group: 0,
    guides: [
      { id: "youtube-30h-series-pressure", item: 0 },
      { id: "youtube-60-series-pressure", item: 1 },
      { id: "youtube-brushed-vs-brushless-lifespan", item: 2 },
    ],
  },
  videos: {
    group: 1,
    guides: [
      { id: "youtube-dpl30-vs-dpl30h", article: "100-kpa-vs-600-kpa-diaphragm-pump-selection", item: 3 },
      { id: "youtube-dpl60-brushless-flow-rate-test", article: "dpl60-liquid-diaphragm-pump-selection-guide", item: 4 },
    ],
  },
  "installation-videos": {
    group: 2,
    guides: [
      { id: "youtube-diaphragm-installation", item: 5 },
      { id: "youtube-diaphragm-pump-hose-barb-protection", article: "common-hose-barb-fittings", item: 6 },
    ],
  },
  "control-videos": {
    group: 3,
    guides: [
      { id: "youtube-two-wire-brushless-diaphragm-pump", article: "brushless-diaphragm-pump-2-wire-vs-5-wire", item: 7 },
      { id: "youtube-five-wire-brushless-control-wires", article: "brushless-diaphragm-pump-2-wire-vs-5-wire", item: 8 },
    ],
  },
};

export function topicClip(locale: TopicLocale, options: { id: string; seconds?: number } & (
  { article?: string; item: number } | { title: string; label: string }
)): TopicClip {
  const { id } = options;
  const { ui, video } = getTopicCopy(locale);
  const title = "title" in options ? options.title : video.items[options.item];
  const label = "label" in options ? options.label : video.labels[options.item];
  // Some translated catalogue entries have no watch page in that language.
  const guide = getVideoGuideDetail(locale, id) ?? getVideoGuideDetail("en", id);
  if (!guide) throw new Error("Missing topic video: " + id);
  const article = "article" in options && options.article ? articleTarget(locale, options.article) : null;
  const suffix = article?.suffix ?? (guide.locale !== locale && locale !== "zh-CN" ? ` (${ui.english})` : "");
  const url = new URL(guide.embedUrl);
  url.searchParams.set("hl", locale === "zh-CN" ? "zh-Hans" : locale);
  url.searchParams.set("autoplay", "1");
  url.searchParams.set("cc_load_policy", "1");
  url.searchParams.set("cc_lang_pref", locale === "zh-CN" ? "zh" : locale);
  const youtubeId = url.pathname.split("/").pop();
  if (!youtubeId) throw new Error(`Missing YouTube ID: ${id}`);
  const duration = guide.duration.match(/^PT(?:(\d+)M)?(\d+)S$/);
  if (!duration) throw new Error(`Missing duration: ${id}`);
  return {
    title, youtubeId, src: url.href,
    detail: article?.href ?? guide.detailHref,
    label: label + suffix,
    seconds: Number(duration[1] ?? 0) * 60 + Number(duration[2]),
  };
}

export function ResourceList({ id, title, children }: {
  id?: string; title: string; children: ReactNode;
}) {
  return (
    <details id={id} className={styles.readings} open>
      <summary>{title}</summary>
      {children}
    </details>
  );
}

export function RelatedVideos({ locale, id = "videos" }: LocalProps & { id?: keyof typeof videoGroups }) {
  const { group, guides: ids } = videoGroups[id];
  const { titles, play, close, watch } = getTopicCopy(locale).video;
  return (
    <ResourceList id={id} title={titles[group]}>
      <VideoGroup id={id} clips={ids.map(clip => topicClip(locale, clip))} text={{ play, close, watch }} />
    </ResourceList>
  );
}

const pumps = [
  { name: "DPL30", photo: "dpl30-brushed", path: "dpl30-liquid-diaphragm-pump",
    flow: "300 mL/min", pressure: "100 kPa" },
  { name: "DPL60", photo: "dpl60-brushless", path: "dpl60-liquid-diaphragm-pump",
    flow: "600 mL/min", pressure: "100 kPa" },
  { name: "DPL30H", photo: "dpl30h-brushed", path: "dpl30h-liquid-diaphragm-pump",
    flow: "300 mL/min", pressure: "600 kPa" },
  { name: "DPGL800-BS", photo: "dpgl800-brushless", path: "dpgl800-bs",
    flow: "6 L/min", pressure: "＜−90 kPa" },
] as const;

function pumpHref(locale: TopicLocale, slug: string) {
  return prefix(locale) + getDiaphragmPumpPath("zh", slug);
}

export function PumpGuideBanner({ locale }: LocalProps) {
  const { index, ui } = getTopicCopy(locale);
  return (
    <figure className={styles.banner}>
      <Image
        src="/images/resources/technical-articles/topics/miniature-diaphragm-pumps-banner-2560x720-v3.webp"
        alt={ui.hero}
        width={2560}
        height={720}
        loading="eager"
        unoptimized
      />
      <figcaption className={styles.bannerTitle}>FOREACH <span>{index.short}</span></figcaption>
    </figure>
  );
}

export function PumpIntroduction({ locale }: LocalProps) {
  const { ui } = getTopicCopy(locale);
  return (
    <div className={editorial.intro}>
      <p>{ui.intro.split(/((?:300|600) mL\/min)/).map((part, i) =>
        i % 2 ? <span key={i} className={styles.unit}>{part}</span> : part
      )}</p>
      <PumpCards locale={locale} />
    </div>
  );
}

function PumpCards({ locale, withDownloads = false }: LocalProps & { withDownloads?: boolean }) {
  const { ui } = getTopicCopy(locale);
  return (
    <ul className={styles.products} aria-label={withDownloads ? ui.datasheet : ui.pump}>
      {pumps.map((pump, i) => {
        // Cards show one configuration. The comparison table and PDFs cover the series.
        const reference = diaphragmPumpReferenceModels.find(item => item.copyKey === pump.photo);
        if (!reference) throw new Error(`Missing pump model for ${pump.photo}`);
        const photo = getDiaphragmPumpCardPhoto(reference.copyKey);
        const spec = i < 2 ? ui.free + " " + pump.flow : i === 2 ? ui.rated + " " + pump.pressure : ui.dual;
        return (
          <li key={pump.name}>
            <Link className={styles.product} href={pumpHref(locale, reference.slug)} prefetch={false}>
              {photo && <Image src={photo} alt="" sizes="142px" width={320} height={320} />}
              <strong>{reference.model}</strong><span>{ui.types[Math.max(i - 1, 0)]}</span><small>{spec}</small>
            </Link>
            {withDownloads && <DatasheetDownload locale={locale} name={pump.name} />}
          </li>
        );
      })}
    </ul>
  );
}

const articleTitles = cache((locale: TopicLocale) => {
  const catalogue = locale === "de" ? getGermanTechnicalArticlesPageData()
    : locale === "it" ? getItalianTechnicalArticlesPageData()
    : locale === "hi" ? getHindiTechnicalArticlesPageData()
    : getTechnicalArticlesPageData(locale);
  return new Map(catalogue.articles.map(article => [article.slug, {
    title: article.title,
    language: "sourceLanguage" in article && article.sourceLanguage === "en" ? "en" as const : locale,
  }] as const));
});

// The compact-vacuum article and the operating-point article only have Chinese editions.
const vacuumReading = {
  en: "Balancing vacuum, flow rate, power and pump size in compact instruments",
  es: "Cómo equilibrar vacío, caudal, consumo y tamaño de la bomba en equipos compactos",
  fr: "Vide, débit, consommation et encombrement de la pompe dans un appareil compact",
  ko: "소형 장비에서 진공도, 유량, 소비 전력과 펌프 크기의 균형을 맞추는 방법",
  ru: "Как подобрать насос для компактного прибора с учётом вакуума, расхода, мощности и габаритов",
  de: "Vakuum, Förderstrom, Leistungsaufnahme und Pumpengröße bei kompakten Geräten abstimmen",
  it: "Come conciliare vuoto, portata, consumo e ingombro della pompa negli strumenti compatti",
  hi: "छोटे उपकरणों के लिए पंप चुनते समय निर्वात, प्रवाह दर, बिजली की खपत और आकार का संतुलन",
};

function articleTarget(locale: TopicLocale, slug: string) {
  const entry = articleTitles(locale).get(slug) ?? articleTitles("zh-CN").get(slug);
  if (!entry) throw new Error(`Missing topic article: ${slug}`);
  const { ui } = getTopicCopy(locale);
  const language = entry.language;
  const title = locale !== "zh-CN" && slug === "compact-vacuum-pump-sizing" ? vacuumReading[locale] : entry.title;
  const suffix = language === locale ? "" : ` (${language === "en" ? ui.english : ui.chinese})`;
  return { href: `${prefix(language)}/resources/technical-articles/${slug}/`, title, suffix };
}

export function ArticleLink({ locale, slug, anchor, children }: LocalProps & {
  slug: string; anchor?: string; children?: ReactNode;
}) {
  const link = articleTarget(locale, slug);
  return (
    <TopicArticleLink href={link.href + (anchor ? "#" + anchor : "")}>
      {children ?? link.title}{link.suffix}
    </TopicArticleLink>
  );
}

export function PrincipleFigure({ locale }: LocalProps) {
  const { ui } = getTopicCopy(locale);
  return (
    <figure id="pump-cycle" className={styles.principle}>
      <PumpCycle
        key={locale}
        labels={locale === "zh-CN" ? undefined : pumpCycleLabels[locale]}
        play={ui.play + " · " + ui.cycle}
        pause={ui.pause + " · " + ui.cycle}
      />
      <figcaption>{ui.cycle}
        <span>{ui.cycleNote}</span>
      </figcaption>
    </figure>
  );
}

const figures = {
  dpl30: {
    file: "dpl30-liquid-diaphragm-pump/dpl30-flow-pressure.jpg", width: 2080, height: 668, index: 0,
  },
  dpgl800: {
    file: "dpgl800-gas-liquid-diaphragm-pump/dpgl800-5l-vacuum-build-up-time-curve.webp", width: 2367, height: 1025, index: 1,
  },
  ivd: { file: "topics/ivd-instrument-fluid-circuit.webp", width: 3840, height: 1983, index: 2 },
};

export function TopicFigure({ name, locale }: LocalProps & { name: keyof typeof figures }) {
  const { ui } = getTopicCopy(locale);
  const { file, width, height, index } = figures[name];
  const caption = ui.figures[index];
  const base = "/images/resources/technical-articles/";
  const localized = locale !== "zh-CN";
  const ext = locale === "it" || locale === "hi" ? "svg" : "webp";
  const src = localized && name === "dpl30"
    ? base + `instrument-fluidics/what-is-a-diaphragm-pump/dpl30-flow-pressure-curve-${locale}.${ext}`
    : localized && name === "dpgl800"
      ? "/images/products/pumps/diaphragm-pumps/selection/dpgl800-5l-vacuum-build-up-time-curve-intl.svg"
      : base + file;
  return (
    <figure className={styles.diagram} id={name === "ivd" ? "ivd-fluid-circuit" : undefined}>
      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={caption + " · " + ui.zoom}>
        <Image src={src} width={width} height={height} alt={name === "ivd" ? ui.ivd : caption} unoptimized />
      </a>
      <figcaption>{caption}{name === "ivd" && (localized ? ` (${ui.chinese} · ${ui.zoom})` : "（点击放大）")}</figcaption>
    </figure>
  );
}

export function pumpDatasheet(locale: TopicLocale, name: string) {
  const series = name.split("-")[0];
  const zh = locale === "zh-CN";
  const sheet = (zh ? datasheetZhItems : datasheetEnItems).find(item => item.id === series.toLowerCase() + "-diaphragm-pump");
  if (!sheet?.downloadHref) throw new Error(`Missing datasheet: ${series}`);
  // The development PDF rewrite cannot forward Chinese filenames in the request path.
  const href = process.env.NODE_ENV === "development"
    ? `/api/pdf-preview/?path=${encodeURIComponent(sheet.downloadHref)}&format=inline`
    : encodeURI(sheet.downloadHref);
  return { href, id: sheet.id, filename: sheet.downloadHref.split("/").pop() };
}

function DatasheetDownload({ locale, name }: LocalProps & { name: string }) {
  const { ui } = getTopicCopy(locale);
  const zh = locale === "zh-CN";
  const { href, id, filename } = pumpDatasheet(locale, name);
  return (
    <a
      className={styles.download}
      href={href}
      download={filename}
      aria-label={`${ui.datasheet} · ${name} (${zh ? ui.chinese : ui.english} PDF)`}
      data-site-button
      data-analytics-resource-action="download"
      data-analytics-resource-id={id}
      data-analytics-resource-type="datasheet"
      data-analytics-resource-file-type="pdf"
      data-analytics-section="diaphragm_pump_topic"
    >
      {ui.datasheet}{!zh && locale !== "en" && " (EN)"}
    </a>
  );
}

export function PumpDatasheets({ locale }: LocalProps) {
  return <div className={styles.datasheets}><PumpCards locale={locale} withDownloads /></div>;
}

function ReadingList({ locale, title, slugs }: LocalProps & { title: string; slugs: readonly string[] }) {
  return (
    <ResourceList title={title}>
      <ol>{slugs.map(slug => <li key={slug}><ArticleLink locale={locale} slug={slug} /></li>)}</ol>
    </ResourceList>
  );
}

export function Chapter({ locale, n, id = `ch${n}`, title, readings, children }: LocalProps & {
  n: number; id?: string; title: string; readings: readonly string[]; children: ReactNode;
}) {
  return (
    <section id={id} data-topic-chapter aria-labelledby={`chapter-title-${n}`}>
      <h2 id={`chapter-title-${n}`} className={editorial.numberedHeading}>
        <span className={editorial.sectionNumber}>{String(n).padStart(2, "0")}</span> {title}
      </h2>
      {children}
      {readings.length > 0 && <ReadingList locale={locale} title={getTopicCopy(locale).ui.reading} slugs={readings} />}
    </section>
  );
}

export function Sub({ n, children }: { n: string; children: ReactNode }) {
  const id = n === "3.8" ? "models" : n === "3.9" ? "example" : "section-" + n.replace(".", "-");
  return (
    <h3 className={editorial.topicHeading} id={id}>
      <span className={editorial.sectionNumber}>{n}</span> <span>{children}</span>
    </h3>
  );
}

export function ModelTable({ locale }: LocalProps) {
  const { ui } = getTopicCopy(locale);
  return (
    <div className="tableWrap">
      <table className={styles.models}>
        <caption>{ui.table}</caption>
        <thead><tr>{ui.head.map(head => <th key={head} scope="col">{head}</th>)}</tr></thead>
        <tbody>{pumps.map((pump, i) => {
          const mixed = pump.photo === "dpgl800-brushless";
          return <tr key={pump.name}>
            <th scope="row"><Link href={pumpHref(locale, pump.path)} prefetch={false}>{pump.name}</Link></th>
            <td data-label={ui.head[1]}><span>{pump.flow}{mixed && <><br />{locale === "zh-CN" ? "（单头气体）" : ` (${ui.gas})`}</>}</span></td>
            <td data-label={ui.head[2]}><span>{mixed ? ui.vacuum : ui.rated} <br />{locale === "zh-CN" ? pump.pressure : pump.pressure.replace("＜", "< ")}</span></td>
            <td data-label={ui.head[3]}>{ui.uses[i]}</td>
          </tr>;
        })}</tbody>
      </table>
    </div>
  );
}

export function PumpTypeLinks({ locale }: LocalProps) {
  const { ui } = getTopicCopy(locale);
  return (
    <div className={styles.groups}>
      <p>{ui.groups}</p>
      <ReadingList locale={locale} title={ui.types[0]} slugs={[
        "300-vs-600-ml-min-diaphragm-pump-selection", "self-priming-miniature-liquid-diaphragm-pump-selection",
        "dpl30-liquid-diaphragm-pump-selection-guide", "dpl60-liquid-diaphragm-pump-selection-guide",
      ]} />
      <ReadingList locale={locale} title={ui.types[1]} slugs={[
        "100-kpa-vs-600-kpa-diaphragm-pump-selection", "high-backpressure-fluid-path-pressure-budget",
        "dpl30h-high-pressure-liquid-diaphragm-pump-selection-guide",
      ]} />
      <ReadingList locale={locale} title={ui.types[2]} slugs={[
        "ivd-waste-aspiration-liquid-pump-vs-vacuum-pump", "vacuum-pump-down-time-calculator",
        "dpgl800-gas-liquid-diaphragm-pump-selection-guide",
      ]} />
    </div>
  );
}

export function FlowEquation({ locale }: LocalProps) {
  return (
    <div className={styles.equation}>
      <span role="math" aria-label={getTopicCopy(locale).ui.formula}>
        <i>Q</i> = <span className={styles.fraction}><span>60<i>V</i></span><i>t</i></span>
      </span>
      <span>{locale === "zh-CN" ? "（1）" : "(1)"}</span>
    </div>
  );
}

export function BranchExample({ locale }: LocalProps) {
  const { ui } = getTopicCopy(locale);
  return (
    <figure className={styles.branches} aria-label={ui.branch}>
      <div>{ui.goal}</div>
      {[1, 2, 2, 3].map((volume, i) =>
        <span key={i}>
          <span><i style={{ height: volume * 25 + "%" }} /></span>
          <strong>{volume} mL</strong><small>{ui.line.replace("{n}", String(i + 1))}</small>
        </span>,
      )}
    </figure>
  );
}
