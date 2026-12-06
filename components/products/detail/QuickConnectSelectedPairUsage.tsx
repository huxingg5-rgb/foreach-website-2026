import type { QuickConnectCategoryPart } from "@/data/products/configurator/quick-connect-category-pairing";
import { getQuickConnectModelGuidance } from "@/data/products/detail/quick-connect-model-guidance";
import { GuideBlock } from "./InstrumentGuideBlock";

type Props = {
  male: QuickConnectCategoryPart;
  female: QuickConnectCategoryPart;
  locale: "zh-CN" | "en";
  number?: string;
};

const copy = {
  "zh-CN": {
    title: "已选组合安装核对",
    columns: ["端别", "所选型号与安装参数"],
    roles: { P: "公端", S: "母端" },
    model: "型号",
    tubing: "内径软管",
    thread: "外螺纹",
    bodyAndSeal: "本体 / 密封圈",
    pressure: "本端参考工作压力",
    verifyPressure: "按本型号资料确认",
    panelThickness: "允许板厚",
    drawing: "2D 尺寸图",
    note: "表中压力为各端标准配置的参考值。核对实际介质、温度和压力，并确认两端均适用于整组连接的工作条件。",
  },
  en: {
    title: "Installation checks for the selected pair",
    columns: ["Coupling end", "Selected model and installation data"],
    roles: { P: "Male end", S: "Female end" },
    model: "Model",
    tubing: "ID tubing",
    thread: "male thread",
    bodyAndSeal: "Body / seal",
    pressure: "Reference operating pressure for this end",
    verifyPressure: "Confirm against the model documentation",
    panelThickness: "Permitted panel thickness",
    drawing: "2D drawing",
    note: "Pressure figures apply to each end in its standard configuration. Verify that the fluid, temperature and pressure in the application are suitable for both ends.",
  },
} as const;

export default function QuickConnectSelectedPairUsage({ male, female, locale, number = "2.3" }: Props) {
  const text = copy[locale];
  const chinese = locale === "zh-CN";
  const parts = [male, female];
  const rows = parts.map(part => {
    const guidance = getQuickConnectModelGuidance(part.model);
    const fittingSize = part.tubeOrThread.replace('"', "″");
    const connection = fittingSize + " " + (/\bNPT\b/.test(fittingSize) ? text.thread : text.tubing);
    const referencePressure = guidance?.pressure.replace("按本型号确认", text.verifyPressure) ?? text.verifyPressure;
    const pressure = chinese ? referencePressure : referencePressure.replace("（", " (").replace("）", ")");
    const fields = [
      text.model + " " + part.model,
      connection,
      text.bodyAndSeal + " " + part.material + " / " + part.seal,
      text.pressure + " " + pressure,
    ];
    if (guidance?.isPanel && guidance.panelMax !== null) {
      fields.push(text.panelThickness + " ≤ " + guidance.panelMax + " mm");
    }
    return [text.roles[part.genderCode], fields.join(chinese ? "，" : ", "), ""] as const;
  });
  const links = parts.flatMap(part => part.drawingHref
    ? [{ href: part.drawingHref, label: part.model + " " + text.drawing }]
    : []);

  return <GuideBlock number={number} locale={locale} columns={text.columns} section={{
    id: "quick-connect-selected-pair-usage",
    title: text.title,
    intro: "",
    rows,
    note: text.note,
    links,
  }} />;
}
