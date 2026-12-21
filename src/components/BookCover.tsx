import type { Book } from "@/data/mockData";

interface BookCoverProps {
  book: Book;
  compact?: boolean;
}

const luxuryPalettes: Record<string, { bg: string; accent: string; badge: string }> = {
  "book-1": { bg: "linear-gradient(155deg, #161B24 0%, #0A0D12 100%)", accent: "#D7B97C", badge: "Edition I" },
  "book-2": { bg: "linear-gradient(155deg, #1B2926 0%, #0E1715 100%)", accent: "#D7B97C", badge: "Edition II" },
  "book-3": { bg: "linear-gradient(155deg, #2D212A 0%, #150F14 100%)", accent: "#E3C996", badge: "Devotional" },
  "book-4": { bg: "linear-gradient(155deg, #24211D 0%, #110F0D 100%)", accent: "#D7B97C", badge: "Edition IV" },
  "book-5": { bg: "linear-gradient(155deg, #17232E 0%, #0B1219 100%)", accent: "#D7B97C", badge: "Youth Edition" },
  "book-6": { bg: "linear-gradient(155deg, #2B1F23 0%, #140E10 100%)", accent: "#E2C68F", badge: "Workbook" },
};

export function BookCover({ book, compact = false }: BookCoverProps) {
  const palette = luxuryPalettes[book.id] ?? luxuryPalettes["book-1"];

  return (
    <div
      className={`relative aspect-[2/3] w-full overflow-hidden rounded-[3px] select-none ${
        compact ? "p-2 shadow-md" : "p-6 shadow-[var(--shadow-book)]"
      }`}
      style={{ background: palette.bg }}
    >
      {/* Realistic Hardcover Spine Groove & Paper Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/55 via-white/12 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[11px] w-[1px] bg-black/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[2px] bg-gradient-to-l from-white/25 to-transparent"
      />

      {/* Double Foil-Stamped Frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute border border-gold-light/40 ${
          compact ? "inset-1.5" : "inset-3.5"
        }`}
      />
      {!compact && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[18px] border border-gold-light/18"
        />
      )}

      {/* Bespoke Foil Engraving Motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 300"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        fill="none"
      >
        {book.coverMotif === "rays" && (
          <g stroke={palette.accent} strokeWidth="0.75">
            <circle cx="100" cy="195" r="34" />
            <circle cx="100" cy="195" r="62" strokeDasharray="2 5" />
            <line x1="100" y1="115" x2="100" y2="275" />
            <line x1="30" y1="195" x2="170" y2="195" />
            <line x1="50" y1="145" x2="150" y2="245" />
            <line x1="150" y1="145" x2="50" y2="245" />
          </g>
        )}
        {book.coverMotif === "arch" && (
          <g stroke={palette.accent} strokeWidth="0.85">
            <path d="M46 270 V148 A54 54 0 0 1 154 148 V270" />
            <path d="M62 270 V155 A38 38 0 0 1 138 155 V270" strokeDasharray="3 4" />
          </g>
        )}
        {book.coverMotif === "horizon" && (
          <g stroke={palette.accent} strokeWidth="0.85">
            <line x1="24" y1="215" x2="176" y2="215" />
            <path d="M58 215 A42 42 0 0 1 142 215" />
            <path d="M40 215 A60 60 0 0 1 160 215" strokeDasharray="2 5" />
          </g>
        )}
        {book.coverMotif === "botanical" && (
          <g stroke={palette.accent} strokeWidth="0.85">
            <path d="M100 264 V128" />
            <path d="M100 222 C74 208 66 184 80 166 C94 180 100 202 100 222 Z" />
            <path d="M100 198 C126 184 134 160 120 142 C106 156 100 178 100 198 Z" />
          </g>
        )}
        {book.coverMotif === "compass" && (
          <g stroke={palette.accent} strokeWidth="0.85">
            <circle cx="100" cy="198" r="46" />
            <polygon points="100,136 110,198 100,260 90,198" />
            <polygon points="40,198 100,188 160,198 100,208" />
          </g>
        )}
        {book.coverMotif === "crown" && (
          <g stroke={palette.accent} strokeWidth="0.85">
            <path d="M50 226 L64 170 L100 196 L136 170 L150 226 Z" />
            <circle cx="100" cy="154" r="5" />
            <line x1="50" y1="238" x2="150" y2="238" />
          </g>
        )}
      </svg>

      {/* Publisher Typography */}
      <div className="relative z-10 flex h-full flex-col justify-between pl-1 text-center">
        <div>
          {!compact && (
            <p className="text-[9px] font-medium tracking-[0.28em] text-gold-light uppercase">
              {palette.badge}
            </p>
          )}
          <h4
            className={`font-serif font-normal text-[#F7F3EA] ${
              compact
                ? "mt-1 line-clamp-3 text-[9px] leading-tight"
                : "mt-4 text-[1.35rem] leading-[1.15] sm:text-[1.45rem]"
            }`}
          >
            {book.title}
          </h4>
          {!compact && (
            <p className="mx-auto mt-2.5 line-clamp-2 max-w-[90%] font-serif text-xs italic leading-snug text-white/65">
              {book.subtitle}
            </p>
          )}
        </div>

        <div className={compact ? "" : "border-t border-gold-light/25 pt-3"}>
          <p
            className={`font-medium tracking-[0.24em] text-gold-light uppercase ${
              compact ? "text-[7px]" : "text-[10px]"
            }`}
          >
            {book.author}
          </p>
          {!compact && (
            <p className="mt-0.5 text-[8px] tracking-[0.2em] text-white/40 uppercase">
              RRC UK Press · London
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
