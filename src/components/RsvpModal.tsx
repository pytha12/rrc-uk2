"use client";

import { Calendar, CheckCircle2, MapPin, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useStore } from "@/context/StoreContext";
import type { MinistryEvent } from "@/data/mockData";

interface RsvpModalProps {
  event: MinistryEvent | null;
  onClose: () => void;
}

export function RsvpModal({ event, onClose }: RsvpModalProps) {
  if (!event) return null;
  return <RsvpModalContent key={event.id} event={event} onClose={onClose} />;
}

function RsvpModalContent({
  event,
  onClose,
}: {
  event: MinistryEvent;
  onClose: () => void;
}) {
  const { addRsvp, isRsvped } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [guests, setGuests] = useState(1);
  const [done, setDone] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const alreadyRegistered = isRsvped(event.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    addRsvp({
      eventId: event.id,
      eventTitle: event.title,
      name: name.trim(),
      email: email.trim(),
      guests,
    });
    setDone(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <button
        type="button"
        aria-label="Close RSVP dialog"
        onClick={onClose}
        className="fixed inset-0 bg-obsidian/75 backdrop-blur-xs"
      />
      <div className="animate-fade-up relative z-10 w-full max-w-lg border border-gold/30 bg-white p-7 shadow-2xl sm:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 border border-obsidian/15 p-2 text-muted hover:border-gold hover:text-obsidian"
        >
          <X className="size-4" />
        </button>

        <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
          {event.category}
        </p>
        <h2 id="rsvp-modal-title" className="mt-2 font-serif text-3xl font-medium text-obsidian">
          {event.title}
        </h2>
        <div className="mt-4 space-y-1.5 border-y border-obsidian/10 py-3.5 text-xs text-muted">
          <p className="flex items-center gap-2">
            <Calendar className="size-3.5 text-gold-deep" aria-hidden="true" />
            <span>
              {event.date} · {event.time}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="size-3.5 text-gold-deep" aria-hidden="true" />
            <span>{event.location}</span>
          </p>
        </div>

        {done || alreadyRegistered ? (
          <div className="mt-6 border border-success/30 bg-alabaster p-6 text-center">
            <CheckCircle2 className="mx-auto size-9 text-success" />
            <h3 className="mt-3 font-serif text-2xl font-medium text-obsidian">
              Your Seat Is Reserved
            </h3>
            <p className="mt-2 text-sm text-muted">
              Your RSVP is saved in this browser. A simulated confirmation with arrival details
              has been prepared.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 bg-obsidian px-7 py-3 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-obsidian-soft"
            >
              Return
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="rsvp-name"
                className="block text-[11px] font-semibold tracking-[0.16em] text-obsidian uppercase"
              >
                Full Name
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Grace Adeyemi"
                className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="rsvp-email"
                className="block text-[11px] font-semibold tracking-[0.16em] text-obsidian uppercase"
              >
                Email Address
              </label>
              <input
                id="rsvp-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.co.uk"
                className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="rsvp-guests"
                className="block text-[11px] font-semibold tracking-[0.16em] text-obsidian uppercase"
              >
                Attendees
              </label>
              <select
                id="rsvp-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm text-ink focus:border-gold focus:outline-none"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase hover:text-obsidian"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-obsidian px-7 py-3 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
              >
                Confirm RSVP
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
