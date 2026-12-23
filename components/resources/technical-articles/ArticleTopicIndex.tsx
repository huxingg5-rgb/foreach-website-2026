"use client";

import Image from "next/image";
import Link from "next/link";
import { diaphragmTopicCover } from "@/data/resources/technical-articles/topics/diaphragm-pump";
import { guideLabels } from "@/data/resources/technical-articles/topics/guide-labels";
import { getPumpDirectoryPath, getPumpGuides } from "@/data/resources/technical-articles/topics/guide-paths";
import type { TopicIndex, TopicLocale } from "@/data/resources/technical-articles/topics/topic-copy";
import { type ReactNode, useEffect } from "react";
import { onTopicSectionClick, rememberArticleSource, takeArticleListScroll } from "./guideArticleNavigation";
import styles from "./ArticleTopicIndex.module.css";

const icons = {
  principle: <path d="M21 10a9 9 0 0 0-16-4L3 9m0-5v5h5m-5 5a9 9 0 0 0 16 4l2-3m0 5v-5h-5M7 12q2.5-4 5 0t5 0" />,
  models: <><rect x="2.5" y="3" width="19" height="18" rx="1.5" /><path d="M3 9h18M12 9v12M3 15h18" /></>,
  example: <><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 11h.2m3.8 0h.2m3.8 0h.2M8 15h.2m3.8 0h.2m3.8 0v3M8 18h.2m3.8 0h.2" /></>,
  applications: <path d="M2 21V4h4l1 9 7-5v5l8-5v13H2ZM6 17h1m4 0h1m4 0h1" />,
  mounting: <path d="M14 6l4.5 4.5 3-3a6.4 6.4 0 0 1-8.6 7.8l-6 6a2.8 2.8 0 0 1-4-4l6-6A6.4 6.4 0 0 1 17 3Z" />,
  wiring: <path d="M8 2v5m8-5v5m-11 0h14v3a7 7 0 0 1-14 0ZM12 17v5" />,
  priming: <path d="M12 2C9 7 5 10 5 15a7 7 0 0 0 14 0c0-5-4-8-7-13ZM8 15q0 3 3 3" />,
  troubleshooting: <><circle cx="10" cy="10" r="7.5" /><path d="M15.5 15.5L22 22M4 10h3l2-4 3 8 2-4h2" /></>,
};

type Props = { locale: TopicLocale; topic: TopicIndex };

export function DiaphragmTopicLink({ locale, topic }: Props) {
  const href = getPumpDirectoryPath(locale);
  return (
    <Link className={styles.categoryLink} href={href} onNavigate={() => rememberArticleSource(href)}>
      {topic.related}　{guideLabels[locale].heading}
    </Link>
  );
}

export default function ArticleTopicIndex({ locale, topic }: Props) {
  const labels = guideLabels[locale];
  const count = getPumpGuides(locale, topic).length;
  const suffix = locale === "zh-CN" ? "（" + count + "）" : " (" + count + ")";
  return (
    <TopicCard locale={locale} href={getPumpDirectoryPath(locale)} title={labels.family}
      summary={labels.overview} action={labels.browse + suffix} />
  );
}

export function PumpGuideCards({ locale, topic }: Props) {
  const labels = guideLabels[locale];
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const top = takeArticleListScroll(getPumpDirectoryPath(locale));
      if (top !== null && !window.location.hash) window.scrollTo({ top, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [locale]);
  const shortcuts = {
    selection: [
      { id: "ch1", label: labels.principle, icon: icons.principle },
      { id: "models", label: topic.actions[0], icon: icons.models },
      { id: "example", label: labels.selectionExample, icon: icons.example },
      { id: "ch4", label: topic.contents[3], icon: icons.applications },
    ],
    installation: [
      // Mounting and tubing are consecutive chapters. Start with mounting.
      { id: "ch2", label: topic.actions[1], icon: icons.mounting },
      { id: "ch4", label: labels.steps[3], icon: icons.wiring },
      { id: "ch5", label: labels.steps[4], icon: icons.priming },
      { id: "ch6", label: labels.steps[5], icon: icons.troubleshooting },
    ],
  };
  return getPumpGuides(locale, topic).map(({ key, ...guide }) => (
    <TopicCard key={key} guide={key} locale={locale} action={topic.enter} quick={topic.quick} {...guide} links={shortcuts[key]} />
  ));
}

type CardProps = {
  locale: TopicLocale; href: string; title: string; summary: string; action: string;
  guide?: ReturnType<typeof getPumpGuides>[number]["key"];
  quick?: string; links?: { id: string; icon: ReactNode; label: string }[];
};

function TopicCard({ locale, href, title, summary, action, guide, quick, links }: CardProps) {
  const Heading = links ? "h2" : "h3";
  const rememberList = () => rememberArticleSource(href);
  const rememberSectionSource = onTopicSectionClick(rememberList);
  return (
    <article className={links ? styles.topic : styles.topic + " " + styles.family} lang={locale}>
      <Link className={links ? styles.cover + " " + styles.guideCover : styles.cover} data-guide={guide} href={href} onNavigate={rememberList}>
        <div className={styles.copy}>
          <Heading>{title}</Heading>
          <p>{summary}</p>
          <span className={styles.action}>{action}</span>
        </div>
        {!links && <Image
          src={diaphragmTopicCover}
          alt=""
          width={1200}
          height={800}
          sizes="(max-width: 600px) 34vw, (max-width: 900px) 30vw, (max-width: 1600px) 19vw, 310px"
        />}
      </Link>
      {links && (
        <nav aria-label={title + " · " + quick} className={styles.shortcutArea}>
          <div className={styles.resources}>
            {links.map(({ id, icon, label }) => (
              <a key={id} className="brand-navy-button-motion" href={`${href}#${id}`} onClick={rememberSectionSource}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </article>
  );
}
