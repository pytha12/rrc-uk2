"use client";

import { ArrowRight, BookOpen, CheckCircle2, Download, Eye, FileText, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useStore } from "@/context/StoreContext";
import { youthResources, type YouthResource } from "@/data/mockData";

const categories = [
  "All",
  "Career & Education",
  "Mental & Emotional Well-being",
  "Life Choices",
  "Faith & Purpose",
] as const;

export default function YouthHubPage() {
  const { showToast } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("All");
  const [previewResource, setPreviewResource] = useState<YouthResource | null>(null);

  const filtered =
    selectedCategory === "All"
      ? youthResources
      : youthResources.filter((r) => r.category === selectedCategory);

  const handleSimulatedDownload = (resource: YouthResource) => {
    showToast(
      "Resource Prepared",
      `Simulated download started for "${resource.title}" (${resource.type}).`,
    );
  };

  return (
    <>
      <PageHero
        eyebrow="The Remnant Resource Centre UK · Youth Hub"
        title="Curated Library for Young Leaders"
        description="Practical guides, workbooks, and checklists equipping young people across the UK to make wise, life-affirming choices in careers, well-being, and calling."
        cta={{ label: "Join Youth Community", href: "/resource-centre/join" }}
        secondaryCta={{ label: "Confidential Counselling", href: "/resource-centre/counselling" }}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label="Filter youth resources"
          className="flex flex-wrap gap-2 border-b border-obsidian/15 pb-6"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                selectedCategory === cat
                  ? "bg-obsidian text-gold-light"
                  : "border border-obsidian/15 bg-white text-muted hover:border-gold hover:text-obsidian"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid border-t border-l border-obsidian/12 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((res) => (
            <article
              key={res.id}
              className="flex flex-col border-r border-b border-obsidian/12 bg-white p-8 transition-colors hover:bg-alabaster/70"
            >
              <div className="flex items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase">
                <span className="text-gold-deep">{res.category}</span>
                <span className="inline-flex items-center gap-1 text-muted">
                  <FileText className="size-3.5 text-gold-deep" />
                  {res.type}
                </span>
              </div>

              <h2 className="mt-4 font-serif text-2xl font-medium leading-snug text-obsidian">
                {res.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{res.summary}</p>
              <p className="mt-4 text-[11px] tracking-[0.12em] text-muted uppercase">
                {res.readTime}
              </p>

              <div className="mt-6 flex items-center gap-2.5 border-t border-obsidian/10 pt-5">
                <button
                  type="button"
                  onClick={() => setPreviewResource(res)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 bg-obsidian px-4 py-3 text-[10px] font-semibold tracking-[0.18em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
                >
                  <Eye className="size-3.5" />
                  Read Excerpt
                </button>
                <button
                  type="button"
                  onClick={() => handleSimulatedDownload(res)}
                  className="inline-flex items-center justify-center gap-1.5 border border-obsidian/15 bg-white px-4 py-3 text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase hover:border-gold"
                >
                  <Download className="size-3.5 text-gold-deep" />
                  PDF
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Care Callout */}
        <div className="luxury-grain mt-16 flex flex-col items-start justify-between gap-6 border border-gold/25 bg-obsidian p-8 text-white md:flex-row md:items-center sm:p-12">
          <div className="max-w-xl">
            <p className="text-[10px] font-semibold tracking-[0.26em] text-gold-light uppercase">
              Personal Guidance
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal text-white sm:text-4xl">
              Looking for Confidential 1-to-1 Support?
            </h2>
            <p className="mt-2.5 text-sm font-light text-white/75">
              Our Guidance &amp; Counselling team provides compassionate emotional, spiritual, and
              life-choices support in a private, respectful setting.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/resource-centre/counselling"
              className="inline-flex items-center gap-2 bg-gold px-6 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase hover:bg-gold-light"
            >
              Request Session
              <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/resource-centre/workshops"
              className="border border-white/25 px-6 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-white uppercase hover:border-gold hover:text-gold-light"
            >
              Workshops
            </Link>
          </div>
        </div>
      </section>

      {/* Resource Reader Modal */}
      {previewResource && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resource-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close resource preview"
            onClick={() => setPreviewResource(null)}
            className="fixed inset-0 bg-obsidian/75 backdrop-blur-xs"
          />
          <div className="animate-fade-up relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-gold/30 bg-white p-7 shadow-2xl sm:p-10">
            <button
              type="button"
              onClick={() => setPreviewResource(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 border border-obsidian/15 p-2 text-muted hover:border-gold"
            >
              <X className="size-4" />
            </button>

            <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
              {previewResource.category} · {previewResource.type} · {previewResource.readTime}
            </p>

            <h2
              id="resource-modal-title"
              className="mt-2 font-serif text-3xl font-medium text-obsidian"
            >
              {previewResource.title}
            </h2>

            <div className="mt-6 border-l-2 border-gold bg-alabaster p-6">
              <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
                <BookOpen className="size-3.5" />
                Excerpt
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/90">
                {previewResource.previewExcerpt}
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-[10px] font-semibold tracking-[0.22em] text-obsidian uppercase">
                Inside This Guide
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {previewResource.keyPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-obsidian/10 pt-5">
              <button
                type="button"
                onClick={() => setPreviewResource(null)}
                className="px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleSimulatedDownload(previewResource)}
                className="inline-flex items-center gap-2 bg-obsidian px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
              >
                <Download className="size-3.5" />
                Download {previewResource.type}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
