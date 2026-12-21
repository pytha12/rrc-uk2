"use client";

import { Calendar, MapPin, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/context/StoreContext";
import type { MinistryEvent } from "@/data/mockData";
import type { AdminRole } from "@/lib/cms-types";

export default function AdminEventsPage() {
  const router = useRouter();
  const { showToast } = useStore();
  const [user, setUser] = useState<{ name: string; email: string; role: AdminRole } | null>(null);
  const [events, setEvents] = useState<MinistryEvent[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "Women's Conferences" as MinistryEvent["category"],
    date: "",
    time: "10:00 AM – 03:30 PM GMT",
    location: "The Remnant Resource Centre, London",
    spotsRemaining: "60",
    description: "",
  });

  useEffect(() => {
    async function load() {
      const [meRes, evRes] = await Promise.all([
        fetch("/api/admin/auth/me", { cache: "no-store" }),
        fetch("/api/admin/events", { cache: "no-store" }),
      ]);
      if (meRes.status === 401 || evRes.status === 401) {
        router.push("/admin/login?next=/admin/events");
        return;
      }
      const me = (await meRes.json()) as { user: { name: string; email: string; role: AdminRole } };
      const data = (await evRes.json()) as { events: MinistryEvent[] };
      setUser(me.user);
      setEvents(data.events);
    }
    void load();
  }, [router]);

  const readOnly = user?.role === "VIEWER";

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (readOnly) return;
    const res = await fetch("/api/admin/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        spotsRemaining: Number(form.spotsRemaining) || 50,
        featured: true,
      }),
    });
    const data = (await res.json()) as { events?: MinistryEvent[]; error?: string };
    if (!res.ok) {
      showToast("Error", data.error || "Could not create event.", "info");
      return;
    }
    if (data.events) setEvents(data.events);
    setShowAdd(false);
    setForm({
      title: "",
      category: "Women's Conferences",
      date: "",
      time: "10:00 AM – 03:30 PM GMT",
      location: "The Remnant Resource Centre, London",
      spotsRemaining: "60",
      description: "",
    });
    showToast("Event Published", "New gathering is now live on the Events page.");
  };

  const handleDelete = async (evt: MinistryEvent) => {
    if (readOnly) return;
    const res = await fetch(`/api/admin/events?id=${encodeURIComponent(evt.id)}`, {
      method: "DELETE",
    });
    const data = (await res.json()) as { events?: MinistryEvent[] };
    if (res.ok && data.events) {
      setEvents(data.events);
      showToast("Event Removed", `"${evt.title}" removed from calendar.`);
    }
  };

  return (
    <AdminShell
      user={user}
      title="Events & Conferences"
      subtitle="Publish Women's Conferences, Youth Workshops, and Speaking Engagements live"
      actions={
        !readOnly ? (
          <button
            type="button"
            onClick={() => setShowAdd((s) => !s)}
            className="inline-flex items-center gap-1.5 bg-obsidian px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
          >
            <Plus className="size-3.5" />
            <span>Create Event</span>
          </button>
        ) : null
      }
    >
      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="mb-8 space-y-5 border border-gold/40 bg-white p-6 shadow-editorial sm:p-8"
        >
          <h2 className="font-serif text-2xl font-normal text-obsidian">
            Schedule New Gathering
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                Event Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Autumn Restoration Night"
                className="mt-1.5 w-full border-b border-obsidian/25 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as MinistryEvent["category"] })
                }
                className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
              >
                <option>Women&apos;s Conferences</option>
                <option>Speaking Engagements</option>
                <option>Community Outreach</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                Date Label *
              </label>
              <input
                type="text"
                required
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                placeholder="Saturday, 18 July 2027"
                className="mt-1.5 w-full border-b border-obsidian/25 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                Time
              </label>
              <input
                type="text"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="mt-1.5 w-full border-b border-obsidian/25 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                Venue / Location
              </label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="mt-1.5 w-full border-b border-obsidian/25 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                Available Seats
              </label>
              <input
                type="number"
                value={form.spotsRemaining}
                onChange={(e) => setForm({ ...form, spotsRemaining: e.target.value })}
                className="mt-1.5 w-full border-b border-obsidian/25 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
              Description
            </label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-2 w-full border border-obsidian/20 bg-alabaster/40 p-3 text-sm focus:border-gold focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-obsidian px-6 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
            >
              Publish Event
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {events.map((evt) => (
          <article
            key={evt.id}
            className="flex flex-col justify-between border border-obsidian/12 bg-white p-6 shadow-card"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="border border-obsidian/15 bg-alabaster px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-gold-deep uppercase">
                  {evt.category}
                </span>
                {!readOnly && (
                  <button
                    type="button"
                    onClick={() => handleDelete(evt)}
                    aria-label={`Remove ${evt.title}`}
                    className="p-1 text-muted hover:text-red-700"
                  >
                    <Trash2 className="size-4" />
                  </button>
                )}
              </div>
              <h2 className="mt-3 font-serif text-2xl font-normal text-obsidian">{evt.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">{evt.description}</p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-obsidian/10 pt-4 text-xs text-muted">
              <div className="space-y-1">
                <p className="flex items-center gap-1.5">
                  <Calendar className="size-3.5 text-gold-deep" />
                  <span>
                    {evt.date} · {evt.time}
                  </span>
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-gold-deep" />
                  <span>{evt.location}</span>
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-obsidian">
                {evt.spotsRemaining} seats left
              </span>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
