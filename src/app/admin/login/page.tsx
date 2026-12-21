"use client";

import { ArrowRight, KeyRound, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";

const demoAccounts = [
  {
    label: "Super Admin (Full Access)",
    email: "dr.beulah@rrc-uk.org",
    pass: "RemnantAdmin2026!",
  },
  {
    label: "Content Editor (CMS & Catalog)",
    email: "editor@rrc-uk.org",
    pass: "EditorAccess2026!",
  },
  {
    label: "Trustee Viewer (Read-Only)",
    email: "trustee@rrc-uk.org",
    pass: "TrusteeView2026!",
  },
];

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/admin";

  const [email, setEmail] = useState("dr.beulah@rrc-uk.org");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        setLoading(false);
        return;
      }
      router.push(nextPath.startsWith("/admin") ? nextPath : "/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  };

  return (
    <div className="luxury-grain editorial-grid-lines flex min-h-dvh flex-col justify-between bg-obsidian px-4 py-10 text-white sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <Link href="/">
          <BrandLogo variant="dark" compact />
        </Link>
        <Link
          href="/"
          className="border border-white/20 px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-white/80 uppercase transition-colors hover:border-gold hover:text-gold-light"
        >
          Return to Public Site
        </Link>
      </div>

      <div className="mx-auto my-10 grid w-full max-w-5xl items-stretch border border-gold/30 bg-obsidian-elevated shadow-2xl lg:grid-cols-[0.95fr_1.05fr]">
        {/* Left Security Posture Column */}
        <div className="flex flex-col justify-between border-b border-white/10 p-8 sm:p-12 lg:border-r lg:border-b-0">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.26em] text-gold-light uppercase">
              <ShieldCheck className="size-4" />
              <span>Protected Administration Suite</span>
            </div>
            <h1 className="mt-5 font-serif text-4xl font-light text-white sm:text-5xl">
              RRC UK <em className="text-gold-light">Executive CMS</em>
            </h1>
            <p className="mt-4 text-sm leading-relaxed font-light text-white/70">
              Manage live website pages, books, conferences, youth hub resources, giving analytics,
              and confidential ministry inquiries behind role-based security.
            </p>

            <ul className="mt-8 space-y-3 border-t border-white/10 pt-6 text-xs text-white/75">
              <li className="flex items-center gap-2.5">
                <Lock className="size-3.5 text-gold-light" />
                <span>Salted scrypt password hashing &amp; timing-safe checks</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Lock className="size-3.5 text-gold-light" />
                <span>HMAC-SHA256 signed HttpOnly session cookies</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Lock className="size-3.5 text-gold-light" />
                <span>Brute-force rate limiting, CSRF guard &amp; Audit Log</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 border border-gold/25 bg-obsidian/70 p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-gold-light uppercase">
              <KeyRound className="size-3.5" />
              <span>Test Demo Accounts (Click to Fill)</span>
            </p>
            <div className="mt-3 space-y-2">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword(acc.pass);
                    setError("");
                  }}
                  className="flex w-full items-center justify-between border border-white/10 bg-white/5 px-3 py-2 text-left text-xs transition-colors hover:border-gold hover:bg-white/10"
                >
                  <span className="font-medium text-white">{acc.label}</span>
                  <span className="font-mono text-[10px] text-gold-light">{acc.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sign-In Form */}
        <div className="bg-white p-8 text-obsidian sm:p-12">
          <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
            Authenticated Access
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal text-obsidian">Sign In</h2>
          <p className="mt-1.5 text-sm text-muted">
            Enter your authorised ministry administrator credentials below.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-6">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-[10px] font-semibold tracking-[0.22em] text-obsidian uppercase"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[10px] font-semibold tracking-[0.22em] text-obsidian uppercase"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2.5 bg-obsidian px-6 py-4 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian disabled:opacity-60"
            >
              <span>{loading ? "Verifying Credentials..." : "Sign In to Admin Portal"}</span>
              <ArrowRight className="size-3.5" />
            </button>
          </form>

          <p className="mt-6 text-[11px] leading-relaxed text-muted">
            All sign-in attempts (successful and failed) are recorded in the Security Audit Log
            with IP attribution and automatic 15-minute lockout protection.
          </p>
        </div>
      </div>

      <p className="text-center text-[11px] text-white/45">
        Dr. Beulah &amp; The Remnant Resource Centre UK · Encrypted Admin Workspace
      </p>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-obsidian text-sm text-gold-light">
          Loading secure sign-in...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
