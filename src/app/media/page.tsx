"use client";

import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Camera,
  Film,
  MapPin,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { PageHero } from "@/components/PageHero";
import { VideoReelModal } from "@/components/VideoReelModal";
import {
  galleryPhotos,
  videoReels,
  type GalleryPhoto,
  type VideoReel,
} from "@/data/mockData";

const galleryCategories = [
  "All",
  "Ministry & Church",
  "Women's Conferences",
  "Youth & Workshops",
  "Community & Books",
] as const;

type GalleryCategory = (typeof galleryCategories)[number];

export default function MediaPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("All");
  const [activeVideo, setActiveVideo] = useState<VideoReel | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const featuredFilm = videoReels.find((v) => v.featured) ?? videoReels[0];
  const companionFilms = videoReels.filter((v) => v.id !== featuredFilm.id);

  const filteredPhotos: GalleryPhoto[] =
    selectedCategory === "All"
      ? galleryPhotos
      : galleryPhotos.filter((p) => p.category === selectedCategory);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length,
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
        );
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightboxIndex, filteredPhotos.length]);

  return (
    <>
      <PageHero
        eyebrow="Media Archive · Films & Photography"
        title="Photo Gallery &amp; Ministry Films"
        description="Step inside the life of Dr. Beulah's ministry, Ministry All Christian Church, Women's Conferences, and The Remnant Resource Centre UK."
        cta={{ label: "Watch Featured Film", href: "#films" }}
        secondaryCta={{ label: "Browse Photo Gallery", href: "#gallery" }}
      />

      {/* SECTION 1: CURATED VIDEO SHOWCASE */}
      <section id="films" className="border-b border-obsidian/12 bg-obsidian text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.26em] text-gold-light uppercase">
                <Film className="size-3.5" />
                <span>01 · Curated Reels &amp; Highlights</span>
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal text-white sm:text-5xl">
                Featured Films &amp; <em className="text-gold-light">Keynotes</em>
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-white/65">
              Interactive documentary reels with synchronized chapters, editorial captions, and
              optional ambient underscore.
            </p>
          </div>

          {/* Flagship Featured Film */}
          <div className="mt-10 grid items-stretch border border-gold/25 bg-obsidian-elevated lg:grid-cols-[1.35fr_0.85fr]">
            <button
              type="button"
              onClick={() => setActiveVideo(featuredFilm)}
              className="group relative aspect-video w-full overflow-hidden bg-black text-left lg:aspect-auto lg:min-h-[380px]"
            >
              <Image
                src={featuredFilm.thumbnail}
                alt={featuredFilm.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/30 to-obsidian/15"
              />
              <span className="absolute top-5 left-5 bg-obsidian/85 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-gold-light uppercase">
                Featured Film · {featuredFilm.durationLabel}
              </span>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-18 items-center justify-center border border-gold bg-obsidian/80 text-gold-light shadow-2xl transition-transform duration-300 group-hover:scale-110 group-hover:bg-gold group-hover:text-obsidian">
                  <Play className="ml-1 size-7 fill-current" />
                </span>
              </span>
            </button>

            <div className="flex flex-col justify-between p-8 sm:p-10">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-light uppercase">
                  {featuredFilm.category} · {featuredFilm.date}
                </p>
                <h3 className="mt-3 font-serif text-3xl font-normal text-white">
                  {featuredFilm.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed font-light text-white/75">
                  {featuredFilm.summary}
                </p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-white/50 uppercase">
                    Chapters Included
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-white/80">
                    {featuredFilm.scenes.map((sc) => (
                      <li key={sc.chapterTitle}>{sc.chapterTitle}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveVideo(featuredFilm)}
                className="mt-8 inline-flex w-full items-center justify-center gap-2.5 bg-gold px-6 py-3.5 text-[11px] font-semibold tracking-[0.22em] text-obsidian uppercase transition-colors hover:bg-gold-light"
              >
                <Play className="size-3.5 fill-obsidian" />
                Play Documentary Reel
              </button>
            </div>
          </div>

          {/* 3 Companion Video Reels */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {companionFilms.map((reel) => (
              <article
                key={reel.id}
                className="group flex flex-col border border-white/12 bg-obsidian-elevated transition-colors hover:border-gold/50"
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(reel)}
                  className="relative aspect-video w-full overflow-hidden bg-black text-left"
                >
                  <Image
                    src={reel.thumbnail}
                    alt={reel.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-obsidian/35 transition-colors group-hover:bg-obsidian/20" />
                  <span className="absolute right-3 bottom-3 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] text-gold-light">
                    {reel.durationLabel}
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex size-12 items-center justify-center border border-gold/80 bg-obsidian/80 text-gold-light transition-all group-hover:scale-110 group-hover:bg-gold group-hover:text-obsidian">
                      <Play className="ml-0.5 size-4 fill-current" />
                    </span>
                  </span>
                </button>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-gold-light uppercase">
                    {reel.category} · {reel.date}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-white">
                    {reel.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-xs leading-relaxed text-white/65">
                    {reel.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(reel)}
                    className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:text-white"
                  >
                    <Play className="size-3 fill-current" />
                    Watch Reel
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: MUSEUM-GRADE PHOTO GALLERY */}
      <section id="gallery" className="mx-auto max-w-7xl px-4 py-22 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-obsidian/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
              <Camera className="size-3.5" />
              <span>02 · Photographic Archive</span>
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-obsidian sm:text-5xl">
              Moments of <em className="text-gold-deep">Grace &amp; Community</em>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="flex flex-wrap gap-2"
          >
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors sm:text-[11px] ${
                  selectedCategory === cat
                    ? "bg-obsidian text-gold-light"
                    : "border border-obsidian/15 bg-white text-muted hover:border-gold hover:text-obsidian"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Asymmetric Photo Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo, index) => {
            const isWide = photo.featured && selectedCategory === "All";
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className={`group relative overflow-hidden border border-obsidian/12 bg-obsidian text-left shadow-card transition-shadow duration-500 hover:shadow-editorial ${
                  isWide ? "sm:col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={photo.image}
                  alt={photo.title}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 1024px) 100vw, 66vw"
                      : "(max-width: 768px) 100vw, 33vw"
                  }
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
                />
                <span className="absolute top-4 right-4 flex size-9 items-center justify-center border border-white/25 bg-obsidian/60 text-gold-light opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:opacity-100">
                  <Maximize2 className="size-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-light uppercase">
                    {photo.category} · {photo.date}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-normal text-white">
                    {photo.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-white/70">
                    <MapPin className="size-3 text-gold-light" />
                    <span>{photo.location}</span>
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            aria-label="Close photo lightbox"
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 bg-obsidian/95 backdrop-blur-sm"
          />

          <div className="animate-fade-up relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-gold/30 bg-obsidian text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-7">
              <span className="font-mono text-xs tracking-[0.2em] text-gold-light">
                0{lightboxIndex + 1} / 0{filteredPhotos.length} · {activePhoto.category}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="border border-white/20 p-2 text-white/75 hover:border-gold hover:text-gold-light"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={activePhoto.image}
                alt={activePhoto.title}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain"
              />

              {/* Prev / Next Controls */}
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length,
                  )
                }
                className="absolute top-1/2 left-3 -translate-y-1/2 border border-white/25 bg-obsidian/80 p-3 text-white transition-colors hover:border-gold hover:text-gold-light sm:left-5"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                }
                className="absolute top-1/2 right-3 -translate-y-1/2 border border-white/25 bg-obsidian/80 p-3 text-white transition-colors hover:border-gold hover:text-gold-light sm:right-5"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/10 bg-obsidian-elevated p-6 sm:flex-row sm:items-end sm:px-8">
              <div>
                <h3 id="lightbox-title" className="font-serif text-2xl font-normal text-white">
                  {activePhoto.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm font-light text-white/75">
                  {activePhoto.caption}
                </p>
              </div>
              <div className="shrink-0 space-y-1 text-xs text-white/60 sm:text-right">
                <p className="flex items-center gap-1.5 sm:justify-end">
                  <MapPin className="size-3.5 text-gold-light" />
                  <span>{activePhoto.location}</span>
                </p>
                <p className="flex items-center gap-1.5 sm:justify-end">
                  <Calendar className="size-3.5 text-gold-light" />
                  <span>{activePhoto.date}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <VideoReelModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
