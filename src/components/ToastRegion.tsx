"use client";

import { CheckCircle2, Info, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function ToastRegion() {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-[60] flex w-full max-w-sm flex-col gap-3 sm:right-6 sm:bottom-6"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="animate-fade-up pointer-events-auto flex items-start gap-3 border border-gold/40 bg-obsidian px-5 py-4 text-white shadow-editorial"
        >
          {toast.tone === "info" ? (
            <Info className="mt-0.5 size-4 shrink-0 text-gold-light" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-light" aria-hidden="true" />
          )}
          <div className="min-w-0 flex-1">
            <p className="font-serif text-base font-medium text-white">{toast.title}</p>
            {toast.description && (
              <p className="mt-0.5 text-xs leading-relaxed text-white/70">{toast.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="p-1 text-white/50 hover:text-white"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
