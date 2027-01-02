import { BASE_PATH } from "@/lib/site";
import css from "./iron.module.css";

export type PlateWeight = 45 | 25 | 10 | 5 | 2.5;

const SIZE: Record<PlateWeight, { d: number; t: number }> = {
  45: { d: 236, t: 27 },
  25: { d: 186, t: 21 },
  10: { d: 134, t: 15 },
  5: { d: 106, t: 12 },
  2.5: { d: 84, t: 9 },
};

export interface LoadedPlate {
  w: PlateWeight;
}

/** Rendered plate faces in public/scenes/plates, heaviest first, then one without a number. */
const FACES = ["45", "25", "10", "5", "2.5", "blank"];
export const plateFace = (face: string) => ({ backgroundImage: `url(${BASE_PATH}/scenes/plates/0${FACES.indexOf(face)}.avif)` });

/** A flat disc stacked a few times along its own axis, so it has real thickness from any angle. */
function Disc({ d, t, face }: { d: number; t: number; face?: string }) {
  const n = Math.max(2, Math.round(t / 4));
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <i
          key={i}
          className={i === 0 || i === n - 1 ? css.face : css.rim}
          style={{ width: d, height: d, margin: -d / 2, transform: `translateZ(${(i / (n - 1) - 0.5) * t}px)${i === 0 ? " rotateY(180deg)" : ""}`, ...(face && (i === 0 || i === n - 1) ? plateFace(face) : null) }}
        />
      ))}
    </>
  );
}

/** A loaded barbell in CSS 3D. `side` is what goes on each end, heaviest first. */
export default function Barbell({ side }: { side: LoadedPlate[] }) {
  let x = 214;
  const placed = side.map((p) => {
    const { d, t } = SIZE[p.w];
    const at = x + t / 2;
    x += t + 3;
    return { ...p, d, t, x: at };
  });
  return (
    <div className={css.bar} aria-hidden="true">
      {[0, 45, 90, 135].map((r) => (
        <b key={r} className={css.rod} style={{ transform: `translate(-50%, -50%) rotateX(${r}deg)` }} />
      ))}
      {[-1, 1].map((s) => (
        <div key={s} className={css.end}>
          <div className={css.part} style={{ transform: `translateX(${s * 205}px) rotateY(90deg)` }}><Disc d={34} t={12} /></div>
          <div className={css.part} style={{ transform: `translateX(${s * 378}px) rotateY(90deg)` }}><Disc d={17} t={8} /></div>
          {placed.map((p, i) => (
            <div
              key={i}
              className={css.part}
              style={
                {
                  transform: `translateX(${s * p.x}px) rotateY(${s * 90}deg)`,
                }
              }
            >
              <Disc d={p.d} t={p.t} face={String(p.w)} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
