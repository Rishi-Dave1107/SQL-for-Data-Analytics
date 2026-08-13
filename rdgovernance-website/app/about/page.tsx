import type { Metadata } from "next";
import Link from "next/link";
import { CREDENTIALS, REGIONS, SECTORS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Rishi Dave (RD): senior data governance and AI governance consultant. Credentials, sectors and regions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-wrap px-4 py-14 sm:px-6 md:py-18">
      <p className="kicker">About</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-semibold leading-tight">
        {SITE.author.name}. Data and AI governance, built into the design.
      </h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        {/* Bio */}
        <div className="space-y-4 leading-relaxed text-ink lg:col-span-2">
          <p>
            I am a senior data governance and AI governance consultant. My work
            sits at the point where strategy meets implementation: defining the
            operating model, then making it real in the catalogs, quality
            tools and workflows people use every day.
          </p>
          <p>
            Most governance programs do not fail on ambition. They fail on
            design. Policies get written that no process enforces, councils
            meet without decision rights, and tools get bought before anyone
            agrees what a data owner actually owns. I start from the other
            end: how decisions get made, who is accountable for which data,
            and what has to be true for people to trust what they are looking
            at. Then the frameworks, platforms and policies serve that design
            rather than substitute for it.
          </p>
          <p>
            The same discipline now applies to AI. Model inventories, risk
            tiers, human oversight and documentation are the new stewardship,
            and organizations that already govern their data well have a head
            start. I help the others catch up, aligned to NIST AI RMF, ISO/IEC
            42001 and the EU AI Act.
          </p>
          <p>
            I have delivered this work across government and justice, banking,
            insurance, health, energy and chemicals, and trade finance, in
            Canada, the US, the UAE and India. Different regulators, same
            lesson everywhere: governance succeeds when it is designed in, not
            bolted on.
          </p>
          <p className="font-heading font-medium text-indigo">{SITE.tagline}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/contact" className="btn-primary">
              Start an inquiry
            </Link>
            <Link href="/insights" className="btn-secondary">
              Read the insights
            </Link>
          </div>
        </div>

        {/* Facts column */}
        <div className="space-y-6">
          <section aria-labelledby="credentials-heading" className="card p-6">
            <h2 id="credentials-heading" className="kicker">
              Credentials
            </h2>
            <ul className="mt-4 divide-y divide-line">
              {CREDENTIALS.map((credential) => (
                <li key={credential.name} className="py-3">
                  <p className="text-sm font-medium text-ink">{credential.name}</p>
                  <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.1em] text-teal">
                    {credential.issuer}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="sectors-heading" className="card p-6">
            <h2 id="sectors-heading" className="kicker">
              Sectors
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SECTORS.map((sector) => (
                <li
                  key={sector}
                  className="rounded-pill bg-teal-tint px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-teal"
                >
                  {sector}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="regions-heading" className="card p-6">
            <h2 id="regions-heading" className="kicker">
              Regions
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {REGIONS.map((region) => (
                <li
                  key={region}
                  className="rounded-pill bg-amber-tint px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-amber"
                >
                  {region}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
