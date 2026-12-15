"use client";

import { useEffect, useState } from "react";
import type { TechnicalArticleLocale } from "@/data/resources/technical-articles/technical-articles.types";
import { rplArticleUi } from "@/data/resources/technical-articles/rpl-selection-locales/ui";
import { ArticleTocDisclosure } from "./ArticleTocDisclosure";
import editorial from "./RplSelectionArticle.module.css";
import styles from "./TechnicalArticleBody.module.css";

type Entry = { id: string; label: string; numbered: boolean };
const numberedPrefix = /^(?:\d+[.、．)）\s]|[一二三四五六七八九十]+[、．.])/;

/** Optional navigation enhancement. The full original article is server rendered. */
export default function LegacyTechnicalArticleContents({ articleId, locale, responsive }: {
  articleId: string;
  locale: TechnicalArticleLocale | "de" | "it" | "hi";
  responsive: boolean;
}) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [activeId, setActiveId] = useState("");
  useEffect(() => {
    const root = document.getElementById(`${articleId}-article`);
    if (!root) return;
    const headings = [...root.querySelectorAll<HTMLHeadingElement>("[data-article-body] h2")]
      .filter((heading) => articleId !== "micro-plunger-pump-selection" || Boolean(heading.dataset.tocLabel));
    const next = headings.map((heading, index) => {
      const headingText = heading.textContent?.trim() ?? "";
      const label = heading.dataset.tocLabel?.trim() || headingText;
      const numbered = numberedPrefix.test(headingText);
      // Existing anchors and all heading text remain untouched.
      if (!heading.id) {
        const base = `${articleId}-section-${index + 1}`;
        let id = base, suffix = 1;
        while (document.getElementById(id)) id = `${base}-${suffix++}`;
        heading.id = id;
      }
      if (!numbered) heading.dataset.sectionNumber = String(index + 1).padStart(2, "0");
      return { id: heading.id, label, numbered: numberedPrefix.test(label) };
    });
    const initialFrame = requestAnimationFrame(() => setEntries(next));
    let frame = 0;
    function updateActive() {
      frame = 0;
      const threshold = (parseFloat(getComputedStyle(root!).getPropertyValue("--site-header-height")) || 90) + 48;
      let id = headings[0]?.id ?? "";
      for (const heading of headings) if (heading.getBoundingClientRect().top <= threshold) id = heading.id;
      setActiveId(id);
    }
    function onScroll() { if (!frame) frame = requestAnimationFrame(updateActive); }
    function onHashChange() {
      let id = window.location.hash.slice(1);
      try { id = decodeURIComponent(id); } catch { /* An invalid fragment must not disable navigation. */ }
      const target = document.getElementById(id);
      if (target && root?.contains(target)) target.scrollIntoView({ block: "start" });
      onScroll();
    }
    onHashChange();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      cancelAnimationFrame(initialFrame);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [articleId, locale]);
  const label = !responsive && locale === "de" ? "Inhalt" : !responsive && locale === "hi" ? "विषय-सूची" : rplArticleUi[locale].contents;
  const links = entries.map((entry, index) => <a key={entry.id} href={`#${entry.id}`} data-toc-link={responsive || undefined} aria-current={entry.id === activeId ? "location" : undefined}>
    {!entry.numbered && <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}{entry.label}
  </a>);
  if (responsive) return <nav className={editorial.toc} data-legacy-toc aria-label={label}>
    <ArticleTocDisclosure label={label}>{links}</ArticleTocDisclosure>
  </nav>;
  return <div className={editorial.toc} data-legacy-toc>
    <nav className={styles.desktopToc} aria-label={label}>
      <p className={editorial.tocLabel}>{label}</p>{links}
    </nav>
    <details className={styles.mobileToc}>
      <summary>{label}</summary><nav aria-label={label}>{links}</nav>
    </details>
  </div>;
}
