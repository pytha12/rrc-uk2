import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { organizationInfo } from "@/data/mockData";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Dr. Beulah & RRC UK demonstration platform.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Governance"
        title="Terms of Use"
        description="Guidelines for using the Dr. Beulah & The Remnant Resource Centre UK digital hub."
      />
      <section className="mx-auto max-w-4xl space-y-6 px-4 py-14 text-sm leading-relaxed text-ink/85 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border-subtle bg-white p-8 shadow-card space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-navy">Demo / Test Environment</h2>
          <p>
            This build of the {organizationInfo.name} web application is a demonstration and test
            environment. Bookstore orders, donation receipts, counselling requests, and event
            RSVPs are simulated locally in your browser without live payment processing.
          </p>
          <p>
            For official correspondence, please contact{" "}
            <strong className="text-navy">{organizationInfo.email}</strong>.
          </p>
        </div>
      </section>
    </>
  );
}
