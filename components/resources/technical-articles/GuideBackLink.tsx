"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { attachArticleSource, onTopicSectionClick, rememberTopicParent, useArticleReturnHref } from "./guideArticleNavigation";

export default function ArticleBackLink({ href, className, children }: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const returnHref = useArticleReturnHref(href);
  useEffect(() => attachArticleSource(href), [href]);
  if (returnHref.includes("#")) {
    return (
      <a href={returnHref} onClick={onTopicSectionClick(rememberTopicParent)} className={className} data-article-back-link>
        {children}
      </a>
    );
  }
  return (
    <Link href={returnHref} scroll={returnHref === href} className={className} data-article-back-link>
      {children}
    </Link>
  );
}
