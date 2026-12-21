import "server-only";

import crypto from "crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import type { AdminRole } from "@/lib/cms-types";

export const ADMIN_COOKIE_NAME = "rrc_admin_session";

export interface SessionPayload {
  sub: string;
  email: string;
  name: string;
  role: AdminRole;
  sv: number; // sessionVersion for instant global revocation
  iat: number;
  exp: number;
}

// Derived HMAC key: uses ADMIN_SESSION_SECRET in production, deterministic local dev fallback otherwise.
function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "rrc-uk2-local-dev-hmac-secret-override-in-production-env-9f4e2a8c"
  );
}

/**
 * Cryptographic scrypt password hashing with random 16-byte salt.
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

/**
 * Timing-safe scrypt verification.
 */
export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, hexHash] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hexHash, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

/**
 * Sign a compact HMAC-SHA256 session token (base64url(payload).base64url(sig)).
 */
export function signSessionToken(payload: SessionPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

/**
 * Verify HMAC signature and expiry in constant time.
 */
export function verifySessionToken(
  token: string,
  requiredSessionVersion?: number,
): SessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, providedSig] = token.split(".");
  if (!encoded || !providedSig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as SessionPayload;
    if (typeof parsed.exp !== "number" || Date.now() > parsed.exp) {
      return null;
    }
    if (
      typeof requiredSessionVersion === "number" &&
      parsed.sv !== requiredSessionVersion
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getServerSession(
  requiredSessionVersion?: number,
): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token, requiredSessionVersion);
}

/**
 * CSRF Origin Verification for state-changing admin API endpoints.
 */
export function verifyCsrfOrigin(request: Request | NextRequest): boolean {
  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") return true;

  const host = request.headers.get("host");
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");

  if (!host) return false;
  if (origin) {
    try {
      return new URL(origin).host === host;
    } catch {
      return false;
    }
  }
  if (referer) {
    try {
      return new URL(referer).host === host;
    } catch {
      return false;
    }
  }
  return false;
}

export function getClientIp(request: Request | NextRequest): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "127.0.0.1";
}

// In-memory brute-force rate limiter (5 attempts per 15 minutes)
interface RateBucket {
  count: number;
  resetAt: number;
}

const loginBuckets = new Map<string, RateBucket>();
const WINDOW_MS = 15 * 60 * 1000;

export function checkLoginRateLimit(
  key: string,
  maxAttempts = 5,
): { allowed: boolean; remaining: number; retryAfterSec: number } {
  const now = Date.now();
  const bucket = loginBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    return { allowed: true, remaining: maxAttempts, retryAfterSec: 0 };
  }
  if (bucket.count >= maxAttempts) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, remaining: maxAttempts - bucket.count, retryAfterSec: 0 };
}

export function recordFailedLogin(key: string): void {
  const now = Date.now();
  const existing = loginBuckets.get(key);
  if (!existing || now > existing.resetAt) {
    loginBuckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    existing.count += 1;
    loginBuckets.set(key, existing);
  }
}

export function clearLoginFailures(key: string): void {
  loginBuckets.delete(key);
}
