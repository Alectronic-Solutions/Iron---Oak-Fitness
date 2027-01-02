import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap cursor-pointer";

const variants: Record<Variant, string> = {
  primary:
    "bg-bronze text-ink hover:bg-oak-soft",
  secondary:
    "border border-bone-faint text-bone hover:border-oak hover:text-oak-soft",
  ghost: "text-bone-muted hover:text-bone",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-6 text-base",
  lg: "h-14 px-8 text-lg",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}): string {
  // Without tailwind-merge, base `inline-flex` would beat a caller's `hidden`
  // (same property, later in the stylesheet). Let `hidden sm:inline-flex`
  // style responsive visibility work by dropping the default display.
  const hidden = className?.split(/\s+/).includes("hidden");
  return cn(hidden ? base.replace("inline-flex ", "") : base, variants[variant], sizes[size], className);
}

interface ButtonProps extends ComponentProps<"button"> {
  variant?: Variant;
  size?: Size;
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...props}
    />
  );
}

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: Variant;
  size?: Size;
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props} />
  );
}
