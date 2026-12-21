import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { organizationInfo } from "@/data/mockData";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Dr. Beulah & The Remnant Resource Centre UK handle personal data in this demo build.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Governance"
        title="Privacy Notice"
        description="Committed to honesty, transparency, and responsible care for personal information."
      />
      <section className="mx-auto max-w-4xl space-y-6 px-4 py-14 text-sm leading-relaxed text-ink/85 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border-subtle bg-white p-8 shadow-card space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-navy">Demo Build Storage</h2>
          <p>
            This demonstration website for {organizationInfo.name} stores shopping bag items,
            event RSVPs, simulated donation receipts, and newsletter preferences strictly inside
            your own browser&apos;s <code>localStorage</code>. No real payments or external data
            transmissions occur.
          </p>
          <h2 className="pt-2 font-serif text-2xl font-semibold text-navy">Contact</h2>
          <p>
            For enquiries regarding data protection or privacy, contact{" "}
            <strong className="text-navy">{organizationInfo.email}</strong>.
          </p>
        </div>
      </section>
    </>
  );
}
