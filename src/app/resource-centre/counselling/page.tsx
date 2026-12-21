"use client";

import { CheckCircle2, Heart, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useStore } from "@/context/StoreContext";

const supportPillars = [
  {
    index: "I",
    title: "Emotional Well-Being",
    description:
      "A non-judgmental listening space for navigating grief, anxiety, family strain, low confidence, or overwhelming transitions.",
    icon: Heart,
  },
  {
    index: "II",
    title: "Spiritual Grounding",
    description:
      "Optional Christian pastoral guidance rooted in grace, prayer, and discovering your inherent dignity and calling.",
    icon: Sparkles,
  },
  {
    index: "III",
    title: "Practical Life Direction",
    description:
      "Clear next steps for young people and adults facing education, career, relationship, or life-choices decisions.",
    icon: ShieldCheck,
  },
];

export default function CounsellingPage() {
  const { showToast } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    ageGroup: "18 – 25",
    sessionFormat: "In-Person (London Centre)",
    supportArea: "Emotional & Personal Well-being",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
    showToast(
      "Confidential Request Received",
      "A member of our care team will reach out privately within 48 hours.",
    );
  };

  return (
    <>
      <PageHero
        eyebrow="Resource Centre · Holistic Care"
        title="Guidance &amp; Counselling"
        description="Compassionate, confidential support addressing emotional, spiritual, and practical well-being—welcoming individuals from every background."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid border-t border-l border-obsidian/12 md:grid-cols-3">
          {supportPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="border-r border-b border-obsidian/12 bg-white p-8"
              >
                <div className="flex items-center justify-between text-gold-deep">
                  <span className="font-serif text-base italic">{pillar.index}</span>
                  <Icon className="size-4" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-serif text-2xl font-normal text-obsidian">
                  {pillar.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{pillar.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="space-y-6">
            <div className="luxury-grain border border-gold/25 bg-obsidian p-8 text-white sm:p-10">
              <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.24em] text-gold-light uppercase">
                <Lock className="size-3.5" />
                <span>Strict Confidentiality</span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-normal text-white">
                Handled With Dignity &amp; Care
              </h2>
              <p className="mt-3 text-sm leading-relaxed font-light text-white/75">
                All counselling and guidance sessions at The Remnant Resource Centre UK follow
                rigorous UK safeguarding and confidentiality standards. Sessions are free or
                subsidised for young people and those experiencing financial hardship.
              </p>
            </div>

            <div className="border-l-2 border-gold bg-white p-7 text-sm">
              <h3 className="font-serif text-xl font-medium text-obsidian">
                Need Urgent Crisis Help Right Now?
              </h3>
              <p className="mt-2 text-muted">
                RRC UK offers scheduled support rather than 24-hour emergency intervention. If you
                are in immediate distress in the UK:
              </p>
              <ul className="mt-3 space-y-1.5 font-medium text-obsidian">
                <li>• Samaritans (Free, 24/7): Call 116 123</li>
                <li>• NHS Urgent Mental Health: Call 111</li>
                <li>• Shout Crisis Text Line: Text SHOUT to 85258</li>
              </ul>
            </div>
          </div>

          <div className="border border-obsidian/15 bg-white p-8 shadow-editorial sm:p-12">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto size-11 text-success" />
                <h2 className="mt-4 font-serif text-4xl font-normal text-obsidian">
                  Session Request Submitted
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                  Thank you for reaching out, <strong>{form.name}</strong>. Your simulated
                  confidential inquiry for <strong>{form.sessionFormat}</strong> has been logged.
                  Our care coordinator will contact you privately at <strong>{form.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
                    Private Care Desk
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-normal text-obsidian">
                    Request a Confidential Session
                  </h2>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cns-name"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Preferred Name *
                    </label>
                    <input
                      id="cns-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your preferred name"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cns-email"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Private Email *
                    </label>
                    <input
                      id="cns-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.co.uk"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cns-age"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Age Bracket
                    </label>
                    <select
                      id="cns-age"
                      value={form.ageGroup}
                      onChange={(e) => setForm({ ...form, ageGroup: e.target.value })}
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    >
                      <option>16 – 17 (With guardian awareness)</option>
                      <option>18 – 25</option>
                      <option>26 – 40</option>
                      <option>41+</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="cns-format"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Preferred Format
                    </label>
                    <select
                      id="cns-format"
                      value={form.sessionFormat}
                      onChange={(e) => setForm({ ...form, sessionFormat: e.target.value })}
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    >
                      <option>In-Person (London Centre)</option>
                      <option>Online Video Session</option>
                      <option>Telephone Consultation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cns-area"
                    className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                  >
                    Area of Support
                  </label>
                  <select
                    id="cns-area"
                    value={form.supportArea}
                    onChange={(e) => setForm({ ...form, supportArea: e.target.value })}
                    className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  >
                    <option>Emotional &amp; Personal Well-being</option>
                    <option>Grief, Loss &amp; Restoration</option>
                    <option>Youth Life Choices &amp; Career Direction</option>
                    <option>Spiritual &amp; Pastoral Encouragement</option>
                    <option>Family &amp; Relationship Guidance</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cns-notes"
                    className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                  >
                    Brief Note (Optional)
                  </label>
                  <textarea
                    id="cns-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Preferred days/times or anything you'd like us to know..."
                    className="mt-2 w-full border border-obsidian/20 bg-alabaster/40 p-3.5 text-sm focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-obsidian px-6 py-4 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
                >
                  Request Confidential Session
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
