"use client";

import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/context/StoreContext";
import type { AdminInquiry, AdminRole } from "@/lib/cms-types";

const filters = ["All", "Speaking", "Counselling", "Volunteer", "Youth Sign-Up", "General"] as const;

export default function AdminInquiriesPage() {
  const router = useRouter();
  const { showToast } = useStore();
  const [user, setUser] = useState<{ name: string; email: string; role: AdminRole } | null>(null);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  useEffect(() => {
    async function load() {
      const [meRes, dataRes] = await Promise.all([
        fetch("/api/admin/auth/me", { cache: "no-store" }),
        fetch("/api/admin/inquiries", { cache: "no-store" }),
      ]);
      if (meRes.status === 401 || dataRes.status === 401) {
        router.push("/admin/login?next=/admin/inquiries");
        return;
      }
      const me = (await meRes.json()) as { user: { name: string; email: string; role: AdminRole } };
      const data = (await dataRes.json()) as { inquiries: AdminInquiry[] };
      setUser(me.user);
      setInquiries(data.inquiries);
    }
    void load();
  }, [router]);

  const readOnly = user?.role === "VIEWER";

  const handleStatusChange = async (id: string, status: AdminInquiry["status"]) => {
    if (readOnly) return;
    const res = await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "inquiry", id, status }),
    });
    const data = (await res.json()) as { inquiries?: AdminInquiry[] };
    if (res.ok && data.inquiries) {
      setInquiries(data.inquiries);
      showToast("Status Updated", `Inquiry ${id} marked as ${status}.`);
    }
  };

  const visible =
    filter === "All" ? inquiries : inquiries.filter((inq) => inq.type === filter);

  return (
    <AdminShell
      user={user}
      title="Inbox & Safeguarding Care Queue"
      subtitle="Unified triage for Speaking Invitations, Confidential Counselling, Volunteers, and Youth Sign-ups"
    >
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`px-4 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase ${
              filter === f
                ? "bg-obsidian text-gold-light"
                : "border border-obsidian/15 bg-white text-muted hover:border-gold"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {visible.map((inq) => (
          <article
            key={inq.id}
            className={`border bg-white p-6 shadow-card ${
              inq.confidential ? "border-l-4 border-obsidian border-t-obsidian/12 border-r-obsidian/12 border-b-obsidian/12" : "border-obsidian/12"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border border-obsidian/15 bg-alabaster px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-gold-deep uppercase">
                    {inq.type}
                  </span>
                  {inq.confidential && (
                    <span className="inline-flex items-center gap-1 bg-obsidian px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-gold-light uppercase">
                      <Lock className="size-3" />
                      Confidential · Safeguarding
                    </span>
                  )}
                  <span className="font-mono text-[11px] text-muted">{inq.id}</span>
                </div>
                <h2 className="mt-3 font-serif text-2xl font-normal text-obsidian">
                  {inq.subject}
                </h2>
                <p className="mt-1 text-xs text-muted">
                  From <strong className="text-obsidian">{inq.name}</strong> ({inq.email}) ·{" "}
                  {inq.createdAt}
                </p>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/85">
                  {inq.summary}
                </p>
              </div>

              <div className="shrink-0">
                <label className="block text-[10px] font-semibold tracking-[0.16em] text-muted uppercase">
                  Workflow Status
                </label>
                <select
                  disabled={readOnly}
                  value={inq.status}
                  onChange={(e) =>
                    handleStatusChange(inq.id, e.target.value as AdminInquiry["status"])
                  }
                  className="mt-1.5 border border-obsidian/20 bg-alabaster px-3 py-2 text-xs font-semibold text-obsidian focus:border-gold focus:outline-none"
                >
                  <option>New</option>
                  <option>In Review</option>
                  <option>Responded</option>
                  <option>Archived</option>
                </select>
              </div>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
