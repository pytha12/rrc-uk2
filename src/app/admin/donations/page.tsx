"use client";

import { Download, Heart, Repeat, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import type { AdminDonation, AdminRole } from "@/lib/cms-types";

export default function AdminDonationsPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string; role: AdminRole } | null>(null);
  const [donations, setDonations] = useState<AdminDonation[]>([]);

  useEffect(() => {
    async function load() {
      const [meRes, dataRes] = await Promise.all([
        fetch("/api/admin/auth/me", { cache: "no-store" }),
        fetch("/api/admin/inquiries", { cache: "no-store" }),
      ]);
      if (meRes.status === 401 || dataRes.status === 401) {
        router.push("/admin/login?next=/admin/donations");
        return;
      }
      const me = (await meRes.json()) as { user: { name: string; email: string; role: AdminRole } };
      const data = (await dataRes.json()) as { donations: AdminDonation[] };
      setUser(me.user);
      setDonations(data.donations);
    }
    void load();
  }, [router]);

  const totalRaised = donations.reduce((s, d) => s + d.amountGbp, 0);
  const monthlyRecurring = donations
    .filter((d) => d.frequency === "monthly")
    .reduce((s, d) => s + d.amountGbp, 0);
  const giftAidBonus = donations
    .filter((d) => d.giftAid)
    .reduce((s, d) => s + d.amountGbp * 0.25, 0);

  const exportCsv = () => {
    const rows = [
      ["Receipt ID", "Donor", "Email", "Amount (GBP)", "Frequency", "Fund", "Gift Aid", "Date"],
      ...donations.map((d) => [
        d.id,
        d.donorName,
        d.donorEmail,
        d.amountGbp.toFixed(2),
        d.frequency,
        d.fund,
        d.giftAid ? "Yes" : "No",
        d.date,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rrc-uk-donations-ledger.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminShell
      user={user}
      title="Donations & Stewardship"
      subtitle="Track one-time gifts, monthly patrons, fund designations, and UK Gift Aid claims"
      actions={
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-1.5 border border-obsidian/15 bg-white px-4 py-2 text-[10px] font-semibold tracking-[0.16em] text-obsidian uppercase hover:border-gold"
        >
          <Download className="size-3.5 text-gold-deep" />
          Export CSV
        </button>
      }
    >
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="border border-obsidian/12 bg-white p-6">
          <div className="flex items-center justify-between text-muted">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
              Ledger Total
            </span>
            <Heart className="size-4 text-gold-deep" />
          </div>
          <p className="mt-3 font-serif text-4xl font-normal text-obsidian">
            £{totalRaised.toFixed(2)}
          </p>
        </div>

        <div className="border border-obsidian/12 bg-white p-6">
          <div className="flex items-center justify-between text-muted">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
              Monthly Recurring
            </span>
            <Repeat className="size-4 text-gold-deep" />
          </div>
          <p className="mt-3 font-serif text-4xl font-normal text-obsidian">
            £{monthlyRecurring.toFixed(2)}/mo
          </p>
        </div>

        <div className="border border-obsidian/12 bg-white p-6">
          <div className="flex items-center justify-between text-muted">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
              UK Gift Aid Value (+25%)
            </span>
            <Sparkles className="size-4 text-gold-deep" />
          </div>
          <p className="mt-3 font-serif text-4xl font-normal text-success">
            +£{giftAidBonus.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="mt-8 border border-obsidian/12 bg-white p-6">
        <div className="border-b border-obsidian/10 pb-4">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
            Donor Ledger
          </p>
          <h2 className="mt-1 font-serif text-2xl font-normal text-obsidian">
            Recorded Contributions
          </h2>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead>
              <tr className="border-b border-obsidian/10 text-[10px] tracking-[0.18em] text-muted uppercase">
                <th className="py-2.5 pr-4">Receipt</th>
                <th className="py-2.5 pr-4">Donor</th>
                <th className="py-2.5 pr-4">Fund</th>
                <th className="py-2.5 pr-4">Frequency</th>
                <th className="py-2.5 pr-4">Gift Aid</th>
                <th className="py-2.5 pr-4">Amount</th>
                <th className="py-2.5 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-obsidian/8">
              {donations.map((d) => (
                <tr key={d.id}>
                  <td className="py-3.5 pr-4 font-mono font-semibold text-obsidian">{d.id}</td>
                  <td className="py-3.5 pr-4">
                    <p className="font-medium text-obsidian">{d.donorName}</p>
                    <p className="text-[11px] text-muted">{d.donorEmail}</p>
                  </td>
                  <td className="py-3.5 pr-4 text-muted">{d.fund}</td>
                  <td className="py-3.5 pr-4 capitalize">{d.frequency}</td>
                  <td className="py-3.5 pr-4">
                    {d.giftAid ? (
                      <span className="font-semibold text-success">Eligible</span>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="py-3.5 pr-4 font-serif text-base font-medium text-obsidian">
                    £{d.amountGbp.toFixed(2)}
                  </td>
                  <td className="py-3.5 text-right font-mono text-[11px] text-muted">{d.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
