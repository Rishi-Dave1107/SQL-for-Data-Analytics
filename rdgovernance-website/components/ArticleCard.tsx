import Link from "next/link";
import type { ArticleMeta } from "@/lib/content";

export function formatArticleDate(iso: string): string {
  const time = Date.parse(iso);
  if (!time) return iso;
  return new Date(time).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function ArticleCard({ article }: { article: ArticleMeta }) {
  return (
    <article className="card card-hover flex h-full flex-col p-6">
      <span className="inline-flex w-fit rounded-pill bg-teal-tint px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-teal">
        {article.category}
      </span>
      <h3 className="mt-4 text-xl font-semibold leading-snug">
        <Link
          href={`/insights/${article.slug}`}
          className="rounded-sm transition-colors hover:text-teal"
        >
          {article.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {article.description}
      </p>
      <p className="mt-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
        <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
        <span aria-hidden="true">·</span>
        <span>{article.readingTimeMinutes} min read</span>
      </p>
    </article>
  );
}
