import { getSolenoidRedirectEntries } from "../lib/seo/solenoid-migration";
import { getQuickConnectSeriesRedirectEntries } from "../lib/seo/quick-connect-migration";
import { getLegacyFittingSelectionTarget } from "../lib/seo/fitting-selection-migration";
import { normalizeControlModulePath } from "../data/products/selection/control-module-routes";
import { getLegacyTubingSelectionTarget } from "../data/products/selection/tubing-selection-routes";
import { normalizePipettingPath } from "../data/products/selection/pipetting-pump-routes";
import { getTubingAssemblyRedirectEntries } from "../data/products/tubing-assemblies/redirects";
/**
 * Cloudflare Pages Functions｜旧版官网精确重定向
 *
 * 仅处理 www.foreachtek.com 上已确认的旧 ASPX 路径。
 * 裸域 foreachtek.com、foreachtek.com.cn 及其他路径全部放行。
 */

interface LegacyRedirectContext {
  request: Request;
  next: () => Promise<Response>;
}

type LegacyRedirectHandler = (
  context: LegacyRedirectContext,
) => Response | Promise<Response>;

const BAIDU_VERIFY_PATH = "/baidu_verify_codeva-3SytZbh1AT.html";
const BAIDU_VERIFY_CONTENT = "8fba1099a7a52a28564eca6114d2396c";
const BYTEDANCE_VERIFY_PATH = "/ByteDanceVerify.html";
const BYTEDANCE_VERIFY_CONTENT = "ys91dEc0bPhktzcIz+Yb";
const RETIRED_TUBING_ASSEMBLIES = new Map(
  getTubingAssemblyRedirectEntries().map(({ source, destination }) => [source, destination]),
);
const RETIRED_SOLENOID_PAGES = new Map(getSolenoidRedirectEntries().flatMap(({source, destination}) => [[source, destination], [source.slice(0, -1), destination]]));
const RETIRED_QUICK_CONNECT_SERIES = new Map(
  getQuickConnectSeriesRedirectEntries().flatMap(({ source, destination }) => [
    [source, destination],
    [`${source}/`, destination],
  ]),
);
const LEGACY_REDIRECTS = new Map<string, string>([
  ["/cn/history.aspx", "/"],
  ["/cn/NewsInfo.aspx", "/"],
  ["/cn/ProductIndex.aspx", "/"],
  ["/cn/contact.aspx", "/"],
  ["/cn/Index.aspx", "/"],
  ["/en/history.aspx", "/en/"],
  ["/en/News.aspx", "/en/"],
  ["/en/DownList.aspx", "/en/"],
  ["/en/ProductIndex.aspx", "/en/"],
  ["/en/JobList.aspx", "/en/"],
  ["/en/aboutInfo.aspx", "/en/"],
  ["/en/NewsList.aspx", "/en/"],
  ["/en/contact.aspx", "/en/"],
]);

export const onRequest: LegacyRedirectHandler = async ({
  request,
  next,
}) => {
  const method = request.method.toUpperCase();

  if (method !== "GET" && method !== "HEAD") {
    return next();
  }

  const requestUrl = new URL(request.url);
  const fittingSelectionTarget = getLegacyFittingSelectionTarget(requestUrl);
  if (fittingSelectionTarget) {
    return Response.redirect(new URL(fittingSelectionTarget, requestUrl), 301);
  }

  const quickConnectTarget = RETIRED_QUICK_CONNECT_SERIES.get(requestUrl.pathname);
  if (quickConnectTarget) {
    const target = new URL(requestUrl);
    target.pathname = quickConnectTarget;
    return new Response(null, { status: 301, headers: { Location: target.toString() } });
  }

  const solenoidTarget = RETIRED_SOLENOID_PAGES.get(requestUrl.pathname);
  if (solenoidTarget) {
    const target = new URL(solenoidTarget, requestUrl);
    for (const [key, value] of requestUrl.searchParams) if (!target.searchParams.has(key)) target.searchParams.append(key, value);
    return new Response(null, {status: 301, headers: {Location: target.toString()}});
  }

  // Keep these exact legacy URLs working even when earlier _redirects rules hit host limits.
  const retiredAssemblyTarget = RETIRED_TUBING_ASSEMBLIES.get(requestUrl.pathname);
  if (retiredAssemblyTarget) {
    const target = new URL(requestUrl);
    target.pathname = retiredAssemblyTarget;
    return new Response(null, { status: 301, headers: { Location: target.toString() } });
  }

  const tubingSelectionTarget = getLegacyTubingSelectionTarget(requestUrl);
  if (tubingSelectionTarget) {
    return new Response(null, { status: 301, headers: { Location: new URL(tubingSelectionTarget, requestUrl).toString() } });
  }

  const retiredFittingsPath = "/en/resources/technical-articles/selecting-microfluidic-fittings";
  if (requestUrl.pathname === retiredFittingsPath || requestUrl.pathname === `${retiredFittingsPath}/`) {
    const target = new URL(requestUrl);
    target.pathname = "/en/resources/technical-articles/hard-tube-fittings-selection-guide/";
    return new Response(null, { status: 301, headers: { Location: target.toString() } });
  }

  // Pages Functions must handle these legacy URLs before serving static assets.
  const controlModulePath = normalizeControlModulePath(requestUrl.pathname);
  if (controlModulePath !== requestUrl.pathname) {
    const target = new URL(requestUrl);
    target.pathname = controlModulePath;
    return new Response(null, { status: 301, headers: { Location: target.toString() } });
  }

  // Handle this migration explicitly in Pages Functions as well as _redirects.
  const pipettingPath = normalizePipettingPath(requestUrl.pathname);
  if (pipettingPath !== requestUrl.pathname) {
    const target = new URL(requestUrl);
    target.pathname = pipettingPath;
    return new Response(null, {status: 301, headers: {Location: target.toString()}});
  }


  if (requestUrl.hostname.toLowerCase() !== "www.foreachtek.com") {
    return next();
  }

  // 百度站点文件验证必须保持原始 .html 地址，并直接返回 200。
  if (requestUrl.pathname === BAIDU_VERIFY_PATH) {
    return new Response(
      method === "HEAD" ? null : BAIDU_VERIFY_CONTENT,
      {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      },
    );
  }

  // 今日头条站点文件验证必须保持原始 .html 地址，并直接返回 200。
  if (requestUrl.pathname === BYTEDANCE_VERIFY_PATH) {
    return new Response(
      method === "HEAD" ? null : BYTEDANCE_VERIFY_CONTENT,
      {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      },
    );
  }

  const targetPath = LEGACY_REDIRECTS.get(requestUrl.pathname);

  if (!targetPath) {
    return next();
  }

  const targetUrl = new URL(requestUrl);

  targetUrl.protocol = "https:";
  targetUrl.hostname = "www.foreachtek.com";
  targetUrl.port = "";
  targetUrl.pathname = targetPath;
  targetUrl.search = "";
  targetUrl.hash = "";

  return new Response(null, {
    status: 301,
    headers: {
      Location: targetUrl.toString(),
    },
  });
};
