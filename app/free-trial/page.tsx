import { Check } from "lucide-react";
import { TrialFlow } from "@/components/trial/TrialFlow";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Your First Class Free",
  description:
    "Try any Iron & Oak group class free, or book a free 20-minute consult with a coach. No card, no commitment.",
  path: "/free-trial",
});

const promises = [
  "Any class on the timetable",
  "A coach-led tour of the studio",
  "No card, no commitment",
  "Towels, showers and lockers included",
];

export default function FreeTrialPage() {
  return (
    <div className="bg-ink">
      <div className="shell grid grid-cols-1 gap-10 py-10 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16 lg:py-20">
        <div className="lg:pt-6">
          <h1 className="mt-5 text-5xl uppercase leading-[0.9] text-bone sm:text-6xl lg:text-7xl">
            Your first class is free
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-bone-muted">
            Walk in, meet the coaches, and train. Three quick steps and you&apos;re
            booked.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm text-bone">
                <Check className="h-5 w-5 shrink-0 text-oak-soft" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <TrialFlow />
      </div>
    </div>
  );
}
