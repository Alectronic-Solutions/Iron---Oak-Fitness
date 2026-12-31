import { PageHead } from "@/components/iron/PageHead";
import { PriceRows } from "@/components/iron/PriceRows";
import PlateMath from "@/components/iron/PlateMath";
import { ButtonLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrainingBooker } from "@/components/trainers/TrainingBooker";
import { getFaqGroup } from "@/lib/data/faqs";
import { pageMetadata } from "@/lib/site";
import { formatPrice } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Personal Training",
  description:
    "1-on-1 personal training at Iron & Oak, a program written for you, a specialist coach in your corner, and sessions from $76.",
  path: "/training",
});

const ptPricing = [
  { name: "Single session", sessions: 1, price: 95 },
  { name: "5 sessions", sessions: 5, price: 425 },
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

      <PriceRows
        id="pricing"
        title="What it costs"
        intro="Unlimited members get one session a month included, Performance members get four. Anyone can add more."
        rows={ptPricing.map((p) => ({
          name: p.name,
          detail: p.sessions > 1 ? `${formatPrice(p.price / p.sessions)} a session, good for 90 days` : "60 minutes with any coach",
          price: p.price,
          href: "#book",
          action: "Book",
        }))}
        notes="Your written program is included. Progress check every four weeks. Move a session free up to 24 hours before."
      />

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
        <SectionHeading title="Before you book" className="mb-8" />
        <FaqList faqs={faqs} />
      </section>
    </div>
  );
}
