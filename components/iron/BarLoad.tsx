"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { useScrollVar } from "@/lib/useScrollVar";
import css from "./iron.module.css";
import { SceneFrames, type SceneHandle } from "./SceneFrames";

const SHOTS = 36;
const STAGES = [
  { from: 0, lb: 45, note: "The empty bar. Everybody’s first day starts here." },
  { from: 0.2, lb: 135, note: "One big plate a side. A coach watches every rep on the way up to it." },
  { from: 0.42, lb: 225, note: "Two a side. Forge is the class that works on this." },
  { from: 0.62, lb: 275, note: "Heaviest plates go on first, tight to the collar." },
  { from: 0.8, lb: 295, note: "Small plates last. Then you lift it, and then you put it all away." },
];

/** The home opening: a bar on an oak platform that loads plate by plate as you scroll. */
export default function BarLoad() {
  const track = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const frames = useRef<SceneHandle>(null);
  const onProgress = useCallback((p: number) => {
    setStage(STAGES.findLastIndex((s) => p >= s.from));
    frames.current?.to(p * (SHOTS - 1));
  }, []);
  useScrollVar(track, scene, "pinned", onProgress);
  // Standing still, show the loaded bar.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) frames.current?.to(SHOTS - 1, true);
  }, []);
  const s = STAGES[Math.max(0, stage)];
  return (
    <div ref={track} className={css.track}>
      <div ref={scene} className={css.scene}>
        <SceneFrames handle={frames} dir="bar" count={SHOTS} width={1440} height={900} phone="(max-aspect-ratio: 4/5)" className={css.gym} />
        <div className="shell relative z-10 grid gap-6 pt-8 sm:pt-12 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <h1 className="text-[3.4rem] uppercase text-bone min-[400px]:text-6xl sm:text-7xl lg:text-8xl">Strength, grounded.</h1>
          <div>
            <p className="max-w-md text-lg leading-relaxed text-bone-muted">
              Coached barbell, conditioning and mobility classes in Brooklyn. Your first class is free.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href="/free-trial" size="lg">Book a free class</ButtonLink>
              <ButtonLink href="/schedule" variant="secondary" size="lg" className="hidden sm:inline-flex">See the schedule</ButtonLink>
            </div>
          </div>
        </div>
        <div className={css.count}>
          <p className={css.num}>{s.lb} <small>lb</small></p>
          <p className={css.note}>{s.note}</p>
        </div>
      </div>
    </div>
  );
}
