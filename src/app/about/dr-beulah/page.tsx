import { ArrowRight, BookOpen, Calendar, Mic } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { readCmsDb } from "@/lib/cms-store";

export const metadata: Metadata = {
  title: "Dr. Beulah's Biography",
  description:
    "Meet Dr. Beulah — ordained minister, conference speaker, preacher, teacher, author, and founder of The Remnant Resource Centre UK.",
};

const callings = [
  {
    index: "I",
    title: "Ordained Minister & Preacher",
    description:
      "Preaching the Gospel with clarity, warmth, and pastoral depth—shepherding Ministry All Christian Church and ministering across denominations.",
    icon: Mic,
  },
  {
    index: "II",
    title: "Women's Conference Host",
    description:
      "Convening restorative national gatherings where women experience emotional wholeness, spiritual renewal, and courageous leadership.",
    icon: Calendar,
  },
  {
    index: "III",
    title: "Author & Teacher",
    description:
      "Writing devotionals, conference workbooks, and youth guides crafted to mend broken hearts and restore shattered dreams.",
    icon: BookOpen,
  },
];

export default function DrBeulahPage() {
  const { cms } = readCmsDb();
  return (
    <>
      <PageHero
        eyebrow="About · Founder & Senior Minister"
        title="Dr. Beulah"
        description="Ordained minister, conference speaker, preacher, teacher, and author dedicated to lifting the downtrodden, strengthening the weak, and restoring shattered dreams."
        cta={{ label: "Invite Dr. Beulah to Speak", href: "/ministry/speaking-inquiry" }}
        secondaryCta={{ label: "Explore Her Books", href: "/bookstore" }}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-[0.82fr_1.18fr]">
          {/* Museum Portrait & Pull Quote */}
          <div className="space-y-8">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -left-3 right-3 bottom-3 hidden border border-gold/50 sm:block"
              />
              <div className="relative overflow-hidden border border-obsidian/15 bg-obsidian shadow-editorial">
                <Image
                  src="/images/dr-beulah-portrait.jpg"
                  alt="Editorial portrait of Dr. Beulah"
                  width={760}
                  height={1013}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>

            <blockquote className="border-l-2 border-gold bg-white p-7 shadow-card">
              <p className="font-serif text-xl italic leading-relaxed text-obsidian">
                &ldquo;{cms.drBeulahBio.quote}&rdquo;
              </p>
              <footer className="mt-4 text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
                — Dr. Beulah
              </footer>
            </blockquote>
          </div>

          {/* Editorial Biography */}
          <div className="space-y-7">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
                A Life Poured Into Restoration
              </p>
              <h2 className="gold-rule mt-3 font-serif text-4xl font-normal text-obsidian sm:text-5xl">
                Transforming Lives <em className="text-gold-deep">Through Action</em>
              </h2>
            </div>

            <div className="space-y-5 text-base leading-[1.85] text-ink/85">
              <p>{cms.drBeulahBio.introParagraph}</p>
              <p>{cms.drBeulahBio.ministryParagraph}</p>
              <p>{cms.drBeulahBio.rrcParagraph}</p>
              <p>
                Through her published editions—spanning devotional reflections, leadership
                workbooks, and youth empowerment guides—her teaching continues to equip families,
                fellowships, and emerging leaders worldwide.
              </p>
            </div>

            <div className="grid border-t border-l border-obsidian/12 pt-0 sm:grid-cols-3">
              {callings.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="border-r border-b border-obsidian/12 bg-white p-6"
                  >
                    <div className="flex items-center justify-between text-gold-deep">
                      <span className="font-serif text-base italic">{item.index}</span>
                      <Icon className="size-4" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-medium text-obsidian">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{item.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4 pt-3">
              <Link
                href="/ministry/teachings"
                className="inline-flex items-center gap-2.5 bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
              >
                Listen to Teachings
                <ArrowRight className="size-3.5" />
              </Link>
              <Link
                href="/about/rrc-uk"
                className="inline-flex items-center gap-2 border border-obsidian/20 bg-white px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase transition-colors hover:border-gold"
              >
                Explore RRC UK Story
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
