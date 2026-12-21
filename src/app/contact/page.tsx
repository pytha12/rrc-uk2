"use client";

import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useStore } from "@/context/StoreContext";
import { organizationInfo } from "@/data/mockData";

export default function ContactPage() {
  const { showToast } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "General Enquiries",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
    showToast("Message Sent", "Thank you for contacting Dr. Beulah & RRC UK.");
  };

  return (
    <>
      <PageHero
        eyebrow="Correspondence"
        title="Contact Dr. Beulah &amp; RRC UK"
        description="Whether you have an enquiry regarding Sunday worship, youth guidance, bookstore orders, or speaking invitations, our office is delighted to assist."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="space-y-6">
            <div className="border border-obsidian/12 bg-white p-8 shadow-card">
              <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
                London Office
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal text-obsidian">
                Sanctuary &amp; Centre
              </h2>
              <ul className="mt-6 divide-y divide-obsidian/10 text-sm">
                <li className="flex items-start gap-3.5 py-4 first:pt-0">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                      Address
                    </p>
                    <p className="mt-1 text-muted">{organizationInfo.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5 py-4">
                  <Phone className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                      Telephone
                    </p>
                    <p className="mt-1 text-muted">{organizationInfo.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5 py-4">
                  <Mail className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                      Email
                    </p>
                    <p className="mt-1 text-muted">{organizationInfo.email}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5 py-4">
                  <Clock className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                      Hours
                    </p>
                    <p className="mt-1 text-muted">
                      Sunday Worship: {organizationInfo.serviceTime}
                    </p>
                    <p className="text-muted">Centre: {organizationInfo.centreHours}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="luxury-grain border border-gold/25 bg-obsidian p-8 text-white">
              <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-light uppercase">
                Private Care Desk
              </p>
              <h3 className="mt-2 font-serif text-2xl font-normal text-white">
                Guidance &amp; Counselling
              </h3>
              <p className="mt-2 text-sm font-light text-white/75">
                Email our confidential support team directly at{" "}
                <strong className="font-medium text-gold-light">
                  {organizationInfo.counsellingEmail}
                </strong>
                .
              </p>
            </div>
          </div>

          <div className="border border-obsidian/15 bg-white p-8 shadow-editorial sm:p-12">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto size-11 text-success" />
                <h2 className="mt-4 font-serif text-4xl font-normal text-obsidian">
                  Message Received
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm text-muted">
                  Thank you, <strong>{form.name}</strong>. Your simulated message to{" "}
                  <strong>{form.department}</strong> has been logged. We aim to respond within 2
                  working days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      department: "General Enquiries",
                      message: "",
                    });
                  }}
                  className="mt-7 bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
                    Direct Enquiry
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-normal text-obsidian">
                    Write to Our Office
                  </h2>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cnt-name"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="cnt-name"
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
                      htmlFor="cnt-email"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Email Address *
                    </label>
                    <input
                      id="cnt-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.co.uk"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cnt-dept"
                    className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                  >
                    Department
                  </label>
                  <select
                    id="cnt-dept"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  >
                    <option>General Enquiries</option>
                    <option>Ministry All Christian Church</option>
                    <option>The Remnant Resource Centre UK (Youth Hub)</option>
                    <option>Bookstore &amp; Orders</option>
                    <option>Donations &amp; Partnerships</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cnt-msg"
                    className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                  >
                    Message *
                  </label>
                  <textarea
                    id="cnt-msg"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How may we help you today?"
                    className="mt-2 w-full border border-obsidian/20 bg-alabaster/40 p-3.5 text-sm focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-obsidian px-6 py-4 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
