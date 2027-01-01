"use client";

import { useState } from "react";
import Link from "next/link";
import { classes } from "@/lib/data/classes";
import type { ClassCategory, FitnessClass } from "@/types";

const GOALS: { id: ClassCategory; label: string }[] = [
  { id: "Strength", label: "Get stronger" },
  { id: "Conditioning", label: "Get fitter" },
  { id: "Endurance", label: "Go longer" },
  { id: "Mobility", label: "Move better" },
];
const PACES = ["Easy", "Steady", "Hard"];
const EFFORT: Record<FitnessClass["intensity"], number> = { Low: 0, "All levels": 1, Moderate: 1, High: 2 };

function Choice<T extends string | number>({ name, legend, options, value, onPick }: { name: string; legend: string; options: { id: T; label: string }[]; value: T; onPick: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="text-lg text-bone">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.id} className={`inline-flex min-h-12 cursor-pointer items-center border px-5 font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-oak ${value === o.id ? "border-oak bg-oak text-ink" : "border-line bg-charcoal text-bone hover:border-oak"}`}>
            <input type="radio" name={name} checked={value === o.id} onChange={() => onPick(o.id)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Ranks every class against two answers and loads the bar to match the effort. */
export function ClassFinder() {
  const [goal, setGoal] = useState<ClassCategory>("Strength");
  const [pace, setPace] = useState(1);
  const ranked = classes
    .map((c) => ({ c, score: (c.category === goal ? 0 : 3) + Math.abs(EFFORT[c.intensity] - pace) }))
    .sort((a, b) => a.score - b.score);
  const [best, next] = ranked;
  const plates = [45, 62, 80].slice(0, pace + 1);

  return (
    <section aria-labelledby="finder" className="border-b border-line bg-charcoal">
      <div className="shell grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="finder" className="text-3xl uppercase text-bone sm:text-5xl">Two questions, one class</h2>
          <div className="mt-8 grid gap-7">
            <Choice name="goal" legend="What do you want most?" options={GOALS} value={goal} onPick={setGoal} />
            <Choice name="pace" legend="How hard do you want to go?" options={PACES.map((label, id) => ({ id, label }))} value={pace} onPick={setPace} />
          </div>
        </div>
        <div className="flex flex-col justify-end">
          <svg aria-hidden="true" viewBox="0 0 400 170" className="mb-6 w-full max-w-lg text-bone">
            <defs>
              <linearGradient id="steel" x2="0" y2="1"><stop stopColor="#8d9094" /><stop offset=".3" stopColor="#f3f4f5" /><stop offset=".6" stopColor="#8a8d91" /><stop offset="1" stopColor="#3a3c40" /></linearGradient>
              <linearGradient id="oak-plate" x2="0" y2="1"><stop stopColor="#5d3c1a" /><stop offset=".22" stopColor="#d9a466" /><stop offset=".55" stopColor="#a06c33" /><stop offset="1" stopColor="#3d2610" /></linearGradient>
              <linearGradient id="iron-plate" x2="0" y2="1"><stop stopColor="#4a4d52" /><stop offset=".22" stopColor="#c9ccd1" /><stop offset=".55" stopColor="#74787e" /><stop offset="1" stopColor="#26282b" /></linearGradient>
              <linearGradient id="plate-edge"><stop stopColor="#000" stopOpacity=".55" /><stop offset=".18" stopColor="#fff" stopOpacity=".16" /><stop offset=".8" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".6" /></linearGradient>
            </defs>
            <rect x="0" y="79" width="120" height="12" rx="2" fill="url(#steel)" />
            <rect x="280" y="79" width="120" height="12" rx="2" fill="url(#steel)" />
            <rect x="118" y="82" width="164" height="6" fill="url(#steel)" />
            {[0, 1].map((side) => (
              <g key={side} transform={side ? "translate(400 0) scale(-1 1)" : undefined}>
                <rect x="112" y="74" width="10" height="22" fill="url(#steel)" />
                {[45, 62, 80].map((r, i) => (
                  <g key={r} style={{ transform: i < plates.length ? "none" : "translateX(-160px)", opacity: i < plates.length ? 1 : 0, transition: "transform .45s cubic-bezier(.2,.8,.2,1), opacity .2s" }}>
                    <rect x={88 - i * 24} y={85 - r} width="21" height={r * 2} rx="4" fill={i % 2 ? "url(#iron-plate)" : "url(#oak-plate)"} />
                    <rect x={88 - i * 24} y={85 - r} width="21" height={r * 2} rx="4" fill="url(#plate-edge)" />
                  </g>
                ))}
              </g>
            ))}
          </svg>
          <div role="status">
            <p className="text-lg text-bone-muted">Start with</p>
            <p className="font-display text-4xl uppercase text-bone sm:text-6xl">{best.c.title}</p>
            <p className="mt-3 max-w-md text-lg text-bone-muted">{best.c.tagline} {best.c.durationMin} minutes, {best.c.intensity.toLowerCase()}{best.c.intensity === "All levels" ? "" : " effort"}.</p>
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href={`/classes/${best.c.slug}`} className="inline-flex min-h-12 items-center bg-oak px-6 font-semibold text-ink hover:bg-bone">See {best.c.title}</Link>
            <Link href={`/classes/${next.c.slug}`} className="inline-flex min-h-12 items-center text-bone underline underline-offset-4 hover:text-oak">Or try {next.c.title}</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
