/**
 * Feature flags for future phases. Each flag maps to an env variable so a
 * phase can be switched on per environment without a code change.
 *
 * Phase 2: chat      -> NEXT_PUBLIC_FEATURE_CHAT
 * Phase 3: quiz      -> NEXT_PUBLIC_FEATURE_QUIZ
 * Phase 4: comments  -> NEXT_PUBLIC_FEATURE_COMMENTS
 *
 * NEXT_PUBLIC_ variables are inlined at build time, so flipping a flag on
 * Vercel requires a redeploy (Vercel does this automatically on save+redeploy).
 */

function flag(value: string | undefined): boolean {
  return value === "true" || value === "1";
}

export const FLAGS = {
  chat: flag(process.env.NEXT_PUBLIC_FEATURE_CHAT),
  quiz: flag(process.env.NEXT_PUBLIC_FEATURE_QUIZ),
  comments: flag(process.env.NEXT_PUBLIC_FEATURE_COMMENTS),
} as const;

export type FeatureFlag = keyof typeof FLAGS;
