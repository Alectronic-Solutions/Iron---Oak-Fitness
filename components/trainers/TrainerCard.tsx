import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import type { Trainer } from "@/types";

export function TrainerCard({ trainer }: { trainer: Trainer }) {
  return (
    <Link href={`/trainers/${trainer.slug}`} className="group grid gap-x-8 gap-y-4 py-8 sm:grid-cols-[7rem_1fr] lg:grid-cols-[7rem_1fr_1.6fr]">
      <Avatar initials={trainer.initials} size="xl" />
      <div>
        <h2 className="text-3xl uppercase text-bone group-hover:text-oak-soft">{trainer.name}</h2>
        <p className="mt-2 text-lg text-oak-soft">{trainer.role}</p>
        <p className="text-base text-bone-muted">{trainer.yearsExperience} years coaching</p>
      </div>
      <div className="sm:col-start-2 lg:col-start-3">
        <p className="text-lg leading-relaxed text-bone-muted">{trainer.bio}</p>
        <p className="mt-3 text-base text-bone">Good for: {trainer.specialties.join(", ")}</p>
      </div>
    </Link>
  );
}
