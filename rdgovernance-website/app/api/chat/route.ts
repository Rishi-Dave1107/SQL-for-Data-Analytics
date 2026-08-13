import { NextResponse } from "next/server";
import { FLAGS } from "@/lib/flags";

/**
 * Phase 2 stub: "Ask RD's assistant" chat endpoint.
 *
 * TODO(phase-2):
 *  - Call the Anthropic API (ANTHROPIC_API_KEY) with a system prompt that
 *    frames the assistant as RD's practice assistant.
 *  - Ground responses in published article content loaded via
 *    lib/content.ts (retrieve relevant articles, include as context).
 *  - Stream the response back to components/chat/ChatPanel.tsx.
 *  - Add basic rate limiting before launch.
 */
export async function POST() {
  if (!FLAGS.chat) {
    return NextResponse.json(
      { error: "Chat is not enabled" },
      { status: 404 },
    );
  }
  return NextResponse.json(
    { error: "Chat is not implemented yet" },
    { status: 501 },
  );
}
