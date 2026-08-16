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

/**
 * Sources are a mix of native RSS feeds and Google News queries scoped to
 * institutions that publish no public RSS of their own (Gartner, DAMA,
 * OECD). Scoped queries return that organization's public headlines with
 * the organization as the source label.
 */
const FEED_SOURCES: FeedSource[] = [
  // DATA MANAGEMENT
  { url: "https://www.dataversity.net/feed/", label: "DATAVERSITY", tab: "data-management" },
  { url: "https://tdan.com/feed", label: "TDAN.com", tab: "data-management" },
  {
    url: googleNews('site:gartner.com data OR analytics OR governance'),
    label: "Gartner",
    tab: "data-management",
  },
  {
    url: googleNews('"DAMA International" OR "DAMA-DMBOK" OR site:dama.org'),
    label: "DAMA",
    tab: "data-management",
  },
  { url: googleNews('"data governance"'), label: "Google News", tab: "data-management" },
  // AI GOVERNANCE
  { url: "https://iapp.org/feed/", label: "IAPP", tab: "ai-governance" },
  { url: "https://www.nist.gov/news-events/news/rss.xml", label: "NIST", tab: "ai-governance" },
  { url: "https://www.edpb.europa.eu/feed/news_en", label: "EDPB", tab: "ai-governance" },
  {
    url: googleNews('site:oecd.org "artificial intelligence" OR "AI policy"'),
    label: "OECD",
    tab: "ai-governance",
  },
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

/**
 * Pick up to `limit` items, at most `perSource` per source label, so a
 * single high-volume feed cannot crowd out the institutional sources.
 * Falls back to filling remaining slots without the cap.
 */
function diversify(items: WireItem[], limit: number, perSource = 2): WireItem[] {
  const counts = new Map<string, number>();
  const picked: WireItem[] = [];
  for (const item of items) {
    if (picked.length >= limit) break;
    const used = counts.get(item.source) ?? 0;
    if (used >= perSource) continue;
    counts.set(item.source, used + 1);
    picked.push(item);
  }
  if (picked.length < limit) {
    for (const item of items) {
      if (picked.length >= limit) break;
      if (!picked.includes(item)) picked.push(item);
    }
  }
  return picked;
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
    dataManagement: diversify(
      dedupe(byTab["data-management"].sort(newestFirst)),
      MAX_ITEMS_PER_TAB,
    ),
    aiGovernance: diversify(
      dedupe(byTab["ai-governance"].sort(newestFirst)),
      MAX_ITEMS_PER_TAB,
    ),
    failedSources,
  };
}
