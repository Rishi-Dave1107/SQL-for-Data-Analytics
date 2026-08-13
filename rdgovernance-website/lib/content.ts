import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Category } from "./site";

/**
 * Content access layer.
 *
 * All article reading goes through this module so the MDX-on-filesystem
 * backend can later be replaced by a headless CMS (or Supabase, Phase 5)
 * without touching any component. Keep the exported function signatures
 * stable; swap only the implementations.
 */

export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO 8601 (YYYY-MM-DD)
  category: Category;
  author: string;
  readingTimeMinutes: number;
}

export interface Article extends ArticleMeta {
  /** Raw MDX body, rendered by the article page. */
  body: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");
const WORDS_PER_MINUTE = 200;

function readingTime(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function parseArticle(fileName: string): Article {
  const slug = fileName.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(ARTICLES_DIR, fileName), "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: String(data.date ?? ""),
    category: (data.category ?? "Data Governance") as Category,
    author: String(data.author ?? "Rishi Dave"),
    readingTimeMinutes: readingTime(content),
    body: content,
  };
}

/** All articles, newest first. */
export function getAllArticles(): Article[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map(parseArticle)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticleBySlug(slug: string): Article | null {
  const safe = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  const file = path.join(ARTICLES_DIR, `${safe}.mdx`);
  if (!fs.existsSync(file)) return null;
  return parseArticle(`${safe}.mdx`);
}

/** Same-category articles first, then most recent others. */
export function getRelatedArticles(slug: string, limit = 3): ArticleMeta[] {
  const current = getArticleBySlug(slug);
  if (!current) return [];
  const others = getAllArticles().filter((a) => a.slug !== slug);
  const sameCategory = others.filter((a) => a.category === current.category);
  const rest = others.filter((a) => a.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit).map(({ body: _body, ...meta }) => meta);
}
