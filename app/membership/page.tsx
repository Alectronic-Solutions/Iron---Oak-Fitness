import { PageHead } from "@/components/iron/PageHead";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PricingGrid, type ComparisonRow } from "@/components/membership/PricingGrid";
import { PriceRows } from "@/components/iron/PriceRows";
import { plans, classPacks, perClass } from "@/lib/data/plans";
import { getFaqGroup } from "@/lib/data/faqs";
import { pageMetadata } from "@/lib/site";
import { formatPrice } from "@/lib/utils";
import { membershipOffersSchema, serializeJsonLd } from "@/lib/structuredData";

export const metadata = pageMetadata({
  title: "Membership & Pricing",
  description:
    "Memberships from $79/month, class packs from $17 a class, and drop-ins. No contracts, no joining fees, cancel anytime.",
  path: "/membership",
});

const comparison: ComparisonRow[] = [
  { feature: "Group classes", values: ["8 a month", "Unlimited", "Unlimited"] },
  { feature: "Gym floor access", values: [true, true, true] },
  { feature: "Member app", values: [true, true, true] },
  { feature: "1-on-1 sessions a month", values: [false, "1", "4"] },
  { feature: "Priority booking", values: [false, true, true] },
  { feature: "Guest passes", values: [false, "2 a month", "Unlimited"] },
  { feature: "Recovery programming", values: [false, false, true] },
  { feature: "Body-composition assessments", values: [false, false, true] },
];


export default function MembershipPage() {
  const faqs = getFaqGroup("membership")?.faqs ?? [];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(membershipOffersSchema(plans)),
        }}
      />
      <PageHead
        title="Pay by the month, the pack or the day"
        description="No joining fee and no contract. Freeze for up to two months a year, or switch plans whenever life changes."
        stamp={`$${Math.min(...plans.map((p) => p.priceMonthly))}`}
      />

      {/* Plans */}
      <section id="compare" className="shell py-12 sm:py-16">
        <PricingGrid plans={plans} comparison={comparison} />
      </section>

      <PriceRows
        id="packs"
        title="Or pay as you go"
        intro="Buy a pack and use it whenever you like. The bigger the pack, the less each class costs."
        rows={classPacks.map((pack) => ({
          name: pack.name,
          detail: pack.classes === 1 ? `One class, good for ${pack.validityDays} days` : `${formatPrice(perClass(pack))} a class, good for ${pack.validityDays} days`,
          price: pack.price,
          href: `/join?pack=${pack.id}`,
          action: "Buy",
        }))}
      />

      {/* FAQ */}
      <section className="border-t border-line bg-charcoal py-16 sm:py-24">
        <div className="shell max-w-3xl">
          <SectionHeading title="Questions, answered" />
          <div className="mt-10">
            <FaqList faqs={faqs} />
          </div>
          <ButtonLink href="/faq" variant="ghost" className="-mx-6 mt-6">
            All FAQs <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line">
        <div className="shell py-16 text-center sm:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl uppercase leading-tight text-bone sm:text-5xl">
            Still deciding? Try a class free.
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/free-trial" size="lg">
              Book a free class
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Talk to the team
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
