import { PageHead } from "@/components/iron/PageHead";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { TrainerCard } from "@/components/trainers/TrainerCard";
import { trainers } from "@/lib/data/trainers";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Coaches",
  description:
    "Meet the Iron & Oak coaching team, certified strength, conditioning, mobility and performance specialists.",
  path: "/trainers",
});


export default function TrainersPage() {
  return (
    <div>
      <PageHead
        title="Five coaches. Pick the one who fits."
        description="Read who does what, then book an hour. If you can't decide, the free consult sorts it out."
        stamp={String(trainers.length)}
      />
      <div className="shell py-10 sm:py-16">
        <ul className="divide-y divide-line border-y border-line">
          {trainers.map((t) => (
            <li key={t.id}>
              <TrainerCard trainer={t} />
            </li>
          ))}
        </ul>
      </div>
      <section className="border-t border-line">
        <div className="shell flex flex-col items-start gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl uppercase text-bone sm:text-4xl">Not sure who to pick?</h2>
            <p className="mt-2 text-bone-muted">
              Book a free 20-minute consult and we&apos;ll match you with the right coach.
            </p>
          </div>
          <ButtonLink href="/free-trial?goal=pt" size="lg" className="w-full sm:w-auto">
            Free consult <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
