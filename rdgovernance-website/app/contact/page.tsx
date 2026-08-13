import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start an inquiry with Rishi Dave: data governance and AI governance engagements, advisory, speaking.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-18">
      <p className="kicker">Contact</p>
      <h1 className="mt-2 text-4xl font-semibold">
        Tell me about your governance challenge.
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        Engagements, advisory, speaking or a second opinion on a program in
        flight. Every inquiry gets a personal reply within two business days.
      </p>
      <div className="mt-8">
        <InquiryForm />
      </div>
      <p className="mt-6 text-sm text-muted">
        You can also reach me directly at{" "}
        <a
          href={`mailto:${SITE.email}`}
          className="font-medium text-teal underline underline-offset-4"
        >
          {SITE.email}
        </a>
        .
      </p>
    </div>
  );
}
