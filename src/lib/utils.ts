import { clsx, type ClassValue } from "clsx";
import type { CSSProperties } from "react";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Staggers the `.rise` entrance animation. */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
