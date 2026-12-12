"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { ProductSelectionFilterOption } from "./product-selection-ui.types";
import styles from "./FittingCatalogueZh.module.css";

export type FittingCatalogueType = {
  id: string;
  groups: {
    slug?: string;
    name: string;
    nameLanguage?: string;
    href?: string;
    hrefLanguage?: string;
    description: string;
    descriptionLanguage?: string;
    image?: { src: string; alt: string; alignLeft?: boolean };
    catalogueImage?: { src: string; alt: string; alignLeft?: boolean };
    compactImage?: boolean;
    blackPhotoBackground?: boolean;
    fullBleedPhoto?: boolean;
    photoBackdrop?: string;
    photoBackground?: string;
  }[];
};

export function FittingCatalogueFilterRow({ label, options, selected, onChange, getOptionHref, locale = "zh" }: {
  label: string;
  options: readonly ProductSelectionFilterOption[];
  selected?: string;
  onChange: (value: string) => void;
  getOptionHref: (value: string) => string | undefined;
  locale?: "zh" | "en";
}) {
  return (
    <div className={styles.typeFilters} role="group" aria-label={label}>
      <span className={styles.typeFilterLabel} aria-hidden="true">{label}{locale === "en" ? ":" : "："}</span>
      <div className={styles.typeFilterOptions}>
        {options.map(({ value, label }) => {
          const active = selected === value;
          const href = active ? undefined : getOptionHref(value);
          const content = <><span className={styles.typeFilterBox} aria-hidden="true" />{label}</>;
          return href ? (
            <Link key={value} href={href} scroll={false} className={styles.typeFilter}>{content}</Link>
          ) : (
            <button key={value} type="button" className={styles.typeFilter} aria-pressed={active} onClick={() => onChange(value)}>
              {content}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function FittingCatalogueZh({ types, modelCardTypography, compactDesktopTypography }: {
  types: readonly FittingCatalogueType[];
  modelCardTypography?: boolean;
  compactDesktopTypography?: boolean;
}) {
  const catalogueClass = [
    styles.catalogue,
    modelCardTypography && styles.modelCardTypography,
    compactDesktopTypography && styles.compactDesktopTypography,
  ].filter(Boolean).join(" ");

  return (
    <ul className={catalogueClass}>
      {types.flatMap(type => type.groups).map(group => {
        const { photoBackdrop, photoBackground } = group;
        const background = photoBackground ?? (photoBackdrop ? 'url("' + photoBackdrop + '")' : undefined);
        const cardClass = [styles.groupCard, group.blackPhotoBackground && styles.blackPhotoBackground, group.fullBleedPhoto && styles.fullBleedPhoto].filter(Boolean).join(" ");
        const mediaClass = background ? styles.cardMedia + " " + styles.extendedPhoto : styles.cardMedia;
        const mediaStyle = background ? {
          "--photo-backdrop": background,
        } as CSSProperties : undefined;
        const cardImage = group.catalogueImage ?? group.image;
        const image = cardImage && (
          <Image
            src={cardImage.src}
            alt={cardImage.alt}
            fill
            sizes="(max-width: 760px) 40vw, (max-width: 900px) 58vw, 360px"
            className={group.compactImage ? styles.compactImage : undefined}
            style={cardImage.alignLeft ? { transformOrigin: "left center", objectPosition: "left center" } : undefined}
          />
        );

        const content = (
          <>
            {image && (
              <div className={mediaClass} style={mediaStyle}>
                <div className={styles.cardImage}>{image}</div>
              </div>
            )}
            <div className={styles.cardContent}>
              <h2 className={styles.cardTitle} lang={group.nameLanguage}>{group.name}</h2>
              <p lang={group.descriptionLanguage}>{group.description}</p>
            </div>
          </>
        );

        return (
          <li key={`${group.href ?? ""}:${group.name}`}>
            {group.href ? (
              <Link className={cardClass} href={group.href} hrefLang={group.hrefLanguage} prefetch={false} aria-label={group.name}>
                {content}
              </Link>
            ) : (
              <div className={cardClass}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
