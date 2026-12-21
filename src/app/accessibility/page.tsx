import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { organizationInfo } from "@/data/mockData";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "Accessibility standards and keyboard navigation support on the RRC UK website.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Governance"
        title="Accessibility Statement"
        description="Designing an inclusive digital hub usable by everyone across all devices and assistive technologies."
      />
      <section className="mx-auto max-w-4xl space-y-6 px-4 py-14 text-sm leading-relaxed text-ink/85 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border-subtle bg-white p-8 shadow-card space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-navy">Our Commitment</h2>
          <p>
            We aim to meet WCAG 2.1 Level AA standards through semantic HTML landmarks, high
            colour contrast (Deep Royal Navy on Soft Ivory/White), skip-to-content links,
            keyboard-navigable dropdown menus, and clear focus indicators.
          </p>
          <p>
            If you encounter an accessibility barrier, please let us know at{" "}
            <strong className="text-navy">{organizationInfo.email}</strong>.
          </p>
        </div>
      </section>
    </>
  );
}
