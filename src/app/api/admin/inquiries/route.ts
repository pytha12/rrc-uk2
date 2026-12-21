import { NextResponse, type NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { appendAuditLog, readCmsDb, writeCmsDb } from "@/lib/cms-store";
import type { AdminInquiry, AdminOrder } from "@/lib/cms-types";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;
  const db = readCmsDb();
  return NextResponse.json({
    inquiries: db.inquiries,
    orders: db.orders,
    donations: db.donations,
  });
}

export async function PATCH(request: NextRequest) {
  const auth = await requireAdminApi(request, ["SUPER_ADMIN", "EDITOR"]);
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      kind: "inquiry" | "order";
      id: string;
      status: string;
    };

    const db = readCmsDb();
    if (body.kind === "inquiry") {
      db.inquiries = db.inquiries.map((inq) =>
        inq.id === body.id ? { ...inq, status: body.status as AdminInquiry["status"] } : inq,
      );
      appendAuditLog(db, {
        actorEmail: auth.session.email,
        actorRole: auth.session.role,
        action: "INQUIRY_STATUS_UPDATED",
        resource: body.id,
        severity: "info",
        ip: auth.ip,
        detail: `Marked inquiry ${body.id} as ${body.status}`,
      });
    } else if (body.kind === "order") {
      db.orders = db.orders.map((ord) =>
        ord.id === body.id ? { ...ord, status: body.status as AdminOrder["status"] } : ord,
      );
      appendAuditLog(db, {
        actorEmail: auth.session.email,
        actorRole: auth.session.role,
        action: "ORDER_STATUS_UPDATED",
        resource: body.id,
        severity: "info",
        ip: auth.ip,
        detail: `Updated order ${body.id} to ${body.status}`,
      });
    }

    writeCmsDb(db);
    return NextResponse.json({
      inquiries: db.inquiries,
      orders: db.orders,
    });
  } catch {
    return NextResponse.json({ error: "Update failed." }, { status: 400 });
  }
}
