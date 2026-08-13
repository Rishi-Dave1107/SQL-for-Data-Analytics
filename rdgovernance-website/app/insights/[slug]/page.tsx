import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import ArticleCard, { formatArticleDate } from "@/components/ArticleCard";
import CommentsSlot from "@/components/CommentsSlot";
import ShareButtons from "@/components/ShareButtons";
import { getAllArticles, getArticleBySlug, getRelatedArticles } from "@/lib/content";
import { SITE } from "@/lib/site";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      url: `${SITE.url}/insights/${article.slug}`,
      publishedTime: article.date,
      authors: [article.author],
    },
  };
}

export default function ArticlePage({ params }: Props) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const related = getRelatedArticles(article.slug);
  const url = `${SITE.url}/insights/${article.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    author: { "@id": `${SITE.url}/#person` },
    mainEntityOfPage: url,
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-18">
      <header>
        <span className="inline-flex rounded-pill bg-teal-tint px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-teal">
          {article.category}
        </span>
        <h1 className="mt-4 text-4xl font-semibold leading-tight">{article.title}</h1>
        <p className="mt-3 text-lg text-muted">{article.description}</p>

        {/* Author block */}
        <div className="mt-6 flex items-center justify-between gap-4 border-y border-line py-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo font-mono text-sm text-white"
            >
              RD
            </span>
            <div>
              <p className="font-heading text-sm font-semibold text-indigo">{article.author}</p>
              <p className="text-xs text-muted">{SITE.author.role}</p>
            </div>
          </div>
          <p className="flex flex-col items-end gap-0.5 font-mono text-xs uppercase tracking-[0.12em] text-muted sm:flex-row sm:items-center sm:gap-2">
            <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>{article.readingTimeMinutes} min read</span>
          </p>
        </div>

        <div className="mt-5">
          <ShareButtons url={url} title={article.title} />
        </div>
      </header>

      <div className="prose prose-slate mt-10">
        <MDXRemote source={article.body} />
      </div>

      <footer className="mt-12 border-t border-line pt-8">
        <ShareButtons url={url} title={article.title} />
        <CommentsSlot slug={article.slug} />

        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-12">
            <p className="kicker">Keep reading</p>
            <h2 id="related-heading" className="mt-2 text-2xl font-semibold">
              Related articles
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </section>
        )}
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}
