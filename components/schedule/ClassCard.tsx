import Link from "next/link";
import { getTrainer } from "@/lib/data/trainers";
import { EffortTrace } from "@/components/iron/EffortTrace";
import type { FitnessClass } from "@/types";

export function ClassCard({ fitnessClass: c }: { fitnessClass: FitnessClass }) {
  const coach = getTrainer(c.coachId);
  return (
    <Link href={`/classes/${c.slug}`} className="group block h-full border-t-2 border-oak pt-5">
      <h3 className="text-3xl uppercase text-bone group-hover:text-oak-soft">{c.title}</h3>
      <p className="mt-2 text-lg leading-relaxed text-bone-muted">{c.tagline}</p>
      <div className="mt-5"><EffortTrace c={c} /></div>
      <p className="mt-3 text-base text-bone">
        {c.durationMin} min, {c.intensity === "All levels" ? "all levels" : `${c.intensity.toLowerCase()} effort`}
        {coach && `, with ${coach.name}`}
      </p>
    </Link>
  );
}
