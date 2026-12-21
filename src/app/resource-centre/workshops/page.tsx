"use client";

import { ArrowRight, Calendar, CheckCircle2, MapPin, Users } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { RsvpModal } from "@/components/RsvpModal";
import { useStore } from "@/context/StoreContext";
import { events, workshops, type MinistryEvent } from "@/data/mockData";

export default function WorkshopsPage() {
  const { isRsvped } = useStore();
  const [selectedEvent, setSelectedEvent] = useState<MinistryEvent | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Resource Centre · Empowerment"
        title="Workshops &amp; Seminars"
        description="Interactive sessions equipping young people, women, and families with practical life skills, career readiness, emotional resilience, and hope."
        cta={{ label: "Join Youth Email List", href: "/resource-centre/join" }}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {workshops.map((wk, idx) => {
            const linkedEvent = events.find((e) => e.id === wk.eventId) ?? events[1];
            const registered = isRsvped(linkedEvent.id);

            return (
              <article
                key={wk.id}
                className="grid border border-obsidian/15 bg-white shadow-card lg:grid-cols-[1.25fr_0.75fr]"
              >
                <div className="p-8 sm:p-10">
                  <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
                    <span>0{idx + 1}</span>
                    <span>·</span>
                    <span>{wk.audience}</span>
                  </div>
                  <h2 className="mt-3 font-serif text-3xl font-normal text-obsidian sm:text-4xl">
                    {wk.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{wk.description}</p>

                  <h3 className="mt-6 text-[10px] font-semibold tracking-[0.22em] text-obsidian uppercase">
                    Key Participant Outcomes
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-ink/85">
                    {wk.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between border-t border-obsidian/12 bg-alabaster/70 p-8 lg:border-t-0 lg:border-l">
                  <div className="space-y-3.5 text-sm text-muted">
                    <p className="flex items-start gap-2.5">
                      <Calendar className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                      <span>{wk.schedule}</span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                      <span>{wk.location}</span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <Users className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                      <span>Led by {wk.facilitator}</span>
                    </p>
                  </div>

                  <div className="mt-8 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedEvent(linkedEvent)}
                      className={`inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors ${
                        registered
                          ? "border border-success/40 bg-white text-success"
                          : "bg-obsidian text-gold-light hover:bg-gold hover:text-obsidian"
                      }`}
                    >
                      {registered ? "Seat Reserved · View RSVP" : "Reserve Free Place"}
                      {!registered && <ArrowRight className="size-3.5" />}
                    </button>
                    <p className="text-center text-[11px] text-muted">
                      Complimentary attendance · Hospitality provided
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 border border-gold/35 bg-white p-10 text-center">
          <h3 className="font-serif text-3xl font-normal text-obsidian">
            Host an RRC UK Seminar at Your School or Church
          </h3>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-muted">
            We partner with UK schools, youth groups, and local congregations to deliver tailored
            life-choices workshops.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
          >
            Enquire About Partnerships
          </Link>
        </div>
      </section>

      <RsvpModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </>
  );
}
