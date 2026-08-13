import { SITE } from "@/lib/site";

/**
 * The "data catalog entry" hero card from the prototype: RD presented as a
 * certified catalog asset, with a value-lineage flow at the bottom.
 */

const LINEAGE = ["Raw data", "Governed data", "Trusted insight", "Business value"];

export default function HeroCatalogCard() {
  return (
    <div className="card overflow-hidden" role="img" aria-label="Data catalog entry for Rishi Dave showing certified status and a value lineage from raw data to business value">
      <div className="flex items-center justify-between gap-4 border-b border-line bg-paper/60 px-5 py-3">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
          Catalog / Consultants / RD
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-pill bg-teal-tint px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-teal">
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <path d="M6 0l1.7 3.4L11.5 4l-2.7 2.7.6 3.8L6 8.7l-3.4 1.8.6-3.8L.5 4l3.8-.6L6 0z" />
          </svg>
          Certified
        </span>
      </div>

      <div className="px-5 py-5">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
          Asset type: Consultant
        </p>
        <h2 className="mt-1 font-heading text-2xl font-semibold text-indigo">
          {SITE.author.name}
        </h2>
        <p className="mt-1 text-sm text-muted">{SITE.author.role}</p>

        <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-line pt-4 sm:grid-cols-2">
          <div className="flex items-baseline justify-between gap-3 sm:block">
            <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Domain</dt>
            <dd className="text-sm font-medium text-ink sm:mt-1">Data & AI Governance</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3 sm:block">
            <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Steward</dt>
            <dd className="text-sm font-medium text-ink sm:mt-1">RD</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3 sm:block">
            <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Status</dt>
            <dd className="text-sm font-medium text-teal sm:mt-1">Accepting inquiries</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3 sm:block">
            <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Contact</dt>
            <dd className="text-sm font-medium text-ink sm:mt-1">{SITE.email}</dd>
          </div>
        </dl>
      </div>

      <div className="border-t border-line bg-paper/60 px-5 py-4">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Value lineage</p>
        <ol className="mt-3 flex flex-wrap items-center gap-y-2">
          {LINEAGE.map((node, i) => (
            <li key={node} className="flex items-center">
              <span
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs ${
                  i === LINEAGE.length - 1
                    ? "border-amber bg-amber-tint text-amber"
                    : "border-teal/40 bg-teal-tint text-teal"
                }`}
              >
                {node}
              </span>
              {i < LINEAGE.length - 1 && (
                <svg
                  aria-hidden="true"
                  className="mx-1.5 text-muted"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path d="M2 7h9M8 3.5L11.5 7 8 10.5" />
                </svg>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
