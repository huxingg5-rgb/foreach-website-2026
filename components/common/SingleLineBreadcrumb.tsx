"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./SiteBreadcrumb.module.css";

type BreadcrumbEntry = { label: string; content: ReactNode };

function Separator() {
  return <span className={styles.separator} aria-hidden="true">/</span>;
}

export type SingleLineOptions = {
  overflowLabel: string;
  /** With "ifFits", the nearest parent can also move into the menu on narrow screens. */
  keepNearest?: boolean | "ifFits";
};

export default function SingleLineBreadcrumb({ items, overflowLabel, keepNearest = false }:
  SingleLineOptions & { items: readonly BreadcrumbEntry[] }) {
  const row = useRef<HTMLDivElement>(null);
  const measurement = useRef<HTMLDivElement>(null);
  const ancestors = items.slice(0, -1);
  const current = items[items.length - 1];
  const [visibleCount, setVisibleCount] = useState<number | null>(keepNearest ? null : Math.min(2, ancestors.length));

  useEffect(() => {
    const rowElement = row.current;
    const measureElement = measurement.current;
    if (!rowElement || !measureElement) return;

    const measure = () => {
      const availableWidth = rowElement.getBoundingClientRect().width;
      const widths = Array.from(measureElement.children, entry => entry.getBoundingClientRect().width);
      const overflowWidth = widths.pop() ?? 0;
      const currentWidth = widths.pop() ?? 0;
      const currentSpace = keepNearest ? currentWidth : Math.min(currentWidth, availableWidth / 5, 112);
      const ancestorsWidth = widths.reduce((total, width) => total + width, 0);

      if (ancestorsWidth + currentSpace <= availableWidth) {
        setVisibleCount(widths.length);
        return;
      }

      const budget = availableWidth - currentSpace - overflowWidth;
      let used = 0;
      let count = 0;
      for (const width of keepNearest ? widths.reverse() : widths) {
        if (used + width > budget) break;
        used += width;
        count += 1;
      }
      setVisibleCount(keepNearest === true && widths.length > 0 ? Math.max(1, count) : count);
    };

    const observer = new ResizeObserver(measure);
    if (keepNearest) measure();
    observer.observe(rowElement);
    observer.observe(measureElement);
    return () => observer.disconnect();
  }, [items, keepNearest]);

  const count = Math.min(visibleCount ?? ancestors.length, ancestors.length);
  const hiddenCount = ancestors.length - count;
  const hidden = keepNearest ? ancestors.slice(0, hiddenCount) : ancestors.slice(count);
  const visible = keepNearest ? ancestors.slice(hiddenCount) : ancestors.slice(0, count);
  const overflow = hidden.length > 0 && (
    <div className={styles.item}>
      <details onKeyDown={event => {
        if (event.key !== "Escape" || !event.currentTarget.open) return;
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }}>
        <summary className={styles.overflowToggle} aria-label={overflowLabel}>…</summary>
        <ul className={styles.overflowLinks}>
          {hidden.map((item, index) => <li key={`${item.label}-${index}`}>{item.content}</li>)}
        </ul>
      </details>
      <Separator />
    </div>
  );

  return (
    <div className={`${styles.inner} ${styles.singleLine}${visibleCount === null ? ` ${styles.pendingMeasurement}` : ""}`} ref={row}>
      {keepNearest && overflow}
      {visible.map((item, index) => {
        const nearest = keepNearest && index === visible.length - 1;
        return (
          <span className={nearest ? `${styles.item} ${styles.nearestParent}` : styles.item}
            key={`${item.label}-${keepNearest ? hiddenCount + index : index}`} title={nearest ? item.label : undefined}>
            {item.content}<Separator />
          </span>
        );
      })}
      {!keepNearest && overflow}
      <span className={`${styles.item} ${styles.currentItem}${keepNearest === "ifFits" && count === 0 ? ` ${styles.compactTitle}` : ""}`} title={current.label}>
        {current.content}
      </span>
      <div className={styles.measureClip} aria-hidden="true">
        <div className={styles.measureRow} ref={measurement}>
          {items.map((item, index) => (
            <span className={styles.item} key={`${item.label}-${index}`}>
              {item.label}{index < items.length - 1 && <Separator />}
            </span>
          ))}
          <span className={styles.item}><span className={styles.overflowToggle}>…</span><Separator /></span>
        </div>
      </div>
    </div>
  );
}
