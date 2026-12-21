import { NextResponse, type NextRequest } from "next/server";
import { readCmsDb, writeCmsDb } from "@/lib/cms-store";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { path?: string };
    const rawPath = typeof body.path === "string" ? body.path.trim() : "/";
    if (!rawPath.startsWith("/") || rawPath.startsWith("/admin") || rawPath.length > 120) {
      return NextResponse.json({ ok: true });
    }

    const db = readCmsDb();
    db.analytics.pageViews[rawPath] = (db.analytics.pageViews[rawPath] ?? 0) + 1;
    db.analytics.liveEventsRecorded += 1;

    const latestDay = db.analytics.daily[db.analytics.daily.length - 1];
    if (latestDay) {
      latestDay.views += 1;
    }

    writeCmsDb(db);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
