"use client";

import { useState } from "react";
import staticPreviews from "@/data/products/configurator/quick-connect-static-preview-assets.json";
import type { QuickConnectCategoryPart } from "@/data/products/configurator/quick-connect-category-pairing";
import styles from "@/components/products/configurator/LuerAssemblyPreview.module.css";
import categoryStyles from "./QuickConnectCategoryProductView.module.css";

type SideArtwork = {
  url: string;
  bounds: { min: readonly number[]; max: readonly number[] };
};

const artworkByModel: Readonly<Partial<Record<string, SideArtwork>>> = staticPreviews.products;

type Props = {
  male: QuickConnectCategoryPart;
  female: QuickConnectCategoryPart;
  locale: "zh-CN" | "en";
};

export default function QuickConnectAssemblyPreview({ male, female, locale }: Props) {
  const [artworkFailed, setArtworkFailed] = useState(false);
  const models = male.model + " + " + female.model;
  const zh = locale === "zh-CN";
  const title = (zh ? "快插接头组合预览 " : "Quick-disconnect assembly preview ") + models;
  const maleArtwork = artworkByModel[male.model];
  const femaleArtwork = artworkByModel[female.model];
  const artwork = maleArtwork && femaleArtwork && !artworkFailed ? { male: maleArtwork, female: femaleArtwork } : null;

  return (
    <figure className={styles.figure + " " + styles.hero}
      data-quick-connect-assembly-preview={artwork ? "joined" : "separate"} data-assembly-models={models}>
      <div className={styles.stage}>
        {artwork ? (
          <JoinedParts {...artwork} title={title} onError={() => setArtworkFailed(true)} />
        ) : (
          <div className={categoryStyles.fallbackParts}>
            {[male, female].map(part => (
              <div key={part.model}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={categoryStyles.fallbackPhoto + (part.genderCode === "P" ? " " + categoryStyles.mirrored : "")}
                  src={part.imagePath} alt={part.model} />
                <span translate="no">{part.model}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      {!artwork && (
        <figcaption className={styles.note}>
          {zh ? "此组合暂无对接图，展示所选公端和母端。" : "A connected view is unavailable for this pair. The selected ends are shown separately."}
        </figcaption>
      )}
    </figure>
  );
}

function JoinedParts({ male, female, title, onError }: {
  male: SideArtwork;
  female: SideArtwork;
  title: string;
  onError: () => void;
}) {
  // The prepared side views share the same locking datum and millimetre scale.
  const left = Math.min(male.bounds.min[0], female.bounds.min[0]);
  const right = Math.max(male.bounds.max[0], female.bounds.max[0]);
  const bottom = Math.min(male.bounds.min[1], female.bounds.min[1]);
  const top = Math.max(male.bounds.max[1], female.bounds.max[1]);
  const width = right - left;
  const height = top - bottom;
  const padding = Math.max(width, height) * 0.12;
  const viewBox = [left - padding, -top - padding, width + 2 * padding, height + 2 * padding].join(" ");

  return <svg className={styles.canvas} viewBox={viewBox} role="img" aria-label={title} onErrorCapture={onError}>
    {[male, female].map(({ url, bounds }) => (
      <image key={url} href={url} x={bounds.min[0]} y={-bounds.max[1]}
        width={bounds.max[0] - bounds.min[0]} height={bounds.max[1] - bounds.min[1]} preserveAspectRatio="none" />
    ))}
  </svg>;
}
