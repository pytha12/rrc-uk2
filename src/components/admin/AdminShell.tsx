"use client";

import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Calendar,
  FileEdit,
  Heart,
  Inbox,
  LogOut,
  Menu,
  Shield,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import type { AdminRole } from "@/lib/cms-types";

interface AdminShellProps {
  user: {
    name: string;
    email: string;
    role: AdminRole;
  } | null;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

const navLinks = [
  { label: "Overview & Analytics", href: "/admin", icon: BarChart3 },
  { label: "Page & Site CMS", href: "/admin/cms", icon: FileEdit },
  { label: "Bookstore & Orders", href: "/admin/bookstore", icon: BookOpen },
  { label: "Events & Conferences", href: "/admin/events", icon: Calendar },
  { label: "Donations & Giving", href: "/admin/donations", icon: Heart },
  { label: "Inbox & Safeguarding", href: "/admin/inquiries", icon: Inbox },
  { label: "Security & Audit Log", href: "/admin/security", icon: Shield },
];

export function AdminShell({ user, title, subtitle, actions, children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="flex min-h-dvh bg-alabaster text-ink">
      {/* Desktop Obsidian Sidebar */}
      <aside className="hidden w-70 shrink-0 flex-col justify-between border-r border-gold/20 bg-obsidian text-white lg:flex">
        <div>
          <div className="border-b border-white/10 px-6 py-5">
            <Link href="/admin">
              <BrandLogo variant="dark" compact />
            </Link>
            <p className="mt-3 text-[10px] font-semibold tracking-[0.24em] text-gold-light/70 uppercase">
              Executive CMS &amp; Admin
            </p>
          </div>

          <nav aria-label="Admin navigation" className="space-y-1 p-4">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 text-xs font-medium tracking-[0.06em] transition-colors ${
                    active
                      ? "border-l-2 border-gold bg-white/10 text-gold-light"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="size-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Current User & Sign Out */}
        <div className="border-t border-white/10 p-5">
          {user && (
            <div className="mb-4">
              <span className="inline-block border border-gold/40 bg-gold/10 px-2 py-0.5 text-[9px] font-semibold tracking-[0.2em] text-gold-light uppercase">
                {user.role.replace("_", " ")}
              </span>
              <p className="mt-2 truncate font-serif text-base font-medium text-white">
                {user.name}
              </p>
              <p className="truncate text-[11px] text-white/55">{user.email}</p>
            </div>
          )}
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center justify-center gap-2 border border-white/20 px-4 py-2.5 text-[10px] font-semibold tracking-[0.18em] text-white/85 uppercase transition-colors hover:border-gold hover:text-gold-light"
            >
              <span>View Live Site</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-2 bg-white/8 px-4 py-2.5 text-[10px] font-semibold tracking-[0.18em] text-white/75 uppercase transition-colors hover:bg-red-900/50 hover:text-white"
            >
              <LogOut className="size-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Utility Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-obsidian/10 bg-white/95 px-4 py-4 backdrop-blur-md sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle admin menu"
              className="inline-flex size-10 items-center justify-center border border-obsidian/15 text-obsidian lg:hidden"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
            <div className="min-w-0">
              <h1 className="truncate font-serif text-2xl font-medium text-obsidian sm:text-3xl">
                {title}
              </h1>
              {subtitle && (
                <p className="truncate text-xs text-muted">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {actions}
            <Link
              href="/"
              target="_blank"
              className="hidden items-center gap-1.5 border border-obsidian/15 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase hover:border-gold sm:inline-flex"
            >
              Live Site
              <ArrowUpRight className="size-3.5 text-gold-deep" />
            </Link>
          </div>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="border-b border-gold/25 bg-obsidian p-4 text-white lg:hidden">
            <nav className="grid gap-1 sm:grid-cols-2">
              {navLinks.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium ${
                      active ? "bg-gold text-obsidian" : "text-white/80 hover:bg-white/10"
                    }`}
                  >
                    <Icon className="size-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="mt-3 flex justify-end border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 text-xs text-gold-light"
              >
                <LogOut className="size-3.5" />
                Sign Out
              </button>
            </div>
          </div>
        )}

        <div className="flex-1 p-4 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
