"use client";

import React, { useId } from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

/**
 * Bespoke Imperial Royal Navy & Antique Brass architectural crest uniting:
 * - Sanctuary arch (Ministry All Christian Church)
 * - Radiant dawn rays & cross of hope (Restoration / Dr. Beulah)
 * - Open book / restoration wings (RRC UK Resource Centre & Published Works)
 */
export function BrandLogo({ variant = "light", compact = false }: BrandLogoProps) {
  const isDarkSurface = variant === "dark";
  const uid = useId().replace(/:/g, "");
  const goldId = `crestGold-${uid}`;
  const bgId = `crestBg-${uid}`;
  const sheenId = `crestSheen-${uid}`;

  return (
    <div className="group flex shrink-0 items-center gap-3">
      {/* Bespoke Imperial Royal Navy & Antique Brass Emblem */}
      <div
        className={`relative flex shrink-0 items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
          compact ? "size-10" : "size-11 sm:size-12"
        }`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="size-full drop-shadow-xs"
        >
          <defs>
            <linearGradient
              id={goldId}
              x1="8"
              y1="4"
              x2="56"
              y2="60"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F4DA92" />
              <stop offset="48%" stopColor="#C89B3C" />
              <stop offset="100%" stopColor="#9A7120" />
            </linearGradient>
            <linearGradient
              id={bgId}
              x1="12"
              y1="4"
              x2="52"
              y2="60"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={isDarkSurface ? "#25457D" : "#1F3C70"} />
              <stop offset="55%" stopColor={isDarkSurface ? "#172E59" : "#152950"} />
              <stop offset="100%" stopColor={isDarkSurface ? "#0F1E3B" : "#0D1A33"} />
            </linearGradient>
            <radialGradient
              id={sheenId}
              cx="32"
              cy="20"
              r="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#E6C67A" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#E6C67A" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Outer Sanctuary Arch Shield */}
          <path
            d="M10 26 C10 13.85 19.85 4 32 4 C44.15 4 54 13.85 54 26 V54 C54 57.31 51.31 60 48 60 H16 C12.69 60 10 57.31 10 54 V26 Z"
            fill={`url(#${bgId})`}
            stroke={`url(#${goldId})`}
            strokeWidth={isDarkSurface ? "1.8" : "1.6"}
          />

          {/* Warm Inner Golden Glow Behind Cross */}
          <path
            d="M12 26 C12 14.95 20.95 6 32 6 C43.05 6 52 14.95 52 26 V53 C52 55.76 49.76 58 47 58 H17 C14.24 58 12 55.76 12 53 V26 Z"
            fill={`url(#${sheenId})`}
          />

          {/* Inner Architectural Double Hairline */}
          <path
            d="M14 26.5 C14 16.56 22.06 8.5 32 8.5 C41.94 8.5 50 16.56 50 26.5 V52.5 C50 54.43 48.43 56 46.5 56 H17.5 C15.57 56 14 54.43 14 52.5 V26.5 Z"
            stroke={`url(#${goldId})`}
            strokeOpacity="0.48"
            strokeWidth="0.9"
          />

          {/* Radiant Dawn Rays & Cross */}
          <g stroke={`url(#${goldId})`} strokeWidth="1.25" strokeLinecap="round">
            <line x1="32" y1="13" x2="32" y2="39" />
            <line x1="23" y1="24" x2="41" y2="24" />
            <line x1="25.5" y1="17.5" x2="29" y2="21" strokeOpacity="0.65" strokeWidth="1" />
            <line x1="38.5" y1="17.5" x2="35" y2="21" strokeOpacity="0.65" strokeWidth="1" />
            <line x1="21" y1="29.5" x2="25" y2="27.5" strokeOpacity="0.5" strokeWidth="1" />
            <line x1="43" y1="29.5" x2="39" y2="27.5" strokeOpacity="0.5" strokeWidth="1" />
          </g>

          {/* Luminous Brass Star Apex */}
          <circle cx="32" cy="24" r="2.5" fill="#F4DA92" />

          {/* Open Book / Restoration Wings Base */}
          <path
            d="M19 46.5 C23.5 43.2 28.2 43.5 32 46.8 C35.8 43.5 40.5 43.2 45 46.5"
            stroke={`url(#${goldId})`}
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 50.2 C25 47.6 28.8 47.9 32 50.4 C35.2 47.9 39 47.6 43 50.2"
            stroke={`url(#${goldId})`}
            strokeOpacity="0.65"
            strokeWidth="1.15"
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
          <span
            className="hidden h-1.5 w-1.5 rounded-full bg-gold sm:inline-block"
            aria-hidden="true"
          />
        </div>
        <span
          className={`mt-1 block whitespace-nowrap text-[9px] font-semibold tracking-[0.22em] uppercase ${
            isDarkSurface ? "text-gold-light" : "text-gold-deep"
          }`}
        >
          <span className="hidden sm:inline">Remnant Resource · UK</span>
          <span className="sm:hidden">RRC UK</span>
        </span>
      </div>
    </div>
  );
}
