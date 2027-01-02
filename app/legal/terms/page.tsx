import { PolicyPage } from "@/components/layout/PolicyPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms",
  description: "How billing, cancelling, freezing and booking work at Iron & Oak Fitness.",
  path: "/legal/terms",
});

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms"
      intro="How billing, booking and leaving work. If something here surprises you, ask at the front desk before you sign."
      sections={[
        {
          title: "Billing",
          body: [
            "Monthly plans bill on the same date each month. Annual plans are paid once, up front, and save 15%.",
            "If a payment fails we try again and tell you. Bookings pause until it is settled.",
          ],
        },
        {
          title: "Leaving",
          body: [
            "Cancel from the member portal or at the front desk, any time, with no penalty. You keep access until the end of the period you have paid for.",
            "Annual plans can be refunded in full within 7 days of paying.",
          ],
        },
        {
          title: "Freezing",
          body: ["Up to two months a year. Your rate stays the same, and an annual plan is extended by the time you were away."],
        },
        {
          title: "Classes and packs",
          body: [
            "Cancel up to 8 hours before class at no cost. After that, or if you do not show, a pack loses one class and a membership is charged $10.",
            "Packs can be refunded until you use the first class.",
          ],
        },
        {
          title: "On the floor",
          body: [
            "Respect the coaches and each other, put your weights back, and follow the posted rules. Harassment ends a membership that day, without a refund.",
            "Look after your own things. We are not responsible for what is lost or stolen.",
          ],
        },
        {
          title: "Your health",
          body: [
            "Training carries some risk. Tell a coach about injuries and conditions before class, and check with a doctor first if you are not sure.",
            "Nothing here limits our responsibility for injuries caused by our own negligence.",
          ],
        },
        {
          title: "Changes",
          body: ["We give 14 days' notice by email before anything on this page changes for members."],
        },
        {
          title: "Questions",
          body: ["Email hello@ironandoak.example or call (209) 555-0128."],
        },
      ]}
    />
  );
}
