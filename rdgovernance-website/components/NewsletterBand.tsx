"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function NewsletterBand() {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("subscribe failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <aside aria-label="Newsletter" className="border-t border-line bg-indigo">
      <div className="mx-auto flex max-w-wrap flex-col items-center gap-4 px-4 py-10 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
        <div>
          <p className="kicker text-teal-tint">The Governance Wire</p>
          <h2 className="mt-1 font-heading text-xl font-semibold text-white">
            Subscribe to The Governance Wire
          </h2>
          <p className="mt-1 text-sm text-white/70">
            A weekly digest of data governance and AI governance developments.
            No noise, unsubscribe anytime.
          </p>
        </div>

        {status === "success" ? (
          <p role="status" className="rounded-lg bg-teal px-5 py-3 text-sm font-medium text-white">
            You are subscribed. The next digest lands in your inbox this week.
          </p>
        ) : (
          <form
            onSubmit={onSubmit}
            className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
            noValidate={false}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field min-h-12 flex-1 border-transparent"
            />
            <button
              type="submit"
              className="btn-primary shrink-0"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? "Subscribing…" : "Subscribe"}
            </button>
          </form>
        )}
        {status === "error" && (
          <p role="alert" className="text-sm text-amber-tint">
            Something went wrong. Please try again, or email hello@rdgovernance.com.
          </p>
        )}
      </div>
    </aside>
  );
}
