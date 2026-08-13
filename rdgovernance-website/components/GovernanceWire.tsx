"use client";

import { useId, useState } from "react";
import type { WireData, WireItem } from "@/lib/feed";

const TABS = [
  { key: "data-management", label: "Data Management" },
  { key: "ai-governance", label: "AI Governance" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function formatDate(iso: string): string {
  const time = Date.parse(iso);
  if (!time) return "";
  return new Date(time).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function WireList({ items }: { items: WireItem[] }) {
  if (items.length === 0) {
    return (
      <p className="px-6 py-10 text-center text-muted">
        The wire is quiet right now. Feeds refresh daily, check back soon.
      </p>
    );
  }
  return (
    <ul className="divide-y divide-line">
      {items.map((item) => (
        <li key={item.link}>
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-12 flex-col gap-1 px-5 py-4 transition-colors hover:bg-paper sm:px-6"
          >
            <span className="font-heading text-base font-medium text-indigo group-hover:text-teal">
              {item.title}
            </span>
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
              <span className="text-teal">{item.source}</span>
              {item.isoDate && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{formatDate(item.isoDate)}</span>
                </>
              )}
              <span className="sr-only">(opens in a new tab)</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * The Governance Wire: two-tab live headline feed. Receives server-fetched
 * data as props (ISR, 24h revalidation); the same data is also available at
 * /api/feed. Headlines and links only, everything opens at the source.
 */
export default function GovernanceWire({ data }: { data: WireData }) {
  const [active, setActive] = useState<TabKey>("data-management");
  const baseId = useId();

  const itemsByTab: Record<TabKey, WireItem[]> = {
    "data-management": data.dataManagement,
    "ai-governance": data.aiGovernance,
  };

  return (
    <div className="card overflow-hidden">
      <div
        role="tablist"
        aria-label="The Governance Wire feeds"
        className="flex border-b border-line bg-paper/60"
      >
        {TABS.map((tab) => {
          const selected = active === tab.key;
          return (
            <button
              key={tab.key}
              role="tab"
              id={`${baseId}-tab-${tab.key}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.key}`}
              onClick={() => setActive(tab.key)}
              className={`tap-target flex-1 border-b-2 px-4 font-mono text-xs uppercase tracking-[0.16em] transition-colors sm:text-sm ${
                selected
                  ? "border-teal bg-white text-teal"
                  : "border-transparent text-muted hover:text-indigo"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {TABS.map((tab) => (
        <div
          key={tab.key}
          role="tabpanel"
          id={`${baseId}-panel-${tab.key}`}
          aria-labelledby={`${baseId}-tab-${tab.key}`}
          hidden={active !== tab.key}
        >
          <WireList items={itemsByTab[tab.key]} />
        </div>
      ))}
      <p className="border-t border-line bg-paper/60 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-muted sm:px-6">
        Headlines link to the original source. Refreshed daily.
      </p>
    </div>
  );
}
