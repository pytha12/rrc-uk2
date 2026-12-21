import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function PageHero({ eyebrow, title, description, cta, secondaryCta }: PageHeroProps) {
  return (
    <section className="luxury-grain editorial-grid-lines relative overflow-hidden border-b border-gold/20 bg-obsidian text-white">
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-26 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
          <p className="text-[11px] font-medium tracking-[0.26em] text-gold-light uppercase">
            {eyebrow}
          </p>
        </div>
        <h1 className="mt-5 max-w-4xl font-serif text-4xl font-normal tracking-tight text-white sm:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed font-light text-white/75 sm:text-lg">
          {description}
        </p>
        {(cta || secondaryCta) && (
          <div className="mt-9 flex flex-wrap items-center gap-4">
            {cta && (
              <Link
                href={cta.href}
                className="inline-flex items-center gap-2.5 bg-gold px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase transition-colors hover:bg-gold-light"
              >
                {cta.label}
                <ArrowRight className="size-3.5" />
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center gap-2 border border-white/25 px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:border-gold hover:text-gold-light"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
