"use client";

import { useCallback, useRef } from "react";
import { useScrollVar } from "@/lib/useScrollVar";
import { cn } from "@/lib/utils";
import type { Path } from "@/lib/photo-gl";
import css from "./iron.module.css";
import { PhotoScene, type PhotoHandle } from "./PhotoScene";

const camera: Path = (_, p) => ({ z: 0.45 * p, zoom: 1.02 + 0.08 * p });

/** Page title beside a photo from the gym floor. The camera moves in as you scroll. `photo` is a number in public/photos/head. */
export function PageHead({
  title,
  description,
  photo,
  children,
  before,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  photo: number;
  children?: React.ReactNode;
  before?: React.ReactNode;
}) {
  const track = useRef<HTMLElement>(null);
  const lane = useRef<HTMLDivElement>(null);
  const scene = useRef<PhotoHandle>(null);
  const onProgress = useCallback((p: number) => scene.current?.to(0, p), []);
  useScrollVar(track, lane, "leaving", onProgress);
  return (
    <section ref={track} className={css.head}>
      <div className="shell grid gap-x-12 lg:grid-cols-[1.35fr_1fr]">
        <div className="min-w-0 pt-8 pb-6 sm:pt-14 lg:pb-16">
          {before}
          <h1 className={cn("max-w-3xl text-5xl uppercase text-bone sm:text-6xl lg:text-7xl", Boolean(before) && "mt-6")}>{title}</h1>
          {description && <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone-muted">{description}</p>}
          {children}
        </div>
        <div ref={lane} className={css.lane} aria-hidden="true">
          <PhotoScene handle={scene} dir="head" from={photo} width={1200} height={800} path={camera} phone="(max-width: 767px)" className={css.shot} />
        </div>
      </div>
    </section>
  );
}
