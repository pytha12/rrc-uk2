"use client";

import { Calendar, CheckCircle2, Globe, Mic, Users } from "lucide-react";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useStore } from "@/context/StoreContext";

export default function SpeakingInquiryPage() {
  const { showToast } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    organisation: "",
    email: "",
    phone: "",
    eventType: "Women's Conference",
    eventDate: "",
    location: "",
    audienceSize: "100 – 300",
    details: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.organisation.trim() || !form.email.includes("@")) {
      setError("Please complete your name, organisation, and a valid email address.");
      return;
    }
    if (!form.eventDate.trim() || !form.details.trim()) {
      setError("Please provide your proposed event date and a brief overview of your gathering.");
      return;
    }
    setError("");
    setSubmitted(true);
    showToast(
      "Speaking Inquiry Sent",
      "Thank you! Dr. Beulah's ministry office will review your invitation.",
    );
  };

  return (
    <>
      <PageHero
        eyebrow="Ministry & Church · Invitations"
        title="Book Dr. Beulah to Speak"
        description="Invite Dr. Beulah to preach, teach, or keynote at your church, women's conference, youth summit, or leadership forum across the UK and internationally."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="space-y-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
                Ministry Focus Areas
              </p>
              <h2 className="gold-rule mt-3 font-serif text-4xl font-normal text-obsidian">
                Signature Themes
              </h2>
            </div>

            <div className="divide-y divide-obsidian/12 border-y border-obsidian/12">
              {[
                {
                  title: "Restoration & Healing Broken Hearts",
                  desc: "Biblical encouragement for congregations and communities navigating grief, transition, or shattered dreams.",
                  icon: Mic,
                },
                {
                  title: "Women's Conferences & Leadership",
                  desc: "Empowering women to walk in spiritual authority, emotional wholeness, and resilient purpose.",
                  icon: Users,
                },
                {
                  title: "Youth Empowerment & Life Choices",
                  desc: "Engaging talks for young people, universities, and youth leaders on identity, integrity, and calling.",
                  icon: Globe,
                },
                {
                  title: "Faith in Action & Community Impact",
                  desc: "Equipping churches and charities to unite Gospel conviction with practical community care.",
                  icon: Calendar,
                },
              ].map((topic) => {
                const Icon = topic.icon;
                return (
                  <div key={topic.title} className="flex items-start gap-4 py-5">
                    <Icon className="mt-1 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <h3 className="font-serif text-xl font-medium text-obsidian">
                        {topic.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{topic.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border border-obsidian/15 bg-white p-8 shadow-editorial sm:p-12">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto size-11 text-success" />
                <h2 className="mt-4 font-serif text-4xl font-normal text-obsidian">
                  Invitation Received
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                  Thank you, <strong>{form.name}</strong>. Your simulated speaking invitation for{" "}
                  <strong>{form.organisation}</strong> ({form.eventType}) has been logged. Our
                  ministry coordinator typically responds within 5 working days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      organisation: "",
                      email: "",
                      phone: "",
                      eventType: "Women's Conference",
                      eventDate: "",
                      location: "",
                      audienceSize: "100 – 300",
                      details: "",
                    });
                  }}
                  className="mt-7 bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-obsidian-soft"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
                    Ministry Diary
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-normal text-obsidian">
                    Speaking Invitation Form
                  </h2>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                  >
                    {error}
                  </p>
                )}

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="spk-name"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Contact Name *
                    </label>
                    <input
                      id="spk-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Pastor / Coordinator Name"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="spk-org"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Church / Organisation *
                    </label>
                    <input
                      id="spk-org"
                      type="text"
                      required
                      value={form.organisation}
                      onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                      placeholder="e.g. Grace Community Church"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="spk-email"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Email Address *
                    </label>
                    <input
                      id="spk-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="events@church.org.uk"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="spk-phone"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Telephone
                    </label>
                    <input
                      id="spk-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+44 7700 900000"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="spk-type"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Event Type
                    </label>
                    <select
                      id="spk-type"
                      value={form.eventType}
                      onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    >
                      <option>Women&apos;s Conference</option>
                      <option>Sunday Guest Preaching</option>
                      <option>Youth Summit / University Event</option>
                      <option>Leadership &amp; Ministry Seminar</option>
                      <option>Book Launch / Media Interview</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="spk-date"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Proposed Date *
                    </label>
                    <input
                      id="spk-date"
                      type="date"
                      required
                      value={form.eventDate}
                      onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="spk-loc"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      City / Venue
                    </label>
                    <input
                      id="spk-loc"
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g. Manchester / Online"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="spk-size"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Expected Audience
                    </label>
                    <select
                      id="spk-size"
                      value={form.audienceSize}
                      onChange={(e) => setForm({ ...form, audienceSize: e.target.value })}
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    >
                      <option>Under 100</option>
                      <option>100 – 300</option>
                      <option>300 – 750</option>
                      <option>750+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="spk-details"
                    className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                  >
                    Event Theme &amp; Details *
                  </label>
                  <textarea
                    id="spk-details"
                    rows={4}
                    required
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    placeholder="Share your theme, audience, and how Dr. Beulah can best serve your gathering..."
                    className="mt-2 w-full border border-obsidian/20 bg-alabaster/40 p-3.5 text-sm focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-obsidian px-6 py-4 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
                >
                  Submit Speaking Invitation
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
