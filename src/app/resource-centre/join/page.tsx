"use client";

import { CheckCircle2, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useStore } from "@/context/StoreContext";

const interestOptions = [
  "Career & Education Guidance",
  "Youth Life Choices Workshops",
  "Mental & Emotional Well-being Resources",
  "Mentorship Opportunities",
  "Community Outreach & Volunteering",
  "RRC UK News & Organisational Updates",
];

export default function YouthJoinPage() {
  const { addSubscriber } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [ageBand, setAgeBand] = useState("18 – 21");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Youth Life Choices Workshops",
    "Career & Education Guidance",
  ]);
  const [submitted, setSubmitted] = useState(false);

  const toggleInterest = (label: string) => {
    setSelectedInterests((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    addSubscriber(email);
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Resource Centre · Youth Community"
        title="Youth Email &amp; Community Sign-Up"
        description="Visited The Remnant Resource Centre UK or eager to stay connected? Register below to receive workshop invitations, curated youth guides, and RRC UK updates."
      />

      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="border border-obsidian/15 bg-white p-8 shadow-editorial sm:p-14">
          {submitted ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto size-11 text-success" />
              <p className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
                <Mail className="size-3.5" />
                Simulated Welcome Email Sent
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal text-obsidian">
                Welcome to the RRC UK Community{name ? `, ${name}` : ""}
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted">
                We have registered <strong>{email}</strong> and simulated sending a welcome letter
                with our starter youth pack, upcoming workshop schedule, and Centre details.
              </p>

              {selectedInterests.length > 0 && (
                <div className="mx-auto mt-7 max-w-md border border-obsidian/12 bg-alabaster p-5 text-left">
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-obsidian uppercase">
                    Selected Updates
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {selectedInterests.map((item) => (
                      <li
                        key={item}
                        className="border border-obsidian/12 bg-white px-3 py-1 text-xs font-medium text-obsidian"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/resource-centre/youth-hub"
                  className="bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
                >
                  Explore Youth Library
                </Link>
                <Link
                  href="/resource-centre/workshops"
                  className="border border-obsidian/20 px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase hover:border-gold"
                >
                  View Workshops
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
                  Free Community Registration
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal text-obsidian sm:text-4xl">
                  Stay Connected With RRC UK
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Thoughtful, timely updates—workshop invitations, free youth guides, and
                  community stories.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="join-name"
                    className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                  >
                    First Name
                  </label>
                  <input
                    id="join-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Maya"
                    className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="join-age"
                    className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                  >
                    Age Group
                  </label>
                  <select
                    id="join-age"
                    value={ageBand}
                    onChange={(e) => setAgeBand(e.target.value)}
                    className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  >
                    <option>16 – 17</option>
                    <option>18 – 21</option>
                    <option>22 – 25</option>
                    <option>26+ / Parent / Community Member</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="join-email"
                  className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                >
                  Email Address *
                </label>
                <input
                  id="join-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.co.uk"
                  className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                />
              </div>

              <fieldset>
                <legend className="text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase">
                  Topics of Interest
                </legend>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {interestOptions.map((option) => {
                    const checked = selectedInterests.includes(option);
                    return (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-center gap-3 border px-4 py-3 text-sm transition-colors ${
                          checked
                            ? "border-obsidian bg-alabaster font-medium text-obsidian"
                            : "border-obsidian/12 bg-white text-muted hover:border-gold"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleInterest(option)}
                          className="size-4 accent-obsidian"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <button
                type="submit"
                className="w-full bg-obsidian px-6 py-4 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
              >
                Join Community &amp; Send Welcome Pack
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
