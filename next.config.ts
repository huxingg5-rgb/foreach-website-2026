import {getSolenoidRedirectEntries} from "./lib/seo/solenoid-migration";
import { getTubingAssemblyRedirectEntries } from "./data/products/tubing-assemblies/redirects";
import { getTubingSelectionRedirects } from "./data/products/selection/tubing-selection-routes";
import { getControlModuleRedirectEntries } from "./data/products/selection/control-module-routes";
import { getPipettingRedirectEntries } from "./data/products/selection/pipetting-pump-routes";
import { getSyringeModelRedirectEntries } from "./data/products/selection/syringe-pump-routes";
import { getPistonPumpRedirectEntries } from "./lib/seo/piston-pump-migration";
import { getValvelessPumpRedirectEntries } from "./lib/seo/valveless-pump-migration";
import { getApplicationRedirectEntries } from "./data/applications/application-routes";
import { getQuickConnectSeriesRedirectEntries } from "./lib/seo/quick-connect-migration";
import { getFittingSelectionRedirectEntries } from "./lib/seo/fitting-selection-migration";
/* =========================================================
   next.config.ts
   恒永达官网｜Vercel、本地与 Cloudflare 双模式配置

   本地开发与普通构建：
   - npm run dev
   - npm run build
   - 不启用静态导出
   - app/api 继续作为 Next.js Route Handler 使用

   Cloudflare Pages 构建：
   - npm run build:cloudflare
   - CF_PAGES=1 时启用 output: "export"
   - 静态文件生成到 out 文件夹
   - /api/inquiry/* 由 functions/api/inquiry 处理

   Cloudflare Pages 会在构建环境自动提供 CF_PAGES=1。
========================================================= */

import type { NextConfig } from "next";

/*
 * Cloudflare Pages 正式环境会自动提供 CF_PAGES=1。
 *
 * CLOUDFLARE_PAGES_BUILD 用于在本地运行：
 * npm run build:cloudflare
 */
const isCloudflarePagesBuild =
  process.env.CF_PAGES === "1" ||
  process.env.CLOUDFLARE_PAGES_BUILD === "1";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Give concurrent local previews separate generated caches when requested.
  ...(process.env.NODE_ENV === "development" && process.env.NEXT_DEV_DIST_DIR
    ? { distDir: process.env.NEXT_DEV_DIST_DIR }
    : {}),
  /*
   * 只有 Cloudflare 构建才启用静态导出。
   * 本地和 Vercel 普通构建不添加 output。
   */
  ...(isCloudflarePagesBuild
    ? {
        output: "export" as const,
        // Use the inlined prefetch payload to keep the multilingual export under the Pages asset limit.
        experimental: { prefetchInlining: true },
      }
    : {}),

  // Next.js serves local redirects; Cloudflare uses public/_redirects.
  ...(!isCloudflarePagesBuild
    ? {
        async redirects() {
          return [...getSolenoidRedirectEntries(), ...getTubingAssemblyRedirectEntries(), ...getTubingSelectionRedirects(), ...getPipettingRedirectEntries(), ...getSyringeModelRedirectEntries(), ...getPistonPumpRedirectEntries(), ...getValvelessPumpRedirectEntries(), ...getApplicationRedirectEntries(), ...getControlModuleRedirectEntries(), ...getQuickConnectSeriesRedirectEntries(), ...getFittingSelectionRedirectEntries()];
        },
      }
    : {}),

  trailingSlash: true,

  // Next.js 16 blocks cross-origin access to development resources by default.
  // Keep the local 127.0.0.1 URL usable so the client bundle can hydrate and
  // interactive navigation (including hover menus) can run there.
  ...(process.env.NODE_ENV === "development"
    ? {
        allowedDevOrigins: ["127.0.0.1"],
      }
    : {}),

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
