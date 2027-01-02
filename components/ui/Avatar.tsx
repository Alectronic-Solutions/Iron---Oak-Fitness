import { BASE_PATH } from "@/lib/site";
import { cn } from "@/lib/utils";

interface AvatarProps {
  initials: string;
  /** A coach's id. Shows their photo instead of initials. */
  coach?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizes = { sm: "h-9 w-9 text-sm", md: "h-14 w-14 text-lg", lg: "h-18 w-18 text-2xl", xl: "h-28 w-28 text-4xl" };

/** Where each face sits in its photo, so a small round crop lands on it. */
const FACE: Record<string, React.CSSProperties> = {
  marcus: { width: "300%", left: "-62%", top: "-52%" },
  nadia: { width: "330%", left: "-155%", top: "-62%" },
  theo: { width: "420%", left: "-90%", top: "-125%" },
  saanvi: { width: "330%", left: "-145%", top: "-62%" },
  darius: { width: "270%", left: "-60%", top: "-20%" },
};

/** A coach's face, or a member's initials stamped on a small iron plate. */
export function Avatar({ initials, coach, size = "md", className }: AvatarProps) {
  if (coach)
    return (
      <span aria-hidden className={cn("relative inline-block shrink-0 overflow-hidden rounded-full bg-charcoal-2", sizes[size], className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${BASE_PATH}/photos/coaches/${coach}-s.avif`} alt="" loading="lazy" decoding="async" className="absolute max-w-none" style={FACE[coach]} />
      </span>
    );
  return (
    <span
      aria-hidden
      className={cn(
        "inline-grid shrink-0 place-items-center rounded-full font-display font-semibold text-bone",
        "bg-[radial-gradient(circle,#2c3138_0_66%,#4a515b_67%_74%,#23272d_75%)]",
        sizes[size],
        className,
      )}
    >
      {initials}
    </span>
  );
}
