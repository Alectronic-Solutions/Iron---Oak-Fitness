"use client";

import { useRef } from "react";
import { useScrollVar } from "@/lib/useScrollVar";
import { cn } from "@/lib/utils";
import { plateFace } from "./Barbell";
import css from "./iron.module.css";

/** Page title with an iron plate that rolls along the floor as you scroll. `stamp` is a short real number for this page. */
export function PageHead({
  title,
  description,
  stamp,
  children,
  before,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  stamp: string;
  children?: React.ReactNode;
  before?: React.ReactNode;
}) {
  const track = useRef<HTMLElement>(null);
  const lane = useRef<HTMLDivElement>(null);
  useScrollVar(track, lane, "leaving");
  return (
    <section ref={track} className={css.head}>
      <div className="shell grid gap-x-12 lg:grid-cols-[1.35fr_1fr]">
        <div className="pt-8 pb-6 sm:pt-14 lg:pb-16">
          {before}
          <h1 className={cn("max-w-3xl text-5xl uppercase text-bone sm:text-6xl lg:text-7xl", Boolean(before) && "mt-6")}>{title}</h1>
          {description && <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone-muted">{description}</p>}
          {children}
        </div>
        <div ref={lane} className={css.lane} aria-hidden="true">
          <div className={css.roll}>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <i key={i} className={i === 0 || i === 7 ? css.face : css.rim} style={{ width: 236, height: 236, margin: -118, transform: `translateZ(${i * 4.4 - 15}px)`, ...(i === 7 ? plateFace("blank") : null) }} />
            ))}
            <span className={css.stamp}>{stamp}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
