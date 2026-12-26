import { Dpl30hChecks, Dpl30hDemo, Dpl30hDiagram } from "./Dpl30hInstallation";
import { diagrams as installationDiagrams } from "@/data/resources/technical-articles/instrument-fluidics/dpl30h-installation-media.zh";
import { dpl30hInstallationSlug, dpl30hInstallationIntlSlug, vacuumPumpDownSlug } from "@/data/resources/technical-articles/technical-article-availability";
import { getPumpDownWidgets } from "./PumpDownArticle";
import { getLocalizedTechnicalFormula } from "@/data/resources/technical-articles/localized-formula-text";
import Image from "next/image";
import Link from "next/link";
import ArticleBackLink from "../ArticleBackLink";
import { Fragment, type ReactNode } from "react";
import type {
  DiaphragmPumpEngineeringArticleCopy,
  EngineeringArticleBlock,
  EngineeringArticleFaqItem,
} from "@/data/resources/technical-articles/diaphragm-pump-engineering-article.types";
import { ArticleEnhancements, ArticleShare } from "./RplSelectionArticleControls";
import { ArticleTocDisclosure } from "./ArticleTocDisclosure";
import type { TechnicalArticleLocale } from "@/data/resources/technical-articles/technical-articles.types";
import { rplArticleUi } from "@/data/resources/technical-articles/rpl-selection-locales/ui";
import { getRplSelectionProducts } from "@/data/resources/technical-articles/rpl-valveless-metering-pump-selection.article";
import newsArticleStyles from "@/components/resources/news/NewsArticleClient.module.css";
import styles from "./RplSelectionArticle.module.css";
import QuickDisconnectDiagram from "./QuickDisconnectDiagram";
import BarbedExpansionDiagram from "./BarbedExpansionDiagram";
import SamplingProbeDiagram from "./SamplingProbeDiagram";
import HmdDiagram from "./HmdDiagram";

const germanFigureSources: Readonly<Partial<Record<string, string>>> = {
  "/images/resources/technical-articles/what-is-a-programmable-pipetting-pump/tip-interface-reference-en.png":
    "/images/resources/technical-articles/what-is-a-programmable-pipetting-pump/tip-interface-reference-de.svg",
  "/images/resources/technical-articles/what-is-a-programmable-syringe-pump/fluid-cycle-en.svg":
    "/images/resources/technical-articles/what-is-a-programmable-syringe-pump/fluid-cycle-de.svg",
  "/images/resources/technical-articles/rotary-valves/rotary-selector-10-channels.en.svg":
    "/images/resources/technical-articles/rotary-valves/rotary-selector-10-channels.de.svg",
  "/images/resources/technical-articles/rotary-valves/rotary-selector-16-channels.en.svg":
    "/images/resources/technical-articles/rotary-valves/rotary-selector-16-channels.de.svg",
  "/images/resources/technical-articles/rotary-valves/rotary-selector-24-channels.en.svg":
    "/images/resources/technical-articles/rotary-valves/rotary-selector-24-channels.de.svg",
};

const sectionIds = ["parameters", "models", "task", "validation", "faq"] as const;
type RplArticleLocale = TechnicalArticleLocale | "de" | "it" | "hi";

export type RplArticleSectionNavigationItem = {
  id: string;
  label: string;
  children?: readonly { id: string; label: string }[];
};

type RplArticleFaq = {
  id: string;
  label: string;
  items: readonly EngineeringArticleFaqItem[];
};

function renderBlock(block: EngineeringArticleBlock, key: number, headerLinks?: ReadonlyMap<string, string>, headingId?: string, locale: RplArticleLocale = "zh-CN"): ReactNode {
  const diagramLocale = locale === "it" ? "en" : locale;
  switch (block.type) {
    case "paragraph": return <p key={key}>{block.lead && block.text.startsWith(block.lead)
      ? <><strong>{block.lead}</strong>{block.text.slice(block.lead.length)}</>
      : block.text}</p>;
    case "subheading": return <h3 className={styles.topicHeading} id={headingId} key={key}><span className={styles.topicMarker} aria-hidden="true" /><span>{block.title}</span></h3>;
    case "formula": return <div className={styles.formula} key={key}><p>{getLocalizedTechnicalFormula(block.expression, locale)}</p>{block.note && <p className={styles.note}>{block.note}</p>}</div>;
    case "notice": return <aside className={styles.notice} key={key}>{block.label && <p>{block.label}</p>}<p>{block.text}</p></aside>;
    case "figure": return (
      <figure key={key} data-article-figure aria-label={block.flowNodes || block.hmdDiagram ? block.alt : undefined} data-square={block.width === block.height ? "true" : undefined}>
        {block.hmdDiagram ? <HmdDiagram kind={block.hmdDiagram} locale={locale} /> : block.samplingProbeDiagram && diagramLocale !== "zh-CN"
          ? <SamplingProbeDiagram kind={block.samplingProbeDiagram} locale={diagramLocale} src={block.src} alt={block.alt} width={block.width} height={block.height} />
          : block.barbExpansionDiagram ? <BarbedExpansionDiagram kind={block.barbExpansionDiagram} locale={locale} /> : block.quickDisconnectDiagram ? <QuickDisconnectDiagram kind={block.quickDisconnectDiagram} locale={locale} /> : block.flowNodes ? <ol className={styles.flowDiagram} data-nodes={block.flowNodes.length} aria-label={block.alt}>
          {block.flowNodes.map((node, index) => <li key={node.label}>
            {index > 0 && <span className={styles.flowArrow} aria-hidden="true">→</span>}
            <strong>{node.label}</strong><span>{node.detail}</span>
          </li>)}
        </ol> : block.productViews ? <div className={styles.dimensionLayout}>
          <div className={styles.productViews}>
            {block.productViews.map(view => <div className={styles.productCrop} data-reverse={view.reverse || undefined} key={view.src}>
              <Image src={view.src} alt={view.alt} width={800} height={800} sizes="(max-width: 600px) 70vw, 480px" />
            </div>)}
          </div>
          <Image className={styles.dimensionDrawing} src={block.src} alt={block.alt} width={block.width} height={block.height} sizes="(max-width: 600px) 90vw, 360px" />
        </div> : block.imageTitle ? <div className={styles.originalChart} data-localized-chart style={{ aspectRatio: `${block.width} / ${block.height}` }}>
          <Image src={block.src} alt={block.alt} width={block.width} height={block.height} sizes="(max-width: 820px) 100vw, 790px" />
          <span className={styles.chartTitle} data-chart-title aria-hidden="true">{block.imageTitle}</span>
        </div> : <Image
          src={locale === "de" ? germanFigureSources[block.src] ?? block.src : block.src}
          alt={block.alt}
          width={block.width}
          height={block.height}
          sizes={block.width === block.height ? "(max-width: 700px) 100vw, 620px" : "(max-width: 820px) 100vw, 790px"}
        />}
        <figcaption>
          {block.captionHref ? <a href={block.captionHref} hrefLang={block.captionHrefLang}>{block.caption}</a> : block.caption}
          {block.captionDescription && <span className={styles.captionDescription}>{block.captionDescription}</span>}
        </figcaption>
        {block.link && <Link className={styles.figureLink} href={block.link.href} hrefLang={block.link.hrefLang}>{block.link.label}<span aria-hidden="true"> →</span></Link>}
      </figure>
    );
    case "table": return renderTable(block, key, undefined, headerLinks);
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return <List className={block.ordered ? styles.numberedList : undefined} key={key}>{block.items.map((item, index) => <li key={index}>{item}</li>)}</List>;
    }
    case "links": {
      if (block.ordered) {
        return <ol className={`${styles.numberedList} ${styles.resourceList}`} key={key}>{block.items.map((item, index) => <li key={index}>{item.prefix}<a href={item.href} hrefLang={item.hrefLang}>{item.label}</a>{item.suffix}</li>)}</ol>;
      }
      return <p key={key}>{block.items.map((item, index) => <Fragment key={index}>{item.prefix}<a href={item.href} hrefLang={item.hrefLang}>{item.label}</a>{item.suffix}</Fragment>)}</p>;
    }
  }
}

function renderTable(block: Extract<EngineeringArticleBlock, { type: "table" }>, key: number, caption?: string, headerLinks?: ReadonlyMap<string, string>) {
  return (
    <div className={styles.tableWrap} key={key} tabIndex={0} role="region" aria-label={caption ?? block.headers.join(" / ")}>
      <table data-columns={block.headers.length}>
        {caption && <caption>{caption}</caption>}
        <thead><tr>{block.headers.map((cell, index) => <th scope="col" key={index}>{headerLinks?.has(cell) ? <a href={headerLinks.get(cell)}>{cell}</a> : cell}</th>)}</tr></thead>
        <tbody>{block.rows.map((row, index) => <tr key={index}>{row.map((cell, column) => column === 0
          ? <th scope="row" key={column}>{cell}</th>
          : <td key={column}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function renderBlocks(blocks: readonly EngineeringArticleBlock[], headerLinks?: ReadonlyMap<string, string>, subheadingIds?: readonly string[], locale: RplArticleLocale = "zh-CN") {
  const nodes: ReactNode[] = [];
  let subheadingIndex = 0;
  for (let index = 0; index < blocks.length; index++) {
    const block = blocks[index];
    const next = blocks[index + 1];
    if (block.type === "paragraph" && next?.type === "table") {
      nodes.push(renderTable(next, index, block.text, headerLinks));
      index++;
    } else if (block.type === "figure") {
      const figures: ReactNode[] = [];
      const start = index;
      while (blocks[index]?.type === "figure") {
        figures.push(renderBlock(blocks[index], index, undefined, undefined, locale));
        index++;
      }
      nodes.push(<div className={styles.gallery} data-article-gallery key={start}>{figures}</div>);
      index--;
    } else {
      const headingId = block.type === "subheading" ? subheadingIds?.[subheadingIndex++] : undefined;
      nodes.push(renderBlock(block, index, headerLinks, headingId, locale));
    }
  }
  return nodes;
}

function renderDisclosures(blocks: readonly EngineeringArticleBlock[], useHeadings = false) {
  return <div className={styles.faq}>{blocks.map((block, index) => {
    const answer = blocks[index + 1];
    if (block.type !== "subheading" || (answer?.type !== "paragraph" && answer?.type !== "links")) return null;
    return <details key={index} open={index === 0}>
      <summary>{useHeadings ? <h3>{block.title}</h3> : block.title}</summary>
      {answer.type === "links" ? renderBlock(answer, index) : <p>{answer.text}</p>}
    </details>;
  })}</div>;
}

function renderInstallationSection(blocks: readonly EngineeringArticleBlock[], id: string, locale: RplArticleLocale) {
  if (id === "sec6") {
    // Symptoms use the site's standard disclosure style, without emitting a separate FAQ schema.
    return <>{renderBlocks(blocks.slice(0, 1), undefined, undefined, locale)}{renderDisclosures(blocks.slice(1), locale === "zh-CN")}</>;
  }
  // Only sections 2–5 contain numbered steps. The tube dimensions in section 1 are not a step.
  let step = (Number(id.slice(3)) - 2) * 2;
  return blocks.map((block, index) => {
    if (block.type === "list") return <Dpl30hChecks key={index} items={block.items} locale={locale} />;
    if (block.type === "figure") {
      const diagram = installationDiagrams.findIndex(item => item.src === block.src);
      if (diagram !== -1) return <Dpl30hDiagram key={index} index={diagram} locale={locale} alt={block.alt} caption={block.caption} />;
    }
    const ids = id !== "sec1" && block.type === "subheading" ? [`dh-step-${++step}`] : undefined;
    return <Fragment key={index}>{renderBlocks([block], undefined, ids, locale)}</Fragment>;
  });
}

function renderSection(blocks: readonly EngineeringArticleBlock[], id: string, modelLinks: ReadonlyMap<string, string>, subheadingIds?: readonly string[], locale: RplArticleLocale = "zh-CN") {
  if (id === "faq") {
    return <div className={styles.faq}>{blocks.map((block, index) => {
      const answer = blocks[index + 1];
      return block.type === "subheading" && answer?.type === "paragraph"
        ? <details key={index} open={index === 0}><summary>{block.title}</summary><p>{answer.text}</p></details>
        : null;
    })}</div>;
  }
  if (id === "validation") {
    const firstHeading = blocks.findIndex(block => block.type === "subheading");
    const tableIndex = blocks.findIndex(block => block.type === "table");
    const end = tableIndex - 1; // The paragraph before the table becomes its caption.
    const steps: { heading: string; blocks: EngineeringArticleBlock[] }[] = [];
    for (const block of blocks.slice(firstHeading, end)) {
      if (block.type === "subheading") steps.push({ heading: block.title, blocks: [] });
      else steps[steps.length - 1]?.blocks.push(block);
    }
    return <>
      {renderBlocks(blocks.slice(0, firstHeading), undefined, undefined, locale)}
      <ol className={styles.steps}>{steps.map(step => <li key={step.heading}><h3>{step.heading}</h3>{renderBlocks(step.blocks, undefined, undefined, locale)}</li>)}</ol>
      {renderBlocks(blocks.slice(end), undefined, undefined, locale)}
    </>;
  }
  return renderBlocks(blocks, id === "models" ? modelLinks : undefined, subheadingIds, locale);
}

/** Opt-in editorial template first used by the RPL guide and reusable by selected technical articles. */
export default function RplSelectionArticle({
  copy,
  date,
  locale,
  listHref,
  backText,
  articleId = "rpl-selection",
  sectionNavigation: suppliedSectionNavigation,
  faq,
  modelLinks: suppliedModelLinks,
  className,
  leadContent,
  afterLeadContent,
  relatedProducts,
  inquiryForm,
  afterBody,
}: {
  copy: DiaphragmPumpEngineeringArticleCopy;
  date: string;
  locale: RplArticleLocale;
  listHref: string;
  backText: string;
  articleId?: string;
  sectionNavigation?: readonly RplArticleSectionNavigationItem[];
  faq?: RplArticleFaq;
  modelLinks?: ReadonlyMap<string, string>;
  className?: string;
  leadContent?: ReactNode;
  afterLeadContent?: ReactNode;
  relatedProducts?: ReactNode;
  /** One form after the body in reading order, promoted to the right column on wide screens. */
  inquiryForm?: ReactNode;
  /** Optional content rendered after the last section (e.g. a booking call to action). */
  afterBody?: ReactNode;
}) {
  const ui = rplArticleUi[locale];
  const defaultModelLinks = new Map(getRplSelectionProducts(locale === "de" || locale === "it" || locale === "hi" ? "en" : locale).map(product => [product.name, product.href]));
  const modelLinks = suppliedModelLinks ?? defaultModelLinks;
  const defaultSectionNavigation = sectionIds.map((id, index) => ({ id, label: ui.sections[index] }));
  const sectionNavigation: RplArticleSectionNavigationItem[] = copy.sections.map((section, index) => {
    const navigation = suppliedSectionNavigation?.[index] ??
      defaultSectionNavigation[index] ?? {
        id: `section-${index + 1}`,
        label: section.title,
      };
    return { ...navigation, label: section.tocLabel ?? navigation.label };
  });
  const fullNavigation = [...sectionNavigation];
  if (faq?.items.length) fullNavigation.push({ id: faq.id, label: copy.faqTocLabel ?? faq.label });
  const pumpDown = articleId === vacuumPumpDownSlug ? getPumpDownWidgets(locale) : undefined;
  const reading = copy.furtherReading;
  if (reading) fullNavigation.push({ id: "further-reading", label: reading.tocLabel ?? reading.title });
  const tocLinks = fullNavigation.some(item => item.children?.length) ? (
    <ul className={styles.tocList}>
      {fullNavigation.map((item, index) => (
        <li key={item.id}>
          <a href={`#${item.id}`} data-toc-link aria-current={index === 0 ? "location" : undefined}><span>{String(index + 1).padStart(2, "0")}</span>{item.label}</a>
          {item.children?.length ? (
            <ul className={styles.tocChildren}>
              {item.children.map(child => <li key={child.id}><a href={`#${child.id}`} data-toc-link>{child.label}</a></li>)}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  ) : fullNavigation.map((item, index) => <a key={item.id} href={`#${item.id}`} data-toc-link aria-current={index === 0 ? "location" : undefined}><span>{String(index + 1).padStart(2, "0")}</span>{item.label}</a>);
  const titleId = `${articleId}-article-title`;
  const formattedDate = new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
  return (
    <>
      <div className={`${newsArticleStyles.page} ${styles.backNav}`}>
        <ArticleBackLink className={newsArticleStyles.backLink} href={listHref}>
          {`< ${backText}`}
        </ArticleBackLink>
      </div>
    <main className={[styles.root, className].filter(Boolean).join(" ")} id={`${articleId}-article`} lang={pumpDown ? locale : undefined} data-editorial-article>
      <article className={styles.layout} aria-labelledby={titleId} data-has-related-products={relatedProducts || inquiryForm ? true : undefined}>
        <header className={styles.header} data-article-header>
          <h1 id={titleId}>{copy.metadata.title}</h1>
          <time className={styles.date} dateTime={date}>{formattedDate}</time>
          <div className={`${styles.meta} ${locale === "zh-CN" ? styles.metaWithoutShare : ""}`} data-article-meta>
            <span className={styles.rule} data-meta-rule aria-hidden="true" />
            {locale !== "zh-CN" && <ArticleShare title={copy.metadata.title} locale={locale} />}
          </div>
          <div className={styles.intro}>
            {leadContent ?? renderBlocks(copy.leadBlocks, undefined, undefined, locale)}
            {(articleId === dpl30hInstallationSlug || articleId === dpl30hInstallationIntlSlug) ? <Dpl30hDemo locale={locale} /> : pumpDown?.afterLeadContent ?? afterLeadContent}
          </div>
        </header>
        <aside className={styles.sidebar} data-article-sidebar>
          <nav className={styles.toc} aria-label={ui.contents}>
            {inquiryForm ? (
              <ArticleTocDisclosure label={ui.contents}>{tocLinks}</ArticleTocDisclosure>
            ) : (
              <>
                <p className={styles.tocLabel} data-toc-label>{ui.contents}</p>
                {tocLinks}
              </>
            )}
          </nav>
        </aside>
        {!inquiryForm && relatedProducts}
        <div className={styles.body} data-article-body>
          {copy.sections.map((section, index) => {
            const id = sectionNavigation[index].id;
            return <section id={id} key={id} aria-labelledby={`${id}-title`}><h2 className={styles.numberedHeading} id={`${id}-title`}><span className={styles.sectionNumber}>{String(index + 1).padStart(2, "0")}</span><span>{section.title}</span></h2>{(articleId === dpl30hInstallationSlug || articleId === dpl30hInstallationIntlSlug) ? renderInstallationSection(section.blocks, id, locale) : renderSection(section.blocks, id, modelLinks, sectionNavigation[index].children?.map(child => child.id), locale)}{pumpDown?.sectionFooters[id]}</section>;
          })}
          {faq?.items.length ? (
            <section id={faq.id} aria-labelledby={`${faq.id}-title`}>
              <h2 className={styles.numberedHeading} id={`${faq.id}-title`}>
                <span className={styles.sectionNumber}>{String(copy.sections.length + 1).padStart(2, "0")}</span>
                <span>{faq.label}</span>
              </h2>
              <div className={styles.faq}>
                {faq.items.map((item, index) => (
                  <details key={item.question} open={index === 0}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}
          {reading && (
            <section id="further-reading" aria-labelledby="further-reading-title">
              <h2 className={styles.numberedHeading} id="further-reading-title">
                <span className={styles.sectionNumber}>{String(fullNavigation.length).padStart(2, "0")}</span>
                <span>{reading.title}</span>
              </h2>
              {renderBlocks(reading.blocks, undefined, undefined, locale)}
            </section>
          )}
          {afterBody}
        </div>
        {inquiryForm}
      </article>
      <ArticleEnhancements articleId={articleId} locale={locale} />
    </main>
    </>
  );
}
