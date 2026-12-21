import "server-only";

import fs from "fs";
import path from "path";
import { books as seedBooks, events as seedEvents, organizationInfo } from "@/data/mockData";
import { hashPassword } from "@/lib/admin-auth";
import type {
  AdminRole,
  AuditLogEntry,
  CmsDatabase,
  CmsSiteContent,
  DailyAnalyticsPoint,
} from "@/lib/cms-types";

const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "rrc-cms-db.json");

let memoryFallback: CmsDatabase | null = null;

function generate30DayAnalytics(): DailyAnalyticsPoint[] {
  const points: DailyAnalyticsPoint[] = [];
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dayOfWeek = d.getDay();
    const isSunday = dayOfWeek === 0;
    const wave = Math.sin((30 - i) * 0.45) * 38;
    const trend = (30 - i) * 5.2;
    const sundayBoost = isSunday ? 145 : 0;

    const views = Math.round(240 + trend + wave + sundayBoost);
    const visitors = Math.round(views * 0.64);
    const donationsGbp = Math.round((isSunday ? 320 : 95) + ((i * 37) % 140));
    const bookSalesGbp = Math.round(58 + ((i * 29) % 110));
    const rsvps = (isSunday ? 9 : 3) + (i % 5);

    points.push({
      date: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
      views,
      visitors,
      donationsGbp,
      bookSalesGbp,
      rsvps,
    });
  }
  return points;
}

function createInitialCmsContent(): CmsSiteContent {
  return {
    announcement: {
      enabled: true,
      primaryText: "Transforming Lives Through Action",
      secondaryText: "Ministry All Christian Church · Sundays 10:00 AM GMT · London",
    },
    hero: {
      eyebrow: "Transforming Lives Through Action",
      headlinePrefix: "Restoring",
      headlineAccent: "Broken Dreams.",
      headlineSuffix: "Strengthening Every Generation.",
      subheadline:
        "The unified digital house of Dr. Beulah — ordained minister, conference speaker, teacher, and author — and The Remnant Resource Centre UK. Lifting the downtrodden, strengthening the weak, and guiding young lives toward enduring purpose.",
      primaryCtaLabel: "Explore Resource Centre",
      secondaryCtaLabel: "Visit Bookstore",
      enableBackgroundVideo: true,
    },
    manifesto: {
      eyebrow: "Our Guiding Conviction",
      quote:
        "To raise an upright generation empowered to make life-affirming choices, transcending borders and barriers while fostering unity across all backgrounds.",
      attribution: "The Remnant Resource Centre UK",
    },
    organization: {
      motto: organizationInfo.motto,
      vision: organizationInfo.vision,
      mission: organizationInfo.mission,
      address: organizationInfo.address,
      phone: organizationInfo.phone,
      email: organizationInfo.email,
      counsellingEmail: organizationInfo.counsellingEmail,
      serviceTime: organizationInfo.serviceTime,
      centreHours: organizationInfo.centreHours,
      freeShippingThreshold: organizationInfo.freeShippingThreshold,
    },
    drBeulahBio: {
      quote:
        "No heart is too broken for grace to mend, and no dream is too shattered for purpose to begin again. Faith becomes unforgettable when love puts on work clothes.",
      introParagraph:
        "Dr. Beulah is a respected ordained minister, preacher, teacher, conference host, and author serving communities across the United Kingdom and internationally. At the centre of her calling lies an unwavering pastoral conviction: to lift the downtrodden, strengthen the weak, and walk tenderly with individuals whose dreams have been shattered or whose hearts carry quiet wounds.",
      ministryParagraph:
        "Whether preaching on Sunday mornings at Ministry All Christian Church, hosting annual Women's Conferences in London, or mentoring a young adult at a pivotal crossroads, Dr. Beulah unites deep biblical authority with practical, everyday empathy.",
      rrcParagraph:
        "Believing that heartfelt faith must express itself in tangible care, she founded The Remnant Resource Centre UK (RRC UK)—a welcoming Christian NGO providing youth guidance, confidential counselling, life-choices workshops, and collaborative community outreach.",
    },
    updatedAt: new Date().toISOString(),
    updatedBy: "dr.beulah@rrc-uk.org",
  };
}

function createSeedDatabase(): CmsDatabase {
  const initialCms = createInitialCmsContent();
  const adminEmail = process.env.ADMIN_EMAIL || "dr.beulah@rrc-uk.org";
  const adminPassword = process.env.ADMIN_PASSWORD || "RemnantAdmin2026!";

  return {
    cms: initialCms,
    revisions: [
      {
        id: "rev-initial-1",
        savedAt: new Date(Date.now() - 86400 * 1000 * 2).toISOString(),
        savedBy: adminEmail,
        note: "Initial flagship launch content published",
        snapshot: initialCms,
      },
    ],
    books: seedBooks,
    events: seedEvents,
    orders: [
      {
        id: "RRC-2026-84192",
        customerName: "Hannah Mensah",
        customerEmail: "h.mensah@example.co.uk",
        itemsSummary: "From Brokenness to Purpose (Paperback) × 2",
        totalGbp: 29.98,
        status: "Dispatched",
        date: "19 Dec 2026",
      },
      {
        id: "RRC-2026-84158",
        customerName: "David Olatunji",
        customerEmail: "d.olatunji@example.co.uk",
        itemsSummary: "Choices That Shape a Generation (eBook) × 1, Transforming Lives Through Action × 1",
        totalGbp: 28.98,
        status: "Completed",
        date: "17 Dec 2026",
      },
      {
        id: "RRC-2026-84110",
        customerName: "Esther Clarke",
        customerEmail: "esther.clarke@example.co.uk",
        itemsSummary: "Women Who Stand: Conference Workbook × 4",
        totalGbp: 75.96,
        status: "Processing",
        date: "20 Dec 2026",
      },
      {
        id: "RRC-2026-84074",
        customerName: "Samuel Boateng",
        customerEmail: "s.boateng@example.co.uk",
        itemsSummary: "Strengthening the Weak: Devotional × 1",
        totalGbp: 12.99,
        status: "Completed",
        date: "14 Dec 2026",
      },
    ],
    donations: [
      {
        id: "RRC-DON-904821",
        donorName: "Grace & Peter Adeyemi",
        donorEmail: "adeyemi.family@example.co.uk",
        amountGbp: 250,
        frequency: "monthly",
        fund: "Youth Resource Centre",
        giftAid: true,
        date: "20 Dec 2026",
      },
      {
        id: "RRC-DON-904799",
        donorName: "Miriam Johnson",
        donorEmail: "m.johnson@example.co.uk",
        amountGbp: 100,
        frequency: "one-time",
        fund: "Women's Conferences",
        giftAid: true,
        date: "18 Dec 2026",
      },
      {
        id: "RRC-DON-904762",
        donorName: "New Covenant Fellowship UK",
        donorEmail: "treasurer@ncf-uk.example.org",
        amountGbp: 500,
        frequency: "one-time",
        fund: "Community Relief",
        giftAid: false,
        date: "15 Dec 2026",
      },
      {
        id: "RRC-DON-904715",
        donorName: "Naomi Wright",
        donorEmail: "naomi.w@example.co.uk",
        amountGbp: 50,
        frequency: "monthly",
        fund: "Where Most Needed",
        giftAid: true,
        date: "12 Dec 2026",
      },
    ],
    inquiries: [
      {
        id: "INQ-401",
        type: "Speaking",
        name: "Rev. Jonathan Osei",
        email: "office@gracefellowship.example.org.uk",
        subject: "Autumn Women & Leadership Conference — Manchester",
        summary: "Inviting Dr. Beulah as keynote speaker for 450 delegates on 16 October 2027.",
        status: "New",
        createdAt: "20 Dec 2026 · 14:22",
      },
      {
        id: "INQ-402",
        type: "Counselling",
        name: "Maya T. (Age 19)",
        email: "maya.t@example.co.uk",
        subject: "Confidential Guidance Session Request",
        summary: "Requested in-person emotional well-being & university transition session.",
        confidential: true,
        status: "In Review",
        createdAt: "19 Dec 2026 · 18:05",
      },
      {
        id: "INQ-403",
        type: "Volunteer",
        name: "Daniel K. Mensah",
        email: "daniel.m@example.co.uk",
        subject: "Youth Mentor Application (Careers & Apprenticeships)",
        summary: "Senior engineer in London offering 6 hours/month to mentor 16–25 youth.",
        status: "New",
        createdAt: "18 Dec 2026 · 10:15",
      },
      {
        id: "INQ-404",
        type: "Youth Sign-Up",
        name: "Chloe Patel",
        email: "chloe.patel@example.co.uk",
        subject: "Youth Hub & Life Choices Workshop Registration",
        summary: "Signed up for April Youth Life Choices Workshop & Career Guides.",
        status: "Responded",
        createdAt: "17 Dec 2026 · 09:40",
      },
    ],
    analytics: {
      daily: generate30DayAnalytics(),
      pageViews: {
        "/": 4820,
        "/bookstore": 2190,
        "/resource-centre/youth-hub": 1845,
        "/ministry/events": 1620,
        "/donate": 1240,
        "/media": 1135,
        "/about/dr-beulah": 980,
        "/ministry/church": 865,
        "/ministry/speaking-inquiry": 540,
        "/resource-centre/counselling": 495,
      },
      sources: [
        { label: "Organic Search (Google UK)", sharePct: 44 },
        { label: "Direct & Church QR Codes", sharePct: 28 },
        { label: "Instagram & YouTube", sharePct: 19 },
        { label: "Partner Church Referrals", sharePct: 9 },
      ],
      devices: [
        { label: "Mobile (iOS & Android)", sharePct: 62 },
        { label: "Desktop", sharePct: 31 },
        { label: "Tablet", sharePct: 7 },
      ],
      liveEventsRecorded: 0,
    },
    users: [
      {
        id: "usr-super-1",
        name: "Dr. Beulah",
        email: adminEmail,
        role: "SUPER_ADMIN",
        title: "Founder & Senior Minister",
        active: true,
        lastLoginAt: new Date(Date.now() - 3600 * 1000 * 4).toISOString(),
        passwordHash: hashPassword(adminPassword),
      },
      {
        id: "usr-editor-2",
        name: "Sarah Thompson",
        email: "editor@rrc-uk.org",
        role: "EDITOR",
        title: "Ministry & Communications Editor",
        active: true,
        lastLoginAt: new Date(Date.now() - 86400 * 1000).toISOString(),
        passwordHash: hashPassword("EditorAccess2026!"),
      },
      {
        id: "usr-viewer-3",
        name: "Elder Thomas Adewale",
        email: "trustee@rrc-uk.org",
        role: "VIEWER",
        title: "Trustee & Governance Reviewer",
        active: true,
        lastLoginAt: new Date(Date.now() - 86400 * 1000 * 3).toISOString(),
        passwordHash: hashPassword("TrusteeView2026!"),
      },
    ],
    auditLogs: [
      {
        id: "aud-1",
        timestamp: new Date(Date.now() - 3600 * 1000 * 6).toISOString(),
        actorEmail: adminEmail,
        actorRole: "SUPER_ADMIN",
        action: "CMS_PUBLISHED",
        resource: "Home Page & Announcement Banner",
        severity: "info",
        ip: "127.0.0.1",
        detail: "Published editorial update rev-initial-1",
      },
      {
        id: "aud-2",
        timestamp: new Date(Date.now() - 3600 * 1000 * 14).toISOString(),
        actorEmail: "unknown@scanner.invalid",
        actorRole: "ANONYMOUS",
        action: "LOGIN_RATE_LIMITED",
        resource: "/api/admin/auth/login",
        severity: "warning",
        ip: "198.51.100.42",
        detail: "Blocked 5 consecutive invalid login attempts (15m cooldown applied)",
      },
      {
        id: "aud-3",
        timestamp: new Date(Date.now() - 86400 * 1000).toISOString(),
        actorEmail: "editor@rrc-uk.org",
        actorRole: "EDITOR",
        action: "BOOK_UPDATED",
        resource: "From Brokenness to Purpose",
        severity: "info",
        ip: "127.0.0.1",
        detail: "Updated synopsis and bestseller badge",
      },
    ],
    security: {
      sessionVersion: 1,
      sessionTtlHours: 8,
      rateLimitMaxAttempts: 5,
      enforceCsrfOrigin: true,
      lastKeyRotation: new Date(Date.now() - 86400 * 1000 * 7).toISOString(),
    },
  };
}

export function readCmsDb(): CmsDatabase {
  if (memoryFallback) return memoryFallback;

  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf8");
      const parsed = JSON.parse(raw) as CmsDatabase;
      memoryFallback = parsed;
      return parsed;
    }
  } catch {
    // Fall through to seed
  }

  const seeded = createSeedDatabase();
  writeCmsDb(seeded);
  return seeded;
}

export function writeCmsDb(db: CmsDatabase): void {
  memoryFallback = db;
  try {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");
  } catch {
    // Gracefully keep in-memory cache on read-only serverless filesystems
  }
}

export function appendAuditLog(
  db: CmsDatabase,
  entry: Omit<AuditLogEntry, "id" | "timestamp">,
): void {
  const log: AuditLogEntry = {
    id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    ...entry,
  };
  db.auditLogs = [log, ...db.auditLogs].slice(0, 120);
}

export function findUserByEmail(db: CmsDatabase, email: string) {
  const normalized = email.trim().toLowerCase();
  return db.users.find((u) => u.email.toLowerCase() === normalized) ?? null;
}

export function canEditCms(role: AdminRole): boolean {
  return role === "SUPER_ADMIN" || role === "EDITOR";
}
