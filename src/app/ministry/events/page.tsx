"use client";

import { ArrowRight, Calendar, CheckCircle2, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { RsvpModal } from "@/components/RsvpModal";
import { useCms } from "@/context/CmsContext";
import { useStore } from "@/context/StoreContext";
import type { MinistryEvent } from "@/data/mockData";

const tabs = [
  "All",
  "Women's Conferences",
  "Speaking Engagements",
  "Community Outreach",
] as const;

type TabFilter = (typeof tabs)[number];

export default function EventsPage() {
  const { events } = useCms();
  const { isRsvped, rsvps } = useStore();
  const [activeTab, setActiveTab] = useState<TabFilter>("All");
  const [selectedEvent, setSelectedEvent] = useState<MinistryEvent | null>(null);

  const filteredEvents =
    activeTab === "All" ? events : events.filter((e) => e.category === activeTab);

  return (
    <>
      <PageHero
        eyebrow="Ministry & Church · Gatherings"
        title="Conferences, Worship &amp; Outreach"
        description="Reserve your place at Dr. Beulah's annual Women's Conferences, Sunday gatherings, speaking engagements, and RRC UK community workshops."
        cta={{ label: "Book Dr. Beulah to Speak", href: "/ministry/speaking-inquiry" }}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {rsvps.length > 0 && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border border-success/30 bg-white px-6 py-4 text-sm">
            <div className="flex items-center gap-2.5 text-obsidian">
              <CheckCircle2 className="size-4 shrink-0 text-success" />
              <span>
                You have <strong>{rsvps.length}</strong> saved{" "}
                {rsvps.length === 1 ? "event reservation" : "event reservations"} in this browser.
              </span>
            </div>
            <span className="text-xs text-muted">Latest: {rsvps[0].eventTitle}</span>
          </div>
        )}

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter events by category"
          className="flex flex-wrap gap-2 border-b border-obsidian/15 pb-6"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                  active
                    ? "bg-obsidian text-gold-light"
                    : "border border-obsidian/15 bg-white text-muted hover:border-gold hover:text-obsidian"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Editorial Events Grid */}
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {filteredEvents.map((evt) => {
            const registered = isRsvped(evt.id);
            return (
              <article
                key={evt.id}
                className="flex flex-col overflow-hidden border border-obsidian/12 bg-white transition-shadow duration-300 hover:shadow-editorial"
              >
                <div className="relative h-60 w-full bg-obsidian">
                  <Image
                    src={evt.image}
                    alt={evt.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/20"
                  />
                  <span className="absolute top-4 left-4 bg-obsidian/90 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-gold-light uppercase">
                    {evt.category}
                  </span>
                  {registered && (
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 bg-success px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-white uppercase">
                      <CheckCircle2 className="size-3.5" />
                      Registered
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <h2 className="font-serif text-3xl font-normal text-obsidian">{evt.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{evt.description}</p>

                  <ul className="mt-5 space-y-2 border-y border-obsidian/10 py-4 text-xs text-ink/85">
                    {evt.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span className="mt-1.5 size-1 shrink-0 bg-gold" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 space-y-1.5 text-xs text-muted">
                    <p className="flex items-center gap-2">
                      <Calendar className="size-3.5 shrink-0 text-gold-deep" />
                      <span>{evt.date}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="size-3.5 shrink-0 text-gold-deep" />
                      <span>
                        {evt.time} · {evt.format}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="size-3.5 shrink-0 text-gold-deep" />
                      <span>{evt.location}</span>
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-4">
                    <span className="text-[11px] tracking-[0.12em] text-muted uppercase">
                      {evt.spotsRemaining} seats remaining
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedEvent(evt)}
                      className={`inline-flex items-center gap-2 px-6 py-3 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                        registered
                          ? "border border-success/40 bg-alabaster text-success"
                          : "bg-obsidian text-gold-light hover:bg-gold hover:text-obsidian"
                      }`}
                    >
                      {registered ? "View RSVP" : "Reserve Free Seat"}
                      {!registered && <ArrowRight className="size-3.5" />}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <RsvpModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </>
  );
}
