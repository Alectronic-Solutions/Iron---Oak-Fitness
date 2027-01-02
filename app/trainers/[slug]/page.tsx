import { PageHead } from "@/components/iron/PageHead";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { CoachPhoto } from "@/components/trainers/CoachPhoto";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AppointmentBooker } from "@/components/trainers/AppointmentBooker";
import { CertificationList } from "@/components/trainers/CertificationList";
import { SpecialtyBadges } from "@/components/trainers/SpecialtyBadges";
import { trainers, getTrainerBySlug } from "@/lib/data/trainers";
import { getClassesByCoach } from "@/lib/data/classes";
import { pageMetadata } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return trainers.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const trainer = getTrainerBySlug(slug);
  if (!trainer) return { title: "Coach" };
  return pageMetadata({
    title: `${trainer.name}, ${trainer.role}`,
    description: `${trainer.role} at Iron & Oak Fitness. ${trainer.bio}`,
    path: `/trainers/${trainer.slug}`,
  });
}

export default async function TrainerProfilePage({ params }: Params) {
  const { slug } = await params;
  const trainer = getTrainerBySlug(slug);
  if (!trainer) notFound();

  const coachedClasses = getClassesByCoach(trainer.id);

  return (
    <div>
      <PageHead
        before={
          <Breadcrumbs
            items={[
              { name: "Coaches", path: "/trainers" },
              { name: trainer.name, path: `/trainers/${trainer.slug}` },
            ]}
          />
        }
        title={trainer.name}
        description={`${trainer.role}. ${trainer.yearsExperience} years coaching.`}
        photo={0}
      />
      <div className="shell grid grid-cols-1 gap-10 py-10 sm:py-14 md:grid-cols-[minmax(0,1fr)_300px] lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
        <div>
          <div className="grid gap-6 sm:grid-cols-[minmax(0,22rem)_1fr] sm:items-end sm:gap-10">
            <CoachPhoto trainer={trainer} sizes="(min-width: 640px) 22rem, 100vw" className="max-w-sm" />
            <p className="max-w-2xl text-lg leading-relaxed text-bone-muted">{trainer.bio}</p>
          </div>
            <div className="mt-10">
              <h2 className="eyebrow">Specialties</h2>
              <SpecialtyBadges specialties={trainer.specialties} />
            </div>
            <div className="mt-10">
              <h2 className="eyebrow">Certifications</h2>
              <CertificationList certifications={trainer.certifications} />
            </div>

          {coachedClasses.length > 0 && (
              <div className="mt-10">
                <h2 className="eyebrow">Classes {trainer.name.split(" ")[0]} leads</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {coachedClasses.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/classes/${c.slug}`}
                      className="group flex min-h-16 items-center justify-between gap-3 rounded-md border border-line bg-charcoal p-4 transition-colors hover:border-oak/50"
                    >
                      <div>
                        <p className="font-display text-bone">
                          {c.title}
                        </p>
                        <p className="text-sm text-bone-faint">{c.category}</p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-bone-faint transition-colors group-hover:text-oak-soft" />
                    </Link>
                  ))}
                </div>
              </div>
          )}
        </div>

        {/* Sidebar */}
        <aside>
          <div className="md:sticky md:top-24">
            <AppointmentBooker trainer={trainer} />
          </div>
        </aside>
      </div>
    </div>
  );
}
