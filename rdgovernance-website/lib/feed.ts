import Parser from "rss-parser";

/**
 * The Governance Wire: server-side RSS aggregation.
 *
 * Legal constraint: headlines, source labels and outbound links only.
 * Never fetch, store or republish article body text.
 */

export type WireTab = "data-management" | "ai-governance";

export interface WireItem {
  title: string;
  link: string;
  source: string;
  /** ISO date string, may be empty when a feed omits dates. */
  isoDate: string;
}

export interface WireData {
  dataManagement: WireItem[];
  aiGovernance: WireItem[];
  /** Human-readable labels of feeds that failed to load, for logging. */
  failedSources: string[];
}

interface FeedSource {
  url: string;
  label: string;
  tab: WireTab;
}

const googleNews = (query: string) =>
  `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=en-US&gl=US&ceid=US:en`;

const FEED_SOURCES: FeedSource[] = [
  { url: "https://www.dataversity.net/feed/", label: "DATAVERSITY", tab: "data-management" },
  { url: "https://tdan.com/feed", label: "TDAN.com", tab: "data-management" },
  { url: googleNews('"data governance"'), label: "Google News", tab: "data-management" },
  { url: "https://iapp.org/feed/", label: "IAPP", tab: "ai-governance" },
  { url: "https://www.nist.gov/news-events/news/rss.xml", label: "NIST", tab: "ai-governance" },
  { url: googleNews('"AI governance"'), label: "Google News", tab: "ai-governance" },
  { url: googleNews('"EU AI Act"'), label: "Google News", tab: "ai-governance" },
];

export const MAX_ITEMS_PER_TAB = 6;
export const FEED_REVALIDATE_SECONDS = 86400; // 24 hours

const parser: Parser = new Parser({ timeout: 10000 });

async function fetchSource(source: FeedSource): Promise<WireItem[]> {
  // fetch() (not parser.parseURL) so Next.js data-cache revalidation applies.
  const res = await fetch(source.url, {
    next: { revalidate: FEED_REVALIDATE_SECONDS },
    headers: { "user-agent": "rdgovernance.com Governance Wire (RSS reader)" },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`${source.label} responded ${res.status}`);
  const xml = await res.text();
  const feed = await parser.parseString(xml);
  return (feed.items ?? [])
    .filter((item) => item.title && item.link)
    .map((item) => ({
      title: item.title as string,
      link: item.link as string,
      source: source.label,
      isoDate: item.isoDate ?? item.pubDate ?? "",
    }));
}

function newestFirst(a: WireItem, b: WireItem): number {
  const ta = Date.parse(a.isoDate) || 0;
  const tb = Date.parse(b.isoDate) || 0;
  return tb - ta;
}

function dedupe(items: WireItem[]): WireItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.title.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Fetch all sources, tolerate per-feed failures, cap items per tab. */
export async function getWireData(): Promise<WireData> {
  const results = await Promise.allSettled(FEED_SOURCES.map(fetchSource));

  const byTab: Record<WireTab, WireItem[]> = {
    "data-management": [],
    "ai-governance": [],
  };
  const failedSources: string[] = [];

  results.forEach((result, i) => {
    const source = FEED_SOURCES[i];
    if (result.status === "fulfilled") {
      byTab[source.tab].push(...result.value);
    } else {
      failedSources.push(source.label);
    }
  });

  return {
    dataManagement: dedupe(byTab["data-management"].sort(newestFirst)).slice(
      0,
      MAX_ITEMS_PER_TAB,
    ),
    aiGovernance: dedupe(byTab["ai-governance"].sort(newestFirst)).slice(
      0,
      MAX_ITEMS_PER_TAB,
    ),
    failedSources,
  };
}
