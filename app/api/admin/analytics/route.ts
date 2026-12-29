import { NextResponse, type NextRequest } from "next/server";
import { getAnalyticsAuthResponse } from "@/lib/analytics/auth";
import { readLatestVisitorLocation } from "@/lib/visitor-counter/database";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const authResponse = await getAnalyticsAuthResponse(request);
  if (authResponse) return authResponse;

  try {
    return NextResponse.json(
      { latestVisit: await readLatestVisitorLocation() },
      { headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } },
    );
  } catch {
    return NextResponse.json(
      { error: "Visitor location is unavailable. Check the database schema." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
