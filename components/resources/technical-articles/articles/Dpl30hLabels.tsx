import type { InstallationText } from "@/data/resources/technical-articles/instrument-fluidics/dpl30h-installation-locales/en";
import styles from "./Dpl30hInstallation.module.css";

// Each box is centred on a label in the white space of the original drawing.
// Coordinates use a 530-unit width, shared by the static and animated views.
type Box = [x: number, y: number, width: number, height?: number];
const layouts = {
  flow: [[82,144,155], [249,32,72], [450,32,79], [350,144,225]],
  tube: [[93,10,105], [93,150,104], [276,146,145], [444,146,162]],
  parts: [[25,62,49], [272,20,95,23], [365,20,85,23], [179,163,61,21], [243,163,63,21], [451,160,101]],
  faces: [[333,20,62], [471,20,70], [81,111,153], [242,111,148], [417,111,127]],
  nutLabels: [[197,16,73], [345,16,77], [118,125,215], [405,125,235]],
  ringLabels: [[18,10,36], [292,21,47], [440,19,49], [123,125,217], [405,125,232]],
  insertLabels: [[164,94,73], [125,125,233], [404,125,228]],
  seatLabels: [[158,9,77,16], [428,9,73,16], [126,114,212], [401,114,210]],
  lockLabels: [[165,97,59], [126,127,247], [404,127,227]],
  mirror: [[110,30,151], [419,30,150], [60,120,118], [469,120,118], [265,142,303]],
  both: [[50,62,98,24], [477,62,92,24], [263,122,260]],
  animation: [[228,184,64,24], [297,184,68,24], [386,184,96,24]],
} satisfies Record<string, Box[]>;

const figureKeys = [
  "flow", "tube", "parts", "faces", "nutLabels", "ringLabels", "insertLabels", "seatLabels",
  "lockLabels", "mirror", "both",
] as const;

export function Dpl30hLabels({ text, index, height }: {
  text: InstallationText;
  index?: number;
  height: number;
}) {
  const name = index === undefined ? "animation" : figureKeys[index];
  const labels = text[name];
  const boxes: Box[] = layouts[name];
  return (
    <svg aria-hidden="true" className={styles.labels} viewBox={`0 0 530 ${height}`} preserveAspectRatio="none">
      {boxes.map(([x, y, width, h = 18], i) => {
        const label = labels[i];
        const units = Array.from(label).reduce((total, char) =>
          total + (/\p{Mark}/u.test(char) ? 0 : /[가-힣]/.test(char) ? 1 : /[il .]/.test(char) ? 0.34 : 0.65), 0);
        const size = Math.min(index === undefined ? 15 : 12.5, (width - 2) / units);
        return <g key={i}>
          <rect x={x - width / 2} y={y - h / 2} width={width} height={h} fill="white" />
          <text x={x} y={y} textAnchor="middle" dominantBaseline="central"
            fontSize={size} fontWeight={500} fill="#162f4f">{label}</text>
        </g>;
      })}
    </svg>
  );
}
