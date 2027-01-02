"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function BillingToggle({
  annual,
  onChange,
}: {
  annual: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-4 text-xl">
      <button
        type="button"
        onClick={() => onChange(false)}
        className={cn(
          "min-h-11 cursor-pointer font-display transition-colors",
          !annual ? "text-bone" : "text-bone-muted hover:text-bone",
        )}
      >
        Monthly
      </button>

      <button
        type="button"
        role="switch"
        aria-checked={annual}
        aria-label="Bill annually"
        onClick={() => onChange(!annual)}
        className="relative h-9 w-16 cursor-pointer rounded-md border border-line bg-charcoal-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 700, damping: 36 }}
          className={cn(
            "absolute top-1 h-[1.625rem] w-[1.625rem] rounded",
            annual ? "right-1 bg-bronze" : "left-1 bg-bone-faint",
          )}
        />
      </button>

      <button
        type="button"
        onClick={() => onChange(true)}
        className={cn(
          "min-h-11 cursor-pointer font-display transition-colors",
          annual ? "text-bone" : "text-bone-muted hover:text-bone",
        )}
      >
        Annual
        <span className="text-oak-soft">, save 15%</span>
      </button>
    </div>
  );
}
