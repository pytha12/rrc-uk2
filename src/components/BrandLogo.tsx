import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

/**
 * Bespoke architectural crest uniting:
 * - Sanctuary arch (Ministry All Christian Church)
 * - Rising dawn rays & cross of hope (Restoration / Dr. Beulah)
 * - Open book / laurel foundation (RRC UK Resource Centre & Published Works)
 */
export function BrandLogo({ variant = "light", compact = false }: BrandLogoProps) {
  const isDarkSurface = variant === "dark";

  return (
    <div className="group flex shrink-0 items-center gap-3">
      {/* Bespoke Emblem */}
      <div
        className={`relative flex shrink-0 items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
          compact ? "size-10" : "size-11 sm:size-12"
        }`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="size-full"
        >
          <defs>
            <linearGradient id="crestGold" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EBD08A" />
              <stop offset="50%" stopColor="#C4953C" />
              <stop offset="100%" stopColor="#946D22" />
            </linearGradient>
            <linearGradient id="crestBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#172A4D" />
              <stop offset="100%" stopColor="#0A1428" />
            </linearGradient>
          </defs>

          {/* Outer Sanctuary Arch Shield */}
          <path
            d="M10 26 C10 13.85 19.85 4 32 4 C44.15 4 54 13.85 54 26 V54 C54 57.31 51.31 60 48 60 H16 C12.69 60 10 57.31 10 54 V26 Z"
            fill="url(#crestBg)"
            stroke="url(#crestGold)"
            strokeWidth="1.5"
          />

          {/* Inner Architectural Double Hairline */}
          <path
            d="M14 26.5 C14 16.56 22.06 8.5 32 8.5 C41.94 8.5 50 16.56 50 26.5 V52.5 C50 54.43 48.43 56 46.5 56 H17.5 C15.57 56 14 54.43 14 52.5 V26.5 Z"
            stroke="url(#crestGold)"
            strokeOpacity="0.4"
            strokeWidth="0.8"
          />

          {/* Radiant Dawn Rays (Restoration & Hope) */}
          <g stroke="url(#crestGold)" strokeWidth="1" strokeLinecap="round" opacity="0.85">
            <line x1="32" y1="13" x2="32" y2="39" />
            <line x1="23" y1="24" x2="41" y2="24" />
            <line x1="25.5" y1="17.5" x2="29" y2="21" opacity="0.6" />
            <line x1="38.5" y1="17.5" x2="35" y2="21" opacity="0.6" />
            <line x1="21" y1="29.5" x2="25" y2="27.5" opacity="0.45" />
            <line x1="43" y1="29.5" x2="39" y2="27.5" opacity="0.45" />
          </g>

          {/* Luminous Star / Apex Accent */}
          <circle cx="32" cy="24" r="2.2" fill="#E6CC94" />

          {/* Open Book / Restoration Wings Base */}
          <path
            d="M19 46.5 C23.5 43.2 28.2 43.5 32 46.8 C35.8 43.5 40.5 43.2 45 46.5"
            stroke="url(#crestGold)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 50 C25 47.4 28.8 47.7 32 50.2 C35.2 47.7 39 47.4 43 50"
            stroke="url(#crestGold)"
            strokeOpacity="0.6"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Editorial Wordmark */}
      <div className="leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`whitespace-nowrap font-serif text-xl font-semibold tracking-tight sm:text-[1.4rem] ${
              isDarkSurface ? "text-white" : "text-obsidian"
            }`}
          >
            Dr. Beulah
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-gold sm:inline-block" aria-hidden="true" />
        </div>
        <span
          className={`mt-1 block whitespace-nowrap text-[9px] font-medium tracking-[0.22em] uppercase ${
            isDarkSurface ? "text-gold-light/85" : "text-muted"
          }`}
        >
          <span className="hidden sm:inline">Remnant Resource · UK</span>
          <span className="sm:hidden">RRC UK</span>
        </span>
      </div>
    </div>
  );
}
