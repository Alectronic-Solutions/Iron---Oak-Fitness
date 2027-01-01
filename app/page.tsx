import Link from "next/link";
import BarLoad from "@/components/iron/BarLoad";
import { OpeningVideo } from "@/components/iron/OpeningVideo";
import { TodayAtStudio } from "@/components/schedule/TodayAtStudio";
import { CoachPhoto } from "@/components/trainers/CoachPhoto";
import { EffortTrace } from "@/components/iron/EffortTrace";
import alive from "@/components/iron/alive.module.css";
import { ButtonLink } from "@/components/ui/Button";
import { classes } from "@/lib/data/classes";
import { classPacks, plans } from "@/lib/data/plans";
import { schedule } from "@/lib/data/schedule";
import { trainers } from "@/lib/data/trainers";
import { pageMetadata, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { formatPrice } from "@/lib/utils";

export const metadata = {
  ...pageMetadata({ title: SITE_NAME, description: SITE_DESCRIPTION, path: "/" }),
  // The root title template would otherwise append the site name twice.
  title: { absolute: `${SITE_NAME}: ${SITE_TAGLINE}` },
};

const maxClass = Math.max(...schedule.map((s) => s.capacity));
const dropIn = classPacks.find((p) => p.classes === 1);

const firstVisit = [
  { title: "Pick any class.", body: "Every one on the timetable counts as your free one. We don't ask for a card." },
  { title: "Come 10 minutes early.", body: "A coach shows you around and checks how you squat, hinge and press." },
  { title: "Start with the empty bar.", body: "Your coach decides when weight goes on, not the person next to you." },
];

export default function Home() {
  return (
    <>
      <section className="opening" aria-labelledby="hero-heading">
        <OpeningVideo />
        <div className="shell opening-words grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-12">
          <h1 id="hero-heading" className="text-[3.4rem] uppercase leading-[0.9] text-bone min-[400px]:text-6xl sm:text-8xl xl:text-[8.5rem]">Strength, grounded.</h1>
          <div>
            <p className="max-w-md text-lg leading-relaxed text-bone md:text-xl md:leading-relaxed">
              Coached barbell, conditioning and mobility classes in Port Halden. Your first class is free.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/free-trial" size="lg">Book a free class</ButtonLink>
              <ButtonLink href="/schedule" variant="secondary" size="lg">See the schedule</ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <div className="follow">
        <BarLoad />
      </div>

      <section className="bg-ink">
        <div className="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="text-4xl uppercase text-bone sm:text-5xl">Next on the floor</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-bone-muted">
              {schedule.length} classes a week, never more than {maxClass} people in one. Tap a class to book it.
            </p>
          </div>
          <TodayAtStudio />
        </div>
      </section>

      <section className="border-t border-line bg-charcoal">
        <div className="shell py-16 sm:py-24">
          <h2 className="max-w-2xl text-4xl uppercase text-bone sm:text-5xl">Eight classes, from heavy to horizontal</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-bone-muted">The line shows how hard each one feels, from the first minute to the last.</p>
          <ul className="mt-10 border-t border-line">
            {classes.map((c) => (
              <li key={c.slug} className="border-b border-line">
                <Link href={`/classes/${c.slug}`} className="group grid gap-x-10 gap-y-3 py-6 sm:grid-cols-2 sm:items-center lg:grid-cols-[1fr_1.1fr_7.5rem]">
                  <div>
                    <h3 className="text-3xl uppercase text-bone group-hover:text-oak-soft">{c.title}</h3>
                    <p className="mt-1 text-lg text-bone-muted">{c.tagline}</p>
                  </div>
                  <EffortTrace c={c} />
                  <p className="text-base text-bone-muted sm:col-start-2 lg:col-start-3 lg:text-right">{c.durationMin} minutes</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-oak-soft text-ink">
        <div className="shell py-16 sm:py-24">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 className="text-4xl uppercase sm:text-6xl">Pay by the month. Leave when you like.</h2>
            <p className="max-w-lg text-lg leading-relaxed">
              No joining fee and no contract. {dropIn && `Not ready for a membership? A single class is ${formatPrice(dropIn.price)}.`}
            </p>
          </div>
          <ul className="mt-10 border-t-2 border-ink">
            {plans.map((p) => (
              <li key={p.id} className="grid gap-x-8 gap-y-2 border-b-2 border-ink py-6 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline">
                <h3 className="text-3xl uppercase">{p.name}</h3>
                <p className="text-lg leading-relaxed">{p.perks.slice(0, 3).join(". ")}.</p>
                <p className="font-display text-4xl font-semibold">
                  {formatPrice(p.priceMonthly)}
                  <span className="text-lg font-normal"> a month</span>
                </p>
              </li>
            ))}
          </ul>
          <Link href="/membership" className="mt-8 inline-flex min-h-14 items-center rounded-md bg-ink px-8 text-base font-semibold text-bone hover:bg-charcoal-2">
            Compare memberships
          </Link>
        </div>
      </section>

      <section className="bg-ink">
        <div className="shell py-16 sm:py-24">
          <h2 className="text-4xl uppercase text-bone sm:text-5xl">The people watching your form</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {trainers.map((t) => (
              <li key={t.id}>
                <Link href={`/trainers/${t.slug}`} className="group block">
                  <CoachPhoto trainer={t} sizes="(min-width: 1024px) 15rem, (min-width: 640px) 33vw, 50vw" />
                  <span className="mt-4 block font-display text-2xl text-bone group-hover:text-oak-soft">{t.name}</span>
                  <span className="block text-base text-bone-muted">{t.role}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-charcoal">
        <div className="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="text-4xl uppercase text-bone sm:text-5xl">Your first hour here</h2>
            <ButtonLink href="/free-trial" size="lg" className="mt-8">Book a free class</ButtonLink>
          </div>
          <ol className={`${alive.hour} space-y-9`}>
            {firstVisit.map((s) => (
              <li key={s.title}>
                <h3 className="text-2xl text-bone">{s.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-bone-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
