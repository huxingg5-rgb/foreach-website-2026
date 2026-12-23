"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { rememberArticleSource } from "../guideArticleNavigation";
import { ArticleTocDisclosure } from "../articles/ArticleTocDisclosure";
import editorial from "../articles/RplSelectionArticle.module.css";

export function TopicArticleLink({ href, children }: { href: string; children: ReactNode }) {
  const link = useRef<HTMLAnchorElement>(null);
  return (
    <Link ref={link} href={href} prefetch={false} onNavigate={() => {
      const chapter = link.current?.closest<HTMLElement>("[data-topic-chapter]");
      if (chapter) rememberArticleSource(href, chapter.id);
    }}>
      {children}
    </Link>
  );
}

export function TopicContents({ label, chapters }: { label: string; chapters: string[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const sections = chapters.map((_, i) => document.getElementById("ch" + (i + 1)));
    let frame = 0;
    function update() {
      frame = 0;
      const threshold = (parseFloat(getComputedStyle(document.documentElement)
        .getPropertyValue("--site-header-height")) || 90) + 60;
      let index = 0;
      sections.forEach((node, i) => {
        if (node && node.getBoundingClientRect().top <= threshold) index = i;
      });
      setActive(index);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [chapters]);

  return (
    <nav className={editorial.toc} aria-label={label}>
      <ArticleTocDisclosure label={label}>
        {chapters.map((title, i) => (
          <a key={title} href={`#ch${i + 1}`} aria-current={active === i ? "location" : undefined}
            onClick={event => {
              const menu = event.currentTarget.closest("details");
              if (menu && !window.matchMedia("(min-width: 1440px)").matches) menu.open = false;
            }}>
            <span>{String(i + 1).padStart(2, "0")}</span>{title}
          </a>
        ))}
      </ArticleTocDisclosure>
    </nav>
  );
}
