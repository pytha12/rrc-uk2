import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { appendAuditLog, readCmsDb, writeCmsDb } from "@/lib/cms-store";
import type { CmsSiteContent } from "@/lib/cms-types";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;
  const db = readCmsDb();
  return NextResponse.json({
    cms: db.cms,
    revisions: db.revisions,
  });
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdminApi(request, ["SUPER_ADMIN", "EDITOR"]);
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      cms: CmsSiteContent;
      note?: string;
    };
    if (!body.cms || !body.cms.hero || !body.cms.organization) {
      return NextResponse.json({ error: "Invalid CMS payload." }, { status: 400 });
    }

    const db = readCmsDb();
    const now = new Date().toISOString();
    const updatedCms: CmsSiteContent = {
      ...body.cms,
      updatedAt: now,
      updatedBy: auth.session.email,
    };

    const revisionId = `rev-${Date.now()}`;
    db.cms = updatedCms;
    db.revisions = [
      {
        id: revisionId,
        savedAt: now,
        savedBy: auth.session.email,
        note: (body.note || "Published site content update").trim().slice(0, 140),
        snapshot: updatedCms,
      },
      ...db.revisions,
    ].slice(0, 20);

    appendAuditLog(db, {
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: "CMS_PUBLISHED",
      resource: "Site Content",
      severity: "info",
      ip: auth.ip,
      detail: `Published ${revisionId}: ${body.note || "Updated copy & site settings"}`,
    });

    writeCmsDb(db);
    revalidatePath("/", "layout");

    return NextResponse.json({ cms: db.cms, revisions: db.revisions });
  } catch {
    return NextResponse.json({ error: "Failed to save CMS changes." }, { status: 400 });
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi(request, ["SUPER_ADMIN", "EDITOR"]);
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as { revisionId?: string };
    const db = readCmsDb();
    const target = db.revisions.find((r) => r.id === body.revisionId);
    if (!target) {
      return NextResponse.json({ error: "Revision not found." }, { status: 404 });
    }

    const now = new Date().toISOString();
    const restored: CmsSiteContent = {
      ...target.snapshot,
      updatedAt: now,
      updatedBy: auth.session.email,
    };

    db.cms = restored;
    db.revisions = [
      {
        id: `rev-${Date.now()}`,
        savedAt: now,
        savedBy: auth.session.email,
        note: `Rolled back to ${target.id}`,
        snapshot: restored,
      },
      ...db.revisions,
    ].slice(0, 20);

    appendAuditLog(db, {
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: "CMS_ROLLBACK",
      resource: target.id,
      severity: "warning",
      ip: auth.ip,
      detail: `Restored site content to revision ${target.id}`,
    });

    writeCmsDb(db);
    revalidatePath("/", "layout");

    return NextResponse.json({ cms: db.cms, revisions: db.revisions });
  } catch {
    return NextResponse.json({ error: "Rollback failed." }, { status: 400 });
  }
}
