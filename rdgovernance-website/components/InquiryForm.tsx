"use client";

import { FormEvent, useState } from "react";
import { CATEGORIES, SITE } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Inquiry form wired to Web3Forms. The access key comes from
 * NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY (see .env.example). Includes a honeypot
 * field ("botcheck") that Web3Forms uses to discard spam submissions.
 */
export default function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = "Please add a valid email address.";
    if (message.length < 10)
      nextErrors.message = "Please describe your inquiry in a sentence or two.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New inquiry from ${SITE.domain}`,
          from_name: name,
          name,
          email,
          organization: String(data.get("organization") ?? ""),
          topic: String(data.get("topic") ?? ""),
          message,
          botcheck: String(data.get("botcheck") ?? ""),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error("submit failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="card p-8 text-center">
        <p className="kicker">Inquiry received</p>
        <h3 className="mt-2 text-xl font-semibold">Thank you. Your message is in.</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">
          I read every inquiry personally and reply within two business days.
          If it is urgent, email{" "}
          <a href={`mailto:${SITE.email}`} className="font-medium text-teal underline underline-offset-4">
            {SITE.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card p-6 sm:p-8">
      {/* Honeypot: hidden from real visitors, bots fill it and get discarded. */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-name" className="field-label">
            Name *
          </label>
          <input
            id="inq-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "inq-name-error" : undefined}
            className="field"
          />
          {errors.name && (
            <p id="inq-name-error" className="mt-1 text-sm text-amber">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="inq-email" className="field-label">
            Email *
          </label>
          <input
            id="inq-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "inq-email-error" : undefined}
            className="field"
          />
          {errors.email && (
            <p id="inq-email-error" className="mt-1 text-sm text-amber">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="inq-org" className="field-label">
            Organization
          </label>
          <input
            id="inq-org"
            name="organization"
            type="text"
            autoComplete="organization"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="inq-topic" className="field-label">
            Topic
          </label>
          <select id="inq-topic" name="topic" className="field min-h-12" defaultValue="">
            <option value="" disabled>
              Select a practice area
            </option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="inq-message" className="field-label">
            How can I help? *
          </label>
          <textarea
            id="inq-message"
            name="message"
            rows={5}
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "inq-message-error" : undefined}
            className="field"
          />
          {errors.message && (
            <p id="inq-message-error" className="mt-1 text-sm text-amber">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          Prefer email?{" "}
          <a href={`mailto:${SITE.email}`} className="font-medium text-teal underline underline-offset-4">
            {SITE.email}
          </a>
        </p>
        <button type="submit" className="btn-primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send inquiry"}
        </button>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-4 rounded-lg bg-amber-tint px-4 py-3 text-sm text-amber">
          The message could not be sent. Please try again, or email{" "}
          <a href={`mailto:${SITE.email}`} className="font-medium underline underline-offset-4">
            {SITE.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
