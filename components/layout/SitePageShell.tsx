/* =========================================================
   SitePageShell.tsx
   恒永达官网｜无 Banner 页面公共框架

   当前接入：
   1. 产品中心
   2. 产品详情页

   后续新建的无 Banner 页面可继续复用。
   之前已经完成的其他页面暂不修改。
========================================================= */

import type { ReactNode } from "react";

import type { SingleLineOptions } from "@/components/common/SingleLineBreadcrumb";
import SiteBreadcrumb, {
  type SiteBreadcrumbItem,
} from "@/components/common/SiteBreadcrumb";

import styles from "./SitePageShell.module.css";

type SitePageShellProps = {
  children: ReactNode;
  breadcrumbItems: SiteBreadcrumbItem[];
  breadcrumbAriaLabel?: string;
  compactBreadcrumb?: SingleLineOptions;
  className?: string;
};

export default function SitePageShell({
  children,
  breadcrumbItems,
  breadcrumbAriaLabel = "Breadcrumb",
  compactBreadcrumb,
  className = "",
}: SitePageShellProps) {
  return (
    <div
      className={[styles.shell, className]
        .filter(Boolean)
        .join(" ")}
    >
      <SiteBreadcrumb
        items={breadcrumbItems}
        ariaLabel={breadcrumbAriaLabel}
        variant="bar"
        className={compactBreadcrumb ? `${styles.shellBreadcrumb} ${styles.compactBreadcrumb}` : styles.shellBreadcrumb}
        singleLine={compactBreadcrumb && { keepNearest: true, ...compactBreadcrumb }}
      />

      <div className={styles.content}>{children}</div>
    </div>
  );
}
