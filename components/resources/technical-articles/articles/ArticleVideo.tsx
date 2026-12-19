import Link from "next/link";
import type { VideoGuideDetail } from "@/data/resources/installation-guide/video-guide-detail.types";
import styles from "./FemaleThreadOverviewVideo.module.css";

type ArticleVideoProps = {
  video: VideoGuideDetail;
  locale: string;
  caption?: string;
};

export default function ArticleVideo({ video, locale, caption }: ArticleVideoProps) {
  const embedUrl = new URL(video.embedUrl);
  embedUrl.searchParams.set("hl", locale);
  embedUrl.searchParams.set("cc_lang_pref", locale);
  const duration = video.duration.replace(/^PT(?:(\d+)M)?(\d+)S$/, (_match, minutes = "0", seconds: string) => `${minutes}:${seconds.padStart(2, "0")}`);

  return (
    <figure className={styles.figure}>
      <iframe
        className={styles.player}
        src={embedUrl.toString()}
        title={caption ?? video.caption}
        width={1280}
        height={720}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <figcaption className={styles.caption}>
        {caption ?? <Link href={video.detailHref}>{video.caption}</Link>} · <time dateTime={video.duration}>{duration}</time> · FOREACH
      </figcaption>
    </figure>
  );
}
