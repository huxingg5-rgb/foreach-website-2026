"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./RplSelectionArticle.module.css";

export function ArticleTocDisclosure({ label, children }: { label: string; children: ReactNode }) {
  const toc = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    // Preserve manual toggles until the directory moves between the sidebar and the body.
    const wideLayout = window.matchMedia("(min-width: 1440px)");
    function syncToc() {
      if (toc.current) toc.current.open = wideLayout.matches;
    }
    syncToc();
    wideLayout.addEventListener("change", syncToc);
    return () => wideLayout.removeEventListener("change", syncToc);
  }, []);

  return (
    <details ref={toc} className={styles.tocDisclosure} data-responsive-toc>
      <summary className={styles.tocLabel} data-toc-label>{label}</summary>
      {children}
    </details>
  );
}
