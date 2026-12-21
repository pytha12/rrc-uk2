import type { Book, MinistryEvent } from "@/data/mockData";

export type AdminRole = "SUPER_ADMIN" | "EDITOR" | "VIEWER";

export interface AdminUserPublic {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  title: string;
  active: boolean;
  lastLoginAt: string | null;
}

export interface AdminUserRecord extends AdminUserPublic {
  passwordHash: string;
}

export interface CmsSiteContent {
  announcement: {
    enabled: boolean;
    primaryText: string;
    secondaryText: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    enableBackgroundVideo: boolean;
  };
  manifesto: {
    eyebrow: string;
    quote: string;
    attribution: string;
  };
  organization: {
    motto: string;
    vision: string;
    mission: string;
    address: string;
    phone: string;
    email: string;
    counsellingEmail: string;
    serviceTime: string;
    centreHours: string;
    freeShippingThreshold: number;
  };
  drBeulahBio: {
    quote: string;
    introParagraph: string;
    ministryParagraph: string;
    rrcParagraph: string;
  };
  updatedAt: string;
  updatedBy: string;
}

export interface CmsRevision {
  id: string;
  savedAt: string;
  savedBy: string;
  note: string;
  snapshot: CmsSiteContent;
}

export interface AdminOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  itemsSummary: string;
  totalGbp: number;
  status: "Processing" | "Dispatched" | "Completed" | "Refunded";
  date: string;
}

export interface AdminDonation {
  id: string;
  donorName: string;
  donorEmail: string;
  amountGbp: number;
  frequency: "one-time" | "monthly";
  fund: string;
  giftAid: boolean;
  date: string;
}

export interface AdminInquiry {
  id: string;
  type: "Speaking" | "Counselling" | "Volunteer" | "Youth Sign-Up" | "General";
  name: string;
  email: string;
  subject: string;
  summary: string;
  confidential?: boolean;
  status: "New" | "In Review" | "Responded" | "Archived";
  createdAt: string;
}

export interface DailyAnalyticsPoint {
  date: string;
  label: string;
  views: number;
  visitors: number;
  donationsGbp: number;
  bookSalesGbp: number;
  rsvps: number;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorEmail: string;
  actorRole: AdminRole | "ANONYMOUS";
  action: string;
  resource: string;
  severity: "info" | "warning" | "critical";
  ip: string;
  detail: string;
}

export interface SecurityConfig {
  sessionVersion: number;
  sessionTtlHours: number;
  rateLimitMaxAttempts: number;
  enforceCsrfOrigin: boolean;
  lastKeyRotation: string;
}

export interface CmsDatabase {
  cms: CmsSiteContent;
  revisions: CmsRevision[];
  books: Book[];
  events: MinistryEvent[];
  orders: AdminOrder[];
  donations: AdminDonation[];
  inquiries: AdminInquiry[];
  analytics: {
    daily: DailyAnalyticsPoint[];
    pageViews: Record<string, number>;
    sources: { label: string; sharePct: number }[];
    devices: { label: string; sharePct: number }[];
    liveEventsRecorded: number;
  };
  users: AdminUserRecord[];
  auditLogs: AuditLogEntry[];
  security: SecurityConfig;
}
