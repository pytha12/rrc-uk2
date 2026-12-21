import "server-only";

import { NextResponse, type NextRequest } from "next/server";
import {
  getClientIp,
  getServerSession,
  verifyCsrfOrigin,
  type SessionPayload,
} from "@/lib/admin-auth";
import { readCmsDb } from "@/lib/cms-store";
import type { AdminRole } from "@/lib/cms-types";

export async function requireAdminApi(
  request: NextRequest,
  allowedRoles: AdminRole[] = ["SUPER_ADMIN", "EDITOR", "VIEWER"],
): Promise<
  | { ok: true; session: SessionPayload; ip: string }
  | { ok: false; response: NextResponse }
> {
  const db = readCmsDb();
  const ip = getClientIp(request);

  if (db.security.enforceCsrfOrigin && !verifyCsrfOrigin(request)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Forbidden: CSRF origin validation failed." },
        { status: 403 },
      ),
    };
  }

  const session = await getServerSession(db.security.sessionVersion);
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Unauthorised: Please sign in to the Admin Portal." },
        { status: 401 },
      ),
    };
  }

  const user = db.users.find((u) => u.id === session.sub && u.active);
  if (!user) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Session revoked or account disabled." },
        { status: 401 },
      ),
    };
  }

  if (!allowedRoles.includes(user.role)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: `Insufficient permissions. Requires role: ${allowedRoles.join(" or ")}.` },
        { status: 403 },
      ),
    };
  }

  return {
    ok: true,
    session: { ...session, role: user.role, name: user.name, email: user.email },
    ip,
  };
}
