import { createRealtime, rawSql } from "@neon/realtime/server";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const { DATABASE_URL, NEON_REALTIME_SECRET, NEON_REALTIME_URL } = process.env;
  if (!DATABASE_URL || !NEON_REALTIME_SECRET || !NEON_REALTIME_URL) {
    return NextResponse.json({ error: "Live counter unavailable." }, { status: 503 });
  }

  try {
    const realtime = createRealtime({
      secret: NEON_REALTIME_SECRET,
      db: decodeURIComponent(new URL(DATABASE_URL).pathname.slice(1)),
    });
    const query = rawSql<{ id: number; count: string }>(
      "SELECT id, count FROM portfolio_visitor_counter WHERE id = 1",
      [],
    );
    const sealedQuery = await realtime.seal({ query });
    return NextResponse.json(
      { url: NEON_REALTIME_URL, sealedQuery },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json({ error: "Live counter unavailable." }, { status: 503 });
  }
}
