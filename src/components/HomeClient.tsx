"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Pause,
  Play,
  ShoppingBag,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { BookCover } from "@/components/BookCover";
import { RsvpModal } from "@/components/RsvpModal";
import { VideoReelModal } from "@/components/VideoReelModal";
import { useCms } from "@/context/CmsContext";
import { useStore } from "@/context/StoreContext";
import {
  coreValues,
  galleryPhotos,
  videoReels,
  type MinistryEvent,
  type VideoReel,
} from "@/data/mockData";

const romanNumerals = ["I", "II", "III", "IV", "V", "VI"];

const pillars = [
  {
    index: "01",
    eyebrow: "Sanctuary & Word",
    title: "Ministry & Church",
    description:
      "Biblical preaching, annual Women's Conferences, and weekly Sunday worship at Ministry All Christian Church.",
    href: "/ministry/church",
    cta: "Enter Ministry",
    image: "/images/church-community.jpg",
    imageAlt: "Welcoming congregation gathered in warm morning light at Ministry All Christian Church",
  },
  {
    index: "02",
    eyebrow: "Next Generation",
    title: "The Remnant Resource Centre",
    description:
      "A London hub dedicated to young people—offering career guidance, confidential counselling, and life-choices workshops.",
    href: "/resource-centre/youth-hub",
    cta: "Explore Youth Hub",
    image: "/images/youth-hub.jpg",
    imageAlt: "Young adults and a mentor in conversation at The Remnant Resource Centre UK",
  },
  {
    index: "03",
    eyebrow: "RRC UK Press",
    title: "Published Bookstore",
    description:
      "Six thoughtfully authored books, devotionals, and conference workbooks by Dr. Beulah in paperback and digital editions.",
    href: "/bookstore",
    cta: "Browse Editions",
    image: "/images/womens-conference.jpg",
    imageAlt: "Women's fellowship gathering and conference workbook session",
  },
];

export function HomeClient() {
  const { cms, books, events } = useCms();
  const { addToCart, isRsvped, addSubscriber } = useStore();
  const [selectedEvent, setSelectedEvent] = useState<MinistryEvent | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoReel | null>(null);
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const [bookFormat, setBookFormat] = useState<"Paperback" | "eBook">("Paperback");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterRole, setNewsletterRole] = useState(
    "Young Person (16–25) — Youth Hub & Workshops",
  );
  const [newsletterDone, setNewsletterDone] = useState(false);

  const toggleHeroVideo = () => {
    const el = heroVideoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setHeroVideoPlaying(true);
    } else {
      el.pause();
      setHeroVideoPlaying(false);
    }
  };

  const featuredBook = books.find((b) => b.featured) ?? books[0];
  const upcomingEvents = events.filter((e) => e.featured).slice(0, 3);
  const featuredFilm = videoReels.find((v) => v.featured) ?? videoReels[0];
  const homeGallery = galleryPhotos.slice(0, 4);

  const handleBannerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    addSubscriber(newsletterEmail);
    setNewsletterDone(true);
    setNewsletterEmail("");
  };

  return (
    <>
      {/* 1. MONUMENTAL CINEMATIC HERO WITH LIVE AMBIENT BACKGROUND VIDEO */}
      <section className="relative overflow-hidden border-b border-gold/25 bg-obsidian text-white">
        {/* Full-Bleed Background Shot Video (CMS toggleable) */}
        {cms.hero.enableBackgroundVideo && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <video
              ref={heroVideoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/images/church-community.jpg"
              className="h-full w-full scale-[1.03] object-cover opacity-55 motion-reduce:hidden"
            >
              <source src="/videos/hero-ambient.mp4" type="video/mp4" />
            </video>
            <Image
              src="/images/church-community.jpg"
              alt=""
              fill
              priority
              className="hidden object-cover opacity-35 motion-reduce:block"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/78 to-obsidian/52" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/55" />
            <div className="editorial-grid-lines absolute inset-0 opacity-60" />
          </div>
        )}

        <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 md:py-24 lg:px-8 lg:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-[1.18fr_0.82fr]">
            {/* Left Editorial Column */}
            <div className="animate-fade-up">
              <div className="flex items-center gap-3.5">
                <span className="h-[1px] w-10 bg-gold" aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-[0.28em] text-gold-light uppercase">
                  {cms.hero.eyebrow}
                </span>
              </div>

              <h1 className="mt-7 font-serif text-5xl font-light tracking-[-0.025em] text-white sm:text-6xl lg:text-[4.6rem] lg:leading-[1.02]">
                {cms.hero.headlinePrefix}{" "}
                <em className="font-normal text-gold-light">{cms.hero.headlineAccent}</em>
                <br />
                {cms.hero.headlineSuffix}
              </h1>

              <p className="mt-7 max-w-xl text-base leading-[1.8] font-light text-white/75 sm:text-lg">
                {cms.hero.subheadline}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href="/resource-centre/youth-hub"
                  className="inline-flex w-full items-center justify-center gap-3 bg-gold px-7 py-4 text-[11px] font-semibold tracking-[0.22em] text-obsidian uppercase transition-all hover:bg-gold-light sm:w-auto"
                >
                  <span>{cms.hero.primaryCtaLabel}</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/bookstore"
                  className="inline-flex w-full items-center justify-center gap-3 border border-white/25 px-7 py-4 text-[11px] font-semibold tracking-[0.22em] text-white uppercase transition-colors hover:border-gold hover:text-gold-light sm:w-auto"
                >
                  <ShoppingBag className="size-3.5 text-gold-light" aria-hidden="true" />
                  <span>{cms.hero.secondaryCtaLabel}</span>
                </Link>
              </div>

              {/* Architectural Metadata Bar */}
              <dl className="mt-12 grid max-w-xl grid-cols-3 gap-3 border-t border-white/12 pt-6 sm:mt-14 sm:gap-6 sm:pt-7">
                <div>
                  <dt className="text-[9px] tracking-[0.18em] text-white/45 uppercase sm:text-[10px] sm:tracking-[0.22em]">
                    Weekly Sanctuary
                  </dt>
                  <dd className="mt-1.5 font-serif text-lg font-normal text-gold-light sm:text-2xl">
                    Sun · 10 AM
                  </dd>
                </div>
                <div>
                  <dt className="text-[9px] tracking-[0.18em] text-white/45 uppercase sm:text-[10px] sm:tracking-[0.22em]">
                    Youth Care
                  </dt>
                  <dd className="mt-1.5 font-serif text-lg font-normal text-gold-light sm:text-2xl">
                    Open to All
                  </dd>
                </div>
                <div>
                  <dt className="text-[9px] tracking-[0.18em] text-white/45 uppercase sm:text-[10px] sm:tracking-[0.22em]">
                    Authored Works
                  </dt>
                  <dd className="mt-1.5 font-serif text-lg font-normal text-gold-light sm:text-2xl">
                    6 Editions
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Museum-Framed Portrait */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              {/* Architectural Offset Brass Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -right-4 bottom-4 left-4 hidden border border-gold/35 sm:block"
              />
              <div className="relative overflow-hidden border border-gold/30 bg-obsidian-elevated shadow-2xl">
                <Image
                  src="/images/dr-beulah-portrait.jpg"
                  alt="Dr. Beulah — Ordained Minister, Conference Speaker, Teacher, and Author"
                  width={760}
                  height={1013}
                  priority
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent px-7 pt-16 pb-7">
                  <p className="text-[10px] tracking-[0.26em] text-gold-light uppercase">
                    Founder &amp; Senior Minister
                  </p>
                  <p className="mt-1 font-serif text-3xl font-normal text-white">Dr. Beulah</p>
                  <p className="mt-1 text-xs font-light text-white/70">
                    Ordained Minister · Conference Host · Author
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Discreet Ambient Background Video Controls */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5 text-[10px] font-medium tracking-[0.22em] text-white/60 uppercase">
            <span className="flex items-center gap-2">
              <span
                className={`size-1.5 rounded-full bg-gold-light ${
                  heroVideoPlaying ? "animate-pulse" : "opacity-40"
                }`}
              />
              <span>London · Sanctuary, Youth Hub &amp; Outreach Reel</span>
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleHeroVideo}
                aria-pressed={!heroVideoPlaying}
                className="inline-flex items-center gap-1.5 border border-white/20 bg-obsidian/65 px-3.5 py-2 text-white/80 backdrop-blur-xs transition-colors hover:border-gold hover:text-gold-light"
              >
                {heroVideoPlaying ? (
                  <>
                    <Pause className="size-3" />
                    <span>Pause Backdrop</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3 fill-current" />
                    <span>Play Backdrop</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveVideo(featuredFilm)}
                className="inline-flex items-center gap-1.5 border border-gold/50 bg-obsidian/65 px-3.5 py-2 text-gold-light backdrop-blur-xs transition-colors hover:bg-gold hover:text-obsidian"
              >
                <Play className="size-3 fill-current" />
                <span>Watch Full Film</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL MANIFESTO STATEMENT (CMS Controlled) */}
      <section className="border-b border-obsidian/10 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-18 text-center sm:px-6 md:py-24 lg:px-8">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-gold-deep uppercase">
            {cms.manifesto.eyebrow}
          </p>
          <blockquote className="mt-6 font-serif text-3xl font-light leading-[1.35] text-obsidian sm:text-4xl lg:text-[2.75rem]">
            &ldquo;{cms.manifesto.quote}&rdquo;
          </blockquote>
          <div className="mx-auto mt-8 flex items-center justify-center gap-4">
            <span className="h-[1px] w-10 bg-gold/70" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.22em] text-muted uppercase">
              {cms.manifesto.attribution}
            </span>
            <span className="h-[1px] w-10 bg-gold/70" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* 3. THE THREE PILLARS — ARCHITECTURAL GALLERY TRIPTYCH */}
      <section className="mx-auto max-w-7xl px-4 py-22 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-obsidian/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
              01 · One Connected House
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-obsidian sm:text-5xl">
              Three Pillars Serving{" "}
              <em className="text-gold-deep">Spirit, Mind &amp; Community</em>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Every ministry gathering, youth mentorship programme, and authored resource lives
            inside one calm, accessible sanctuary.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {pillars.map((pillar) => (
            <Link
              key={pillar.title}
              href={pillar.href}
              className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden border border-obsidian/15 bg-obsidian shadow-card transition-shadow duration-500 hover:shadow-editorial sm:aspect-[4/5]"
            >
              <Image
                src={pillar.image}
                alt={pillar.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Atmospheric Editorial Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/15 transition-opacity duration-500 group-hover:via-obsidian/65"
              />

              {/* Top Index */}
              <div className="absolute top-6 right-6 left-6 flex items-center justify-between border-b border-white/20 pb-3 text-[11px] tracking-[0.24em] text-gold-light uppercase">
                <span>{pillar.index}</span>
                <span>{pillar.eyebrow}</span>
              </div>

              {/* Bottom Editorial Copy */}
              <div className="relative z-10 p-7 text-white">
                <h3 className="font-serif text-3xl font-normal text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed font-light text-white/80">
                  {pillar.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase transition-all group-hover:gap-3 group-hover:border-gold">
                  {pillar.cta}
                  <ArrowUpRight className="size-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FEATURED EDITION — COLLECTOR'S BOOK SHOWCASE */}
      <section className="luxury-grain border-y border-gold/25 bg-obsidian text-white">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-[0.82fr_1.18fr]">
            {/* Sculpted Hardcover Display */}
            <div className="relative flex flex-col items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-gold/10 blur-3xl"
              />
              <div className="relative w-60 transition-transform duration-500 hover:-translate-y-2 sm:w-72">
                <BookCover book={featuredBook} />
              </div>
              <p className="mt-6 text-[10px] tracking-[0.24em] text-white/45 uppercase">
                {featuredBook.pages} Pages · ISBN {featuredBook.isbn} · London
              </p>
            </div>

            {/* Publisher Notes & Purchase */}
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-[0.26em] text-gold-light uppercase">
                  02 · Featured Publication
                </span>
              </div>

              <h2 className="mt-5 font-serif text-4xl font-normal text-white sm:text-5xl">
                {featuredBook.title}
              </h2>
              <p className="mt-2 font-serif text-xl italic text-gold-light/90">
                {featuredBook.subtitle}
              </p>

              <p className="mt-6 text-base leading-[1.8] font-light text-white/75">
                {featuredBook.synopsis}
              </p>

              <ul className="mt-7 divide-y divide-white/10 border-y border-white/10">
                {featuredBook.keyTakeaways.map((point, idx) => (
                  <li key={point} className="flex items-start gap-4 py-3.5 text-sm text-white/80">
                    <span className="font-serif text-sm italic text-gold-light">0{idx + 1}</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Format Switcher & Price */}
              <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <span className="block text-[10px] tracking-[0.22em] text-white/50 uppercase">
                    Select Format
                  </span>
                  <div className="mt-2 inline-flex border border-white/20">
                    {(["Paperback", "eBook"] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setBookFormat(fmt)}
                        className={`px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                          bookFormat === fmt
                            ? "bg-gold text-obsidian"
                            : "text-white/70 hover:text-white"
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="block text-[10px] tracking-[0.22em] text-white/50 uppercase">
                    Edition Price
                  </span>
                  <span className="font-serif text-4xl font-normal text-white">
                    £{featuredBook.price.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => addToCart(featuredBook, bookFormat)}
                  className="inline-flex items-center gap-3 bg-gold px-8 py-4 text-[11px] font-semibold tracking-[0.22em] text-obsidian uppercase transition-colors hover:bg-gold-light"
                >
                  <ShoppingBag className="size-3.5" aria-hidden="true" />
                  <span>Add {bookFormat} to Bag</span>
                </button>
                <Link
                  href="/bookstore"
                  className="inline-flex items-center gap-2 border border-white/25 px-7 py-4 text-[11px] font-semibold tracking-[0.22em] text-white uppercase transition-colors hover:border-gold hover:text-gold-light"
                >
                  <span>View All 6 Titles</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Discreet Ambient Background Video Controls */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5 text-[10px] font-medium tracking-[0.22em] text-white/60 uppercase">
            <span className="flex items-center gap-2">
              <span
                className={`size-1.5 rounded-full bg-gold-light ${
                  heroVideoPlaying ? "animate-pulse" : "opacity-40"
                }`}
              />
              <span>London · Sanctuary, Youth Hub &amp; Outreach Reel</span>
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleHeroVideo}
                aria-pressed={!heroVideoPlaying}
                className="inline-flex items-center gap-1.5 border border-white/20 bg-obsidian/65 px-3.5 py-2 text-white/80 backdrop-blur-xs transition-colors hover:border-gold hover:text-gold-light"
              >
                {heroVideoPlaying ? (
                  <>
                    <Pause className="size-3" />
                    <span>Pause Backdrop</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3 fill-current" />
                    <span>Play Backdrop</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveVideo(featuredFilm)}
                className="inline-flex items-center gap-1.5 border border-gold/50 bg-obsidian/65 px-3.5 py-2 text-gold-light backdrop-blur-xs transition-colors hover:bg-gold hover:text-obsidian"
              >
                <Play className="size-3 fill-current" />
                <span>Watch Full Film</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. UPCOMING GATHERINGS — ARCHITECTURAL EDITORIAL SCHEDULE */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-obsidian/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
              03 · Calendar &amp; Convocations
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-obsidian sm:text-5xl">
              Upcoming Gatherings &amp; <em className="text-gold-deep">Workshops</em>
            </h2>
          </div>
          <Link
            href="/ministry/events"
            className="inline-flex items-center gap-2 border-b border-obsidian pb-1 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase transition-colors hover:border-gold hover:text-gold-deep"
          >
            Full Calendar
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-obsidian/12 border-b border-obsidian/12">
          {upcomingEvents.map((evt) => {
            const registered = isRsvped(evt.id);
            return (
              <article
                key={evt.id}
                className="group grid items-center gap-6 py-9 transition-colors hover:bg-white/70 sm:px-4 lg:grid-cols-[0.9fr_1.6fr_auto]"
              >
                {/* Date & Time */}
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
                    {evt.category}
                  </p>
                  <p className="mt-2 flex items-center gap-2 font-serif text-xl font-medium text-obsidian">
                    <Calendar className="size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    <span>{evt.date}</span>
                  </p>
                  <p className="mt-1 text-xs text-muted">{evt.time}</p>
                </div>

                {/* Title & Venue */}
                <div>
                  <h3 className="font-serif text-2xl font-medium text-obsidian transition-colors group-hover:text-gold-deep sm:text-3xl">
                    {evt.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                    {evt.description}
                  </p>
                  <p className="mt-3 flex items-center gap-2 text-xs font-medium text-obsidian/75">
                    <MapPin className="size-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                    <span>{evt.location}</span>
                  </p>
                </div>

                {/* RSVP Action */}
                <div className="w-full lg:w-auto lg:justify-self-end">
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(evt)}
                    className={`inline-flex w-full items-center justify-center gap-2 px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase transition-all sm:w-auto ${
                      registered
                        ? "border border-success/40 bg-white text-success"
                        : "bg-obsidian text-gold-light hover:bg-gold hover:text-obsidian"
                    }`}
                  >
                    {registered ? (
                      <>
                        <CheckCircle2 className="size-3.5" />
                        Seat Reserved
                      </>
                    ) : (
                      <>
                        Reserve Seat
                        <ArrowRight className="size-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. SIX CORE VALUES — HAIRLINE ARCHITECTURAL MATRIX */}
      <section className="border-y border-obsidian/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
                04 · Our Ethos &amp; Character
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal text-obsidian sm:text-5xl">
                Six Enduring Values
              </h2>
            </div>
            <Link
              href="/about/mission-values"
              className="inline-flex items-center gap-2 border-b border-obsidian pb-1 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase transition-colors hover:border-gold hover:text-gold-deep"
            >
              Read Full Vision &amp; Beliefs
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid border-t border-l border-obsidian/12 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, idx) => (
              <div
                key={value.id}
                className="group border-r border-b border-obsidian/12 bg-white p-8 transition-colors duration-300 hover:bg-alabaster sm:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-lg italic text-gold-deep">
                    {romanNumerals[idx]}
                  </span>
                  <span className="h-[1px] w-8 bg-obsidian/15 transition-colors group-hover:bg-gold" />
                </div>
                <h3 className="mt-6 font-serif text-3xl font-normal text-obsidian">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{value.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6B. FILMS & PHOTOGRAPHIC ARCHIVE PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-obsidian/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
              05 · Films &amp; Photography
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-obsidian sm:text-5xl">
              Stories Captured in <em className="text-gold-deep">Motion &amp; Light</em>
            </h2>
          </div>
          <Link
            href="/media"
            className="inline-flex items-center gap-2 border-b border-obsidian pb-1 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase transition-colors hover:border-gold hover:text-gold-deep"
          >
            Explore All Films &amp; Photos
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          {/* Playable Flagship Video Card */}
          <button
            type="button"
            onClick={() => setActiveVideo(featuredFilm)}
            className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden border border-obsidian/15 bg-obsidian text-left shadow-card transition-shadow duration-500 hover:shadow-editorial sm:min-h-[420px]"
          >
            <Image
              src={featuredFilm.thumbnail}
              alt={featuredFilm.title}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/15"
            />
            <span className="absolute top-5 left-5 bg-obsidian/85 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-gold-light uppercase">
              Featured Film · {featuredFilm.durationLabel}
            </span>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-16 items-center justify-center border border-gold bg-obsidian/80 text-gold-light shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:bg-gold group-hover:text-obsidian sm:size-20">
                <Play className="ml-1 size-7 fill-current" />
              </span>
            </span>
            <div className="relative z-10 p-7 text-white">
              <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-light uppercase">
                {featuredFilm.category} · {featuredFilm.date}
              </p>
              <h3 className="mt-1.5 font-serif text-3xl font-normal text-white">
                {featuredFilm.title}
              </h3>
              <p className="mt-2 max-w-lg text-xs leading-relaxed text-white/75">
                {featuredFilm.summary}
              </p>
            </div>
          </button>

          {/* 2x2 Curated Photo Mosaic */}
          <div className="grid grid-cols-2 gap-4">
            {homeGallery.map((photo) => (
              <Link
                key={photo.id}
                href="/media#gallery"
                className="group relative aspect-[4/3] overflow-hidden border border-obsidian/12 bg-obsidian sm:aspect-auto sm:min-h-[200px]"
              >
                <Image
                  src={photo.image}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-[9px] font-semibold tracking-[0.2em] text-gold-light uppercase">
                    {photo.category}
                  </p>
                  <p className="mt-0.5 line-clamp-1 font-serif text-base font-normal text-white">
                    {photo.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. YOUTH HUB & COMMUNITY INVITATION — SPLIT EDITORIAL */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden border border-obsidian/15 bg-white shadow-editorial lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Editorial Image */}
          <div className="relative min-h-72 bg-obsidian">
            <Image
              src="/images/youth-hub.jpg"
              alt="Young people engaged in mentorship at The Remnant Resource Centre UK"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent"
            />
            <div className="absolute right-8 bottom-8 left-8 text-white">
              <p className="text-[10px] tracking-[0.26em] text-gold-light uppercase">
                RRC UK Community
              </p>
              <p className="mt-1 font-serif text-2xl font-normal">
                Where young voices find clarity, mentorship, and belonging.
              </p>
            </div>
          </div>

          {/* Right Editorial Form */}
          <div className="p-8 sm:p-12 lg:p-14">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
              06 · Stay Connected
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-obsidian sm:text-4xl">
              Join the Youth Hub &amp; <em className="text-gold-deep">Ministry Dispatch</em>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Receive free workshop invitations, curated youth life-choices guides, and conference
              announcements from Dr. Beulah.
            </p>

            {newsletterDone ? (
              <div className="mt-8 border border-success/30 bg-alabaster p-7">
                <CheckCircle2 className="size-8 text-success" />
                <h3 className="mt-3 font-serif text-2xl font-medium text-obsidian">
                  Welcome to the Community
                </h3>
                <p className="mt-2 text-sm text-muted">
                  A simulated welcome letter with upcoming workshop invitations and starter guides
                  has been prepared for your inbox.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBannerSubmit} className="mt-8 space-y-6">
                <div>
                  <label
                    htmlFor="home-banner-email"
                    className="block text-[10px] font-semibold tracking-[0.22em] text-obsidian uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="home-banner-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="your.name@example.co.uk"
                    className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="home-banner-role"
                    className="block text-[10px] font-semibold tracking-[0.22em] text-obsidian uppercase"
                  >
                    Area of Interest
                  </label>
                  <select
                    id="home-banner-role"
                    value={newsletterRole}
                    onChange={(e) => setNewsletterRole(e.target.value)}
                    className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
                  >
                    <option>Young Person (16–25) — Youth Hub &amp; Workshops</option>
                    <option>Women&apos;s Conferences &amp; Dr. Beulah&apos;s Ministry</option>
                    <option>Ministry All Christian Church Updates</option>
                    <option>Partner, Volunteer &amp; Donor News</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 bg-obsidian px-8 py-4 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
                >
                  <span>Subscribe &amp; Receive Resources</span>
                  <ArrowRight className="size-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <RsvpModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      <VideoReelModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
