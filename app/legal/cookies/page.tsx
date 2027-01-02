import { PolicyPage } from "@/components/layout/PolicyPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Cookies",
  description: "Iron & Oak Fitness does not set cookies on this website.",
  path: "/legal/cookies",
});

export default function CookiesPage() {
  return (
    <PolicyPage
      title="No cookies here"
      intro="This website does not set any, which is why nothing asked you to accept them."
      sections={[
        {
          title: "What that means",
          body: ["No ads follow you around, and nobody builds a profile from the pages you read."],
        },
        {
          title: "If that changes",
          body: ["We will say so on this page first, and ask before setting anything the site can work without."],
        },
        {
          title: "Questions",
          body: ["Email hello@ironandoak.example or call (209) 555-0128."],
        },
      ]}
    />
  );
}
