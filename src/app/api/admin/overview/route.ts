import { NextResponse, type NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { readCmsDb } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const db = readCmsDb();
  const totalViews30d = db.analytics.daily.reduce((s, d) => s + d.views, 0);
  const totalVisitors30d = db.analytics.daily.reduce((s, d) => s + d.visitors, 0);
  const totalDonations30d = db.analytics.daily.reduce((s, d) => s + d.donationsGbp, 0);
  const totalBookSales30d = db.analytics.daily.reduce((s, d) => s + d.bookSalesGbp, 0);
  const totalRsvps30d = db.analytics.daily.reduce((s, d) => s + d.rsvps, 0);
  const openInquiries = db.inquiries.filter((i) => i.status === "New" || i.status === "In Review").length;

  const topPages = Object.entries(db.analytics.pageViews)
    .map(([route, views]) => ({ route, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 8);

  return NextResponse.json({
    user: auth.session,
    kpis: {
      totalViews30d,
      totalVisitors30d,
      totalDonations30d,
      totalBookSales30d,
      totalRsvps30d,
      openInquiries,
      publishedBooks: db.books.length,
      upcomingEvents: db.events.length,
      liveEventsRecorded: db.analytics.liveEventsRecorded,
    },
    analytics: {
      daily: db.analytics.daily,
      topPages,
      sources: db.analytics.sources,
      devices: db.analytics.devices,
    },
    recentOrders: db.orders,
    recentDonations: db.donations,
    recentInquiries: db.inquiries,
    recentAuditLogs: db.auditLogs.slice(0, 8),
    security: db.security,
  });
}
