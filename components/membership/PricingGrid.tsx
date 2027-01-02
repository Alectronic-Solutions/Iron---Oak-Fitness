"use client";

import { useState } from "react";
import { Check, Minus } from "lucide-react";
import { BillingToggle } from "@/components/membership/BillingToggle";
import { ButtonLink } from "@/components/ui/Button";
import { cn, displayPrice, formatPrice } from "@/lib/utils";
import type { MembershipPlan } from "@/types";

export type ComparisonValue = string | boolean;
export type ComparisonRow = { feature: string; values: ComparisonValue[] };

function Value({ value }: { value: ComparisonValue }) {
  if (value === true) return <Check className="h-6 w-6 text-oak" aria-label="Included" />;
  if (value === false) return <Minus className="h-6 w-6 text-bone-faint" aria-label="Not included" />;
  return <>{value}</>;
}

/** The plans and the comparison are one table: price on top, what you get underneath. */
export function PricingGrid({ plans, comparison }: { plans: MembershipPlan[]; comparison: ComparisonRow[] }) {
  const [annual, setAnnual] = useState(false);
  const price = (plan: MembershipPlan) => displayPrice(plan.priceMonthly, annual);
  const join = (plan: MembershipPlan) => `/join?plan=${plan.id}${annual ? "&billing=annual" : ""}`;
  const saving = (plan: MembershipPlan) => (annual ? `Saves ${formatPrice((plan.priceMonthly - price(plan)) * 12)} a year` : "Billed each month");

  return (
    <div>
      <BillingToggle annual={annual} onChange={setAnnual} />

      {/* Phones: one plan after another. */}
      <ul className="mt-6 border-t-2 border-oak md:hidden">
        {plans.map((plan, i) => (
          <li key={plan.id} className="border-b-2 border-oak py-8">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-3xl uppercase text-bone">{plan.name}</h2>
              <p className="font-display text-4xl text-bone">
                {formatPrice(price(plan))}
                <span className="text-base text-bone-muted"> a month</span>
              </p>
            </div>
            <p className="mt-1 text-right text-bone-muted">{saving(plan)}</p>
            <dl className="mt-4">
              {comparison.map((row) => (
                <div key={row.feature} className="flex min-h-11 items-center justify-between gap-4 border-t border-line py-2">
                  <dt className="text-bone-muted">{row.feature}</dt>
                  <dd className="text-bone"><Value value={row.values[i]} /></dd>
                </div>
              ))}
            </dl>
            <ButtonLink href={join(plan)} variant={plan.highlighted ? "primary" : "secondary"} size="lg" className="mt-6 w-full">{plan.ctaText}</ButtonLink>
          </li>
        ))}
      </ul>

      <table className="mt-10 hidden w-full table-fixed border-collapse text-left md:table">
        <caption className="sr-only">Memberships, prices and what each one includes</caption>
        <thead>
          <tr className="border-b-2 border-oak align-bottom">
            <th scope="col" className="w-[26%] pb-8 pr-6 text-lg font-normal leading-relaxed text-bone-muted"><span className="sr-only">What is included. </span>No joining fee. Cancel or switch any time.</th>
            {plans.map((plan) => (
              <th key={plan.id} scope="col" className={cn("px-6 pb-8 pt-8 font-normal", plan.highlighted && "bg-charcoal-2")}>
                <span className="block font-display text-2xl uppercase text-bone lg:text-3xl">{plan.name}</span>
                <span className="mt-3 block font-display text-6xl leading-none text-bone lg:text-7xl">{formatPrice(price(plan))}</span>
                <span className="mt-2 block text-base text-bone-muted">a month. {saving(plan)}.</span>
                <ButtonLink href={join(plan)} variant={plan.highlighted ? "primary" : "secondary"} className="mt-6 w-full">{plan.ctaText}</ButtonLink>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.map((row) => (
            <tr key={row.feature} className="border-b border-line">
              <th scope="row" className="py-4 pr-6 text-lg font-normal text-bone-muted">{row.feature}</th>
              {row.values.map((value, i) => (
                <td key={plans[i].id} className={cn("px-6 py-4 text-lg text-bone", plans[i].highlighted && "bg-charcoal-2")}><Value value={value} /></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
