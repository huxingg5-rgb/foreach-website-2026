"use client";

import Image from "next/image";
import Link from "next/link";
import { diaphragmTopicCover } from "@/data/resources/technical-articles/topics/diaphragm-pump";
import { guideLabels } from "@/data/resources/technical-articles/topics/guide-labels";
import { getPumpDirectoryPath, getPumpGuides } from "@/data/resources/technical-articles/topics/guide-paths";
import type { TopicIndex, TopicLocale } from "@/data/resources/technical-articles/topics/topic-copy";
import { useEffect } from "react";
import { rememberArticleSource, takeArticleListScroll } from "./guideArticleNavigation";
import styles from "./ArticleTopicIndex.module.css";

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
  const href = getPumpDirectoryPath(locale);
  return (
    <article className={styles.family} lang={locale}>
      <Link className={styles.cover} href={href} onNavigate={() => rememberArticleSource(href)}>
        <div className={styles.copy}>
          <h3>{labels.family}</h3>
          <p>{labels.overview}</p>
          <span className={styles.action}>{labels.browse + suffix}</span>
        </div>
        <Image
          src={diaphragmTopicCover}
          alt=""
          width={1200}
          height={800}
          sizes="(max-width: 600px) 34vw, (max-width: 900px) 30vw, (max-width: 1600px) 19vw, 310px"
        />
      </Link>
    </article>
  );
}

export function PumpGuideCards({ locale, topic }: Props) {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const top = takeArticleListScroll(getPumpDirectoryPath(locale));
      if (top !== null && !window.location.hash) window.scrollTo({ top, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [locale]);

  return getPumpGuides(locale, topic).map(({ key, href, title, summary }) => (
    <article key={key} lang={locale}>
      <Link
        className={styles.guideCover}
        data-guide={key}
        href={href}
        onNavigate={() => rememberArticleSource(href)}
      >
        <div className={styles.guideCopy}>
          <h2>{title}</h2>
          <p>{summary}</p>
        </div>
        <span className={styles.guideAction}>{topic.enter}</span>
      </Link>
    </article>
  ));
}
