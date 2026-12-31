import { PageHead } from "@/components/iron/PageHead";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <PageHead
        title="Nobody racked this page"
        description="The address is wrong or the page moved. The schedule is probably what you came for."
        stamp="404"
      />
      <div className="shell flex flex-wrap gap-3 py-10 sm:py-16">
        <ButtonLink href="/schedule">See the schedule</ButtonLink>
        <ButtonLink href="/free-trial" variant="secondary">
          Try a class free
        </ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Home
        </ButtonLink>
      </div>
    </>
  );
}
