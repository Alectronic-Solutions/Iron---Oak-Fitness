"use client";

import { useState } from "react";
import { CalendarDays, Check, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { sayThanks } from "@/components/ThankYou";
import { Dialog } from "@/components/ui/Dialog";
import { formatTime12, STUDIO } from "@/lib/site";
import { cn, WEEKDAY_LABELS } from "@/lib/utils";
import type { Trainer, Weekday } from "@/types";

interface Selection {
  day: Weekday;
  time: string;
}

export function AppointmentBooker({ trainer }: { trainer: Trainer }) {
  const [selected, setSelected] = useState<Selection | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <CalendarDays className="h-5 w-5 text-oak" />
        <h2 className="font-display text-xl text-bone">
          Book a 1-on-1
        </h2>
      </div>
      <p className="mt-1 text-sm text-bone-muted">
        Pick a time with {trainer.name.split(" ")[0]}. Sessions run 60 minutes.
      </p>

      <div className="mt-6 space-y-5">
        {trainer.availability.map((win) => (
          <div key={win.day}>
            <p className="text-sm text-bone-faint">
              {WEEKDAY_LABELS[win.day]}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {win.slots.map((time) => {
                const isSel =
                  selected?.day === win.day && selected?.time === time;
                return (
                  <button
                    key={time}
                    type="button"
                    aria-pressed={isSel}
                    onClick={() => setSelected({ day: win.day, time })}
                    className={cn(
                      "min-h-11 min-w-20 cursor-pointer rounded-lg border px-3 text-sm tabular-nums transition-colors",
                      isSel
                        ? "border-bronze bg-bronze font-medium text-ink"
                        : "border-line bg-ink/30 text-bone-muted hover:border-oak/60 hover:text-bone",
                    )}
                  >
                    {formatTime12(time)}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <Button
        size="lg"
        className="mt-7 w-full"
        disabled={!selected}
        onClick={() => setConfirmOpen(true)}
      >
        {selected
          ? `Request ${selected.day} ${formatTime12(selected.time)}`
          : "Select a time"}
      </Button>

      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Confirm your session"
      >
        {selected && (
          <div>
            <div className="flex items-center gap-4">
              <Avatar initials={trainer.initials} coach={trainer.id} size="md" />
              <div>
                <p className="font-display text-lg text-bone">
                  {trainer.name}
                </p>
                <p className="text-sm text-oak-soft">{trainer.role}</p>
              </div>
            </div>

            <dl className="mt-5">
              <div className="flex items-center justify-between border-b border-line py-2.5 text-sm">
                <dt className="text-bone-faint">When</dt>
                <dd className="font-medium text-bone">
                  {WEEKDAY_LABELS[selected.day]}, {formatTime12(selected.time)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-b border-line py-2.5 text-sm">
                <dt className="text-bone-faint">Duration</dt>
                <dd className="font-medium text-bone">60 minutes</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-line py-2.5 text-sm">
                <dt className="text-bone-faint">Location</dt>
                <dd className="inline-flex items-center gap-1.5 text-right font-medium text-bone">
                  <MapPin className="h-3.5 w-3.5 text-oak" />
                  {STUDIO.street}
                </dd>
              </div>
            </dl>

            <Button
              size="lg"
              className="mt-6 w-full"
              onClick={() => {
                setConfirmOpen(false);
                sayThanks();
              }}
            >
              Confirm session
            </Button>
          </div>
        )}
      </Dialog>
    </Card>
  );
}
