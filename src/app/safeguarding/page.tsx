import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { organizationInfo } from "@/data/mockData";

export const metadata: Metadata = {
  title: "Safeguarding Commitment",
  description: "Safeguarding principles for young people and vulnerable adults at RRC UK.",
};

export default function SafeguardingPage() {
  return (
    <>
      <PageHero
        eyebrow="Governance"
        title="Safeguarding Commitment"
        description="Protecting the dignity, safety, and well-being of every young person and adult in our care."
      />
      <section className="mx-auto max-w-4xl space-y-6 px-4 py-14 text-sm leading-relaxed text-ink/85 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border-subtle bg-white p-8 shadow-card space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-navy">Our Duty of Care</h2>
          <p>
            {organizationInfo.name} and {organizationInfo.churchName} maintain strict UK
            safeguarding standards across all youth workshops, counselling referrals, and church
            gatherings. Volunteers working directly with young people undergo Enhanced DBS checks
            and safeguarding induction.
          </p>
          <p>
            To raise a safeguarding concern or request our full policy document, contact{" "}
            <strong className="text-navy">{organizationInfo.counsellingEmail}</strong>.
          </p>
        </div>
      </section>
    </>
  );
}
