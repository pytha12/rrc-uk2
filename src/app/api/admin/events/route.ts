import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import type { MinistryEvent } from "@/data/mockData";
import { requireAdminApi } from "@/lib/admin-guard";
import { appendAuditLog, readCmsDb, writeCmsDb } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;
  const db = readCmsDb();
  return NextResponse.json({ events: db.events });
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi(request, ["SUPER_ADMIN", "EDITOR"]);
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as Partial<MinistryEvent>;
    if (!body.title?.trim() || !body.date?.trim()) {
      return NextResponse.json({ error: "Title and date are required." }, { status: 400 });
    }

    const db = readCmsDb();
    const newEvent: MinistryEvent = {
      id: `evt-${Date.now()}`,
      title: body.title.trim(),
      category: body.category || "Women's Conferences",
      date: body.date.trim(),
      time: body.time?.trim() || "10:00 AM – 03:00 PM GMT",
      location: body.location?.trim() || "The Remnant Resource Centre, London",
      format: body.format || "Hybrid (In-Person & Livestream)",
      spotsRemaining: Number(body.spotsRemaining) || 50,
      featured: Boolean(body.featured),
      description:
        body.description?.trim() ||
        "An uplifting gathering hosted by Dr. Beulah and The Remnant Resource Centre UK.",
      highlights: body.highlights?.length
        ? body.highlights
        : ["Keynote teaching by Dr. Beulah", "Community fellowship & refreshments"],
      image: body.image || "/images/womens-conference.jpg",
    };

    db.events = [newEvent, ...db.events];
    appendAuditLog(db, {
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: "EVENT_CREATED",
      resource: newEvent.title,
      severity: "info",
      ip: auth.ip,
      detail: `Created event "${newEvent.title}" (${newEvent.date})`,
    });
    writeCmsDb(db);
    revalidatePath("/", "layout");

    return NextResponse.json({ event: newEvent, events: db.events }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create event." }, { status: 400 });
  }
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdminApi(request, ["SUPER_ADMIN", "EDITOR"]);
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as Partial<MinistryEvent> & { id?: string };
    if (!body.id) return NextResponse.json({ error: "Event ID required." }, { status: 400 });

    const db = readCmsDb();
    db.events = db.events.map((e) =>
      e.id === body.id
        ? {
            ...e,
            ...body,
            spotsRemaining:
              body.spotsRemaining !== undefined ? Number(body.spotsRemaining) : e.spotsRemaining,
          }
        : e,
    );

    appendAuditLog(db, {
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: "EVENT_UPDATED",
      resource: body.title || body.id,
      severity: "info",
      ip: auth.ip,
      detail: `Updated event ${body.id}`,
    });
    writeCmsDb(db);
    revalidatePath("/", "layout");

    return NextResponse.json({ events: db.events });
  } catch {
    return NextResponse.json({ error: "Failed to update event." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  const auth = await requireAdminApi(request, ["SUPER_ADMIN", "EDITOR"]);
  if (!auth.ok) return auth.response;

  const id = request.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Event ID required." }, { status: 400 });

  const db = readCmsDb();
  const target = db.events.find((e) => e.id === id);
  db.events = db.events.filter((e) => e.id !== id);
  appendAuditLog(db, {
    actorEmail: auth.session.email,
    actorRole: auth.session.role,
    action: "EVENT_DELETED",
    resource: target?.title || id,
    severity: "warning",
    ip: auth.ip,
    detail: `Deleted event ${target?.title || id}`,
  });
  writeCmsDb(db);
  revalidatePath("/", "layout");

  return NextResponse.json({ events: db.events });
}
