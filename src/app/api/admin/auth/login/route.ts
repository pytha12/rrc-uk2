import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  checkLoginRateLimit,
  clearLoginFailures,
  getClientIp,
  recordFailedLogin,
  signSessionToken,
  verifyCsrfOrigin,
  verifyPassword,
} from "@/lib/admin-auth";
import { appendAuditLog, findUserByEmail, readCmsDb, writeCmsDb } from "@/lib/cms-store";

export async function POST(request: NextRequest) {
  const db = readCmsDb();
  const ip = getClientIp(request);

  if (db.security.enforceCsrfOrigin && !verifyCsrfOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = (body.email ?? "").trim().toLowerCase();
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email address and password are required." },
        { status: 400 },
      );
    }

    const rateKey = `${ip}:${email}`;
    const rate = checkLoginRateLimit(rateKey, db.security.rateLimitMaxAttempts);
    if (!rate.allowed) {
      appendAuditLog(db, {
        actorEmail: email,
        actorRole: "ANONYMOUS",
        action: "LOGIN_RATE_LIMITED",
        resource: "/api/admin/auth/login",
        severity: "warning",
        ip,
        detail: `Rate limit triggered (${db.security.rateLimitMaxAttempts} attempts). Retry in ${rate.retryAfterSec}s.`,
      });
      writeCmsDb(db);
      return NextResponse.json(
        {
          error: `Too many failed attempts. Please wait ${Math.ceil(rate.retryAfterSec / 60)} minute(s) before trying again.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSec) },
        },
      );
    }

    const user = findUserByEmail(db, email);
    const valid = user && user.active && verifyPassword(password, user.passwordHash);

    if (!valid || !user) {
      recordFailedLogin(rateKey);
      appendAuditLog(db, {
        actorEmail: email,
        actorRole: "ANONYMOUS",
        action: "LOGIN_FAILED",
        resource: "/api/admin/auth/login",
        severity: "warning",
        ip,
        detail: "Invalid email/password or inactive account",
      });
      writeCmsDb(db);
      return NextResponse.json(
        { error: "Invalid email address or password." },
        { status: 401 },
      );
    }

    clearLoginFailures(rateKey);
    user.lastLoginAt = new Date().toISOString();

    const ttlMs = db.security.sessionTtlHours * 60 * 60 * 1000;
    const token = signSessionToken({
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      sv: db.security.sessionVersion,
      iat: Date.now(),
      exp: Date.now() + ttlMs,
    });

    appendAuditLog(db, {
      actorEmail: user.email,
      actorRole: user.role,
      action: "LOGIN_SUCCESS",
      resource: "/admin",
      severity: "info",
      ip,
      detail: `Authenticated as ${user.role} (HMAC-SHA256 HttpOnly cookie issued)`,
    });
    writeCmsDb(db);

    const response = NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        title: user.title,
      },
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: Math.floor(ttlMs / 1000),
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Invalid login payload." }, { status: 400 });
  }
}
