"use client";

import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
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

const previewLines = 4;

// Include only the paragraph gaps that occur before the fourth line.
function previewHeight(content: HTMLDivElement) {
  const top = content.getBoundingClientRect().top;
  let remaining = previewLines;
  for (const paragraph of content.children) {
    const rect = paragraph.getBoundingClientRect();
    const lines = Math.round(rect.height / parseFloat(getComputedStyle(paragraph).lineHeight));
    if (lines > remaining || (lines === remaining && paragraph.nextElementSibling)) {
      return rect.top - top + rect.height * remaining / lines;
    }
    remaining -= lines;
  }
}

export default function PumpGuideIntroduction({ locale, children }: { locale: TopicLocale; children: ReactNode }) {
  const id = useId();
  const copy = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState<number>();
  const [expanded, setExpanded] = useState(false);
  const [more, less] = disclosure[locale];

  useLayoutEffect(() => {
    const content = copy.current;
    if (!content) return;
    const measure = () => setLimit(previewHeight(content));
    measure();
    const observer = new ResizeObserver(measure);
    for (const paragraph of content.children) observer.observe(paragraph);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    setExpanded(!expanded);
    if (expanded) {
      // After a long introduction collapses, keep the preview below the sticky header.
      requestAnimationFrame(() => copy.current?.scrollIntoView({ block: "nearest", behavior: "instant" }));
    }
  }

  return (
    <div className={styles.introduction}>
      <div ref={copy} id={id} className={styles.preview} style={{ maxHeight: expanded ? undefined : limit }}>
        {children}
      </div>
      {limit !== undefined && (
        <button type="button" className={styles.disclosure} aria-controls={id} aria-expanded={expanded} onClick={toggle}>
          {expanded ? less : more}
          <span aria-hidden="true">{expanded ? "<" : ">"}</span>
        </button>
      )}
    </div>
  );
}
