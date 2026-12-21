"use client";

import { CheckCircle2, Handshake, HeartHandshake, Users } from "lucide-react";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useStore } from "@/context/StoreContext";
import { volunteerRoles } from "@/data/mockData";

export default function VolunteerPage() {
  const { showToast } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: volunteerRoles[0].title,
    type: "Individual Volunteer",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
    showToast(
      "Application Received",
      `Thank you, ${form.name}! Our volunteer & partnerships coordinator will be in touch.`,
    );
  };

  return (
    <>
      <PageHero
        eyebrow="Get Involved · Serve Together"
        title="Volunteer &amp; Partner With Us"
        description="Mentor young people, welcome church guests, serve at women's conferences, or collaborate as a local church or community organisation."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
          Ways to Serve
        </p>
        <h2 className="gold-rule mt-3 font-serif text-4xl font-normal text-obsidian sm:text-5xl">
          Open Volunteer Roles
        </h2>

        <div className="mt-12 grid border-t border-l border-obsidian/12 md:grid-cols-2">
          {volunteerRoles.map((role) => (
            <article
              key={role.id}
              className="border-r border-b border-obsidian/12 bg-white p-8 transition-colors hover:bg-alabaster/50"
            >
              <div className="flex items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase">
                <span className="text-gold-deep">{role.pillar}</span>
                <span className="text-muted">{role.commitment}</span>
              </div>
              <h3 className="mt-4 font-serif text-2xl font-medium text-obsidian">{role.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{role.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {role.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-obsidian/12 bg-alabaster px-3 py-1 text-[11px] font-medium text-obsidian"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="luxury-grain h-fit border border-gold/25 bg-obsidian p-8 text-white sm:p-10">
            <Handshake className="size-7 text-gold-light" />
            <h2 className="mt-5 font-serif text-3xl font-normal text-white">
              Church &amp; Civic Partnerships
            </h2>
            <p className="mt-3 text-sm leading-relaxed font-light text-white/75">
              We collaborate with UK churches, schools, youth agencies, and local leaders to host
              life-choices seminars, refer young people for care, and multiply community renewal.
            </p>
            <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-xs text-white/80">
              <li className="flex items-center gap-2.5">
                <Users className="size-4 text-gold-light" />
                <span>Co-hosted Youth Life Choices &amp; Careers Days</span>
              </li>
              <li className="flex items-center gap-2.5">
                <HeartHandshake className="size-4 text-gold-light" />
                <span>Joint community outreach and family relief initiatives</span>
              </li>
            </ul>
          </div>

          <div className="border border-obsidian/15 bg-white p-8 shadow-editorial sm:p-12">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto size-11 text-success" />
                <h2 className="mt-4 font-serif text-4xl font-normal text-obsidian">
                  Thank You for Stepping Forward
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm text-muted">
                  Your simulated expression of interest for <strong>{form.role}</strong> has been
                  logged. Our coordinator will contact <strong>{form.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
                    Volunteer &amp; Partner Desk
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-normal text-obsidian">
                    Express Your Interest
                  </h2>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="vol-name"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="vol-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="vol-email"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Email Address *
                    </label>
                    <input
                      id="vol-email"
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
                      htmlFor="vol-type"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Enquiry Type
                    </label>
                    <select
                      id="vol-type"
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    >
                      <option>Individual Volunteer</option>
                      <option>Local Church Partner</option>
                      <option>School / Community Organisation</option>
                      <option>Corporate / Charitable Sponsor</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="vol-role"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Area of Interest
                    </label>
                    <select
                      id="vol-role"
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    >
                      {volunteerRoles.map((r) => (
                        <option key={r.id} value={r.title}>
                          {r.title}
                        </option>
                      ))}
                      <option value="Organisational Partnership">Organisational Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="vol-msg"
                    className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                  >
                    Tell Us About Yourself
                  </label>
                  <textarea
                    id="vol-msg"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your availability, experience, or partnership vision..."
                    className="mt-2 w-full border border-obsidian/20 bg-alabaster/40 p-3.5 text-sm focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-obsidian px-6 py-4 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
                >
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
