"use client";

import { useState } from "react";
import styles from "./Dpl30hInstallation.module.css";

export function Dpl30hChecklist({ items, labels, chinese }: {
  items: readonly string[];
  labels: readonly [string, string, string];
  chinese?: boolean;
}) {
  const [checked, setChecked] = useState<readonly string[]>([]);
  return <fieldset className={styles.checks}>
    <legend>{labels[0]}</legend>
    {items.map(item => <label key={item}>
      <input type="checkbox" checked={checked.includes(item)} onChange={event => {
        const on = event.currentTarget.checked;
        setChecked(current => on ? [...current, item] : current.filter(value => value !== item));
      }} />
      {item}
    </label>)}
    <div><output>{labels[1]} {checked.length} / {items.length}{chinese && " 项"}</output>
      <button type="button" onClick={() => setChecked([])}>{labels[2]}</button></div>
  </fieldset>;
}
