import { PolicyPage } from "@/components/layout/PolicyPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Accessibility",
  description: "How the Iron & Oak Fitness website works with keyboards, screen readers and zoom, and who to tell when it does not.",
  path: "/legal/accessibility",
});

export default function AccessibilityPage() {
  return (
    <PolicyPage
      title="Accessibility"
      intro="How this site works for everyone, and who to tell when it does not."
      sections={[
        {
          title: "What we aim for",
          body: ["Anyone should be able to find a class and book it on this website. We build it to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. We check it with automated tools, by keyboard alone and in high contrast mode. People who use a screen reader every day have not tested it yet."],
        },
        {
          title: "How the site works",
          body: ["Every page can be used with a keyboard alone. Text keeps strong contrast and can be enlarged to 200 percent. Pictures that carry information are described in words, and form errors are written out next to the field. If your device is set to reduce motion, the photos at the top of the page hold still."],
        },
        {
          title: "What still falls short",
          body: ["The plate calculator draws the bar as you add weight. The total and the plates on each end are also written out. The chat assistant writes its own answers and can get things wrong. Everything it knows is also on the pages, so you never need it."],
        },
        {
          title: "Visiting us",
          body: ["Call before your first class and tell us what would help: a lower bench, a chair, a quieter hour. Coaches can change any lift to suit you."],
        },
        {
          title: "Tell us",
          body: ["If something on this site gets in your way, email hello@ironandoak.example or call (209) 555-0128. Tell us the page and what you were trying to do, and we will give you the same information another way while we fix it."],
        },
      ]}
    />
  );
}
