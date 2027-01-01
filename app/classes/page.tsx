import { PageHead } from "@/components/iron/PageHead";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { ClassFinder } from "@/components/schedule/ClassFinder";
import { ClassCard } from "@/components/schedule/ClassCard";
import { classes } from "@/lib/data/classes";
import { getSlotsForClass } from "@/lib/data/schedule";
import { CATEGORIES, CATEGORY_STYLE } from "@/lib/categories";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Classes",
  description:
    "Every Iron & Oak group class, barbell strength, HIIT and kettlebell conditioning, mobility flow and endurance, coached in small groups.",
  path: "/classes",
});

export default function ClassesPage() {
  return (
    <div>
      <PageHead
        before={<Breadcrumbs items={[{ name: "Classes", path: "/classes" }]} />}
        title="Find your class"
        description="Eight classes in four kinds of training. Every one is coached, kept small, and scaled to where you are."
        photo={3}
      >
          {/* Jump links */}
          <nav
            aria-label="Class categories"
            className="scrollbar-none -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0"
          >
            {CATEGORIES.map((cat) => (
              <a
                key={cat}
                href={`#${cat.toLowerCase()}`}
                className="inline-flex min-h-10 shrink-0 items-center rounded-md border border-line bg-charcoal px-4 text-sm font-medium text-bone-muted transition-colors hover:border-oak/50 hover:text-bone"
              >
                {cat}
              </a>
            ))}
          </nav>
      </PageHead>

      <ClassFinder />

      {CATEGORIES.map((cat, idx) => {
        const list = classes.filter((c) => c.category === cat);
        if (list.length === 0) return null;
        const sessions = list.reduce((n, c) => n + getSlotsForClass(c.slug).length, 0);
        return (
          <section
            key={cat}
            id={cat.toLowerCase()}
            className={idx % 2 === 1 ? "border-y border-line bg-charcoal" : undefined}
          >
            <div className="shell py-14 sm:py-20">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-xl">
                  <h2 className="text-3xl uppercase text-bone sm:text-4xl">{cat}</h2>
                  <p className="mt-2 text-lg text-bone-muted">{CATEGORY_STYLE[cat].blurb} {sessions} sessions a week.</p>
                </div>
              </div>
              <div className={`mt-8 grid gap-x-10 gap-y-10 sm:grid-cols-2 ${list.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}>
                {list.map((c) => (
                  <ClassCard key={c.slug} fitnessClass={c} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="border-t border-line">
        <div className="shell py-16 text-center sm:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl uppercase leading-tight text-bone sm:text-5xl">
            Not sure where to start?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-bone-muted">
            Most members begin with Iron Foundations. Your first class is on us.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/free-trial" size="lg" className="w-full sm:w-auto">
              Book a free class
            </ButtonLink>
            <ButtonLink href="/schedule" variant="secondary" size="lg" className="w-full sm:w-auto">
              View schedule <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
