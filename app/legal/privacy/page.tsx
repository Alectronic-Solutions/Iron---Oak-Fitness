import { PolicyPage } from "@/components/layout/PolicyPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "What Iron & Oak Fitness collects, why, and how to see or delete it.",
  path: "/legal/privacy",
});

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy"
      intro="We keep what we need to book your classes and bill your membership. We do not sell it."
      sections={[
        {
          title: "What we ask for",
          body: [
            "For a free class: your name, your email and a phone number if you want a text.",
            "For a membership: the same, plus a billing address. Cards are handled by a payment company, so we never see the full number.",
          ],
        },
        {
          title: "What we do with it",
          body: [
            "Book your classes, send receipts and reminders, and tell you when a class changes. The monthly training note only goes to people who sign up for it.",
          ],
        },
        {
          title: "The chat",
          body: [
            "Questions you type into the chat go to an AI service so it can answer from this website. Please leave out anything private, health details included, and tell a coach in person instead.",
          ],
        },
        {
          title: "Cookies",
          body: ["This website sets none, and it runs no ads or visitor tracking."],
        },
        {
          title: "How long we keep it",
          body: ["While you are a member, and for seven years after that for the billing records tax law asks for. Free-class details are deleted after a year."],
        },
        {
          title: "Under 16",
          body: ["Membership starts at 16. If a younger child has sent us their details, tell us and we will delete them."],
        },
        {
          title: "See it, fix it, delete it",
          body: ["Email hello@ironandoak.example or call (718) 555-0128. We answer within 30 days."],
        },
      ]}
    />
  );
}
