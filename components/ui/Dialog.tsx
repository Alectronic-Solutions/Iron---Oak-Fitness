"use client";

import { useId, useRef } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useModal } from "@/components/ui/useModal";
import { cn } from "@/lib/utils";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

/** A window over the page. It closes on the backdrop or Escape, keeps the focus
 *  inside, gives it back after, and slides up from the bottom on phones. */
export function Dialog({
  open,
  onClose,
  title,
  children,
  className,
}: DialogProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useModal(panelRef, open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? titleId : undefined}
        >
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-ink/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            className={cn(
              "relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-line bg-charcoal p-6 shadow-2xl outline-none sm:rounded-md",
              className,
            )}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4">
              {title && (
                <h2 id={titleId} data-first-focus tabIndex={-1} className="text-2xl leading-tight text-bone outline-none">
                  {title}
                </h2>
              )}
              <button
                onClick={onClose}
                aria-label="Close"
                className="-mr-1 -mt-1 grid h-11 w-11 cursor-pointer shrink-0 place-items-center rounded-full text-bone-muted transition-colors hover:bg-charcoal-2 hover:text-bone"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
