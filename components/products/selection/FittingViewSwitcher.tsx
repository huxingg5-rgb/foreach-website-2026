import Link from "next/link";
import styles from "./FittingCatalogueZh.module.css";

export const fittingViewLabels = {
  zh: { byType: "按类型", allModels: "全部型号", browse: "接头浏览方式" },
  en: { byType: "By Type", allModels: "All Models", browse: "Browse fittings" },
  es: { byType: "Por tipo", allModels: "Todos los modelos", browse: "Ver conexiones" },
  fr: { byType: "Par type", allModels: "Tous les modèles", browse: "Parcourir les raccords" },
  ko: { byType: "유형별", allModels: "전체 모델", browse: "피팅 보기" },
  ru: { byType: "По типам", allModels: "Все модели", browse: "Просмотр фитингов" },
  de: { byType: "Nach Typ", allModels: "Alle Modelle", browse: "Anschlüsse anzeigen" },
  it: { byType: "Per tipo", allModels: "Tutti i modelli", browse: "Sfoglia i raccordi" },
  hi: { byType: "प्रकार के अनुसार", allModels: "सभी मॉडल", browse: "फिटिंग देखें" },
};

type Props = {
  view: "selection" | "models";
  locale: keyof typeof fittingViewLabels;
  selectionHref: string;
  modelsHref: string;
};

export default function FittingViewSwitcher({ view, locale, selectionHref, modelsHref }: Props) {
  const { byType, allModels, browse } = fittingViewLabels[locale];
  return (
    <nav className={styles.switcher} aria-label={browse}>
      {view === "selection" ? (
        <span aria-current="page">{byType}</span>
      ) : (
        <Link href={selectionHref} prefetch={false} scroll={false}>{byType}</Link>
      )}
      {view === "models" ? (
        <span aria-current="page">{allModels}</span>
      ) : (
        <Link href={modelsHref} prefetch={false} scroll={false}>{allModels}</Link>
      )}
    </nav>
  );
}
