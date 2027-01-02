"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { sayThanks } from "@/components/ThankYou";
import { EMAIL_RE } from "@/lib/utils";

/** Footer newsletter signup. Sample site: it ends in the thank-you window and nothing is sent. */
export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "error">("idle");

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
        const ok = EMAIL_RE.test(email);
        setStatus(ok ? "idle" : "error");
        if (ok) sayThanks(e.currentTarget);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@email.com"
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "newsletter-error" : undefined}
          className="h-12 min-w-0 flex-1 rounded-md border border-field bg-ink/40 px-5 text-base text-bone placeholder:text-bone-faint focus:border-oak"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-md bg-bronze text-ink transition-colors hover:bg-oak-soft"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
      {status === "error" && (
        <p id="newsletter-error" role="alert" className="mt-2 text-sm text-red-300">
          Please enter a valid email address.
        </p>
      )}
    </form>
  );
}
