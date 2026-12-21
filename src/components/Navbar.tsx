"use client";

import { ArrowUpRight, ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { useCms } from "@/context/CmsContext";
import { useStore } from "@/context/StoreContext";

interface DropdownItem {
  label: string;
  href: string;
  description: string;
}

interface NavGroup {
  label: string;
  href?: string;
  alignRight?: boolean;
  children?: DropdownItem[];
}

const navItems: NavGroup[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    children: [
      {
        label: "Dr. Beulah's Biography",
        href: "/about/dr-beulah",
        description: "Ordained minister, speaker, conference host & author",
      },
      {
        label: "Our Story & Introduction",
        href: "/about/rrc-uk",
        description: "How The Remnant Resource Centre UK serves communities",
      },
      {
        label: "Vision, Mission & Ethos",
        href: "/about/mission-values",
        description: "Our six core values, beliefs, and Christ-centred ethos",
      },
    ],
  },
  {
    label: "Ministry & Church",
    children: [
      {
        label: "Ministry All Christian Church",
        href: "/ministry/church",
        description: "Sundays at 10:00 AM GMT · Plan your visit",
      },
      {
        label: "Women's Conferences & Events",
        href: "/ministry/events",
        description: "Annual conferences, speaking engagements & outreach",
      },
      {
        label: "Teachings & Sermons",
        href: "/ministry/teachings",
        description: "Messages of restoration, courage, and faith in action",
      },
      {
        label: "Photo Gallery & Videos",
        href: "/media",
        description: "Documentary reels, conference highlights & photo archive",
      },
      {
        label: "Book Dr. Beulah",
        href: "/ministry/speaking-inquiry",
        description: "Speaking invitations for churches & conferences",
      },
    ],
  },
  {
    label: "Resource Centre",
    children: [
      {
        label: "Youth Hub & Information",
        href: "/resource-centre/youth-hub",
        description: "Curated guides on careers, well-being & life choices",
      },
      {
        label: "Guidance & Counselling",
        href: "/resource-centre/counselling",
        description: "Confidential, holistic emotional and spiritual care",
      },
      {
        label: "Workshops & Seminars",
        href: "/resource-centre/workshops",
        description: "Practical empowerment sessions for youth & families",
      },
      {
        label: "Youth Email & Community Sign-Up",
        href: "/resource-centre/join",
        description: "Join for workshop invites & RRC UK updates",
      },
    ],
  },
  { label: "Bookstore", href: "/bookstore" },
  {
    label: "Get Involved",
    alignRight: true,
    children: [
      {
        label: "Donate & Support",
        href: "/donate",
        description: "Fund youth mentorship, relief projects & outreach",
      },
      {
        label: "Volunteer & Partner",
        href: "/volunteer",
        description: "Serve alongside RRC UK or partner as a local church",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { cms } = useCms();
  const { cartCount, setIsCartOpen } = useStore();
  const [openDropdown, setOpenDropdown] = useState<{ path: string; label: string } | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const activeDropdown = openDropdown?.path === pathname ? openDropdown.label : null;
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpenPath(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isGroupActive = (item: NavGroup) => {
    if (item.href) return pathname === item.href;
    return item.children?.some((child) => pathname.startsWith(child.href)) ?? false;
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 border-b border-obsidian/10 bg-alabaster/95 backdrop-blur-xl"
    >
      {/* Top Announcement Ribbon (CMS Controlled) */}
      {cms.announcement.enabled && (
        <div className="border-b border-gold/20 bg-obsidian px-4 py-1.5 text-center">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 text-[10px] tracking-[0.2em] text-white/75 uppercase sm:text-[11px]">
            <span className="truncate font-medium text-gold-light">
              {cms.announcement.primaryText}
            </span>
            <span className="hidden text-gold/40 md:inline">·</span>
            <span className="hidden whitespace-nowrap md:inline">
              {cms.announcement.secondaryText}
            </span>
          </div>
        </div>
      )}

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Bespoke Sanctuary Crest Logo */}
        <Link href="/" className="shrink-0 py-1 focus-visible:outline-gold">
          <BrandLogo variant="light" />
        </Link>

        {/* Desktop Editorial Navigation — Single-line guaranteed (whitespace-nowrap) */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-0.5 xl:flex 2xl:gap-1.5"
        >
          {navItems.map((item) => {
            const active = isGroupActive(item);
            if (item.href) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative shrink-0 whitespace-nowrap px-2.5 py-2 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors 2xl:px-3.5 2xl:text-[12px] ${
                    active ? "text-obsidian" : "text-muted hover:text-obsidian"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute right-2.5 bottom-0 left-2.5 h-[1.5px] bg-gold 2xl:right-3.5 2xl:left-3.5" />
                  )}
                </Link>
              );
            }

            const isOpen = activeDropdown === item.label;
            return (
              <div
                key={item.label}
                className="relative shrink-0"
                onMouseEnter={() => setOpenDropdown({ path: pathname, label: item.label })}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() =>
                    setOpenDropdown(isOpen ? null : { path: pathname, label: item.label })
                  }
                  className={`relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors 2xl:px-3.5 2xl:text-[12px] ${
                    active || isOpen ? "text-obsidian" : "text-muted hover:text-obsidian"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-3 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-gold" : "text-muted/70"
                    }`}
                  />
                  {active && (
                    <span className="absolute right-2.5 bottom-0 left-2.5 h-[1.5px] bg-gold 2xl:right-3.5 2xl:left-3.5" />
                  )}
                </button>

                {isOpen && item.children && (
                  <div
                    role="menu"
                    aria-label={`${item.label} submenu`}
                    className={`animate-fade-up absolute top-full z-50 w-80 pt-3 ${
                      item.alignRight ? "right-0" : "left-0"
                    }`}
                  >
                    <div className="border border-obsidian/12 bg-white p-2 shadow-editorial">
                      <div className="border-b border-obsidian/8 px-3.5 py-2">
                        <span className="text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
                          {item.label}
                        </span>
                      </div>
                      <div className="divide-y divide-obsidian/6">
                        {item.children.map((child) => {
                          const childActive = pathname === child.href;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              role="menuitem"
                              className={`group/item flex items-start justify-between gap-3 px-3.5 py-3 transition-colors ${
                                childActive ? "bg-alabaster" : "hover:bg-alabaster/70"
                              }`}
                            >
                              <div>
                                <span className="block font-serif text-[1.05rem] font-semibold text-obsidian transition-colors group-hover/item:text-gold-deep">
                                  {child.label}
                                </span>
                                <span className="mt-0.5 block text-[11px] leading-snug text-muted">
                                  {child.description}
                                </span>
                              </div>
                              <ArrowUpRight
                                aria-hidden="true"
                                className="mt-1 size-3.5 shrink-0 text-gold/0 transition-all group-hover/item:text-gold"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative inline-flex h-10 min-w-10 items-center justify-center gap-1.5 whitespace-nowrap border border-obsidian/15 bg-white px-2.5 text-obsidian transition-colors hover:border-gold hover:text-gold-deep sm:px-3.5"
          >
            <ShoppingBag className="size-4 shrink-0" aria-hidden="true" />
            <span className="hidden text-[11px] font-semibold tracking-[0.14em] uppercase sm:inline">
              Bag
            </span>
            {cartCount > 0 && (
              <span className="flex min-w-5 items-center justify-center bg-obsidian px-1.5 py-0.5 text-[10px] font-semibold text-gold-light">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            href="/donate"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap bg-obsidian px-3.5 text-[11px] font-semibold tracking-[0.16em] text-gold-light uppercase transition-all hover:bg-obsidian-soft hover:text-white sm:px-5"
          >
            <span>Donate</span>
            <ArrowUpRight className="hidden size-3.5 sm:inline" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpenPath(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-10 shrink-0 items-center justify-center border border-obsidian/15 bg-white text-obsidian hover:border-gold xl:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Scrollable Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-6.5rem)] overflow-y-auto border-t border-obsidian/10 bg-white px-5 pt-4 pb-8 shadow-editorial xl:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-2xl divide-y divide-obsidian/8"
          >
            {navItems.map((item) => {
              if (item.href) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`block py-3.5 font-serif text-xl font-medium ${
                      pathname === item.href ? "text-gold-deep" : "text-obsidian"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }
              const expanded = mobileExpanded === item.label;
              return (
                <div key={item.label} className="py-1.5">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileExpanded(expanded ? null : item.label)}
                    className="flex min-h-11 w-full items-center justify-between py-2 text-left font-serif text-xl font-medium text-obsidian"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`size-4 text-gold transition-transform ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expanded && item.children && (
                    <div className="mt-1 mb-3 space-y-1 border-l border-gold/50 pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block py-2 text-sm ${
                            pathname === child.href
                              ? "font-semibold text-obsidian"
                              : "text-muted hover:text-obsidian"
                          }`}
                        >
                          <span className="block">{child.label}</span>
                          <span className="block text-[11px] font-normal text-muted/80">
                            {child.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Mobile Drawer Quick Actions */}
          <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-3 border-t border-obsidian/10 pt-5">
            <Link
              href="/resource-centre/youth-hub"
              className="flex items-center justify-center border border-obsidian/20 bg-alabaster px-4 py-3 text-[11px] font-semibold tracking-[0.16em] text-obsidian uppercase"
            >
              Youth Hub
            </Link>
            <Link
              href="/donate"
              className="flex items-center justify-center bg-obsidian px-4 py-3 text-[11px] font-semibold tracking-[0.16em] text-gold-light uppercase"
            >
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
