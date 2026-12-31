import { PageHead } from "@/components/iron/PageHead";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/contact/ContactForm";
import { HOURS, STUDIO, STUDIO_ADDRESS, hoursRange, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact & Visit",
  description: `Visit Iron & Oak Fitness at ${STUDIO_ADDRESS}. Opening hours, directions, phone and email, or send us a message.`,
  path: "/contact",
});


export default function ContactPage() {
  return (
    <div>
      <PageHead
        title="142 Kiln Street"
        description="Ask us anything, or just walk in. Somebody is at the front desk whenever the doors are open."
        stamp="142"
      />

      <div className="shell grid gap-8 py-10 sm:py-14 md:grid-cols-2 lg:gap-12">
        <ContactForm />

        <div className="space-y-5">
          <address className="space-y-1 text-lg not-italic text-bone">
            <p>{STUDIO.street}, {STUDIO.city}, {STUDIO.region} {STUDIO.postalCode}</p>
            <p>
              <a href={STUDIO.phoneHref} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-oak-soft">{STUDIO.phone}</a>
            </p>
            <p>
              <a href={`mailto:${STUDIO.email}`} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-oak-soft">{STUDIO.email}</a>
            </p>
            <p className="pt-2 text-base text-bone-muted">Street parking on Kiln Street is free after 6pm. Bike racks are by the door.</p>
          </address>

          <Card className="p-5">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl text-bone">Opening hours</h2>
            </div>
            <dl className="mt-3 space-y-2 text-sm">
              {HOURS.map((h) => (
                <div
                  key={h.label}
                  className="flex justify-between border-b border-line pb-2 text-bone-muted last:border-0 last:pb-0"
                >
                  <dt>{h.label}</dt>
                  <dd className="text-bone">{hoursRange(h)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-bone-faint">
              Staffed front desk during all opening hours.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
