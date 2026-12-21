"use client";

import { BookOpen, Clock, Play, Volume2, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { teachings, type TeachingItem } from "@/data/mockData";

const topics = [
  "All",
  "Restoration",
  "Faith in Action",
  "Women of Purpose",
  "Youth & Identity",
] as const;

export default function TeachingsPage() {
  const [selectedTopic, setSelectedTopic] = useState<(typeof topics)[number]>("All");
  const [activeTeaching, setActiveTeaching] = useState<TeachingItem | null>(null);
  const [playing, setPlaying] = useState(false);

  const filtered =
    selectedTopic === "All" ? teachings : teachings.filter((t) => t.topic === selectedTopic);

  return (
    <>
      <PageHero
        eyebrow="Ministry & Church · Word & Encouragement"
        title="Teachings &amp; Sermons"
        description="Biblical messages from Dr. Beulah crafted to strengthen the weak, mend broken hearts, and inspire everyday faith in action."
        cta={{ label: "Explore Devotional Books", href: "/bookstore" }}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2 border-b border-obsidian/15 pb-6">
          {topics.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                selectedTopic === topic
                  ? "bg-obsidian text-gold-light"
                  : "border border-obsidian/15 bg-white text-muted hover:border-gold hover:text-obsidian"
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        <div className="mt-10 grid border-t border-l border-obsidian/12 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col border-r border-b border-obsidian/12 bg-white p-8 transition-colors hover:bg-alabaster/50 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase">
                <span className="text-gold-deep">{item.topic}</span>
                <span className="flex items-center gap-1.5 text-muted">
                  <Clock className="size-3.5 text-gold-deep" />
                  {item.duration} · {item.date}
                </span>
              </div>

              <h2 className="mt-4 font-serif text-3xl font-normal text-obsidian">{item.title}</h2>
              <p className="mt-1.5 text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
                Series: {item.series} · {item.scripture}
              </p>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{item.summary}</p>

              <blockquote className="mt-6 border-l-2 border-gold bg-alabaster px-5 py-4 font-serif text-base italic text-obsidian">
                &ldquo;{item.keyQuote}&rdquo;
              </blockquote>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTeaching(item);
                    setPlaying(true);
                  }}
                  className="inline-flex items-center gap-2.5 bg-obsidian px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
                >
                  <Play className="size-3.5 fill-current" />
                  Listen &amp; Notes
                </button>
                <Link
                  href="/bookstore"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-obsidian uppercase hover:text-gold-deep"
                >
                  <BookOpen className="size-3.5 text-gold-deep" />
                  Companion Editions
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {activeTeaching && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="teaching-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close teaching player"
            onClick={() => {
              setActiveTeaching(null);
              setPlaying(false);
            }}
            className="fixed inset-0 bg-obsidian/75 backdrop-blur-xs"
          />
          <div className="animate-fade-up relative z-10 w-full max-w-xl border border-gold/30 bg-white p-7 shadow-2xl sm:p-10">
            <button
              type="button"
              onClick={() => {
                setActiveTeaching(null);
                setPlaying(false);
              }}
              aria-label="Close"
              className="absolute top-5 right-5 border border-obsidian/15 p-2 text-muted hover:border-gold"
            >
              <X className="size-4" />
            </button>

            <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
              {activeTeaching.series} · {activeTeaching.scripture}
            </p>
            <h2
              id="teaching-modal-title"
              className="mt-2 font-serif text-3xl font-medium text-obsidian"
            >
              {activeTeaching.title}
            </h2>
            <p className="mt-1 text-xs text-muted">
              Dr. Beulah · {activeTeaching.date} ({activeTeaching.duration})
            </p>

            <div className="mt-6 border border-gold/25 bg-obsidian p-5 text-white">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="flex size-11 shrink-0 items-center justify-center bg-gold text-obsidian hover:bg-gold-light"
                >
                  <Volume2 className="size-5" />
                </button>
                <div className="flex-1">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-gold-light uppercase">
                    {playing ? "Simulated Audio Preview Playing" : "Preview Paused"}
                  </p>
                  <div className="mt-2.5 h-[2px] w-full overflow-hidden bg-white/20">
                    <div
                      className={`h-full bg-gold transition-all duration-700 ${
                        playing ? "w-2/5" : "w-1/4"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink/85">
              <h3 className="text-[10px] font-semibold tracking-[0.22em] text-obsidian uppercase">
                Study Summary
              </h3>
              <p>{activeTeaching.summary}</p>
              <p className="border-l-2 border-gold bg-alabaster p-4 font-serif text-base italic text-obsidian">
                &ldquo;{activeTeaching.keyQuote}&rdquo;
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
