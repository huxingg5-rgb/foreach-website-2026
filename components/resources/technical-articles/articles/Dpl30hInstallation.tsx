import Image from "next/image";
import { artRoot, diagrams } from "@/data/resources/technical-articles/instrument-fluidics/dpl30h-installation-media.zh";
import { installationTexts, type InstallationLocale } from "@/data/resources/technical-articles/instrument-fluidics/dpl30h-installation-locales";
import { Dpl30hLabels } from "./Dpl30hLabels";
import { Dpl30hChecklist } from "./Dpl30hChecklist";
import editorial from "./RplSelectionArticle.module.css";
import styles from "./Dpl30hInstallation.module.css";

type Locale = InstallationLocale | "zh-CN";

export function Dpl30hDemo({ locale }: { locale: Locale }) {
  const t = locale === "zh-CN" ? null : installationTexts[locale];
  return <>
    <div className={styles.demo}>
      <picture>
        <source media="(prefers-reduced-motion: reduce), print" srcSet={`${artRoot}/stage-0.webp`} />
        <Image src={`${artRoot}/assembly.gif`} width={1080} height={672} unoptimized
          alt={t?.animation[3] ?? "DPL30H-BS 进液口装配示意：硬管先穿螺帽和卡套，插入接管柱后推好卡套，保持硬管不动并旋紧螺帽。"} />
      </picture>
      {t && <Dpl30hLabels text={t} height={530 * 672 / 1080} />}
    </div>
    <p className={styles.videoJump}><a href="#dpl30h-video">{t?.jump ?? "看左侧出液口锁紧实拍（约 15 秒）"}</a></p>
  </>;
}

export function Dpl30hVideo({ locale }: { locale: InstallationLocale }) {
  const t = installationTexts[locale];
  const videoUrl = "/videos/installation-guide/dpl30h-hard-tube-installation.mp4";
  const thumbnail = "/images/resources/installation-guide/dpl30h-hard-tube-installation.webp";
  return (
    <video className={styles.clip} controls playsInline preload="none" width={1080} height={1080}
      aria-label={t.videoTitle} src={videoUrl} poster={thumbnail}>
      <track default kind="captions" srcLang={locale} src={videoUrl.replace(/\.mp4$/, `.${locale}.vtt`)} />
      <a href={videoUrl}>{t.play}</a>
    </video>
  );
}

function Dpl30hTutorial({ locale }: { locale: Locale }) {
  if (locale === "zh-CN") {
    const url = "/videos/installation-guide/zh/dpl30h-hard-tube-installation.mp4";
    return (
      <figure className={styles.tutorial} data-article-video id="dpl30h-video">
        <video src={url} poster="/images/resources/installation-guide/zh/dpl30h-hard-tube-installation.webp"
          aria-label="DPL30H-BS 出液管安装实拍" controls playsInline preload="none" width={1920} height={1080}>
          <a href={url}>播放安装视频</a>
        </video>
        <figcaption>DPL30H-BS 出液管安装实拍 · 约 15 秒</figcaption>
      </figure>
    );
  }
  const t = installationTexts[locale];
  return (
    <figure className={styles.tutorial} data-article-video id="dpl30h-video">
      <Dpl30hVideo locale={locale} />
      <figcaption>{t.videoTitle} · {t.duration}</figcaption>
    </figure>
  );
}

export function Dpl30hChecks({ items, locale }: { items: readonly string[]; locale: Locale }) {
  const labels = locale === "zh-CN" ? ["通电前逐项核对", "已核对", "重新核对"] as const : installationTexts[locale].checklist;
  return <Dpl30hChecklist items={items} labels={labels} chinese={locale === "zh-CN"} />;
}

export function Dpl30hDiagram({ index, locale, alt, caption }: {
  index: number; locale: Locale; alt: string; caption: string;
}) {
  const file = diagrams[index];
  const aspectRatio = `${file.width} / ${file.height}`;
  const panel = (second: boolean) => (
    <span aria-hidden={second || undefined}>
      <span className={styles.plate}>
        <Image src={file.src} width={file.width} height={file.height} style={{ aspectRatio }}
          alt={second ? "" : alt} sizes="(max-width: 600px) 190vw, 800px" />
        {locale !== "zh-CN" && <Dpl30hLabels index={index} text={installationTexts[locale]} height={530 * file.height / file.width} />}
      </span>
    </span>
  );
  return <>
    <div className={editorial.gallery} data-article-gallery>
      <figure data-article-figure>
        <div className={styles.diagram} data-pair={file.pair}>
          {panel(false)}
          {file.pair && panel(true)}
        </div>
        <figcaption>{caption}</figcaption>
      </figure>
    </div>
    {file.tutorial && <Dpl30hTutorial locale={locale} />}
  </>;
}
