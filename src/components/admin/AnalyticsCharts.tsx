"use client";

import { useState } from "react";
import type { DailyAnalyticsPoint } from "@/lib/cms-types";

export function TrafficAreaChart({ data }: { data: DailyAnalyticsPoint[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  if (data.length === 0) return null;

  const width = 760;
  const height = 240;
  const padX = 28;
  const padY = 24;
  const maxVal = Math.max(...data.map((d) => d.views), 100);

  const coords = data.map((pt, i) => {
    const x = padX + (i / Math.max(1, data.length - 1)) * (width - padX * 2);
    const y = height - padY - (pt.views / maxVal) * (height - padY * 2);
    const vy = height - padY - (pt.visitors / maxVal) * (height - padY * 2);
    return { x, y, vy, pt };
  });

  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x},${c.y}`).join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1].x},${height - padY} L${coords[0].x},${height - padY} Z`;
  const visitorPath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x},${c.vy}`).join(" ");

  const active = hoveredIdx !== null ? coords[hoveredIdx] : coords[coords.length - 1];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-medium text-obsidian">
            <span className="h-2 w-2 bg-obsidian" />
            Page Views: <strong>{active.pt.views.toLocaleString()}</strong>
          </span>
          <span className="flex items-center gap-1.5 font-medium text-gold-deep">
            <span className="h-2 w-2 bg-gold" />
            Unique Visitors: <strong>{active.pt.visitors.toLocaleString()}</strong>
          </span>
        </div>
        <span className="font-mono text-[11px] text-muted">{active.pt.label}</span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-56 w-full overflow-visible"
        role="img"
        aria-label="Daily page views and visitors chart"
      >
        <defs>
          <linearGradient id="viewsFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B8924A" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#B8924A" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Horizontal Gridlines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = height - padY - ratio * (height - padY * 2);
          return (
            <line
              key={ratio}
              x1={padX}
              x2={width - padX}
              y1={y}
              y2={y}
              stroke="rgba(14,17,22,0.08)"
              strokeDasharray="3 4"
            />
          );
        })}

        <path d={areaPath} fill="url(#viewsFill)" />
        <path d={linePath} fill="none" stroke="#0E1116" strokeWidth="2.2" />
        <path
          d={visitorPath}
          fill="none"
          stroke="#B8924A"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />

        {/* Hover targets & Active Marker */}
        {coords.map((c, idx) => (
          <g key={c.pt.date}>
            <rect
              x={c.x - (width - padX * 2) / (data.length * 2)}
              y={0}
              width={(width - padX * 2) / data.length}
              height={height}
              fill="transparent"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-crosshair"
            />
          </g>
        ))}

        <line
          x1={active.x}
          x2={active.x}
          y1={padY}
          y2={height - padY}
          stroke="#B8924A"
          strokeOpacity="0.55"
        />
        <circle cx={active.x} cy={active.y} r="4.5" fill="#0E1116" stroke="#D7B97C" strokeWidth="2" />
        <circle cx={active.x} cy={active.vy} r="3.5" fill="#B8924A" />
      </svg>

      <div className="mt-2 flex justify-between px-4 font-mono text-[10px] text-muted">
        <span>{data[0]?.label}</span>
        <span>{data[Math.floor(data.length / 2)]?.label}</span>
        <span>{data[data.length - 1]?.label}</span>
      </div>
    </div>
  );
}

export function RevenueBarChart({ data }: { data: DailyAnalyticsPoint[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  if (data.length === 0) return null;

  const recent = data.slice(-14);
  const maxVal = Math.max(...recent.map((d) => d.donationsGbp + d.bookSalesGbp), 100);
  const active = hoveredIdx !== null ? recent[hoveredIdx] : recent[recent.length - 1];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-medium text-obsidian">
            <span className="h-2 w-2 bg-obsidian" />
            Donations: <strong>£{active.donationsGbp}</strong>
          </span>
          <span className="flex items-center gap-1.5 font-medium text-gold-deep">
            <span className="h-2 w-2 bg-gold" />
            Bookstore: <strong>£{active.bookSalesGbp}</strong>
          </span>
        </div>
        <span className="font-mono text-[11px] text-muted">{active.label}</span>
      </div>

      <div className="flex h-48 items-end gap-1.5 border-b border-obsidian/12 pt-4 pb-1 sm:gap-2">
        {recent.map((d, idx) => {
          const donPct = (d.donationsGbp / maxVal) * 100;
          const bookPct = (d.bookSalesGbp / maxVal) * 100;
          const isHovered = hoveredIdx === idx;
          return (
            <div
              key={d.date}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="flex h-full flex-1 cursor-pointer flex-col justify-end"
            >
              <div className="flex h-full flex-col justify-end gap-[1px]">
                <div
                  style={{ height: `${bookPct}%` }}
                  className={`w-full transition-colors ${isHovered ? "bg-gold-light" : "bg-gold"}`}
                />
                <div
                  style={{ height: `${donPct}%` }}
                  className={`w-full transition-colors ${
                    isHovered ? "bg-obsidian-soft" : "bg-obsidian"
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-2 flex justify-between font-mono text-[10px] text-muted">
        <span>{recent[0]?.label}</span>
        <span>{recent[Math.floor(recent.length / 2)]?.label}</span>
        <span>{recent[recent.length - 1]?.label}</span>
      </div>
    </div>
  );
}
