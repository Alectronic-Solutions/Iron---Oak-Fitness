"use client";

import { useCallback, useRef, useState } from "react";
import { useScrollVar } from "@/lib/useScrollVar";
import type { Path } from "@/lib/photo-gl";
import css from "./iron.module.css";
import { PhotoScene, type PhotoHandle } from "./PhotoScene";

const STAGES = [
  { from: 0, big: "95 lb", note: "The bar with a 25 on each end. A coach watches every rep on the way up to it." },
  { from: 0.27, big: "Clips on", note: "Every set, even the light ones." },
  { from: 0.5, big: "225 lb", note: "Two 45s a side. Forge is the class that works on this." },
  { from: 0.76, big: "All away", note: "Plates go back on the rack before anybody leaves. Coaches too." },
];

// A slow walk in toward the bar.
const camera: Path = (i, p) => (i === 0 ? { z: 0.35 * p, zoom: 1 + 0.18 * p } : { z: 0.25 * p, zoom: 1.02 + 0.05 * p });

/** Under the opening film: one training session in four real photographs, from a loaded bar to plates back on the rack. */
export default function BarLoad() {
  const track = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const photos = useRef<PhotoHandle>(null);
  const onProgress = useCallback((p: number) => {
    const i = Math.max(0, STAGES.findLastIndex((s) => p >= s.from));
    const { from } = STAGES[i];
    setStage(i);
    photos.current?.to(i, (p - from) / ((STAGES[i + 1]?.from ?? 1) - from));
  }, []);
  useScrollVar(track, scene, "pinned", onProgress);
  const s = STAGES[stage];
  return (
    <div ref={track} className={css.track}>
      <div ref={scene} className={css.scene}>
        <PhotoScene lazy handle={photos} dir="bar" count={4} path={camera} atPhone={[0.5, 0.7]} className={css.gym} />
        <div className="shell relative z-10 grid gap-6 pt-8 sm:pt-12 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <h2 className="text-5xl uppercase text-bone sm:text-6xl lg:text-7xl">From the first plate to the last</h2>
          <p className="max-w-md text-lg leading-relaxed text-bone-muted">One hour on the floor, in the order it happens.</p>
        </div>
        <div className={css.count}>
          <p className={css.num}>{s.big}</p>
          <p className={css.note}>{s.note}</p>
        </div>
      </div>
    </div>
  );
}
