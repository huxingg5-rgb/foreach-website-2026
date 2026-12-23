import {
  ArticleLink,
  BranchExample,
  Chapter,
  FlowEquation,
  ModelTable,
  PrincipleFigure,
  PumpTypeLinks,
  PumpDatasheets,
  RelatedVideos,
  Sub,
  TestChecklist,
  TopicFigure,
  TubeCase,
} from "./TopicElements";
import styles from "./DiaphragmTopic.module.css";

import { Fragment, type ReactNode } from "react";
import { getTopicCopy, type TopicLocale } from "@/data/resources/technical-articles/topics/topic-copy";

// Translations can move the emphasis and link within a sentence. URLs stay in the template.
function rich(text: string, link?: (label: string) => ReactNode) {
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(/<(strong|i|a)>(.*?)<\/\1>/g)) {
    const [token, tag, label] = match;
    const start = match.index!;
    parts.push(text.slice(cursor, start));
    const content = tag === "a" ? link?.(label) ?? label
      : tag === "i" ? <i>{label}</i> : <strong>{label}</strong>;
    parts.push(<Fragment key={start}>{content}</Fragment>);
    cursor = start + token.length;
  }
  return [...parts, text.slice(cursor)];
}

export default function DiaphragmChapters({ locale = "zh-CN" }: { locale?: TopicLocale }) {
  const copy = getTopicCopy(locale);
  const t = copy.body;
  return (
    <>
      <Chapter
        locale={locale}
        n={1}
        title={t.ch1}
        readings={["what-is-a-diaphragm-pump", "diaphragm-pump-vs-peristaltic-pump"]}
      >
        <Sub n="1.1">{t.s1_1}</Sub>
        <p>{t.s1_1_1}</p>

        <Sub n="1.2">{t.s1_2}</Sub>
        <p>{t.s1_2_1}</p>

        <Sub n="1.3">{t.s1_3}</Sub>
        <PrincipleFigure locale={locale} />
        <p>{rich(t.s1_3_1)}</p>
        <p>{rich(t.s1_3_2)}</p>

        <Sub n="1.4">{t.s1_4}</Sub>
        <p>{t.s1_4_1}</p>

        <Sub n="1.5">{t.s1_5}</Sub>
        <div className="tableWrap">
          <table aria-labelledby="section-1-5">
            <thead>
              <tr>
                <th scope="col">{t.s1_5_1}</th>
                <th scope="col">{t.s1_5_2}</th>
                <th scope="col">{t.s1_5_3}</th>
                <th scope="col">{t.s1_5_4}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{t.s1_5_5}</th>
                <td data-label={t.s1_5_2}>{t.s1_5_6}</td>
                <td data-label={t.s1_5_3}>{t.s1_5_7}</td>
                <td data-label={t.s1_5_4}>{t.s1_5_8}</td>
              </tr>
              <tr>
                <th scope="row">{t.s1_5_9}</th>
                <td data-label={t.s1_5_2}>{t.s1_5_10}</td>
                <td data-label={t.s1_5_3}>{t.s1_5_11}</td>
                <td data-label={t.s1_5_4}>{t.s1_5_12}</td>
              </tr>
              <tr>
                <th scope="row">{t.s1_5_13}</th>
                <td data-label={t.s1_5_2}>{t.s1_5_14}</td>
                <td data-label={t.s1_5_3}>{t.s1_5_15}</td>
                <td data-label={t.s1_5_4}>{t.s1_5_16}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Chapter>

      <Chapter
        locale={locale}
        n={2}
        title={t.ch2}
        readings={[
          "ivd-waste-liquid-pump-liquid-vs-gas-liquid-diaphragm-pump",
          "diaphragm-pump-pressure-rating-terms",
        ]}
      >
        <Sub n="2.1">{t.s2_1}</Sub>
        <p>{t.s2_1_1}</p>
        <div className="tableWrap">
          <table>
            <caption>{t.s2_1_2}</caption>
            <thead>
              <tr>
                <th scope="col">{t.s2_1_3}</th>
                <th scope="col">{t.s2_1_4}</th>
                <th scope="col">{t.s2_1_5}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{t.s2_1_6}</th>
                <td data-label={t.s2_1_4}>{t.s2_1_7}</td>
                <td data-label={t.s2_1_5}>{t.s2_1_8}</td>
              </tr>
              <tr>
                <th scope="row">{t.s2_1_9}</th>
                <td data-label={t.s2_1_4}>{t.s2_1_10}</td>
                <td data-label={t.s2_1_5}>{t.s2_1_11}</td>
              </tr>
              <tr>
                <th scope="row">{t.s2_1_12}</th>
                <td data-label={t.s2_1_4}>{t.s2_1_13}</td>
                <td data-label={t.s2_1_5}>{t.s2_1_14}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <Sub n="2.2">{t.s2_2}</Sub>
        <p>{rich(t.s2_2_1, (label) => <ArticleLink locale={locale} slug="100-kpa-vs-600-kpa-diaphragm-pump-selection">{label}</ArticleLink>)}</p>

        <Sub n="2.3">{t.s2_3}</Sub>
        <p>{t.s2_3_1}</p>
        <div className="tableWrap">
          <table aria-labelledby="section-2-3">
            <thead>
              <tr>
                <th scope="col">{t.s2_3_2}</th>
                <th scope="col">{t.s2_3_3}</th>
                <th scope="col">{t.s2_3_4}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{t.s2_3_5}</th>
                <td data-label={locale === "zh-CN" ? "有刷电机" : t.s2_3_3}>{t.s2_3_6}</td>
                <td data-label={locale === "zh-CN" ? "无刷电机" : t.s2_3_4}>{t.s2_3_7}</td>
              </tr>
              <tr>
                <th scope="row">{t.s2_3_8}</th>
                <td data-label={locale === "zh-CN" ? "有刷电机" : t.s2_3_3}>{t.s2_3_9}</td>
                <td data-label={locale === "zh-CN" ? "无刷电机" : t.s2_3_4}>{t.s2_3_10}</td>
              </tr>
              <tr>
                <th scope="row">{t.s2_3_11}</th>
                <td data-label={locale === "zh-CN" ? "有刷电机" : t.s2_3_3}>{t.s2_3_12}</td>
                <td data-label={locale === "zh-CN" ? "无刷电机" : t.s2_3_4}>{t.s2_3_13}</td>
              </tr>
              <tr>
                <th scope="row">{t.s2_3_14}</th>
                <td data-label={locale === "zh-CN" ? "有刷电机" : t.s2_3_3}>{t.s2_3_15}</td>
                <td data-label={locale === "zh-CN" ? "无刷电机" : t.s2_3_4}>{t.s2_3_16}</td>
              </tr>
              <tr>
                <th scope="row">{t.s2_3_17}</th>
                <td data-label={locale === "zh-CN" ? "有刷电机" : t.s2_3_3}>{t.s2_3_18}</td>
                <td data-label={locale === "zh-CN" ? "无刷电机" : t.s2_3_4}>{t.s2_3_19}</td>
              </tr>
              <tr>
                <th scope="row">{t.s2_3_20}</th>
                <td data-label={locale === "zh-CN" ? "有刷电机" : t.s2_3_3}>{t.s2_3_21}</td>
                <td data-label={locale === "zh-CN" ? "无刷电机" : t.s2_3_4}>{t.s2_3_22}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{rich(t.s2_3_23)}</p>
        <p>{rich(t.s2_3_24)}</p>
        <RelatedVideos locale={locale} id="pressure-motor-videos" />

        <Sub n="2.4">{t.s2_4}</Sub>
        <p>{t.s2_4_1}</p>
      </Chapter>

      <Chapter
        locale={locale}
        n={3}
        title={t.ch3}
        readings={[
          "300-vs-600-ml-min-diaphragm-pump-selection",
          "high-backpressure-fluid-path-pressure-budget",
          "vacuum-pump-down-time-calculator",
        ]}
      >
        <Sub n="3.1">{t.s3_1}</Sub>
        <p>{rich(t.s3_1_1, (label) => <a href="#models">{label}</a>)}</p>
        <p>{rich(t.s3_1_2)}</p>
        <p>{rich(t.s3_1_3)}</p>
        <p>{rich(t.s3_1_4)}</p>

        <Sub n="3.2">{t.s3_2}</Sub>
        <p>{t.s3_2_1}</p>
        <FlowEquation locale={locale} />
        <p>{rich(t.s3_2_2)}</p>
        <p>{rich(t.s3_2_3)}</p>

        <Sub n="3.3">{t.s3_3}</Sub>
        <p>{rich(t.s3_3_1, (label) => <ArticleLink locale={locale} slug="diaphragm-pump-flow-pressure-curve-guide">{label}</ArticleLink>)}</p>
        <p>{t.s3_3_2}</p>
        <TubeCase locale={locale} text={copy.tube} />
        <TopicFigure locale={locale} name="dpl30" />
        <p>{rich(t.s3_3_3, (label) => <ArticleLink locale={locale} slug="diaphragm-pump-flow-pressure-curve-guide">{label}</ArticleLink>)}</p>

        <Sub n="3.4">{t.s3_4}</Sub>
        <p>{rich(t.s3_4_1, (label) => <ArticleLink locale={locale} slug="self-priming-miniature-liquid-diaphragm-pump-selection">{label}</ArticleLink>)}</p>
        <p>{rich(t.s3_4_2, (label) => <ArticleLink locale={locale} slug="vacuum-pump-down-time-calculator">{label}</ArticleLink>)}</p>
        <TopicFigure locale={locale} name="dpgl800" />
        <p>{rich(t.s3_4_3, (label) => <ArticleLink locale={locale} slug="vacuum-pump-down-time-calculator" anchor="dpgl800-test">{label}</ArticleLink>)}</p>
        <p>{rich(t.s3_4_4)}</p>

        <Sub n="3.5">{t.s3_5}</Sub>
        <p>{rich(t.s3_5_1, (label) => <ArticleLink locale={locale} slug="micro-diaphragm-pump-materials-selection">{label}</ArticleLink>)}</p>

        <Sub n="3.6">{t.s3_6}</Sub>
        <p>{rich(t.s3_6_1, (label) => <ArticleLink locale={locale} slug="brushless-diaphragm-pump-2-wire-vs-5-wire">{label}</ArticleLink>)}</p>

        <Sub n="3.7">{t.s3_7}</Sub>
        <p>{rich(t.s3_7_1, (label) => <ArticleLink locale={locale} slug="micro-diaphragm-pump-continuous-duty-life">{label}</ArticleLink>)}</p>
        <p>{t.s3_7_2}</p>

        <Sub n="3.8">{t.s3_8}</Sub>
        <p>{t.s3_8_1}</p>
        <ModelTable locale={locale} />
        <p>{t.s3_8_2}</p>

        <Sub n="3.9">{t.s3_9}</Sub>
        <p>{rich(t.s3_9_1)}</p>
        <p>{rich(t.s3_9_2, (label) => <ArticleLink locale={locale} slug="dpl30h-high-pressure-liquid-diaphragm-pump-selection-guide">{label}</ArticleLink>)}</p>
        <p>{rich(t.s3_9_3, (label) => <ArticleLink locale={locale} slug="dpgl800-gas-liquid-diaphragm-pump-selection-guide">{label}</ArticleLink>)}</p>
        <p>{rich(t.s3_9_4, (label) => <a href="#checklist">{label}</a>)}</p>
        <RelatedVideos locale={locale} />
      </Chapter>

      <Chapter
        locale={locale}
        n={4}
        title={t.ch4}
        readings={[
          "ivd-cleaning-wash-rinse-pump-diaphragm-pump",
          "life-science-dpl60-600ml-min-diaphragm-pump-selection-guide",
          "inkjet-printer-pumps-micro-diaphragm-pumps",
        ]}
      >
        <p>{t.ch4_1}</p>

        <Sub n="4.1">{t.s4_1}</Sub>
        <p>{rich(t.s4_1_1, (label) => <a href="#section-5-5">{label}</a>)}</p>
        <TopicFigure locale={locale} name="ivd" />
        <p>{rich(t.s4_1_2, (label) => <ArticleLink locale={locale} slug="ivd-waste-aspiration-liquid-pump-vs-vacuum-pump">{label}</ArticleLink>)}</p>
        <p>{rich(t.s4_1_3)}</p>
        <p>{rich(t.s4_1_4)}</p>

        <Sub n="4.2">{t.s4_2}</Sub>
        <p>{rich(t.s4_2_1, (label) => <ArticleLink locale={locale} slug="suction-vs-discharge-resistance-diaphragm-pump">{label}</ArticleLink>)}</p>
        <p>{t.s4_2_2}</p>

        <Sub n="4.3">{t.s4_3}</Sub>
        <p>{t.s4_3_1}</p>

        <Sub n="4.4">{t.s4_4}</Sub>
        <p>{rich(t.s4_4_1, (label) => <ArticleLink locale={locale} slug="ink-circulation-supply-return-pump-diaphragm-pump">{label}</ArticleLink>)}</p>
        <p>{t.s4_4_2}</p>
      </Chapter>

      <Chapter
        locale={locale}
        n={5}
        title={t.ch5}
        readings={[
          "miniature-diaphragm-pump-pulsation-damper-validation",
          "diaphragm-pump-flow-meter-totalizer-error",
        ]}
      >
        <Sub n="5.1">{t.s5_1}</Sub>
        <p>{t.s5_1_1}</p>

        <Sub n="5.2">{t.s5_2}</Sub>
        <p>{rich(t.s5_2_1, (label) => <ArticleLink locale={locale} slug="tube-inner-diameter-affects-diaphragm-pump-flow">{label}</ArticleLink>)}</p>
        <p>{rich(t.s5_2_2, (label) => <ArticleLink locale={locale} slug="dpl30h-high-pressure-liquid-diaphragm-pump-selection-guide">{label}</ArticleLink>)}</p>
        <RelatedVideos locale={locale} id="installation-videos" />

        <Sub n="5.3">{t.s5_3}</Sub>
        <p>{t.s5_3_1}</p>
        <p>{t.s5_3_2}</p>
        <RelatedVideos locale={locale} id="control-videos" />

        <Sub n="5.4">{t.s5_4}</Sub>
        <p>{rich(t.s5_4_1, (label) => <ArticleLink locale={locale} slug="miniature-diaphragm-pump-flow-pulsation-reduction">{label}</ArticleLink>)}</p>

        <Sub n="5.5">{t.s5_5}</Sub>
        <p>{t.s5_5_1}</p>
        <BranchExample locale={locale} />

        <Sub n="5.6">{t.s5_6}</Sub>
        <p>{rich(t.s5_6_1, (label) => <ArticleLink locale={locale} slug="diaphragm-pump-flow-pressure-curve-guide">{label}</ArticleLink>)}</p>
      </Chapter>

      <Chapter
        locale={locale}
        n={6}
        title={t.ch6}
        readings={[
          "diaphragm-pump-flow-drop-reservoir-venting",
          "miniature-liquid-diaphragm-pump-cavitation-diagnosis",
          "miniature-diaphragm-pump-backflow-check-valve",
        ]}
      >
        <Sub n="6.1">{t.s6_1}</Sub>
        <p>{t.s6_1_1}</p>
        <ol className={styles.diagnosis}>
          <li>{rich(t.s6_1_2)}</li>
          <li>{rich(t.s6_1_3, (label) => <ArticleLink locale={locale} slug="diaphragm-pump-flow-drop-reservoir-venting">{label}</ArticleLink>)}</li>
          <li>{rich(t.s6_1_4)}</li>
        </ol>
        <div className="tableWrap">
          <table>
            <caption>{t.s6_1_5}</caption>
            <thead>
              <tr>
                <th scope="col">{t.s6_1_6}</th>
                <th scope="col">{t.s6_1_7}</th>
                <th scope="col">{t.s6_1_8}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{rich(t.s6_1_9, (label) => <ArticleLink locale={locale} slug="300-ml-min-micro-liquid-diaphragm-pump-motor-runs-no-flow">{label}</ArticleLink>)}</th>
                <td data-label={t.s6_1_7}>{t.s6_1_10}</td>
                <td data-label={t.s6_1_8}>{t.s6_1_11}</td>
              </tr>
              <tr>
                <th scope="row">{t.s6_1_12}</th>
                <td data-label={t.s6_1_7}>{t.s6_1_13}</td>
                <td data-label={t.s6_1_8}>{rich(t.s6_1_14, (label) => <ArticleLink locale={locale} slug="diaphragm-pump-multiple-wash-nozzles-flow-balance">{label}</ArticleLink>)}</td>
              </tr>
              <tr>
                <th scope="row">{t.s6_1_15}</th>
                <td data-label={t.s6_1_7}>{t.s6_1_16}</td>
                <td data-label={t.s6_1_8}>{t.s6_1_17}</td>
              </tr>
              <tr>
                <th scope="row">{t.s6_1_18}</th>
                <td data-label={t.s6_1_7}>{t.s6_1_19}</td>
                <td data-label={t.s6_1_8}>{t.s6_1_20}</td>
              </tr>
              <tr>
                <th scope="row">{rich(t.s6_1_21, (label) => <ArticleLink locale={locale} slug="miniature-diaphragm-pump-noise-vibration-reduction">{label}</ArticleLink>)}</th>
                <td data-label={t.s6_1_7}>{t.s6_1_22}</td>
                <td data-label={t.s6_1_8}>{t.s6_1_23}</td>
              </tr>
              <tr>
                <th scope="row">{t.s6_1_24}</th>
                <td data-label={t.s6_1_7}>{t.s6_1_25}</td>
                <td data-label={t.s6_1_8}>{t.s6_1_26}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <Sub n="6.2">{t.s6_2}</Sub>
        <p>{t.s6_2_1}</p>
      </Chapter>

      <Chapter
        locale={locale}
        n={7}
        title={t.ch7}
        readings={[
          "foreach-miniature-diaphragm-pump-oem-integration",
          "300-ml-min-micro-liquid-diaphragm-pump-water-vs-reagent",
        ]}
      >
        <Sub n="7.1">{t.s7_1}</Sub>
        <p>{rich(t.s7_1_1, (label) => <a href="#models">{label}</a>)}</p>

        <PumpDatasheets locale={locale} />

        <Sub n="7.2">{t.s7_2}</Sub>
        <p>{rich(t.s7_2_1, (label) => <ArticleLink locale={locale} slug="foreach-miniature-diaphragm-pump-oem-integration">{label}</ArticleLink>)}</p>
        <p>{rich(t.s7_2_2)}</p>
        <TestChecklist locale={locale} text={copy.check} />
        <PumpTypeLinks locale={locale} />
      </Chapter>
    </>
  );
}
