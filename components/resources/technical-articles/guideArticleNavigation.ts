"use client";

import { type MouseEvent, useSyncExternalStore } from "react";
import { diaphragmTopicPath } from "@/data/resources/technical-articles/topics/diaphragm-pump";
import { pumpDirectoryPath, pumpInstallationPath } from "@/data/resources/technical-articles/topics/guide-paths";

const CHANGE_EVENT = "technical-article-navigation";
const PENDING_KEY = "technical-article-pending-return";
const SCROLL_KEY = "technical-article-list-scroll:";
const RETURN_STATE = "technicalArticleReturn";
const TOPIC_PARENT = "technicalTopicList";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

export function useArticleNavigationSnapshot() {
  return useSyncExternalStore(subscribe, () => window.location.pathname + window.location.search, () => "");
}

export function replaceArticleListQuery(params: URLSearchParams) {
  const query = params.toString();
  window.history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function normalizedPath(path: string) {
  return path.replace(/\/$/, "");
}

export function validArticleListHref(value: unknown, fallback: string): string {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) return fallback;
  try {
    const url = new URL(value, window.location.origin);
    if (url.origin !== window.location.origin) return fallback;
    // Two readings only have a Chinese edition. A reader should still return
    // to the original language and chapter after following one of those links.
    const topicPath = normalizedPath(url.pathname) + "/";
    if (/\/resources\/technical-articles\/?$/.test(fallback)) {
      const path = topicPath.replace(/^\/(?:en|es|fr|ko|ru|de|it|hi)(?=\/)/, "");
      if ((path === diaphragmTopicPath && /^#ch[1-7]$/.test(url.hash)) ||
          (path === pumpInstallationPath && /^#ch[1-6]$/.test(url.hash))) return topicPath + url.hash;
      const prefix = fallback.replace(/\/resources\/technical-articles\/?$/, "");
      if (topicPath === prefix + pumpDirectoryPath && !url.hash) return topicPath;
    }
    if (normalizedPath(url.pathname) !== normalizedPath(fallback)) return fallback;
    return url.pathname + url.search;
  } catch {
    return fallback;
  }
}

// Use native links for cross-page fragments. A cached client route can retain
// the first fragment and append the next one (e.g. #ch3#ch3).
export function onTopicSectionClick(remember: () => void) {
  return (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;
    remember();
  };
}

export function rememberArticleSource(articleHref: string, sectionId?: string) {
  // The same article may appear under different headings. Store its actual
  // origin in this tab, without adding query parameters to the article URL.
  const listHref = sectionId ? window.location.pathname + "#" + sectionId
    : window.location.pathname + window.location.search;
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify({
      articlePath: normalizedPath(new URL(articleHref, window.location.origin).pathname),
      listHref,
      parent: sectionId ? window.history.state?.[RETURN_STATE] : undefined,
      time: Date.now(),
    }));
    if (!sectionId) sessionStorage.setItem(SCROLL_KEY + listHref, String(window.scrollY));
  } catch {
    // Navigation still works when browser storage is unavailable.
  }
}

// Bind the source to this article's history entry, not a global last-visited list.
function consumePendingSource(fallback: string) {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY);
    if (!raw) return;
    sessionStorage.removeItem(PENDING_KEY);
    const pending = JSON.parse(raw);
    if (pending.articlePath !== normalizedPath(window.location.pathname) ||
        !Number.isFinite(pending.time) || Date.now() - pending.time > 30_000) return;
    const href = validArticleListHref(pending.listHref, fallback);
    const parent = href.includes("#")
      ? validArticleListHref(pending.parent, new URL("..", new URL(href, window.location.origin)).pathname)
      : undefined;
    window.history.replaceState({ ...window.history.state, [RETURN_STATE]: href, [TOPIC_PARENT]: parent }, "");
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // A direct visit falls back to the current language's article list.
  }
}

export function attachArticleSource(fallback: string) {
  consumePendingSource(fallback);
  // A native in-page link creates a fresh history entry without custom state.
  // Preserve the return route for this document only, including on reload.
  const source = window.history.state?.[RETURN_STATE];
  if (!source) return;
  const parent = window.history.state?.[TOPIC_PARENT];
  const page = window.location.pathname + window.location.search;
  function restoreOnAnchor() {
    if (page !== window.location.pathname + window.location.search ||
        window.history.state?.[RETURN_STATE]) return;
    window.history.replaceState({ ...window.history.state, [RETURN_STATE]: source, [TOPIC_PARENT]: parent }, "");
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }
  window.addEventListener("hashchange", restoreOnAnchor);
  return () => window.removeEventListener("hashchange", restoreOnAnchor);
}

// Carry the original category and page through list → topic → article → topic.
// Reuse the list's stored offset, without saving the article's scroll position.
export function rememberTopicParent() {
  const listHref = window.history.state?.[TOPIC_PARENT];
  if (!listHref || listHref.includes("#")) return;
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify({
      articlePath: normalizedPath(new URL(window.history.state[RETURN_STATE], window.location.origin).pathname),
      listHref, time: Date.now(),
    }));
  } catch {
    // Private browsing can disable storage.
  }
}

export function useArticleReturnHref(fallback: string) {
  return useSyncExternalStore(subscribe,
    () => validArticleListHref(window.history.state?.[RETURN_STATE], fallback),
    () => fallback);
}

export function takeArticleListScroll(href: string): number | null {
  try {
    const raw = sessionStorage.getItem(SCROLL_KEY + href);
    sessionStorage.removeItem(SCROLL_KEY + href);
    if (raw === null) return null;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 ? value : null;
  } catch {
    return null;
  }
}
