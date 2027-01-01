import { BASE_PATH } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { Trainer } from "@/types";
import css from "@/components/iron/alive.module.css";

/** A coach at work. The picture drifts a little inside its frame as the page scrolls. */
export function CoachPhoto({ trainer, sizes, className }: { trainer: Trainer; sizes: string; className?: string }) {
  const src = `${BASE_PATH}/photos/coaches/${trainer.id}`;
  return (
    <span className={cn(css.coach, className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${src}.avif`} srcSet={`${src}-s.avif 320w, ${src}.avif 640w`} sizes={sizes} alt="" loading="lazy" decoding="async" />
    </span>
  );
}
