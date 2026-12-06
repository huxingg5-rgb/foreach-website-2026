"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { StandaloneFittingFamily } from "@/data/products/configurator/standalone-fitting-selection";
import styles from "./FittingCatalogueZh.module.css";

const FittingSelector = dynamic(() => import("../configurator/StandaloneFittingSelector"), { ssr: false });

export default function FittingGroupSelector({ productTypeId, models }: {
  productTypeId: StandaloneFittingFamily;
  models: string[];
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      <button className={styles.primaryAction} type="button" onClick={() => setOpen(true)}>选择规格</button>
      {open && (
        <FittingSelector
          productTypeId={productTypeId}
          model={models[0]}
          allowedModels={models}
          sourceType="pump-selection"
          sourceLabel="产品中心"
          onClose={() => setOpen(false)}
          onConfirm={option => {
            setOpen(false);
            router.push(option.detailHref.replace(/\/?$/, "/"));
          }}
        />
      )}
    </>
  );
}
