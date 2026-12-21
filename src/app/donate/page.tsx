"use client";

import { CheckCircle2, Heart, Receipt, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useStore, type DonationRecord } from "@/context/StoreContext";

const presetAmounts = [10, 25, 50, 100];

const funds = [
  "Where Most Needed",
  "Youth Resource Centre",
  "Community Relief",
  "Women's Conferences",
];

const impactExamples = [
  {
    amount: "£10",
    impact: "Provides printed workbooks and hospitality for a young person at a Life Choices workshop.",
  },
  {
    amount: "£25",
    impact: "Supports a confidential guidance & counselling session for someone navigating hardship.",
  },
  {
    amount: "£50",
    impact: "Sponsors a full community relief family hamper and mentoring resource pack.",
  },
  {
    amount: "£100",
    impact: "Underwrites conference bursaries so women facing financial strain can attend freely.",
  },
];

export default function DonatePage() {
  const { addDonation, donations } = useStore();
  const [frequency, setFrequency] = useState<"one-time" | "monthly">("one-time");
  const [amount, setAmount] = useState<number>(25);
  const [customAmount, setCustomAmount] = useState("");
  const [fund, setFund] = useState(funds[0]);
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [giftAid, setGiftAid] = useState(true);
  const [receipt, setReceipt] = useState<DonationRecord | null>(null);

  const effectiveAmount = customAmount ? Number(customAmount) : amount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveAmount || effectiveAmount <= 0 || !donorName.trim() || !donorEmail.trim()) {
      return;
    }
    const record = addDonation({
      amount: effectiveAmount,
      frequency,
      fund,
      donorName: donorName.trim(),
      donorEmail: donorEmail.trim(),
      giftAid,
    });
    setReceipt(record);
  };

  return (
    <>
      <PageHero
        eyebrow="Patronage & Generosity"
        title="Invest in Transformed Lives"
        description="Your generosity sustains The Remnant Resource Centre UK—funding free youth mentorship, confidential care, women's conferences, and community relief."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Donation Portal or Digital Receipt */}
          <div className="border border-obsidian/15 bg-white p-8 shadow-editorial sm:p-12">
            {receipt ? (
              <div>
                <div className="text-center">
                  <CheckCircle2 className="mx-auto size-11 text-success" />
                  <p className="mt-4 text-[10px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
                    Digital Donation Receipt (Simulated)
                  </p>
                  <h2 className="mt-2 font-serif text-4xl font-normal text-obsidian">
                    Thank You, {receipt.donorName}
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    Your generosity puts faith into action across our UK communities.
                  </p>
                </div>

                <div className="mt-8 border border-obsidian/12 bg-alabaster p-7 text-sm">
                  <div className="flex items-center justify-between border-b border-obsidian/12 pb-3.5">
                    <span className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                      <Receipt className="size-4 text-gold-deep" />
                      Reference
                    </span>
                    <span className="font-mono text-sm font-semibold text-obsidian">
                      {receipt.id}
                    </span>
                  </div>
                  <dl className="mt-4 space-y-3">
                    <div className="flex justify-between">
                      <dt className="text-muted">Date</dt>
                      <dd className="font-medium text-obsidian">{receipt.date}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted">Contribution</dt>
                      <dd className="font-serif text-xl font-medium text-obsidian">
                        £{receipt.amount.toFixed(2)}{" "}
                        <span className="font-sans text-xs text-muted">({receipt.frequency})</span>
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted">Fund</dt>
                      <dd className="font-medium text-obsidian">{receipt.fund}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted">UK Gift Aid</dt>
                      <dd className="font-medium text-success">
                        {receipt.giftAid
                          ? `Enabled (+£${(receipt.amount * 0.25).toFixed(2)} simulated value)`
                          : "Not selected"}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted">Email</dt>
                      <dd className="font-medium text-obsidian">{receipt.donorEmail}</dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="mt-7 w-full bg-obsidian px-6 py-4 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase hover:bg-obsidian-soft"
                >
                  Make Another Gift
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
                    Giving Portal
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-normal text-obsidian">
                    Select Your Contribution
                  </h2>
                </div>

                {/* Frequency Switch */}
                <div
                  role="group"
                  aria-label="Donation frequency"
                  className="grid grid-cols-2 border border-obsidian/20"
                >
                  {(["one-time", "monthly"] as const).map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setFrequency(freq)}
                      className={`py-3 text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors ${
                        frequency === freq
                          ? "bg-obsidian text-gold-light"
                          : "bg-white text-muted hover:text-obsidian"
                      }`}
                    >
                      {freq === "one-time" ? "One-Time Gift" : "Monthly Patron"}
                    </button>
                  ))}
                </div>

                {/* Preset Amounts */}
                <div>
                  <span className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase">
                    Amount (GBP)
                  </span>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {presetAmounts.map((val) => {
                      const active = !customAmount && amount === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => {
                            setAmount(val);
                            setCustomAmount("");
                          }}
                          className={`border py-3.5 font-serif text-2xl font-normal transition-all ${
                            active
                              ? "border-obsidian bg-obsidian text-gold-light"
                              : "border-obsidian/15 bg-alabaster text-obsidian hover:border-gold"
                          }`}
                        >
                          £{val}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative mt-4">
                    <label htmlFor="custom-amount" className="sr-only">
                      Custom donation amount in GBP
                    </label>
                    <span className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 font-serif text-lg text-muted">
                      £
                    </span>
                    <input
                      id="custom-amount"
                      type="number"
                      min={1}
                      step="1"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder="Or enter a custom amount"
                      className="w-full border-b border-obsidian/25 bg-transparent py-2.5 pr-4 pl-5 text-sm text-ink focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                {/* Fund */}
                <div>
                  <label
                    htmlFor="don-fund"
                    className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                  >
                    Fund Designation
                  </label>
                  <select
                    id="don-fund"
                    value={fund}
                    onChange={(e) => setFund(e.target.value)}
                    className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
                  >
                    {funds.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Donor Info */}
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="don-name"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="don-name"
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="don-email"
                      className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                    >
                      Email for Receipt *
                    </label>
                    <input
                      id="don-email"
                      type="email"
                      required
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="you@example.co.uk"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                {/* Gift Aid */}
                <label className="flex cursor-pointer items-start gap-3 border border-gold/40 bg-alabaster p-4 text-xs leading-relaxed text-ink/85">
                  <input
                    type="checkbox"
                    checked={giftAid}
                    onChange={(e) => setGiftAid(e.target.checked)}
                    className="mt-0.5 size-4 accent-obsidian"
                  />
                  <span>
                    <strong className="text-obsidian">UK Gift Aid (Simulated):</strong> Increase
                    your gift by 25p for every £1 donated at no extra cost to you.
                  </span>
                </label>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 bg-obsidian px-6 py-4 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
                >
                  <Heart className="size-3.5" />
                  Complete Simulated {frequency === "monthly" ? "Monthly" : "One-Time"} Gift · £
                  {(effectiveAmount || 0).toFixed(2)}
                </button>
              </form>
            )}
          </div>

          {/* Stewardship Sidebar */}
          <div className="space-y-6">
            <div className="luxury-grain border border-gold/25 bg-obsidian p-8 text-white sm:p-10">
              <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.24em] text-gold-light uppercase">
                <Sparkles className="size-3.5" />
                <span>Tangible Impact</span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-normal text-white">
                How Your Generosity Serves
              </h2>
              <ul className="mt-6 divide-y divide-white/10">
                {impactExamples.map((ex) => (
                  <li key={ex.amount} className="flex items-baseline gap-5 py-4 first:pt-0">
                    <span className="shrink-0 font-serif text-2xl font-normal text-gold-light">
                      {ex.amount}
                    </span>
                    <p className="text-xs leading-relaxed text-white/75">{ex.impact}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-obsidian/12 bg-white p-7">
              <div className="flex items-center gap-2.5 text-obsidian">
                <ShieldCheck className="size-5 text-gold-deep" />
                <h3 className="font-serif text-xl font-medium">Integrity &amp; Accountability</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                Honesty and transparent stewardship stand among our six core values—ensuring every
                contribution honours both donor and beneficiary.
              </p>
            </div>

            {donations.length > 0 && (
              <div className="border border-obsidian/12 bg-white p-7">
                <h3 className="text-[10px] font-semibold tracking-[0.22em] text-obsidian uppercase">
                  Your Local Demo Receipts
                </h3>
                <ul className="mt-4 divide-y divide-obsidian/10 text-xs text-muted">
                  {donations.slice(0, 3).map((d) => (
                    <li key={d.id} className="flex items-center justify-between py-2.5">
                      <span className="font-mono font-semibold text-obsidian">{d.id}</span>
                      <span>
                        £{d.amount.toFixed(2)} ({d.frequency})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
