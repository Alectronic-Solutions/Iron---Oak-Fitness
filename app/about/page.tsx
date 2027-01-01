import { PageHead } from "@/components/iron/PageHead";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BASE_PATH, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About and Facility",
  description:
    "How Iron & Oak Fitness started in a garage with a few barbells, how we coach, and a tour of our 6,000 sq ft studio.",
  path: "/about",
});

const amenities = [
  { title: "8 lifting platforms", body: "Competition bars, calibrated plates and a rack for each one." },
  { title: "Conditioning floor", body: "Air bikes, rowers, ski machines and a 20 m turf lane for sleds." },
  { title: "Mobility studio", body: "A sprung oak floor for Oak Flow, Restore and stretching on your own." },
  { title: "Infrared sauna", body: "Fits six. Included with Performance, $10 otherwise." },
  { title: "Cold plunge", body: "Kept at 50 °F. Two minutes is plenty." },
  { title: "Changing rooms", body: "Private showers, towels, and day lockers with a keypad." },
];

const values = [
  { title: "Somebody is always watching your form", body: "Every session is led, not just supervised. You leave knowing your next step." },
  { title: "We train for the next forty years", body: "Not the next four weeks. Progress you can keep is the only kind that counts." },
  { title: "Nervous is fine", body: "First-timer or competitor, you get the same coach and the same platform." },
  { title: "No fads and no shame", body: "Honest programs, hard work, and no contract holding you here." },
];

export default function AboutPage() {
  return (
    <div>
      <PageHead
        title="It started in a garage"
        description="A handful of barbells and one stubborn belief: great coaching changes everything. We opened on Kiln Street in 2019, and that belief still runs the room."
        photo={7}
      />

      <section className="bg-oak-soft text-ink">
        <div className="shell grid gap-10 py-16 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-5xl uppercase">Iron is the work</h2>
            <p className="mt-4 text-lg leading-relaxed">
              Heavy barbells, honest effort and numbers written down every week. Strength is what everything else is built
              on, so nobody skips it.
            </p>
          </div>
          <div>
            <h2 className="text-5xl uppercase">Oak is the patience</h2>
            <p className="mt-4 text-lg leading-relaxed">
              Mobility, recovery and time. Oak grows slowly and lasts for centuries. We would like your knees and shoulders
              to do the same.
            </p>
          </div>
        </div>
      </section>

      <div className="relative h-[50svh] overflow-hidden sm:h-[75svh]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${BASE_PATH}/photos/bar/3.avif`} alt="Racks of black weight plates against a gray brick wall" width={1920} height={1200} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      </div>

      <section id="facility" className="shell py-16 sm:py-24">
        <SectionHeading title="6,000 square feet, built to train in" />
        <dl className="mt-10 grid border-t border-line md:grid-cols-2 md:gap-x-16">
          {amenities.map((a) => (
            <div key={a.title} className="border-b border-line py-5">
              <dt className="font-display text-2xl text-bone">{a.title}</dt>
              <dd className="mt-1 text-lg leading-relaxed text-bone-muted">{a.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-line bg-charcoal">
        <div className="shell py-16 sm:py-24">
          <SectionHeading title="How we coach" />
          <div className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {values.map((v) => (
              <div key={v.title}>
                <h3 className="text-2xl text-bone">{v.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-bone-muted">{v.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonLink href="/free-trial" size="lg">Book a free class</ButtonLink>
            <ButtonLink href="/trainers" variant="secondary" size="lg">Meet the coaches</ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
