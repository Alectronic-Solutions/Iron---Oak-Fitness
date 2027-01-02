import type { FitnessClass } from "@/types";
import css from "./alive.module.css";

/** How hard each class feels from the first minute to the last: [minute, effort out of 10]. */
const EFFORT: Record<string, [number, number][]> = {
  "iron-foundations": [[0, 1], [10, 3], [14, 5], [17, 3], [24, 6], [27, 3], [34, 6], [37, 3], [44, 7], [47, 3], [54, 3], [60, 1]],
  forge: [[0, 1], [10, 3], [13, 7], [18, 3], [22, 8], [28, 3], [32, 9], [38, 3], [42, 9], [48, 4], [54, 4], [60, 1]],
  "ember-hiit": [[0, 2], [7, 4], [9, 9], [11, 4], [13, 9], [15, 4], [17, 10], [19, 4], [21, 9], [24, 4], [26, 10], [28, 4], [30, 9], [32, 4], [34, 10], [37, 5], [45, 1]],
  summit: [[0, 2], [8, 4], [14, 6], [20, 6], [26, 7], [34, 7], [40, 8], [44, 5], [50, 1]],
  "kettle-forge": [[0, 1], [7, 3], [10, 6], [14, 5], [18, 7], [22, 5], [26, 7], [30, 5], [34, 7], [39, 3], [45, 1]],
  grit: [[0, 2], [8, 4], [11, 9], [14, 3], [18, 9], [21, 3], [25, 10], [29, 3], [33, 9], [38, 4], [45, 1]],
  "oak-flow": [[0, 1], [8, 2], [15, 3], [22, 4], [30, 4], [37, 2], [45, 1]],
  restore: [[0, 1], [10, 2], [20, 2], [30, 1.5], [40, 0.5]],
};

const W = 300;
const H = 56;

/** A small chart of the class, drawn left to right as the row scrolls in. Every class shares one 60 minute scale. */
export function EffortTrace({ c }: { c: FitnessClass }) {
  const points = EFFORT[c.slug];
  if (!points) return null;
  const line = points.map(([m, e], i) => {
    const x = (m / 60) * W;
    const y = H - (e / 10) * (H - 4);
    if (!i) return `M${x} ${y}`;
    const [pm, pe] = points[i - 1];
    const px = (pm / 60) * W;
    const py = H - (pe / 10) * (H - 4);
    const half = (x - px) / 2;
    return `C${px + half} ${py} ${x - half} ${y} ${x} ${y}`;
  }).join("");
  const end = (points[points.length - 1][0] / 60) * W;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={css.trace} aria-hidden="true">
      <path className={css.base} d={`M0 ${H}H${W}`} />
      <g className={css.reveal}>
        <path className={css.fill} d={`${line}L${end} ${H}L0 ${H}Z`} />
        <path className={css.line} d={line} />
      </g>
    </svg>
  );
}
