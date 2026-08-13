import { NextResponse } from "next/server";
import { FEED_REVALIDATE_SECONDS, getWireData } from "@/lib/feed";

/**
 * The Governance Wire feed endpoint. Server-side RSS aggregation with ISR:
 * the response is cached and revalidated every 24 hours, so feeds refresh
 * daily with zero manual work. Headlines and links only.
 */
export const revalidate = 86400;

export async function GET() {
  const data = await getWireData();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": `s-maxage=${FEED_REVALIDATE_SECONDS}, stale-while-revalidate`,
    },
  });
}
