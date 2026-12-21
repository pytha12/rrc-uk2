import { NextResponse } from "next/server";
import { readCmsDb } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = readCmsDb();
  return NextResponse.json(
    {
      cms: db.cms,
      books: db.books,
      events: db.events,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
