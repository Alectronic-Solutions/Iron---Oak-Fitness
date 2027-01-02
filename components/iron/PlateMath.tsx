"use client";

import { useState } from "react";
import { BASE_PATH } from "@/lib/site";
import Barbell, { type PlateWeight } from "./Barbell";
import css from "./iron.module.css";

const PLATES: PlateWeight[] = [45, 25, 10, 5, 2.5];
const MIN = 45;
const MAX = 405;

function perSide(total: number) {
  let left = (total - MIN) / 2;
  const out: PlateWeight[] = [];
  for (const p of PLATES) {
    while (left >= p) {
      out.push(p);
      left -= p;
    }
  }
  return out;
}

/** Pick a weight, see exactly which plates go on each end. */
export default function PlateMath() {
  const [total, setTotal] = useState(135);
  const side = perSide(total);
  const step = (by: number) => setTotal((t) => Math.min(MAX, Math.max(MIN, t + by)));
  const btn = "grid h-14 w-14 shrink-0 cursor-pointer place-items-center rounded-md border border-bone-faint font-display text-2xl text-bone hover:border-bone";
  return (
    <section className="border-y border-line bg-charcoal" aria-labelledby="plate-math">
      <div className="shell grid gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-14">
        <div>
          <h2 id="plate-math" className="text-4xl uppercase text-bone sm:text-5xl">What goes on the bar?</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-bone-muted">
            Nobody likes doing plate math mid-workout. Set the weight your coach wrote down and load each end to match.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <button type="button" className={btn} onClick={() => step(-5)} aria-label="-5 pounds">-5</button>
            <output className="w-28 text-center font-display text-5xl min-[375px]:w-40 min-[375px]:text-6xl font-bold text-bone">{total}<span className="text-2xl"> lb</span></output>
            <button type="button" className={btn} onClick={() => step(5)} aria-label="+5 pounds">+5</button>
          </div>
          <label className="mt-5 block">
            <span className="sr-only">Total weight on the bar</span>
            <input type="range" min={MIN} max={MAX} step={5} value={total} onChange={(e) => setTotal(Number(e.target.value))} aria-valuetext={`${total} pounds`} className="h-11 w-full max-w-sm cursor-pointer accent-bronze" />
          </label>
          <p className="mt-2 text-lg text-bone" aria-live="polite">
            {side.length ? `Each end: ${side.join(", ")}` : "Just the bar. It weighs 45 lb on its own."}
          </p>
        </div>
        <div className={css.calcView}>
          <div className={css.world}>
            <div className={css.floor} style={{ "--floor": `url(${BASE_PATH}/scenes/plates/floor.avif)` } as React.CSSProperties} />
            <Barbell side={side.map((w) => ({ w }))} />
          </div>
        </div>
      </div>
    </section>
  );
}
