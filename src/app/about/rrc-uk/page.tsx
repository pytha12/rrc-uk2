import { ArrowRight, Compass, HeartHandshake, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { objectives, organizationInfo } from "@/data/mockData";

export const metadata: Metadata = {
  title: "Our Story & Introduction (RRC UK)",
  description:
    "Learn about The Remnant Resource Centre UK — a Christian NGO transforming lives through action, youth guidance, workshops, and community outreach.",
};

export default function RrcUkStoryPage() {
  return (
    <>
      <PageHero
        eyebrow="About · The Remnant Resource Centre UK"
        title="Our Story &amp; Community Mandate"
        description="A welcoming Christian NGO committed to transforming lives through action—bridging faith, practical youth empowerment, and compassionate community care."
        cta={{ label: "Explore Youth Hub", href: "/resource-centre/youth-hub" }}
        secondaryCta={{ label: "Vision, Mission & Ethos", href: "/about/mission-values" }}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
              Motto · {organizationInfo.motto}
            </p>
            <h2 className="gold-rule mt-3 font-serif text-4xl font-normal text-obsidian sm:text-5xl">
              A Safe Harbour for <em className="text-gold-deep">Renewal &amp; Purpose</em>
            </h2>
            <div className="mt-6 space-y-5 text-base leading-[1.85] text-ink/85">
              <p>
                <strong className="font-semibold text-obsidian">
                  {organizationInfo.name} (RRC UK)
                </strong>{" "}
                was born from a clear conviction: hope must be visible, accessible, and practical.
                In a fast-moving world where many young people and families feel overlooked or
                uncertain about their future, RRC UK stands as a place of belonging and momentum.
              </p>
              <p>
                Rooted in Christian love yet warmly open to individuals of all races, creeds, and
                backgrounds, the Centre delivers tailored guidance, confidential counselling,
                empowering workshops, and outreach alongside local churches and community leaders.
              </p>
              <p>
                Every programme nurtures the whole person—emotional well-being, spiritual
                grounding, and practical life skills—while continuously measuring real-world
                impact.
              </p>
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-3 top-3 left-3 hidden border border-gold/45 sm:block"
            />
            <div className="relative overflow-hidden border border-obsidian/15 bg-obsidian shadow-editorial">
              <Image
                src="/images/youth-hub.jpg"
                alt="Young people collaborating with a mentor at The Remnant Resource Centre UK"
                width={960}
                height={540}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Strategic Objectives */}
        <div className="mt-22 border border-obsidian/12 bg-white p-8 shadow-card sm:p-14">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
            How We Turn Vision Into Impact
          </p>
          <h2 className="gold-rule mt-3 font-serif text-4xl font-normal text-obsidian">
            Our Five Core Objectives
          </h2>

          <ul className="mt-10 grid border-t border-l border-obsidian/12 md:grid-cols-2">
            {objectives.map((item, idx) => (
              <li
                key={item}
                className="flex items-start gap-4 border-r border-b border-obsidian/12 bg-alabaster/40 p-6"
              >
                <span className="font-serif text-xl italic text-gold-deep">0{idx + 1}</span>
                <p className="text-sm leading-relaxed text-ink/90">{item}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-8 border-t border-obsidian/10 pt-10 md:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <Compass className="mt-1 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl font-medium text-obsidian">Tailored Youth Care</h3>
                <p className="mt-1 text-sm text-muted">
                  Practical guidance across education, careers, mental health, and wise life choices.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Users className="mt-1 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl font-medium text-obsidian">Local Partnerships</h3>
                <p className="mt-1 text-sm text-muted">
                  Collaborating closely with UK churches, civic leaders, educators, and families.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <HeartHandshake className="mt-1 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl font-medium text-obsidian">Measurable Impact</h3>
                <p className="mt-1 text-sm text-muted">
                  Continuously evaluating outcomes so every programme delivers lasting renewal.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/about/mission-values"
              className="inline-flex items-center gap-2.5 bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
            >
              Read Values, Beliefs &amp; Ethos
              <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/volunteer"
              className="inline-flex items-center gap-2 border border-obsidian/20 px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase hover:border-gold"
            >
              Partner or Volunteer
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
