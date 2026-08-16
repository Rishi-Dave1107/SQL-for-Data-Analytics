import Link from "next/link";
import FlipCard from "@/components/FlipCard";
import GovernanceWire from "@/components/GovernanceWire";
import HeroCatalogCard from "@/components/HeroCatalogCard";
import InquiryForm from "@/components/InquiryForm";
import { getWireData } from "@/lib/feed";
import { CREDENTIALS, REGIONS, SECTORS, SITE } from "@/lib/site";

// The Governance Wire refreshes daily via ISR.
export const revalidate = 86400;

const PILLARS = [
  {
    title: "Data Governance",
    body: "Operating models, policies, stewardship and decision rights that stick, because they are designed around how your organization actually works.",
  },
  {
    title: "Data Strategy",
    body: "A pragmatic roadmap that connects data investments to business outcomes, sequenced so value shows up early and keeps compounding.",
  },
  {
    title: "Data Quality",
    body: "Profiling, rules, monitoring and remediation that move quality from anecdote to measurement, and from firefighting to prevention.",
  },
  {
    title: "Data Privacy",
    body: "Privacy controls built into data flows from the start, so compliance is a property of the design rather than a scramble at audit time.",
  },
  {
    title: "Metadata & Cataloging",
    body: "Catalogs, glossaries and lineage that people actually use, turning tribal knowledge into a shared, searchable map of the data estate.",
  },
  {
    title: "AI Governance",
    body: "Model inventories, risk assessment and oversight aligned to NIST AI RMF and the EU AI Act, so AI adoption moves fast without moving blind.",
  },
];

const FRAMEWORKS = [
  "DAMA-DMBOK",
  "DCAM",
  "NIST AI RMF",
  "EU AI Act",
  "ISO/IEC 42001",
  "GDPR",
];

const PLATFORMS = [
  {
    name: "Collibra",
    detail:
      "A full data intelligence platform in the cloud: catalog, business glossary, policy and workflow engine, lineage, data quality and observability, and AI governance for model and use-case oversight.",
    fit: "Large enterprises that want one platform to run the whole governance operating model, with workflows that enforce it.",
  },
  {
    name: "Microsoft Purview",
    detail:
      "Unified governance and compliance across the Microsoft estate: automated scanning and classification, a unified catalog, sensitivity labels, and policy that extends from Azure into Microsoft 365.",
    fit: "Organizations standardized on Azure and Microsoft 365 that want governance close to where their data already lives.",
  },
  {
    name: "Informatica IDMC",
    detail:
      "The Intelligent Data Management Cloud: governance and catalog (CDGC), industry-leading data quality (CDQ), master data management, integration and a data marketplace, with AI-driven automation throughout.",
    fit: "Enterprises that want governance, quality, MDM and integration from a single vendor at serious scale.",
  },
  {
    name: "Ataccama ONE",
    detail:
      "Data quality, observability, catalog and master data management unified in one AI-powered platform, with rule automation that takes quality from manual profiling to continuous monitoring.",
    fit: "Teams that want quality-led governance and a fast path from profiling to automated remediation.",
  },
  {
    name: "Alation",
    detail:
      "The catalog that made catalogs mainstream: search-first data discovery, behavioral intelligence that learns from real usage, active metadata and a governance app built on top of adoption.",
    fit: "Analytics-driven organizations where self-service adoption of trusted data is the priority.",
  },
  {
    name: "Databricks & Snowflake",
    detail:
      "Governance built into the platform itself: Unity Catalog on Databricks and Horizon on Snowflake bring access control, lineage, tagging and discovery natively to the lakehouse and warehouse.",
    fit: "The foundation layer. Pair with an enterprise catalog when governance has to span more than one platform.",
  },
];

export default async function HomePage() {
  const wire = await getWireData();

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-wrap items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2">
          <div>
            <p className="kicker">{SITE.tagline}</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-5xl">
              Governed data is a design decision, not a cleanup project.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              I help organizations design and run data governance and AI
              governance programs that hold up in production: clear ownership,
              measured quality, privacy by design, and AI you can stand behind.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Start an inquiry
              </Link>
              <Link href="/insights" className="btn-secondary">
                Read the insights
              </Link>
            </div>
          </div>
          <HeroCatalogCard />
        </div>
      </section>

      {/* Expertise pillars */}
      <section aria-labelledby="pillars-heading" className="mx-auto max-w-wrap px-4 py-14 sm:px-6 md:py-18">
        <p className="kicker">Practice areas</p>
        <h2 id="pillars-heading" className="mt-2 text-3xl font-semibold">
          Six pillars, one operating system for trusted data.
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <FlipCard
              key={pillar.title}
              front={
                <>
                  <p className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 flex-1 text-xl font-semibold">{pillar.title}</h3>
                  <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-teal">
                    Flip for details
                  </p>
                </>
              }
              back={
                <>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal-tint">
                    {pillar.title}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/90">{pillar.body}</p>
                </>
              }
            />
          ))}
        </div>
      </section>

      {/* Frameworks strip */}
      <section aria-label="Frameworks" className="border-y border-line bg-indigo">
        <div className="mx-auto flex max-w-wrap flex-wrap items-center justify-between gap-x-8 gap-y-4 px-4 py-8 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal-tint">
            Grounded in the frameworks that matter
          </p>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {FRAMEWORKS.map((framework) => (
              <li key={framework} className="font-heading text-sm font-medium text-white/85">
                {framework}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Platform ecosystem */}
      <section aria-labelledby="platforms-heading" className="mx-auto max-w-wrap px-4 py-14 sm:px-6 md:py-18">
        <p className="kicker">Platform ecosystem</p>
        <h2 id="platforms-heading" className="mt-2 text-3xl font-semibold">
          Know the tools. Pick for fit, not fashion.
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Every platform below can govern data. The difference is what they
          are best at and who they are built for. I work across the ecosystem
          and help you choose and implement the stack that fits your estate,
          not the one with the loudest booth.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PLATFORMS.map((platform) => (
            <FlipCard
              key={platform.name}
              front={
                <>
                  <h3 className="flex-1 text-xl font-semibold">{platform.name}</h3>
                  <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-teal">
                    Flip for details
                  </p>
                </>
              }
              back={
                <>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal-tint">
                    {platform.name}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/90">{platform.detail}</p>
                  <p className="mt-4 border-t border-white/15 pt-3 text-sm leading-relaxed">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-teal-tint">
                      Best fit{" "}
                    </span>
                    <span className="text-white/90">{platform.fit}</span>
                  </p>
                </>
              }
            />
          ))}
        </div>
      </section>

      {/* The Governance Wire */}
      <section aria-labelledby="wire-heading" className="border-y border-line bg-white">
        <div className="mx-auto max-w-wrap px-4 py-14 sm:px-6 md:py-18">
          <p className="kicker">Daily feed</p>
          <h2 id="wire-heading" className="mt-2 text-3xl font-semibold">
            The Governance Wire
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            What is moving in data management and AI governance today, pulled
            daily from the sources practitioners actually read.
          </p>
          <div className="mt-8">
            <GovernanceWire data={wire} />
          </div>
        </div>
      </section>

      {/* About */}
      <section aria-labelledby="about-heading" className="mx-auto max-w-wrap px-4 py-14 sm:px-6 md:py-18">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="kicker">About RD</p>
            <h2 id="about-heading" className="mt-2 text-3xl font-semibold">
              Practitioner first. Frameworks second. Slideware never.
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              I am {SITE.author.name}, a senior data governance and AI
              governance consultant. I have built and run governance programs
              across {SECTORS.length} sectors and {REGIONS.length} regions,
              from government and justice to banking, insurance, health, energy
              and trade finance, in {REGIONS.join(", ")}.
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              The pattern I see everywhere: governance fails as a policy
              project and succeeds as a design discipline. That is the work I
              do, and the only kind I take on.
            </p>
            <Link href="/about" className="btn-secondary mt-6">
              Full bio and credentials
            </Link>
          </div>
          <div className="card p-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Credentials
            </p>
            <ul className="mt-4 divide-y divide-line">
              {CREDENTIALS.map((credential) => (
                <li key={credential.name} className="flex min-h-12 items-center justify-between gap-4 py-2">
                  <span className="text-sm font-medium text-ink">{credential.name}</span>
                  <span className="shrink-0 font-mono text-xs uppercase tracking-[0.1em] text-teal">
                    {credential.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section aria-labelledby="inquiry-heading" className="border-t border-line bg-white">
        <div className="mx-auto max-w-wrap px-4 py-14 sm:px-6 md:py-18">
          <div className="mx-auto max-w-3xl">
            <p className="kicker text-center">Work with RD</p>
            <h2 id="inquiry-heading" className="mt-2 text-center text-3xl font-semibold">
              Tell me about your governance challenge.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-muted">
              Engagements, advisory, speaking or a second opinion on a program
              in flight. Every inquiry gets a personal reply.
            </p>
            <div className="mt-8">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
