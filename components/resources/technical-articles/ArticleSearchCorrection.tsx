import type { TopicLocale } from "@/data/resources/technical-articles/topics/topic-copy";
import styles from "./ArticleSearchCorrection.module.css";

type Props = {
  locale: TopicLocale;
  original: string;
  corrected: string;
  onOriginal: () => void;
};

const labels: Record<TopicLocale, { results: string; retry: string }> = {
  "zh-CN": { results: "正在显示“{q}”的搜索结果", retry: "改为搜索“{q}”" },
  en: { results: "Showing results for “{q}”", retry: "Search instead for “{q}”" },
  es: { results: "Se muestran resultados para «{q}»", retry: "Buscar «{q}» en su lugar" },
  fr: { results: "Résultats pour « {q} »", retry: "Rechercher plutôt « {q} »" },
  de: { results: "Suchergebnisse für „{q}“", retry: "Stattdessen nach „{q}“ suchen" },
  it: { results: "Risultati per «{q}»", retry: "Cerca invece «{q}»" },
  ko: { results: "‘{q}’ 검색 결과입니다", retry: "‘{q}’ 검색하기" },
  ru: { results: "Показаны результаты по запросу «{q}»", retry: "Искать по исходному запросу «{q}»" },
  hi: { results: "“{q}” के नतीजे दिखाए जा रहे हैं", retry: "इसके बजाय “{q}” खोजें" },
};

function withQuery(label: string, query: string) {
  const [before, after] = label.split("{q}");
  return <>{before}<bdi>{query}</bdi>{after}</>;
}

export default function ArticleSearchCorrection({ locale, original, corrected, onOriginal }: Props) {
  const { results, retry } = labels[locale];
  return (
    <div className={styles.notice}>
      <span role="status">{withQuery(results, corrected)}</span>
      <button type="button" onClick={onOriginal}>{withQuery(retry, original)}</button>
    </div>
  );
}
