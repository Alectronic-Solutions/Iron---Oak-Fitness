import { PageHead } from "@/components/iron/PageHead";
import PlateMath from "@/components/iron/PlateMath";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FaqList } from "@/components/ui/FaqList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrainingBooker } from "@/components/trainers/TrainingBooker";
import { getFaqGroup } from "@/lib/data/faqs";
import { pageMetadata } from "@/lib/site";
import { cn, formatPrice } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Personal Training",
  description:
    "1-on-1 personal training at Iron & Oak, a program written for you, a specialist coach in your corner, and sessions from $76.",
  path: "/training",
});

const ptPricing = [
  { name: "Single session", sessions: 1, price: 95 },
  { name: "5 sessions", sessions: 5, price: 425, highlighted: true },
  { name: "10 sessions", sessions: 10, price: 760 },
];

export default function TrainingPage() {
  const faqs = getFaqGroup("training")?.faqs ?? [];

  return (
    <div>
      <PageHead
        title="One coach, one hour, one plan"
        description="Your coach writes the program, watches every rep, and logs the numbers so you don't have to."
        stamp="1:1"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#book" size="lg">Book a session</ButtonLink>
          <ButtonLink href="/free-trial?goal=pt" variant="secondary" size="lg">Free 20-minute consult</ButtonLink>
        </div>
      </PageHead>

      <PlateMath />

      {/* Pricing */}
      <section id="pricing" className="shell py-16 sm:py-24">
        <SectionHeading
          title="What it costs"
          description="Unlimited members get one session a month included, Performance members get four. Anyone can add more."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {ptPricing.map((p) => (
            <Card
              key={p.name}
              className={cn("flex flex-col p-6", p.highlighted && "border-oak/60 bg-charcoal-2")}
            >
              <h3 className="mt-2 text-2xl text-bone">{p.name}</h3>
              <p className="mt-4 font-display text-5xl text-bone">{formatPrice(p.price)}</p>
              <p className="mt-1 text-sm text-bone-muted">
                {p.sessions > 1
                  ? `${formatPrice(p.price / p.sessions)} per session, good for 90 days`
                  : "60 minutes, any coach"}
              </p>
              <ButtonLink
                href="#book"
                variant={p.highlighted ? "primary" : "secondary"}
                className="mt-6 w-full"
              >
                Book now
              </ButtonLink>
            </Card>
          ))}
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-bone-muted">
          {["Written program included", "Progress check-ins every 4 weeks", "Reschedule free up to 24h before"].map((t) => (
            <li key={t} className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-oak" />
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* Booker */}
      <section id="book" className="border-t border-line bg-charcoal py-16 sm:py-24">
        <div className="shell">
        <SectionHeading
          title="Reserve your 1-on-1"
          description="Pick a coach and a time that works. Your coach confirms within a few hours."
          className="mb-10"
        />
        <TrainingBooker />
        </div>
      </section>

      {/* FAQ */}
      <section className="shell max-w-3xl py-16 sm:py-24">
        <SectionHeading title="PT questions" className="mb-8" />
        <FaqList faqs={faqs} />
      </section>
    </div>
  );
}
