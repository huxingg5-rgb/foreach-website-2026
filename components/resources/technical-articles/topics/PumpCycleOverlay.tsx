import { useEffect, useRef, useState, type RefObject } from "react";
import type { PumpCycleLabels } from "@/data/resources/technical-articles/topics/pump-cycle-labels";
import styles from "./TopicTools.module.css";

// The 120-frame DPL30-BB animation runs at 24 fps. Both valves close at each dead centre.
function phaseAt(time: number) {
  const frame = Math.floor(time * 24 + 0.0001) % 120;
  if (frame === 0) return "minimum";
  if (frame === 60) return "maximum";
  return frame < 60 ? "suction" : "discharge";
}

const ink = "#172e46";
const active = "#0067bb";
const muted = "#50667a";

function Label({ x, y, value, align = "middle", color = ink, size = 38 }: {
  x: number; y: number; value: string; align?: "start" | "middle" | "end"; color?: string; size?: number;
}) {
  const lines = value.split("\n");
  return (
    <text textAnchor={align} fill={color} fontSize={size}>
      {lines.map((line, i) => (
        <tspan key={i} x={x} y={y + (i - (lines.length - 1) / 2) * (size + 6)}>{line}</tspan>
      ))}
    </text>
  );
}

function Part({ left, y, name, state, color = ink }: {
  left?: boolean; y: number; name: string; state?: string; color?: string;
}) {
  const pos = left ? { x: 295, align: "end" as const } : { x: 896, align: "start" as const };
  const longWord = name.split(/\s+/).some(word => word.length >= 12);
  return (
    <g>
      <Label {...pos} y={state ? y - (name.includes("\n") ? 30 : 7) : y + 12}
        value={name} color={color} size={longWord ? 32 : 38} />
      {state && <Label {...pos} y={y + (state.includes("\n") ? 59 : 39)} value={state} size={34}
        color={color === active ? active : muted} />}
    </g>
  );
}

export default function PumpCycleOverlay({ video, labels: t }: {
  video: RefObject<HTMLVideoElement | null>; labels: PumpCycleLabels;
}) {
  const tubing = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(() => phaseAt(0));

  useEffect(() => {
    const movie = video.current;
    const panel = tubing.current;
    if (!movie || !panel) return;

    // On narrow screens show the right half below the cross section, from the same frame.
    let stacked = false;
    const paint = () => {
      if (stacked && movie.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        const w = movie.videoWidth / 2;
        panel.getContext("2d")?.drawImage(movie, w, 0, w, movie.videoHeight, 0, 0, panel.width, panel.height);
      }
    };
    const resize = new ResizeObserver(([entry]) => {
      stacked = entry.contentRect.width > 0;
      paint();
    });
    resize.observe(panel);

    function sync(time: number) {
      setPhase(phaseAt(time));
      paint();
    }
    const refresh = () => sync(movie.currentTime);
    let id: number | undefined;
    const frame: VideoFrameRequestCallback = (_, { mediaTime }) => {
      sync(mediaTime);
      id = movie.requestVideoFrameCallback(frame);
    };
    if (typeof movie.requestVideoFrameCallback === "function") {
      id = movie.requestVideoFrameCallback(frame);
    } else {
      movie.addEventListener("timeupdate", refresh);
    }
    movie.addEventListener("seeked", refresh);
    movie.addEventListener("loadeddata", refresh);
    return () => {
      resize.disconnect();
      if (id !== undefined) movie.cancelVideoFrameCallback(id);
      movie.removeEventListener("timeupdate", refresh);
      movie.removeEventListener("seeked", refresh);
      movie.removeEventListener("loadeddata", refresh);
    };
  }, [video]);

  const suction = phase === "suction";
  const discharge = phase === "discharge";
  const inlet = suction ? active : muted;
  const outlet = discharge ? active : muted;
  const volume = suction ? t.expanding : discharge ? t.contracting : phase === "minimum" ? t.minimum : t.maximum;

  return (
    <>
      <svg viewBox="0 0 1200 1260" aria-hidden="true" className={styles.sectionLabels}>
        {(suction || discharge) && <Label x={595} y={94} size={46} color={active} value={suction ? t.suction : t.discharge} />}
        <Part left y={311} name={t.outletValve} state={discharge ? t.open : t.closed} color={discharge ? active : ink} />
        <Part y={311} name={t.inletValve} state={suction ? t.open : t.closed} color={suction ? active : ink} />
        <Part left y={507} name={t.chamber} state={volume} />
        <Part y={555} name={t.diaphragm} state={suction ? t.down : discharge ? t.up : t.reversing} color="#00796f" />
        <Part y={755} name={t.rod} />
        <Part left y={854} name={t.pin} />
      </svg>
      <canvas ref={tubing} className={styles.tubing} width={800} height={840} aria-hidden="true" />
      <svg viewBox="0 0 1200 1260" aria-hidden="true" className={styles.tubingLabels}>
        <Label x={50} y={64} size={42} value={t.top} align="start" />
        <Label x={50} y={664} size={42} value={t.side} align="start" />
        <Label x={275} y={141} value={t.outlet} color={outlet} />
        <Label x={275} y={550} value={t.inlet} color={inlet} />
        <Label x={1015} y={316} size={34} value={t.collection} color={outlet} />
        <Label x={1030} y={470} size={34} value={t.supply} color={inlet} />
        <Label x={768} y={1211} size={34} value={t.supply} color={inlet} />
        <Label x={1015} y={1211} size={34} value={t.collection} color={outlet} />
      </svg>
    </>
  );
}
