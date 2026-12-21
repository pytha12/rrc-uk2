"use client";

import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Eye,
  Heart,
  Inbox,
  ShieldCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { RevenueBarChart, TrafficAreaChart } from "@/components/admin/AnalyticsCharts";
import type {
  AdminDonation,
  AdminInquiry,
  AdminOrder,
  AdminRole,
  AuditLogEntry,
  DailyAnalyticsPoint,
  SecurityConfig,
} from "@/lib/cms-types";

interface OverviewResponse {
  user: { name: string; email: string; role: AdminRole };
  kpis: {
    totalViews30d: number;
    totalVisitors30d: number;
    totalDonations30d: number;
    totalBookSales30d: number;
    totalRsvps30d: number;
    openInquiries: number;
    publishedBooks: number;
    upcomingEvents: number;
    liveEventsRecorded: number;
  };
  analytics: {
    daily: DailyAnalyticsPoint[];
    topPages: { route: string; views: number }[];
    sources: { label: string; sharePct: number }[];
    devices: { label: string; sharePct: number }[];
  };
  recentOrders: AdminOrder[];
  recentDonations: AdminDonation[];
  recentInquiries: AdminInquiry[];
  recentAuditLogs: AuditLogEntry[];
  security: SecurityConfig;
}

export default function AdminOverviewPage() {
  const router = useRouter();
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [range, setRange] = useState<7 | 14 | 30>(30);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      if (res.ok && mounted) {
        const json = (await res.json()) as OverviewResponse;
        setData(json);
      }
      if (mounted) setLoading(false);
    }
    void load();
    return () => {
      mounted = false;
    };
  }, [router]);

  if (loading || !data) {
    return (
      <AdminShell user={null} title="Executive Overview" subtitle="Loading live telemetry...">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-32 animate-pulse border border-obsidian/10 bg-white" />
          ))}
        </div>
      </AdminShell>
    );
  }

  const slicedDaily = data.analytics.daily.slice(-range);
  const maxPageViews = Math.max(...data.analytics.topPages.map((p) => p.views), 1);

  return (
    <AdminShell
      user={data.user}
      title="Executive Overview & Analytics"
      subtitle={`Live ministry telemetry · ${data.kpis.liveEventsRecorded} real-time visits captured this session`}
      actions={
        <Link
          href="/admin/cms"
          className="bg-obsidian px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
        >
          Edit Site Pages
        </Link>
      }
    >
      {/* KPI Strip */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="border border-obsidian/12 bg-white p-6">
          <div className="flex items-center justify-between text-muted">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
              30-Day Page Views
            </span>
            <Eye className="size-4 text-gold-deep" />
          </div>
          <p className="mt-3 font-serif text-4xl font-normal text-obsidian">
            {data.kpis.totalViews30d.toLocaleString()}
          </p>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-success">
            <Activity className="size-3.5" />
            <span>{data.kpis.totalVisitors30d.toLocaleString()} unique visitors</span>
          </p>
        </div>

        <div className="border border-obsidian/12 bg-white p-6">
          <div className="flex items-center justify-between text-muted">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
              30-Day Giving
            </span>
            <Heart className="size-4 text-gold-deep" />
          </div>
          <p className="mt-3 font-serif text-4xl font-normal text-obsidian">
            £{data.kpis.totalDonations30d.toLocaleString()}
          </p>
          <p className="mt-1.5 text-xs text-muted">
            Across 4 designated ministry &amp; relief funds
          </p>
        </div>

        <div className="border border-obsidian/12 bg-white p-6">
          <div className="flex items-center justify-between text-muted">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
              Bookstore Sales (30d)
            </span>
            <BookOpen className="size-4 text-gold-deep" />
          </div>
          <p className="mt-3 font-serif text-4xl font-normal text-obsidian">
            £{data.kpis.totalBookSales30d.toLocaleString()}
          </p>
          <p className="mt-1.5 text-xs text-muted">
            {data.kpis.publishedBooks} active editions · {data.recentOrders.length} recent orders
          </p>
        </div>

        <div className="border border-obsidian/12 bg-white p-6">
          <div className="flex items-center justify-between text-muted">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
              Event RSVPs &amp; Inbox
            </span>
            <Users className="size-4 text-gold-deep" />
          </div>
          <p className="mt-3 font-serif text-4xl font-normal text-obsidian">
            {data.kpis.totalRsvps30d}
          </p>
          <p className="mt-1.5 text-xs text-gold-deep">
            {data.kpis.openInquiries} inquiries awaiting review
          </p>
        </div>
      </div>

      {/* Main Analytics Charts */}
      <div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="border border-obsidian/12 bg-white p-6 sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-obsidian/10 pb-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
                Audience Engagement
              </p>
              <h2 className="mt-1 font-serif text-2xl font-normal text-obsidian">
                Daily Traffic &amp; Visitors
              </h2>
            </div>
            <div className="inline-flex border border-obsidian/15">
              {([7, 14, 30] as const).map((days) => (
                <button
                  key={days}
                  type="button"
                  onClick={() => setRange(days)}
                  className={`px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase ${
                    range === days
                      ? "bg-obsidian text-gold-light"
                      : "bg-white text-muted hover:text-obsidian"
                  }`}
                >
                  {days}D
                </button>
              ))}
            </div>
          </div>
          <TrafficAreaChart data={slicedDaily} />
        </div>

        <div className="border border-obsidian/12 bg-white p-6 sm:p-7">
          <div className="mb-5 border-b border-obsidian/10 pb-4">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
              Stewardship &amp; Press
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal text-obsidian">
              14-Day Giving vs. Book Sales
            </h2>
          </div>
          <RevenueBarChart data={data.analytics.daily} />
        </div>
      </div>

      {/* Top Pages + Acquisition + Security Summary */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Top Pages */}
        <div className="border border-obsidian/12 bg-white p-6">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
            Live Page Telemetry
          </p>
          <h2 className="mt-1 font-serif text-2xl font-normal text-obsidian">Top Visited Pages</h2>
          <ul className="mt-5 space-y-3.5">
            {data.analytics.topPages.map((pg) => (
              <li key={pg.route}>
                <div className="flex items-center justify-between text-xs">
                  <span className="truncate font-mono text-obsidian">{pg.route}</span>
                  <span className="font-semibold text-obsidian">{pg.views.toLocaleString()}</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full bg-alabaster">
                  <div
                    className="h-full bg-obsidian"
                    style={{ width: `${(pg.views / maxPageViews) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Sources & Devices */}
        <div className="border border-obsidian/12 bg-white p-6">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
            Acquisition &amp; Devices
          </p>
          <h2 className="mt-1 font-serif text-2xl font-normal text-obsidian">Audience Breakdown</h2>
          <div className="mt-5 space-y-3">
            {data.analytics.sources.map((src) => (
              <div key={src.label}>
                <div className="flex justify-between text-xs">
                  <span className="text-muted">{src.label}</span>
                  <span className="font-semibold text-obsidian">{src.sharePct}%</span>
                </div>
                <div className="mt-1 h-1.5 w-full bg-alabaster">
                  <div className="h-full bg-gold" style={{ width: `${src.sharePct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-obsidian/10 pt-5">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase">
              Device Split
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {data.analytics.devices.map((dev) => (
                <div key={dev.label} className="border border-obsidian/10 bg-alabaster p-3 text-center">
                  <p className="font-serif text-xl font-medium text-obsidian">{dev.sharePct}%</p>
                  <p className="mt-0.5 text-[10px] text-muted">{dev.label.split(" ")[0]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Security & Recent Activity */}
        <div className="flex flex-col justify-between border border-gold/30 bg-obsidian p-6 text-white">
          <div>
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-gold-light uppercase">
                <ShieldCheck className="size-4" />
                <span>Security Posture</span>
              </p>
              <span className="bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 uppercase">
                Hardened
              </span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-normal text-white">Recent Audit Events</h2>
            <ul className="mt-4 divide-y divide-white/10 text-xs">
              {data.recentAuditLogs.slice(0, 4).map((log) => (
                <li key={log.id} className="py-3 first:pt-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-gold-light">{log.action}</span>
                    <span className="text-[10px] text-white/45">{log.ip}</span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-white/75">{log.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/admin/security"
            className="mt-5 inline-flex items-center justify-between border border-gold/40 px-4 py-2.5 text-[10px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
          >
            <span>Open Security Center</span>
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>

      {/* Recent Inquiries Quick Queue */}
      <div className="mt-8 border border-obsidian/12 bg-white p-6">
        <div className="flex items-center justify-between border-b border-obsidian/10 pb-4">
          <div>
            <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
              <Inbox className="size-3.5" />
              <span>Ministry &amp; Youth Care Queue</span>
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal text-obsidian">Recent Inquiries</h2>
          </div>
          <Link
            href="/admin/inquiries"
            className="text-[11px] font-semibold tracking-[0.18em] text-obsidian uppercase hover:text-gold-deep"
          >
            Manage Inbox →
          </Link>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead>
              <tr className="border-b border-obsidian/10 text-[10px] tracking-[0.18em] text-muted uppercase">
                <th className="py-2.5 pr-4">Type</th>
                <th className="py-2.5 pr-4">Sender</th>
                <th className="py-2.5 pr-4">Subject</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 text-right">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-obsidian/8">
              {data.recentInquiries.slice(0, 4).map((inq) => (
                <tr key={inq.id}>
                  <td className="py-3 pr-4">
                    <span className="border border-obsidian/15 bg-alabaster px-2 py-0.5 text-[10px] font-semibold uppercase">
                      {inq.type}
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-medium text-obsidian">{inq.name}</td>
                  <td className="py-3 pr-4 text-muted">
                    {inq.subject}
                    {inq.confidential && (
                      <span className="ml-2 bg-obsidian px-1.5 py-0.5 text-[9px] text-gold-light uppercase">
                        Confidential
                      </span>
                    )}
                  </td>
                  <td className="py-3 pr-4 font-semibold text-gold-deep">{inq.status}</td>
                  <td className="py-3 text-right font-mono text-[11px] text-muted">
                    {inq.createdAt}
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
