"use client";

import {
  Calendar,
  CheckCircle2,
  Clock,
  Coffee,
  Heart,
  MapPin,
  Music,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useStore } from "@/context/StoreContext";
import { organizationInfo } from "@/data/mockData";

const expectations = [
  {
    index: "I",
    title: "Warm, Unhurried Welcome",
    description:
      "Come exactly as you are. Our hospitality hosts greet every guest warmly and help you feel at home.",
    icon: Coffee,
  },
  {
    index: "II",
    title: "Uplifting Worship & Word",
    description:
      "Christ-centred worship followed by hope-filled, practical biblical preaching from Dr. Beulah.",
    icon: Music,
  },
  {
    index: "III",
    title: "Families & Youth Included",
    description:
      "Safe, DBS-checked youth and children's spaces where young hearts grow in faith and friendship.",
    icon: Users,
  },
  {
    index: "IV",
    title: "Personal Prayer & Care",
    description:
      "After every service, our pastoral team is available to pray tenderly with anyone seeking renewal.",
    icon: Heart,
  },
];

export default function ChurchPage() {
  const { showToast } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [visitSubmitted, setVisitSubmitted] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [visitDate, setVisitDate] = useState("Next Sunday (10:00 AM GMT)");
  const [partySize, setPartySize] = useState("1");

  const handlePlanVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim()) return;
    setVisitSubmitted(true);
    showToast("Visit Planned", `We look forward to welcoming you, ${guestName}.`);
  };

  return (
    <>
      <PageHero
        eyebrow="Ministry & Church · Weekly Sanctuary"
        title="Ministry All Christian Church"
        description="A warm, Christ-centred congregation in London where weary hearts find rest, faith comes alive, and every generation belongs."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-stretch border border-obsidian/15 bg-white shadow-editorial lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative min-h-80 bg-obsidian">
            <Image
              src="/images/church-community.jpg"
              alt="Congregation greeting warmly at Ministry All Christian Church"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-8 sm:p-12">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
                Join Us This Sunday
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal text-obsidian">
                Sunday Worship Details
              </h2>

              <dl className="mt-7 divide-y divide-obsidian/10 text-sm">
                <div className="flex items-start gap-3.5 py-4 first:pt-0">
                  <Clock className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.16em] text-obsidian uppercase">
                      Service Time
                    </dt>
                    <dd className="mt-1 text-muted">
                      {organizationInfo.serviceTime} (Hospitality &amp; tea from 9:30 AM)
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 py-4">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.16em] text-obsidian uppercase">
                      Location
                    </dt>
                    <dd className="mt-1 text-muted">
                      {organizationInfo.address} (5 min from London Bridge)
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 py-4">
                  <Calendar className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.16em] text-obsidian uppercase">
                      Midweek Prayer &amp; Study
                    </dt>
                    <dd className="mt-1 text-muted">Wednesdays at 7:00 PM GMT (In-Person &amp; Online)</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setVisitSubmitted(false);
                  setModalOpen(true);
                }}
                className="bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
              >
                Plan Your Visit
              </button>
              <Link
                href="/ministry/teachings"
                className="border border-obsidian/20 px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase hover:border-gold"
              >
                Recent Sermons
              </Link>
            </div>
          </div>
        </div>

        {/* What to Expect */}
        <div className="mt-22">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
            First-Time Guests
          </p>
          <h2 className="gold-rule mt-3 font-serif text-4xl font-normal text-obsidian sm:text-5xl">
            What to Expect on Sunday
          </h2>

          <div className="mt-12 grid border-t border-l border-obsidian/12 sm:grid-cols-2 lg:grid-cols-4">
            {expectations.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border-r border-b border-obsidian/12 bg-white p-7 transition-colors hover:bg-alabaster"
                >
                  <div className="flex items-center justify-between text-gold-deep">
                    <span className="font-serif text-base italic">{item.index}</span>
                    <Icon className="size-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-normal text-obsidian">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Plan Your Visit Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="plan-visit-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close dialog"
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 bg-obsidian/75 backdrop-blur-xs"
          />
          <div className="animate-fade-up relative z-10 w-full max-w-lg border border-gold/30 bg-white p-7 shadow-2xl sm:p-10">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 border border-obsidian/15 p-2 text-muted hover:border-gold"
            >
              <X className="size-4" />
            </button>

            <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
              Ministry All Christian Church
            </p>
            <h2 id="plan-visit-title" className="mt-2 font-serif text-3xl font-medium text-obsidian">
              Plan Your Sunday Visit
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Let our hospitality hosts know you&apos;re coming so we can greet you personally.
            </p>

            {visitSubmitted ? (
              <div className="mt-6 border border-success/30 bg-alabaster p-6 text-center">
                <CheckCircle2 className="mx-auto size-10 text-success" />
                <h3 className="mt-3 font-serif text-2xl font-medium text-obsidian">
                  We Look Forward to Welcoming You
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Simulated confirmation prepared for <strong>{guestEmail}</strong> ({visitDate} ·{" "}
                  {partySize} {Number(partySize) === 1 ? "guest" : "guests"}).
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-6 bg-obsidian px-7 py-3 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handlePlanVisit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="visit-name"
                    className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="visit-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Samuel Okafor"
                    className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="visit-email"
                    className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="visit-email"
                    type="email"
                    required
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="you@example.co.uk"
                    className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="visit-date"
                      className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase"
                    >
                      Preferred Gathering
                    </label>
                    <select
                      id="visit-date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    >
                      <option>Next Sunday (10:00 AM GMT)</option>
                      <option>First Sunday of Next Month</option>
                      <option>Midweek Bible Study (Wed 7 PM)</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="visit-party"
                      className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase"
                    >
                      Guests
                    </label>
                    <select
                      id="visit-party"
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    >
                      <option value="1">Just Me (1)</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3–4 (Family)</option>
                      <option value="5">5+ Group</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-obsidian px-7 py-3 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
                  >
                    Confirm Visit
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
