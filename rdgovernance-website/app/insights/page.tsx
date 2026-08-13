import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import { getAllArticles } from "@/lib/content";
import { CATEGORIES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practitioner writing on data governance, data strategy, data quality, data privacy, metadata and cataloging, and AI governance.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const articles = getAllArticles();

  return (
    <div className="mx-auto max-w-wrap px-4 py-14 sm:px-6 md:py-18">
      <p className="kicker">Insights</p>
      <h1 className="mt-2 text-4xl font-semibold">
        Field notes from governance work that shipped.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        No thought leadership theater. What works, what fails, and why, across
        six practice areas.
      </p>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Categories">
        {CATEGORIES.map((category) => (
          <li
            key={category}
            className="rounded-pill border border-line bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] text-muted"
          >
            {category}
          </li>
        ))}
      </ul>

      {articles.length === 0 ? (
        <p className="mt-12 text-muted">
          Articles are on the way. Subscribe to The Governance Wire below to
          get the first one in your inbox.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
