"use client";

import { useState } from "react";
import { BillingToggle } from "@/components/membership/BillingToggle";
import { PricingCard } from "@/components/membership/PricingCard";
import type { MembershipPlan } from "@/types";

export function PricingGrid({ plans }: { plans: MembershipPlan[] }) {
  const [annual, setAnnual] = useState(false);

  return (
    <div>
      <div className="flex justify-center">
        <BillingToggle annual={annual} onChange={setAnnual} />
      </div>
      <div className="mt-8 grid gap-5 pt-5 md:grid-cols-3">
        {plans.map((plan) => (
          <PricingCard key={plan.id} plan={plan} annual={annual} />
        ))}
      </div>
    </div>
  );
}
