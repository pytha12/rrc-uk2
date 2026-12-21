"use client";

import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { useStore } from "@/context/StoreContext";
import { organizationInfo } from "@/data/mockData";

export function Footer() {
  const { addSubscriber } = useStore();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    addSubscriber(email);
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-gold/25 bg-obsidian text-white">
      <div className="mx-auto max-w-7xl px-4 pt-18 pb-12 sm:px-6 lg:px-8">
        {/* Editorial Top Crest Statement */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium tracking-[0.26em] text-gold-light uppercase">
              {organizationInfo.motto}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-white sm:text-4xl">
              Dr. Beulah &amp;{" "}
              <em className="text-gold-light">{organizationInfo.name}</em>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 bg-gold px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-obsidian uppercase transition-colors hover:bg-gold-light"
            >
              Support the Mission
              <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/ministry/speaking-inquiry"
              className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:border-gold hover:text-gold-light"
            >
              Book Dr. Beulah
            </Link>
          </div>
        </div>

        {/* 4 Columns */}
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Identity & Social */}
          <div>
            <Link href="/" className="inline-block">
              <BrandLogo variant="dark" compact />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-white/65">
              Lifting the downtrodden, strengthening the weak, and restoring shattered dreams
              through Christian ministry, youth empowerment, and published wisdom.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["YouTube", "Instagram", "Facebook", "LinkedIn"].map((network) => (
                <a
                  key={network}
                  href="#footer-social"
                  onClick={(e) => e.preventDefault()}
                  aria-label={`${network} (placeholder link)`}
                  className="border border-white/15 px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] text-white/70 uppercase transition-colors hover:border-gold hover:text-gold-light"
                >
                  {network}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Directory */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase">
              Directory
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-white/70">
              {[
                { label: "Dr. Beulah's Biography", href: "/about/dr-beulah" },
                { label: "Vision, Mission & Ethos", href: "/about/mission-values" },
                { label: "Ministry All Christian Church", href: "/ministry/church" },
                { label: "Women's Conferences & Events", href: "/ministry/events" },
                { label: "Photo Gallery & Films", href: "/media" },
                { label: "Youth Resource Centre", href: "/resource-centre/youth-hub" },
                { label: "Online Bookstore", href: "/bookstore" },
                { label: "Volunteer & Partner", href: "/volunteer" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Sanctuary & Centre */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase">
              Sanctuary &amp; Centre
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{organizationInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{organizationInfo.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{organizationInfo.email}</span>
              </li>
            </ul>
            <div className="mt-5 border-t border-white/10 pt-4 text-xs text-white/60">
              <p className="font-medium text-gold-light">Sunday Worship · 10:00 AM GMT</p>
              <p className="mt-1">Centre Hours · {organizationInfo.centreHours}</p>
            </div>
          </div>

          {/* Col 4: Editorial Dispatch */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase">
              Monthly Dispatch
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-white/65">
              Receive letters of encouragement from Dr. Beulah, youth workshop invitations, and
              new book releases.
            </p>
            {submitted ? (
              <div className="mt-5 flex items-start gap-2.5 border border-gold/40 bg-gold/10 p-4 text-xs text-gold-light">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                <span>Thank you for subscribing. A simulated welcome dispatch has been sent.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 border border-gold/60 px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
                >
                  Subscribe
                  <ArrowRight className="size-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Hairline */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/50 md:flex-row">
          <p>
            © {new Date().getFullYear()} Dr. Beulah &amp; {organizationInfo.name}.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/safeguarding" className="hover:text-white">
              Safeguarding
            </Link>
            <Link href="/accessibility" className="hover:text-white">
              Accessibility
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/admin" className="text-gold-light/80 hover:text-gold-light">
              Admin Portal
            </Link>
          </div>
          <p className="border border-white/15 px-3 py-1 text-[10px] tracking-[0.12em] text-white/65 uppercase">
            Demo / Test Build — Payments and form submissions are simulated.
          </p>
        </div>
      </div>
    </footer>
  );
}
