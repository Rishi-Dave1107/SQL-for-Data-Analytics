"use client";

import { FLAGS } from "@/lib/flags";

/**
 * Phase 2 stub: "Ask RD's assistant" floating launcher.
 *
 * TODO(phase-2):
 *  - Replace this stub with the launcher button from the prototype and a
 *    chat panel (ChatPanel.tsx) that streams from /api/chat.
 *  - Ground answers in article content via lib/content.ts.
 *  - Keep the launcher a 48px+ tap target with a visible focus ring.
 *
 * Gated behind NEXT_PUBLIC_FEATURE_CHAT (see lib/flags.ts).
 */

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export default function ChatLauncher() {
  if (!FLAGS.chat) return null;

  // TODO(phase-2): render the floating launcher + chat panel here.
  return null;
}
