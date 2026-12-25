"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import editorial from "../articles/RplSelectionArticle.module.css";
import styles from "./TopicTools.module.css";

import type { TopicCopy, TopicLocale } from "@/data/resources/technical-articles/topics/topic-copy";
import type { PumpCycleLabels } from "@/data/resources/technical-articles/topics/pump-cycle-labels";
import PumpCycleOverlay from "./PumpCycleOverlay";

type LocalProps<T> = { locale: TopicLocale; text: T };

export function PumpCycle({ play, pause, labels }: { play: string; pause: string; labels?: PumpCycleLabels }) {
  const asset = labels ? "dpl30-bb-cycle" : "dpl30-bb-suction-discharge";
  const video = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (!visible || document.hidden || motion.matches || pausedByUser.current) node.pause();
      else void node.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    // The tubing view can still be visible below the video on a narrow screen.
    observer.observe(node.closest("button") ?? node);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      node.pause();
    };
  }, []);

  function toggle() {
    const node = video.current;
    if (!node) return;
    pausedByUser.current = !node.paused;
    if (node.paused) void node.play().catch(() => {});
    else node.pause();
  }

  return (
    <button type="button" className={styles.cycle} onClick={toggle}
      aria-label={playing ? pause : play}>
      <span className={labels ? styles.annotated : undefined}>
        <video
          ref={video} width={labels ? 1600 : 1122} height={labels ? 840 : 660} muted loop playsInline preload="none"
          src={`/videos/technical-articles/topics/${asset}.mp4`}
          poster={`/images/resources/technical-articles/topics/${asset}.webp`}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        />
        {labels && <PumpCycleOverlay video={video} labels={labels} />}
      </span>
    </button>
  );
}

const availableKpa = 30;
const otherKpa = 10;

// Hagen–Poiseuille, SI units. The chart and its recommendation share one calculation.
function tubeStudy(metres: number) {
  const flow = (60 * 1e-6) / 60;
  const viscosity = 0.001;
  return [2, 1.5, 1].map((diameter) => {
    const dropPa = (128 * viscosity * metres * flow) / (Math.PI * (diameter / 1000) ** 4);
    const drop = dropPa / 1000;
    return { diameter, drop, required: otherKpa + drop };
  });
}

export function TubeCase({ locale, text }: LocalProps<TopicCopy["tube"]>) {
  const decimal = (value: number, digits = 0) => value.toLocaleString(locale, {
    minimumFractionDigits: digits, maximumFractionDigits: Math.max(digits, 1),
  });
  const [metres, setMetres] = useState(1);
  const rows = tubeStudy(metres);
  const narrow = rows[2].required;
  const fits = narrow <= availableKpa;
  const scale = metres === 2 ? 100 : 60;
  const width = (kpa: number) => `${(kpa / scale) * 100}%`;

  return (
    <details className={styles.example}>
      <summary>{text.title}</summary>
      <p>{text.intro}</p>
      <div className={styles.panel}>
        <div className={styles.toolbar}>
          <strong>{text.chart}</strong>
          <div role="group" aria-label={text.length} className={styles.lengths}>
            <span>{text.length}</span>
            {[0.4, 1, 2].map((value) => (
              <button
                type="button"
                key={value}
                aria-pressed={metres === value}
                onClick={() => setMetres(value)}
              >
                {decimal(value)} m
              </button>
            ))}
          </div>
        </div>
        <figure
          className={styles.chart}
          aria-label={`${text.chart} (${decimal(metres)} m)`}
          style={{ "--limit": width(availableKpa) } as CSSProperties}
        >
          <div className={styles.scale}>
            <span>{text.id}</span>
            <span><b>{text.available} {availableKpa} kPa</b></span>
            <span>{text.required}</span>
          </div>
          {rows.map(({ diameter, drop, required }) => (
            <div className={styles.row} key={diameter} data-over={required > availableKpa}>
              <span>{decimal(diameter, 1)} mm</span>
              <div className={styles.track} aria-hidden="true">
                <span style={{ width: width(otherKpa) }} />
                <span style={{ width: width(drop) }} />
              </div>
              <strong>{decimal(required, 1)} <small>kPa</small></strong>
            </div>
          ))}
          <figcaption className={styles.legend}>
            <span>{text.legend[0]}</span>
            <span>{text.legend[1]}</span>
            {!fits && <span>{text.legend[2]}</span>}
          </figcaption>
        </figure>
      </div>
      <p aria-live="polite" aria-atomic="true">
        <strong>{fits ? text.yes : text.no}</strong>{" "}
        {(fits ? text.yesText : text.noText)
          .replace("{m}", decimal(metres))
          .replace("{dp}", decimal(narrow, 1))
          .replace("{alt}", decimal(rows[1].required, 1))}
      </p>
      <p className={styles.note}>{text.note}</p>
      <details>
        <summary>{text.why}</summary>
        <p>{text.law}</p>
        <div className={styles.equation}>
          <span role="math" aria-label={text.math}>
            <span>Δ<i>p</i> = </span>
            <span className={styles.fraction}>
              <span>128<i>μLq</i></span>
              <span>π<i>d</i><sup>4</sup></span>
            </span>
          </span>
          <span>{locale === "zh-CN" ? "（2）" : "(2)"}</span>
        </div>
        {text.explain.map(line => (
          <p key={line}>{line.split(/(Δp|(?<!\p{L})[μLqd](?!\p{L}))/u)
            .map((part, i) => i % 2 ? <i key={i}>{part}</i> : part)}</p>
        ))}
        <p className={styles.note}>
          {text.source} <a href="https://openstax.org/books/college-physics-2e/pages/12-4-viscosity-and-laminar-flow-poiseuilles-law" target="_blank" rel="noopener noreferrer">{locale === "zh-CN" ? "OpenStax《College Physics 2e》12.4 节" : "OpenStax, College Physics 2e, §12.4"} ↗</a>
        </p>
      </details>
    </details>
  );
}

export function TestChecklist({ locale, text }: LocalProps<TopicCopy["check"]>) {
  const { conditions } = text;
  const zh = locale === "zh-CN";
  const [selected, setSelected] = useState(0);
  const [checked, setChecked] = useState(() => conditions.map(({ rows }) => rows.map(() => false)));
  const [inquiryError, setInquiryError] = useState("");
  const insertedHeadings = useRef<string[]>([]);
  const condition = conditions[selected];

  function toggle(item: number) {
    setChecked((current) => current.map((group, index) =>
      index === selected ? group.map((done, row) => row === item ? !done : done) : group,
    ));
    setInquiryError("");
  }

  function fillInquiry() {
    const message = document.querySelector<HTMLTextAreaElement>('[data-article-inquiry] textarea[name="message"]');
    if (!message || message.disabled) {
      setInquiryError(text.error);
      return;
    }

    const items = condition.rows.filter((_, i) => checked[selected][i]).map(([name]) => name);
    const tag = zh ? `【${condition.label}】` : `[${condition.label}] `;
    const heading = items.length ? tag + text.checked + (zh ? "　" : " · ") + items.join(zh ? "、" : ", ") : tag;
    const lines = message.value ? message.value.split("\n") : [];
    const first = lines.findIndex(line => line.startsWith(tag));
    if (first < 0) {
      if (lines.length) lines.push("");
      lines.push(heading, condition.template);
    } else if (lines[first] === insertedHeadings.current[selected]) {
      // Refresh only our own unchanged heading. The fields may already contain user input.
      lines[first] = heading;
    }
    const next = lines.join("\n");
    if (message.maxLength >= 0 && next.length > message.maxLength) {
      setInquiryError(text.limit.replace("{max}", String(message.maxLength)));
      return;
    }
    setInquiryError("");
    if (next !== message.value) {
      insertedHeadings.current[selected] = heading;
      message.value = next;
      message.dispatchEvent(new Event("input", { bubbles: true }));
    }
    const start = next.indexOf(tag);
    const blank = next.indexOf("____", start);
    const end = next.indexOf(zh ? "\n【" : "\n[", start);
    message.focus({ preventScroll: true });
    if (blank >= 0 && (end < 0 || blank < end)) message.setSelectionRange(blank, blank + 4);
    message.scrollIntoView({ block: "center", inline: "nearest" });
  }

  return (
    <div id="checklist" className={styles.checklist}>
      <h3 className={editorial.topicHeading}>
        <span className={editorial.sectionNumber}>7.3</span> <span>{text.title}</span>
      </h3>
      <p>{text.intro}</p>
      <div role="group" aria-label={text.choose} className={styles.choices}>
        {conditions.map(({ label }, index) => (
          <button
            type="button"
            key={label}
            aria-pressed={index === selected}
            aria-controls="condition-checks"
            onClick={() => { setSelected(index); setInquiryError(""); }}
          >
            {label}
          </button>
        ))}
      </div>
      <div id="condition-checks">
        <div className={styles.progress}>
          <strong>{condition.headline}</strong>
          <span role="status">{text.progress.replace("{done}", String(checked[selected].filter(Boolean).length)).replace("{total}", String(condition.rows.length))}</span>
        </div>
        <table className={styles.checkTable} aria-label={condition.label + " · " + text.title}>
          <thead>
            <tr>{text.headers.map(header => <th key={header} scope="col">{header}</th>)}</tr>
          </thead>
          <tbody>
            {condition.rows.map(([name, requirement, record], index) => (
              <tr key={name}>
                <th scope="row">
                  <label>
                    <input type="checkbox" autoComplete="off" checked={checked[selected][index]} onChange={() => toggle(index)} />
                    <span>{name}</span>
                  </label>
                </th>
                <td data-label={text.headers[1]}>{requirement}</td>
                <td data-label={zh ? "测试与记录" : text.headers[2]}>{record}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.checklistInquiry}>
        <button type="button" onClick={fillInquiry}>{text.send}</button>
        <span role="status" data-error={Boolean(inquiryError)}>
          {inquiryError || text.hint}
        </span>
      </div>
      <p>{text.notes}</p>
      <p><strong>{text.example}</strong>{zh ? "　" : " "}{text.record}</p>
    </div>
  );
}

export type TopicClip = {
  title: string;
  thumbnail?: string;
  src: string;
  detail?: string;
  label: string;
  seconds: number;
  youtubeId?: string;
};

export function VideoGroup({ id, clips, text }: {
  id: string; clips: TopicClip[]; text: Pick<TopicCopy["video"], "play" | "close" | "watch">;
}) {
  const player = useRef<HTMLDialogElement>(null);
  const [clip, setClip] = useState<TopicClip | null>(null);

  return (
    <>
      <ol>
        {clips.map(item => (
          <li key={item.src}>
            <button
              type="button"
              aria-label={`${text.play} · ${item.title} (${item.seconds} s)`}
              title={`${text.play} (${item.seconds} s)`}
              aria-haspopup="dialog"
              onClick={() => {
                setClip(item);
                player.current?.showModal();
              }}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ol>
      <dialog
        ref={player}
        className={styles.player}
        aria-labelledby={id + "-title"}
        onClose={() => setClip(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.playerHeader}>
          <strong id={id + "-title"}>{clip?.title}</strong>
          <button type="button" aria-label={text.close} onClick={() => player.current?.close()}>×</button>
        </div>
        {clip && (
          <>
            {clip.youtubeId ? (
              <iframe
                title={clip.title}
                referrerPolicy="strict-origin-when-cross-origin"
                src={clip.src}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={clip.src} poster={clip.thumbnail} aria-label={clip.title} controls playsInline autoPlay />
            )}
            <div className={styles.playerLinks}>
              {clip.detail && <a href={clip.detail} target="_blank" rel="noopener noreferrer">{clip.label} ↗</a>}
              {clip.youtubeId && <a href={`https://www.youtube.com/watch?v=${clip.youtubeId}`} target="_blank" rel="noopener noreferrer">{text.watch} ↗</a>}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
