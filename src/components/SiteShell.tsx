"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { THEME_STORAGE_KEY } from "@/components/ThemePreviewPage";
import { ToastRegion } from "@/components/ToastRegion";

const THEME_ROUTES = new Set([
  "/t1",
  "/t2",
  "/t3",
  "/t4",
  "/t5",
  "/t6",
  "/t7",
  "/t8",
  "/t9",
  "/t10",
  "/t11",
  "/t12",
  "/t13",
  "/t14",
  "/t15",
  "/t16",
]);

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lastTracked = useRef<string>("");
  const isAdmin = pathname.startsWith("/admin");

  // Keep selected preview theme across subpages; visiting "/" resets to default T1
  useEffect(() => {
    if (THEME_ROUTES.has(pathname)) {
      document.documentElement.setAttribute("data-theme", pathname.slice(1));
      return;
    }
    if (pathname === "/") {
      document.documentElement.removeAttribute("data-theme");
      try {
        window.sessionStorage.removeItem(THEME_STORAGE_KEY);
      } catch {
        // Ignore
      }
      return;
    }
    try {
      const saved = window.sessionStorage.getItem(THEME_STORAGE_KEY);
      if (saved) {
        document.documentElement.setAttribute("data-theme", saved);
      }
    } catch {
      // Ignore
    }
  }, [pathname]);

  // Lightweight first-party privacy-safe analytics beacon for public pages
  useEffect(() => {
    if (isAdmin || lastTracked.current === pathname) return;
    lastTracked.current = pathname;
    void fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname }),
    }).catch(() => {});
  }, [pathname, isAdmin]);

  if (isAdmin) {
    return (
      <>
        {children}
        <ToastRegion />
      </>
    );
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-widest focus:text-obsidian focus:uppercase"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer />
      <CartDrawer />
      <ToastRegion />
    </>
  );
}
