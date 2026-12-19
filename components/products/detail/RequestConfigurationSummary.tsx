import { useId } from "react";
import { getCadRequestCopy, type CadRequestConfiguration } from "@/data/products/detail/cad-request";
import { getSelectionWorkspaceCopy } from "@/data/products/detail/selection-workspace-copy";
import formStyles from "@/components/products/configurator/FlangedTubingConfigurator.module.css";
import styles from "./PistonCadRequestModal.module.css";

type Props = {
  locale: string;
  configuration: CadRequestConfiguration;
  configurations: CadRequestConfiguration[];
  pickerLabel?: string;
  fallbackLabel?: string;
  disabled?: boolean;
  onSelect: (id: string) => void;
};

export default function RequestConfigurationSummary({
  locale, configuration, configurations, pickerLabel, fallbackLabel, disabled, onSelect,
}: Props) {
  const id = `${useId()}-configuration`;
  const copy = getCadRequestCopy(locale);
  const workspace = getSelectionWorkspaceCopy(locale);
  const { rows, model } = configuration;
  return (
    <div className={styles.product}>
      <div className={styles.productHeading}>
        <div><span className={styles.hint}>{copy.reference}</span><h3 aria-live="polite">{model}</h3></div>
        {configurations.length ? (
          <div className={`${formStyles.field} ${styles.configurationPicker}`}>
            <label htmlFor={id}>{pickerLabel ?? copy.requestFor}</label>
            <select id={id} value={configuration.id} disabled={disabled} onChange={event => onSelect(event.target.value)}>
              {configurations.map((item, index) => (
                <option key={item.id} value={item.id}>{item.label || workspace.configuration(index + 1)}</option>
              ))}
            </select>
          </div>
        ) : <span className={styles.hint}>{fallbackLabel ?? (configuration.label || copy.current)}</span>}
      </div>
      {rows.length > 0 && <>
        <p className={styles.overview}>{rows.slice(0, 3).map(([, value]) => value.split(/\r?\n/, 1)[0]).join(" · ")}</p>
        <details key={configuration.id} className={styles.details}>
          <summary>{copy.details}</summary>
          <dl>{rows.map(([label, value], index) => <div key={`${index}:${label}`}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </details>
      </>}
    </div>
  );
}
