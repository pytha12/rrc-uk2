import { NextResponse, type NextRequest } from "next/server";
import { hashPassword } from "@/lib/admin-auth";
import { requireAdminApi } from "@/lib/admin-guard";
import { appendAuditLog, readCmsDb, writeCmsDb } from "@/lib/cms-store";
import type { AdminRole } from "@/lib/cms-types";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const db = readCmsDb();
  const safeUsers = db.users.map(({ passwordHash: _ignored, ...rest }) => {
    void _ignored;
    return rest;
  });

  return NextResponse.json({
    users: safeUsers,
    auditLogs: db.auditLogs,
    security: db.security,
    currentRole: auth.session.role,
  });
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi(request, ["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      action: "revoke_sessions" | "toggle_user" | "create_user" | "rotate_password";
      userId?: string;
      name?: string;
      email?: string;
      role?: AdminRole;
      title?: string;
      password?: string;
    };

    const db = readCmsDb();

    if (body.action === "revoke_sessions") {
      db.security.sessionVersion += 1;
      db.security.lastKeyRotation = new Date().toISOString();
      appendAuditLog(db, {
        actorEmail: auth.session.email,
        actorRole: auth.session.role,
        action: "GLOBAL_SESSION_REVOCATION",
        resource: "All Admin Sessions",
        severity: "critical",
        ip: auth.ip,
        detail: `Incremented sessionVersion to v${db.security.sessionVersion}. All existing tokens invalidated.`,
      });
    } else if (body.action === "toggle_user" && body.userId) {
      if (body.userId === auth.session.sub) {
        return NextResponse.json(
          { error: "You cannot deactivate your own Super Admin account." },
          { status: 400 },
        );
      }
      const target = db.users.find((u) => u.id === body.userId);
      if (target) {
        target.active = !target.active;
        appendAuditLog(db, {
          actorEmail: auth.session.email,
          actorRole: auth.session.role,
          action: target.active ? "USER_ENABLED" : "USER_DISABLED",
          resource: target.email,
          severity: "warning",
          ip: auth.ip,
          detail: `${target.active ? "Re-enabled" : "Suspended"} admin access for ${target.email}`,
        });
      }
    } else if (body.action === "create_user") {
      if (!body.name?.trim() || !body.email?.trim() || !body.password || body.password.length < 10) {
        return NextResponse.json(
          { error: "Name, email, and a password of at least 10 characters are required." },
          { status: 400 },
        );
      }
      const exists = db.users.some(
        (u) => u.email.toLowerCase() === body.email!.trim().toLowerCase(),
      );
      if (exists) {
        return NextResponse.json({ error: "A team member with this email already exists." }, { status: 409 });
      }
      db.users.push({
        id: `usr-${Date.now()}`,
        name: body.name.trim(),
        email: body.email.trim().toLowerCase(),
        role: body.role || "EDITOR",
        title: body.title?.trim() || "Ministry Team Member",
        active: true,
        lastLoginAt: null,
        passwordHash: hashPassword(body.password),
      });
      appendAuditLog(db, {
        actorEmail: auth.session.email,
        actorRole: auth.session.role,
        action: "USER_CREATED",
        resource: body.email.trim().toLowerCase(),
        severity: "warning",
        ip: auth.ip,
        detail: `Provisioned ${body.role || "EDITOR"} account with salted scrypt hash`,
      });
    } else if (body.action === "rotate_password") {
      if (!body.password || body.password.length < 12) {
        return NextResponse.json(
          { error: "New password must be at least 12 characters." },
          { status: 400 },
        );
      }
      const me = db.users.find((u) => u.id === auth.session.sub);
      if (me) {
        me.passwordHash = hashPassword(body.password);
        appendAuditLog(db, {
          actorEmail: auth.session.email,
          actorRole: auth.session.role,
          action: "PASSWORD_ROTATED",
          resource: me.email,
          severity: "warning",
          ip: auth.ip,
          detail: "Super Admin rotated password (salted scrypt hash updated)",
        });
      }
    }

    writeCmsDb(db);
    const safeUsers = db.users.map(({ passwordHash: _ignored, ...rest }) => {
      void _ignored;
      return rest;
    });

    return NextResponse.json({
      users: safeUsers,
      auditLogs: db.auditLogs,
      security: db.security,
    });
  } catch {
    return NextResponse.json({ error: "Security action failed." }, { status: 400 });
  }
}
