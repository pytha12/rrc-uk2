"use client";

import { AlertTriangle, CheckCircle2, KeyRound, Lock, ShieldAlert, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/context/StoreContext";
import type {
  AdminRole,
  AdminUserPublic,
  AuditLogEntry,
  SecurityConfig,
} from "@/lib/cms-types";

export default function AdminSecurityPage() {
  const router = useRouter();
  const { showToast } = useStore();
  const [user, setUser] = useState<{ name: string; email: string; role: AdminRole } | null>(null);
  const [users, setUsers] = useState<AdminUserPublic[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [security, setSecurity] = useState<SecurityConfig | null>(null);
  const [severityFilter, setSeverityFilter] = useState<"all" | "info" | "warning" | "critical">(
    "all",
  );
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "EDITOR" as AdminRole,
    title: "",
    password: "",
  });

  useEffect(() => {
    async function load() {
      const [meRes, secRes] = await Promise.all([
        fetch("/api/admin/auth/me", { cache: "no-store" }),
        fetch("/api/admin/security", { cache: "no-store" }),
      ]);
      if (meRes.status === 401 || secRes.status === 401) {
        router.push("/admin/login?next=/admin/security");
        return;
      }
      const me = (await meRes.json()) as { user: { name: string; email: string; role: AdminRole } };
      const sec = (await secRes.json()) as {
        users: AdminUserPublic[];
        auditLogs: AuditLogEntry[];
        security: SecurityConfig;
      };
      setUser(me.user);
      setUsers(sec.users);
      setAuditLogs(sec.auditLogs);
      setSecurity(sec.security);
    }
    void load();
  }, [router]);

  const isSuperAdmin = user?.role === "SUPER_ADMIN";

  const handleRevokeAll = async () => {
    if (!isSuperAdmin) return;
    const res = await fetch("/api/admin/security", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "revoke_sessions" }),
    });
    if (res.ok) {
      showToast("All Sessions Revoked", "Session version incremented. Please sign in again.");
      router.push("/admin/login");
      router.refresh();
    }
  };

  const handleToggleUser = async (userId: string) => {
    if (!isSuperAdmin) return;
    const res = await fetch("/api/admin/security", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggle_user", userId }),
    });
    const data = (await res.json()) as {
      users?: AdminUserPublic[];
      auditLogs?: AuditLogEntry[];
      error?: string;
    };
    if (!res.ok) {
      showToast("Blocked", data.error || "Action not allowed.", "info");
      return;
    }
    if (data.users) setUsers(data.users);
    if (data.auditLogs) setAuditLogs(data.auditLogs);
    showToast("Access Updated", "Team member status updated and logged.");
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin) return;
    const res = await fetch("/api/admin/security", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create_user", ...newUser }),
    });
    const data = (await res.json()) as {
      users?: AdminUserPublic[];
      auditLogs?: AuditLogEntry[];
      error?: string;
    };
    if (!res.ok) {
      showToast("Provisioning Error", data.error || "Check input requirements.", "info");
      return;
    }
    if (data.users) setUsers(data.users);
    if (data.auditLogs) setAuditLogs(data.auditLogs);
    setNewUser({ name: "", email: "", role: "EDITOR", title: "", password: "" });
    showToast("Team Member Added", "New admin provisioned with salted scrypt hash.");
  };

  const filteredLogs =
    severityFilter === "all"
      ? auditLogs
      : auditLogs.filter((l) => l.severity === severityFilter);

  return (
    <AdminShell
      user={user}
      title="Security & Audit Center"
      subtitle="Cryptographic sessions, RBAC team roles, brute-force protection, and tamper-evident audit trail"
      actions={
        isSuperAdmin ? (
          <button
            type="button"
            onClick={handleRevokeAll}
            className="inline-flex items-center gap-1.5 bg-red-800 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-white uppercase hover:bg-red-900"
          >
            <ShieldAlert className="size-3.5" />
            <span>Revoke All Sessions</span>
          </button>
        ) : null
      }
    >
      {/* Hardened Controls Checklist */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "scrypt Password Hashing",
            detail: "16-byte random salt + timingSafeEqual verification",
          },
          {
            title: "HMAC-SHA256 HttpOnly",
            detail: `Signed tokens · Session v${security?.sessionVersion ?? 1} · ${security?.sessionTtlHours ?? 8}h TTL`,
          },
          {
            title: "CSRF & Rate Limiting",
            detail: `Origin host guard + ${security?.rateLimitMaxAttempts ?? 5} failed attempts lockout`,
          },
          {
            title: "Proxy & No-Index Gate",
            detail: "Next.js 16 proxy.ts · noindex · Cache-Control: no-store",
          },
        ].map((ctrl) => (
          <div key={ctrl.title} className="border border-obsidian/12 bg-white p-5">
            <div className="flex items-center justify-between">
              <CheckCircle2 className="size-4 text-success" />
              <span className="text-[9px] font-semibold tracking-[0.2em] text-success uppercase">
                Active
              </span>
            </div>
            <h2 className="mt-3 font-serif text-xl font-medium text-obsidian">{ctrl.title}</h2>
            <p className="mt-1 text-xs text-muted">{ctrl.detail}</p>
          </div>
        ))}
      </div>

      {/* Team RBAC Management */}
      <div className="mt-8 grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="border border-obsidian/12 bg-white p-6">
          <div className="border-b border-obsidian/10 pb-4">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
              Role-Based Access Control (RBAC)
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal text-obsidian">
              Authorised Administrators
            </h2>
          </div>

          <div className="mt-4 divide-y divide-obsidian/10">
            {users.map((u) => (
              <div
                key={u.id}
                className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-serif text-lg font-medium text-obsidian">{u.name}</p>
                    <span className="bg-obsidian px-2 py-0.5 text-[9px] font-semibold tracking-[0.18em] text-gold-light uppercase">
                      {u.role.replace("_", " ")}
                    </span>
                    {!u.active && (
                      <span className="bg-red-100 px-2 py-0.5 text-[9px] font-semibold text-red-800 uppercase">
                        Suspended
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted">
                    {u.email} · {u.title}
                  </p>
                </div>

                {isSuperAdmin && u.email !== user?.email && (
                  <button
                    type="button"
                    onClick={() => handleToggleUser(u.id)}
                    className="border border-obsidian/20 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-obsidian uppercase hover:border-gold"
                  >
                    {u.active ? "Suspend Access" : "Re-Enable"}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Provision New Admin (Super Admin Only) */}
        <div className="border border-obsidian/12 bg-white p-6">
          <div className="flex items-center gap-2 border-b border-obsidian/10 pb-4">
            <UserPlus className="size-4 text-gold-deep" />
            <h2 className="font-serif text-2xl font-normal text-obsidian">
              Provision Team Member
            </h2>
          </div>

          {!isSuperAdmin ? (
            <div className="mt-5 flex items-start gap-3 border border-obsidian/12 bg-alabaster p-4 text-xs text-muted">
              <Lock className="mt-0.5 size-4 shrink-0 text-gold-deep" />
              <span>
                Only <strong>SUPER ADMIN</strong> accounts can provision users or revoke global
                sessions.
              </span>
            </div>
          ) : (
            <form onSubmit={handleCreateUser} className="mt-5 space-y-4">
              <div>
                <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  placeholder="e.g. Pastor Lydia Mensah"
                  className="mt-1 w-full border-b border-obsidian/25 py-2 text-sm focus:border-gold focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  placeholder="lydia@rrc-uk.org"
                  className="mt-1 w-full border-b border-obsidian/25 py-2 text-sm focus:border-gold focus:outline-none"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                    Role
                  </label>
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value as AdminRole })}
                    className="mt-1 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  >
                    <option value="EDITOR">EDITOR (CMS &amp; Catalog)</option>
                    <option value="VIEWER">VIEWER (Read-Only)</option>
                    <option value="SUPER_ADMIN">SUPER ADMIN</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                    Title
                  </label>
                  <input
                    type="text"
                    value={newUser.title}
                    onChange={(e) => setNewUser({ ...newUser, title: e.target.value })}
                    placeholder="Youth Coordinator"
                    className="mt-1 w-full border-b border-obsidian/25 py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                  Initial Password (Min 10 chars) *
                </label>
                <input
                  type="password"
                  required
                  minLength={10}
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  placeholder="Strong passphrase"
                  className="mt-1 w-full border-b border-obsidian/25 py-2 text-sm focus:border-gold focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 bg-obsidian px-5 py-3 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
              >
                <KeyRound className="size-3.5" />
                Create Encrypted Account
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Security Audit Log */}
      <div className="mt-8 border border-obsidian/12 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-obsidian/10 pb-4">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
              Immutable Activity Trail
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal text-obsidian">
              Security Audit Log
            </h2>
          </div>
          <div className="flex gap-1.5">
            {(["all", "info", "warning", "critical"] as const).map((sev) => (
              <button
                key={sev}
                type="button"
                onClick={() => setSeverityFilter(sev)}
                className={`px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase ${
                  severityFilter === sev
                    ? "bg-obsidian text-gold-light"
                    : "border border-obsidian/15 text-muted hover:border-gold"
                }`}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead>
              <tr className="border-b border-obsidian/10 text-[10px] tracking-[0.18em] text-muted uppercase">
                <th className="py-2.5 pr-4">Severity</th>
                <th className="py-2.5 pr-4">Action</th>
                <th className="py-2.5 pr-4">Actor</th>
                <th className="py-2.5 pr-4">Detail</th>
                <th className="py-2.5 pr-4">IP</th>
                <th className="py-2.5 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-obsidian/8">
              {filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-semibold uppercase ${
                        log.severity === "critical"
                          ? "bg-red-100 text-red-800"
                          : log.severity === "warning"
                            ? "bg-amber-100 text-amber-900"
                            : "bg-alabaster text-obsidian"
                      }`}
                    >
                      {log.severity !== "info" && <AlertTriangle className="size-3" />}
                      {log.severity}
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-mono text-[11px] font-semibold text-obsidian">
                    {log.action}
                  </td>
                  <td className="py-3 pr-4 text-muted">{log.actorEmail}</td>
                  <td className="py-3 pr-4 text-ink/85">{log.detail}</td>
                  <td className="py-3 pr-4 font-mono text-[11px] text-muted">{log.ip}</td>
                  <td className="py-3 text-right font-mono text-[11px] text-muted">
                    {new Date(log.timestamp).toLocaleString("en-GB")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
