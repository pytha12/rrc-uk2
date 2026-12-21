"use client";

import {
  Pause,
  Play,
  RotateCcw,
  Subtitles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { VideoReel } from "@/data/mockData";

interface VideoReelModalProps {
  video: VideoReel | null;
  onClose: () => void;
}

export function VideoReelModal({ video, onClose }: VideoReelModalProps) {
  if (!video) return null;
  return <VideoReelPlayer key={video.id} video={video} onClose={onClose} />;
}

function VideoReelPlayer({ video, onClose }: { video: VideoReel; onClose: () => void }) {
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [showCaptions, setShowCaptions] = useState(true);
  const [ambientOn, setAmbientOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const total = video.durationSeconds;
  const sceneCount = video.scenes.length;
  const sceneDuration = total / sceneCount;
  const sceneIndex = Math.min(sceneCount - 1, Math.floor(elapsed / sceneDuration));
  const currentScene = video.scenes[sceneIndex];
  const progressPct = Math.min(100, (elapsed / total) * 100);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 0.1 >= total) {
          setPlaying(false);
          return total;
        }
        return prev + 0.1;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [playing, total]);

  // Subtle synthesized warm ambient piano/pad chord when unmuted
  useEffect(() => {
    if (!ambientOn || !playing) {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setTargetAtTime(0.0001, audioCtxRef.current.currentTime, 0.2);
      }
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0001;
        master.connect(ctx.destination);

        // Warm D-major9 gentle pad chord (D3, A3, F#4, E4)
        const freqs = [146.83, 220.0, 293.66, 369.99];
        freqs.forEach((f) => {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.value = f;
          const g = ctx.createGain();
          g.gain.value = 0.018;
          osc.connect(g);
          g.connect(master);
          osc.start();
        });
        audioCtxRef.current = ctx;
        gainRef.current = master;
      }
      if (audioCtxRef.current.state === "suspended") {
        void audioCtxRef.current.resume();
      }
      gainRef.current?.gain.setTargetAtTime(0.45, audioCtxRef.current.currentTime, 0.4);
    } catch {
      // Ignore if audio context is unavailable
    }
  }, [ambientOn, playing]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const formatSec = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const motionClass: Record<VideoReel["scenes"][number]["motion"], string> = {
    "zoom-in": "animate-ken-burns-in",
    "zoom-out": "animate-ken-burns-out",
    "pan-left": "animate-ken-burns-left",
    "pan-right": "animate-ken-burns-right",
  };

  const handleTogglePlay = () => {
    if (elapsed >= total) {
      setElapsed(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      <button
        type="button"
        aria-label="Close video player"
        onClick={onClose}
        className="fixed inset-0 bg-obsidian/90 backdrop-blur-sm"
      />

      <div className="animate-fade-up relative z-10 flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden border border-gold/30 bg-obsidian text-white shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-7">
          <div className="min-w-0 pr-4">
            <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-light uppercase">
              {video.category} · {video.date}
            </p>
            <h2
              id="video-modal-title"
              className="truncate font-serif text-xl font-normal text-white sm:text-2xl"
            >
              {video.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="shrink-0 border border-white/20 p-2 text-white/75 transition-colors hover:border-gold hover:text-gold-light"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* 16:9 Cinema Stage */}
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          {video.scenes.map((scene, idx) => {
            const isActive = idx === sceneIndex;
            return (
              <div
                key={scene.chapterTitle}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <Image
                  src={scene.image}
                  alt={scene.chapterTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className={`object-cover ${
                    playing && isActive ? motionClass[scene.motion] : "scale-105"
                  }`}
                />
              </div>
            );
          })}

          {/* Film Letterbox Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/35"
          />

          {/* Top-Left Live Reel Badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2 border border-gold/40 bg-obsidian/75 px-3 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-gold-light uppercase backdrop-blur-xs sm:top-6 sm:left-6">
            <span
              className={`size-1.5 rounded-full bg-gold-light ${playing ? "animate-pulse" : ""}`}
            />
            <span>{currentScene.chapterTitle}</span>
          </div>

          {/* Center Pause Overlay */}
          {!playing && (
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label="Play video"
              className="absolute inset-0 flex items-center justify-center bg-obsidian/25 transition-colors hover:bg-obsidian/15"
            >
              <span className="flex size-16 items-center justify-center border border-gold bg-obsidian/85 text-gold-light shadow-2xl sm:size-20">
                {elapsed >= total ? (
                  <RotateCcw className="size-7" />
                ) : (
                  <Play className="ml-1 size-7 fill-gold-light" />
                )}
              </span>
            </button>
          )}

          {/* Lower Third & Synchronized Editorial Captions */}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 px-5 sm:bottom-7 sm:px-9">
            <div className="inline-block border-l-2 border-gold bg-obsidian/80 px-3.5 py-1.5 backdrop-blur-xs">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-light uppercase">
                {currentScene.lowerThird}
              </p>
            </div>
            {showCaptions && (
              <p className="mt-2.5 max-w-3xl bg-obsidian/75 px-4 py-2.5 font-serif text-base leading-snug text-white backdrop-blur-xs sm:text-xl">
                {currentScene.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Scrubber & Controls */}
        <div className="border-t border-white/10 bg-obsidian-elevated px-5 py-4 sm:px-7">
          {/* Interactive Progress Scrubber */}
          <div className="flex items-center gap-3">
            <span className="w-11 font-mono text-[11px] text-white/65">
              {formatSec(elapsed)}
            </span>
            <input
              type="range"
              aria-label="Seek film timeline"
              min={0}
              max={total}
              step={0.1}
              value={elapsed}
              onChange={(e) => setElapsed(Number(e.target.value))}
              className="h-1 flex-1 cursor-pointer accent-gold"
              style={{
                background: `linear-gradient(to right, #D7B97C ${progressPct}%, rgba(255,255,255,0.2) ${progressPct}%)`,
              }}
            />
            <span className="w-11 text-right font-mono text-[11px] text-white/65">
              {formatSec(total)}
            </span>
          </div>

          {/* Playback Buttons & Chapters */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-2 bg-gold px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-obsidian uppercase hover:bg-gold-light"
              >
                {playing ? (
                  <>
                    <Pause className="size-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="size-3.5 fill-obsidian" />
                    {elapsed >= total ? "Replay" : "Play"}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowCaptions((c) => !c)}
                aria-pressed={showCaptions}
                className={`inline-flex items-center gap-1.5 border px-3 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                  showCaptions
                    ? "border-gold text-gold-light"
                    : "border-white/20 text-white/60 hover:text-white"
                }`}
              >
                <Subtitles className="size-3.5" />
                CC
              </button>

              <button
                type="button"
                onClick={() => setAmbientOn((a) => !a)}
                aria-pressed={ambientOn}
                title="Toggle soft ambient underscore"
                className={`inline-flex items-center gap-1.5 border px-3 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                  ambientOn
                    ? "border-gold text-gold-light"
                    : "border-white/20 text-white/60 hover:text-white"
                }`}
              >
                {ambientOn ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />}
                <span className="hidden sm:inline">{ambientOn ? "Score On" : "Muted"}</span>
              </button>
            </div>

            {/* Chapter Jump Buttons */}
            <div className="flex flex-wrap gap-1.5">
              {video.scenes.map((scene, idx) => (
                <button
                  key={scene.chapterTitle}
                  type="button"
                  onClick={() => {
                    setElapsed(idx * sceneDuration + 0.05);
                    setPlaying(true);
                  }}
                  className={`px-2.5 py-1.5 text-[10px] font-medium tracking-[0.12em] uppercase transition-colors ${
                    idx === sceneIndex
                      ? "bg-white/15 text-gold-light"
                      : "text-white/50 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {scene.chapterTitle}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
