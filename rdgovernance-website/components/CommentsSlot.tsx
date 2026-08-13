"use client";

import { FLAGS } from "@/lib/flags";

/**
 * Phase 4 slot: Giscus article comments.
 *
 * TODO(phase-4):
 *  - Embed the Giscus client here (https://giscus.app) using the
 *    NEXT_PUBLIC_GISCUS_* variables from .env.example.
 *  - Map each article to a discussion by pathname.
 *  - Match the design system (light theme, paper background).
 *
 * Gated behind NEXT_PUBLIC_FEATURE_COMMENTS (see lib/flags.ts).
 */
export default function CommentsSlot({ slug }: { slug: string }) {
  if (!FLAGS.comments) return null;

  // TODO(phase-4): replace this placeholder with the Giscus embed for `slug`.
  return (
    <section aria-label="Comments" data-article={slug} className="mt-12">
      {/* Giscus embed goes here. */}
    </section>
  );
}
