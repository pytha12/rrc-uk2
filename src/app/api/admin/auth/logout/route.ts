import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE_NAME, getClientIp, getServerSession } from "@/lib/admin-auth";
import { appendAuditLog, readCmsDb, writeCmsDb } from "@/lib/cms-store";

export async function POST(request: NextRequest) {
  const db = readCmsDb();
  const session = await getServerSession();
  if (session) {
    appendAuditLog(db, {
      actorEmail: session.email,
      actorRole: session.role,
      action: "LOGOUT",
      resource: "/admin",
      severity: "info",
      ip: getClientIp(request),
      detail: "User signed out and cleared HttpOnly session cookie",
    });
    writeCmsDb(db);
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
