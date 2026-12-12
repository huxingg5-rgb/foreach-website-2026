import type { Metadata } from "next";
import { Suspense, type ComponentProps } from "react";
import { LUER_PAIR_QUERY } from "@/data/products/configurator/luer-combination";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SitePageShell from "@/components/layout/SitePageShell";
import ProductPageSkeleton from "@/components/common/ProductPageSkeleton";
import FittingCatalogueDetail from "@/components/products/detail/FittingCatalogueDetail";
import QuickConnectDetailPage from "@/components/products/detail/QuickConnectDetailPage";
import { getQuickConnectSeriesDetailData } from "@/data/products/detail/getQuickConnectSeriesDetailData";
import { BBL_CATALOGUE_CARD_TITLE_ZH, getFittingSubgroups, isVisibleFittingSubgroup, toFittingSubgroupCard } from "@/data/products/selection/fitting-subgroups.zh";
import { fittingGroupIntrosZh } from "@/data/products/selection/fitting-group-intros.zh";
import { getEnglishFittingCataloguePage } from "@/data/products/selection/fitting-catalogue.en";
import { getThreadToBarbedCataloguePhoto } from "@/data/products/selection/thread-to-barbed-catalogue-photos";
import { getFittingSelectionRootBreadcrumbs, getFittingSelectionTypeBreadcrumbHref } from "@/lib/seo/fitting-breadcrumbs";
import ProductSelectionClient from "@/components/products/selection/ProductSelectionClient";
import FittingGroupSelector from "@/components/products/selection/FittingGroupSelector";
import ProductSelectionStructuredData from "@/components/products/selection/ProductSelectionStructuredData";
import styles from "@/components/products/selection/FittingCatalogueZh.module.css";
import {
  FITTING_SELECTION_PATH,
  fittingSelectionTypes,
  getFittingGroupHref,
  getFittingGroupPage,
  getFittingSelectionImage,
  getFittingTypeCatalogue,
} from "@/data/products/selection/fitting-group-selection.zh";

type Props = { params: Promise<{ type: string; group: string }> };
type ModelLink = { name: string; href: string; productCode: string };

function ModelLinks({ models, luerPair }: { models: ModelLink[]; luerPair?: string }) {
  return (
    <ul className={styles.productLinks}>
      {models.map(model => (
        <li key={model.productCode}>
          <Link href={luerPair ? { pathname: model.href, query: { [LUER_PAIR_QUERY]: luerPair } } : model.href} prefetch={false}>
            {model.name}
            <small>商品编码 {model.productCode}</small>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export const dynamicParams = false;

export function generateStaticParams() {
  return fittingSelectionTypes.flatMap(type => type.groups.map(group => ({ type: type.id, group: group.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type, group } = await params;
  const page = getFittingGroupPage(type, group);
  if (!page) notFound();
  const intro = fittingGroupIntrosZh[`${type}/${group}`];
  const path = getFittingGroupHref(type, group);
  const hasEnglishPage = getEnglishFittingCataloguePage(["fittings", "selection", type, group]);
  return {
    title: { absolute: `${intro?.title ?? `${page.group.name}选型`} | 恒永达` },
    description: intro?.paragraphs[0] ?? page.group.description,
    alternates: { canonical: path, languages: hasEnglishPage ? { "zh-CN": path, "en-US": "/en" + path } : undefined },
  };
}

export default async function FittingGroupPage({ params }: Props) {
  const { type: typeId, group: groupSlug } = await params;
  const page = getFittingGroupPage(typeId, groupSlug);
  if (!page) notFound();

  const { type, group, products, washers } = page;
  const image = group.image ?? getFittingSelectionImage(type.id);
  const configuredIntro = fittingGroupIntrosZh[`${type.id}/${group.slug}`];
  const intro = configuredIntro ?? { title: `${group.name}选型`, paragraphs: [group.description] };
  const typeHref = getFittingSelectionTypeBreadcrumbHref(type.id);
  const breadcrumbs = [
    ...getFittingSelectionRootBreadcrumbs("zh"),
    { label: type.name, href: typeHref },
    { label: group.name },
  ];
  const barbedPlug = type.id === "barbed-fittings" && group.slug === "plugs" ? products[0] : undefined;
  const catalogueCards = barbedPlug
    ? [{
        name: BBL_CATALOGUE_CARD_TITLE_ZH,
        description: "适配内径为 1.6、2.4 或 3.2 mm 的软管，本体可选 PP 或 PA。",
        href: barbedPlug.detailHref.replace(/\/?$/, "/"),
        image: { src: barbedPlug.imageCard, alt: BBL_CATALOGUE_CARD_TITLE_ZH },
      }]
    : getFittingSubgroups(page)
        .filter(isVisibleFittingSubgroup)
        .map(subgroup => toFittingSubgroupCard(type.id, group.slug, subgroup));
  if (catalogueCards.length > 0) {
    return (
      <Suspense fallback={<ProductPageSkeleton variant="selection" />}>
        <ProductSelectionClient
          locale="zh"
          initialCategoryId="fittings"
          initialProductTypeId={type.id}
          fittingCatalogue={[{
            id: type.id,
            groups: catalogueCards,
          }]}
          fittingCataloguePage={{
            groupId: group.slug,
            intro,
            breadcrumbs,
          }}
        />
      </Suspense>
    );
  }

  const modelLinks = products.map(product => ({
    name: product.foreachModel,
    href: product.detailHref.replace(/\/?$/, "/"),
    productCode: product.productCode,
  }));

  if (!group.hideFromCatalogue && type.id === "quick-connect-fittings") {
    const data = getQuickConnectSeriesDetailData(group.slug);
    if (data) {
      const href = getFittingGroupHref(type.id, group.slug);
      return (
        <>
          <ProductSelectionStructuredData locale="zh" name={group.name} breadcrumbs={breadcrumbs} />
          <QuickConnectDetailPage data={{ ...data, detailHref: href, href } as ComponentProps<typeof QuickConnectDetailPage>["data"]} fittingSelection={{ breadcrumbs }} />
        </>
      );
    }
  }

  if (!group.hideFromCatalogue && modelLinks.length > 0 && (group.selector || group.luerPair)) {
    const href = getFittingGroupHref(type.id, group.slug);
    const catalogueCard = getFittingTypeCatalogue(type).groups.find(card => card.href === href);
    const cataloguePhoto = getThreadToBarbedCataloguePhoto(`${type.id}/${group.slug}`);
    const cardImage = cataloguePhoto ?? (group.luerPair ? catalogueCard?.image : undefined);
    return (
      <FittingCatalogueDetail modelHref={modelLinks[0].href} fittingSelection={{
        title: configuredIntro?.title ?? group.name,
        heading: group.luerPair ? undefined : catalogueCard?.name,
        description: intro.paragraphs[0],
        selector: group.selector ? { productTypeId: group.selector, models: modelLinks.map(model => model.name) } : undefined,
        luerPair: group.luerPair,
        galleryCover: cardImage?.src,
        galleryCoverAlt: cataloguePhoto?.alt ?? (cardImage ? `${group.name}实拍图` : undefined),
        breadcrumbs,
      }} />
    );
  }

  return (
    <SitePageShell breadcrumbAriaLabel="面包屑导航" breadcrumbItems={breadcrumbs}>
      <ProductSelectionStructuredData locale="zh" name={intro.title} breadcrumbs={breadcrumbs} items={modelLinks} />
      <main className={styles.page}>
        <header className={styles.groupHeader}>
          <div>
            <h1>{intro.title}</h1>
            <p>{intro.paragraphs[0]}</p>
            <div className={styles.actions}>
              {group.selector && modelLinks.length > 0 && (
                <FittingGroupSelector productTypeId={group.selector} models={modelLinks.map(model => model.name)} />
              )}
              {group.guide && <Link className={styles.primaryAction} href={group.guide.href}>{group.guide.label}</Link>}
              {group.luerPair && <Link href={typeHref} prefetch={false}>查看鲁尔全部型号</Link>}
              <Link href={group.luerPair ? { pathname: FITTING_SELECTION_PATH, query: { productType: type.id } } : FITTING_SELECTION_PATH}>返回分组选型</Link>
            </div>
          </div>
          {image && <Image {...image} sizes="(max-width: 760px) 94vw, 44vw" />}
        </header>

        {washers.length > 0 && (
          <section className={styles.products} aria-labelledby="fitting-washer-options">
            <h2 id="fitting-washer-options">垫片配套规格</h2>
            <ul className={styles.productLinks}>
              {washers.map(washer => (
                <li className={styles.washer} key={washer.model}>
                  {washer.model}
                  <small>{washer.materialLabel} · 适配管外径 {washer.tubeOuterDiameters.join(" / ")} mm</small>
                </li>
              ))}
            </ul>
          </section>
        )}

        {modelLinks.length > 0 ? (
          <section className={styles.products} aria-labelledby="fitting-group-models">
            <h2 id="fitting-group-models">{group.slug === "washers" ? "可配垫片的接头型号" : "可选型号"}</h2>
            {group.luerPair && <p>选择一个{group.luerPair === "female-port-plug" ? "堵头" : "公端"}型号，进入组合选型后可调整母端规格。</p>}
            <ModelLinks models={modelLinks} luerPair={group.luerPair} />
          </section>
        ) : <p className={styles.products}>该组暂无公开型号。</p>}
      </main>
    </SitePageShell>
  );
}
