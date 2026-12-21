import { ArrowRight, Compass } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { coreBeliefs, coreValues, ethosPillars, organizationInfo } from "@/data/mockData";

export const metadata: Metadata = {
  title: "Vision, Mission & Ethos",
  description:
    "Explore the motto, vision, 6 core values, 4 foundational beliefs, and Christ-centred ethos of The Remnant Resource Centre UK.",
};

const numerals = ["I", "II", "III", "IV", "V", "VI"];

export default function MissionValuesPage() {
  return (
    <>
      <PageHero
        eyebrow="About · Foundation & Ethos"
        title="Vision, Mission &amp; Enduring Values"
        description={`Guided by our motto "${organizationInfo.motto}", every initiative at The Remnant Resource Centre UK unites Christian faith, excellence, and compassionate action.`}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Vision & Motto Architectural Split */}
        <div className="grid border border-obsidian/15 lg:grid-cols-2">
          <div className="luxury-grain bg-obsidian p-10 text-white sm:p-14">
            <p className="text-[10px] font-semibold tracking-[0.26em] text-gold-light uppercase">
              01 · Our Vision
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal text-white">
              Raising an Upright <em className="text-gold-light">Generation</em>
            </h2>
            <p className="mt-5 text-base leading-[1.85] font-light text-white/80">
              {organizationInfo.vision}
            </p>
          </div>

          <div className="border-t border-obsidian/15 bg-white p-10 sm:p-14 lg:border-t-0 lg:border-l">
            <p className="text-[10px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
              02 · Motto &amp; Mission
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal text-obsidian">
              &ldquo;{organizationInfo.motto}&rdquo;
            </h2>
            <p className="mt-5 text-base leading-[1.85] text-muted">
              {organizationInfo.mission} We unite pastoral mentorship, practical youth guidance,
              and collaborative partnerships so no one walks through hardship alone.
            </p>
          </div>
        </div>

        {/* 6 Core Values Matrix */}
        <div className="mt-22">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
            03 · What We Stand For
          </p>
          <h2 className="gold-rule mt-3 font-serif text-4xl font-normal text-obsidian sm:text-5xl">
            Our Six Core Values
          </h2>

          <div className="mt-12 grid border-t border-l border-obsidian/12 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((val, idx) => (
              <article
                key={val.id}
                className="border-r border-b border-obsidian/12 bg-white p-8 transition-colors hover:bg-alabaster sm:p-10"
              >
                <span className="font-serif text-lg italic text-gold-deep">{numerals[idx]}</span>
                <h3 className="mt-5 font-serif text-3xl font-normal text-obsidian">{val.title}</h3>
                <p className="mt-2 text-[11px] font-semibold tracking-[0.14em] text-gold-deep uppercase">
                  {val.summary}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{val.detail}</p>
              </article>
            ))}
          </div>
        </div>

        {/* 4 Foundational Beliefs */}
        <div className="mt-22 border border-obsidian/12 bg-white p-8 sm:p-14">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
            04 · Our Convictions
          </p>
          <h2 className="gold-rule mt-3 font-serif text-4xl font-normal text-obsidian sm:text-5xl">
            Four Foundational Beliefs
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {coreBeliefs.map((belief, index) => (
              <div
                key={belief.title}
                className="border-t border-obsidian/12 pt-6"
              >
                <span className="font-serif text-sm italic text-gold-deep">
                  0{index + 1} · Belief
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium text-obsidian">
                  {belief.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{belief.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Ethos */}
        <div className="mt-22">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
            05 · How We Serve
          </p>
          <h2 className="gold-rule mt-3 font-serif text-4xl font-normal text-obsidian sm:text-5xl">
            Our Guiding Ethos
          </h2>

          <div className="mt-12 grid border-t border-l border-obsidian/12 sm:grid-cols-2 lg:grid-cols-4">
            {ethosPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="border-r border-b border-obsidian/12 bg-white p-7"
              >
                <Compass className="size-5 text-gold-deep" aria-hidden="true" />
                <h3 className="mt-5 font-serif text-2xl font-normal text-obsidian">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{pillar.description}</p>
              </div>
            ))}
          </div>

          <div className="luxury-grain mt-14 flex flex-col items-start justify-between gap-6 border border-gold/25 bg-obsidian p-8 text-white sm:flex-row sm:items-center sm:p-12">
            <div>
              <h3 className="font-serif text-3xl font-normal text-white">
                Experience Our Values in Action
              </h3>
              <p className="mt-2 text-sm text-white/75">
                Partner with our youth programmes, attend a conference, or worship with us this
                Sunday.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 bg-gold px-6 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase hover:bg-gold-light"
              >
                Support RRC UK
                <ArrowRight className="size-3.5" />
              </Link>
              <Link
                href="/resource-centre/join"
                className="border border-white/25 px-6 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-white uppercase hover:border-gold hover:text-gold-light"
              >
                Join Youth Hub
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
