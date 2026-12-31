import { cn } from "@/lib/utils";

interface AvatarProps {
  initials: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizes = { sm: "h-9 w-9 text-sm", md: "h-14 w-14 text-lg", lg: "h-18 w-18 text-2xl", xl: "h-28 w-28 text-4xl" };

/** Initials stamped on a small iron plate. No photos: the coaches are made up. */
export function Avatar({ initials, size = "md", className }: AvatarProps) {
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
