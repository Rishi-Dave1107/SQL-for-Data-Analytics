import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FLAGS } from "@/lib/flags";

/**
 * Phase 3 stub: DCAM-lite data governance maturity quiz.
 *
 * TODO(phase-3):
 *  - 10 questions across the DCAM-lite dimensions, one screen per question.
 *  - Score client-side into a maturity band with a short written readout.
 *  - Optional email capture at the end (reuse the Buttondown pattern from
 *    /api/newsletter with a "maturity-check" tag).
 *  - Keep all quiz content in lib/ so a CMS can own it later.
 *
 * Gated behind NEXT_PUBLIC_FEATURE_QUIZ (see lib/flags.ts).
 */

export interface QuizQuestion {
  id: string;
  dimension: string;
  prompt: string;
  /** Options ordered from least to most mature; index is the score. */
  options: string[];
}

export interface QuizResult {
  score: number;
  band: "Initial" | "Developing" | "Defined" | "Managed" | "Optimized";
  summary: string;
}

export const metadata: Metadata = {
  title: "Data Governance Maturity Check",
  robots: { index: false },
};

export default function MaturityCheckPage() {
  if (!FLAGS.quiz) notFound();

  // TODO(phase-3): render the quiz here.
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="kicker">Tools</p>
      <h1 className="mt-2 text-4xl font-semibold">Maturity check</h1>
      <p className="mt-4 text-muted">This tool is under construction.</p>
    </div>
  );
}
