"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import type { TopicLocale } from "@/data/resources/technical-articles/topics/topic-copy";
import styles from "./PumpGuideDirectory.module.css";

const disclosure: Record<TopicLocale, [string, string]> = {
  "zh-CN": ["查看更多", "收起"],
  en: ["View more", "View less"],
  es: ["Ver más", "Ver menos"],
  fr: ["Voir plus", "Voir moins"],
  ko: ["더 보기", "접기"],
  ru: ["Показать больше", "Свернуть"],
  de: ["Mehr anzeigen", "Weniger anzeigen"],
  it: ["Leggi di più", "Mostra meno"],
  hi: ["और देखें", "कम देखें"],
};

export default function PumpGuideIntroduction({ locale, children }: { locale: TopicLocale; children: ReactNode }) {
  const id = useId();
  const copy = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [more, less] = disclosure[locale];

  function toggle() {
    setExpanded(!expanded);
    if (expanded) {
      // After a long introduction collapses, keep the preview below the sticky header.
      requestAnimationFrame(() => copy.current?.scrollIntoView({ block: "nearest", behavior: "instant" }));
    }
  }

  return (
    <div className={styles.introduction}>
      <div ref={copy} id={id} className={styles.preview} data-collapsed={!expanded}>
        {children}
      </div>
      <button type="button" className={styles.disclosure} aria-controls={id} aria-expanded={expanded} onClick={toggle}>
        {expanded ? less : more}
        <span aria-hidden="true">{expanded ? "<" : ">"}</span>
      </button>
    </div>
  );
}
