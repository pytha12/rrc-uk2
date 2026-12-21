"use client";

import { EyeOff, Palette } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HomeClient } from "@/components/HomeClient";
import { themePresets, type ThemeId } from "@/lib/themes";

export const THEME_STORAGE_KEY = "rrc_uk_preview_theme";

export function ThemePreviewPage({ themeId }: { themeId: ThemeId }) {
  const [minimized, setMinimized] = useState(false);
  const activePreset = themePresets.find((t) => t.id === themeId) ?? themePresets[0];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeId);
    try {
      window.sessionStorage.setItem(THEME_STORAGE_KEY, themeId);
    } catch {
      // Ignore storage errors
    }
  }, [themeId]);

  return (
    <>
      <HomeClient />

      {/* Floating Luxury Theme Comparison Dock */}
      <div className="fixed bottom-4 left-4 z-40 max-w-[calc(100vw-2rem)] sm:bottom-6 sm:left-6">
        {minimized ? (
          <button
            type="button"
            onClick={() => setMinimized(false)}
            className="inline-flex items-center gap-2 border border-gold/50 bg-obsidian px-4 py-2.5 text-[10px] font-semibold tracking-[0.2em] text-gold-light uppercase shadow-2xl hover:bg-obsidian-soft"
          >
            <Palette className="size-3.5" />
            <span>
              Theme {activePreset.code}: {activePreset.name}
            </span>
          </button>
        ) : (
          <div className="animate-fade-up border border-gold/40 bg-obsidian/95 p-4 text-white shadow-2xl backdrop-blur-md sm:w-[430px] sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.24em] text-gold-light uppercase">
                  <Palette className="size-3" />
                  <span>Theme Teaser · {activePreset.code} of 16</span>
                </p>
                <p className="mt-1 font-serif text-xl font-normal text-white">
                  {activePreset.name}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-white/65">
                  {activePreset.vibe}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMinimized(true)}
                aria-label="Hide theme switcher"
                className="border border-white/15 p-1.5 text-white/60 hover:border-gold hover:text-gold-light"
              >
                <EyeOff className="size-3.5" />
              </button>
            </div>

            {/* 16 Theme Buttons (4x4) with Live Color Swatches */}
            <div className="mt-4 grid grid-cols-4 gap-1.5">
              {themePresets.map((preset) => {
                const isCurrent = preset.id === themeId;
                return (
                  <Link
                    key={preset.id}
                    href={`/${preset.id}`}
                    className={`flex flex-col items-center border p-2 transition-all ${
                      isCurrent
                        ? "border-gold bg-white/12"
                        : "border-white/15 bg-white/4 hover:border-gold/60"
                    }`}
                  >
                    <div className="flex -space-x-1">
                      {preset.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="size-3.5 rounded-full border border-white/30"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <span
                      className={`mt-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase ${
                        isCurrent ? "text-gold-light" : "text-white/70"
                      }`}
                    >
                      {preset.code}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
