import Image from "next/image";
import type { ReactNode } from "react";
import { dpl30RearMounting } from "@/data/resources/technical-articles/topics/dpl30-rear-mounting";
import type { TopicLocale } from "@/data/resources/technical-articles/topics/topic-copy";
import { rich } from "./TopicElements";
import styles from "./DiaphragmTopic.module.css";

export function BrushedPumpFigure({ id, view, alt, caption, originalTitle, children }: {
  id: string; view: "rear-mounting" | "top"; alt: string; caption: string; originalTitle?: string; children: ReactNode;
}) {
  const file = `/images/products/pumps/diaphragm-pumps/dpl30/images/dpl30-brushed-liquid-diaphragm-pump-${view}-view.webp`;
  const photo = <Image src={file} width={800} height={800} unoptimized alt={alt} />;
  return (
    <figure id={id} className={styles.diagram + " " + styles.annotatedFigure}>
      <div className={styles.annotatedImage}>
        {originalTitle ? (
          <a href={file} target="_blank" rel="noopener" title={originalTitle}>{photo}</a>
        ) : photo}
        {/* Align the callouts with the original 800 × 800 product photos. */}
        <svg aria-hidden="true" viewBox="0 0 800 800" textAnchor="middle" fontSize="44" fontWeight="600">
          {children}
        </svg>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

// Keep dimensions and the complete screw designation together on narrow screens.
function keepUnits(text: string) {
  return text.replace(/(?:ST3 × )?\d+ (?:mm|мм)/g, value => value.replaceAll(" ", "\u00a0"));
}

export function Dpl30RearMounting({ locale }: { locale: Exclude<TopicLocale, "zh-CN"> }) {
  const { screws, alignment, alt, caption, label } = dpl30RearMounting[locale];
  return (
    <>
      <p>{rich(keepUnits(screws))}</p>
      <p>{keepUnits(alignment)}</p>
      <BrushedPumpFigure id="dpl30-rear-mounting" view="rear-mounting" alt={alt} caption={caption}>
        <g color="#c02e20">
          {label.map((line, index) => (
            <text key={line} x="113" y={202 - 43 * (label.length - 1 - index)} fontSize={label.length === 1 ? 38 : 34}>
              {line}
            </text>
          ))}
          <path d="M208 220H74L131 342" />
          <circle cx="144" cy="369" r="30" />
          <circle cx="460" cy="399" r="30" />
          <circle cx="146" cy="643" r="30" />
          <circle cx="459" cy="684" r="30" />
        </g>
      </BrushedPumpFigure>
    </>
  );
}
