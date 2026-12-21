"use client";

import { ArrowUpRight, CheckCircle2, History, RotateCcw, Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/context/StoreContext";
import type { AdminRole, CmsRevision, CmsSiteContent } from "@/lib/cms-types";

type EditorTab = "hero" | "manifesto" | "bio" | "org";

export default function AdminCmsPage() {
  const router = useRouter();
  const { showToast } = useStore();
  const [user, setUser] = useState<{ name: string; email: string; role: AdminRole } | null>(null);
  const [cms, setCms] = useState<CmsSiteContent | null>(null);
  const [revisions, setRevisions] = useState<CmsRevision[]>([]);
  const [tab, setTab] = useState<EditorTab>("hero");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      const [meRes, cmsRes] = await Promise.all([
        fetch("/api/admin/auth/me", { cache: "no-store" }),
        fetch("/api/admin/cms", { cache: "no-store" }),
      ]);
      if (meRes.status === 401 || cmsRes.status === 401) {
        router.push("/admin/login?next=/admin/cms");
        return;
      }
      const meJson = (await meRes.json()) as {
        user: { name: string; email: string; role: AdminRole };
      };
      const cmsJson = (await cmsRes.json()) as {
        cms: CmsSiteContent;
        revisions: CmsRevision[];
      };
      setUser(meJson.user);
      setCms(cmsJson.cms);
      setRevisions(cmsJson.revisions);
    }
    void load();
  }, [router]);

  const readOnly = user?.role === "VIEWER";

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cms || readOnly) return;
    setSaving(true);
    const res = await fetch("/api/admin/cms", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cms, note: note || "Updated live page content" }),
    });
    const data = (await res.json()) as {
      cms?: CmsSiteContent;
      revisions?: CmsRevision[];
      error?: string;
    };
    setSaving(false);
    if (!res.ok) {
      showToast("Publish Failed", data.error || "Unable to save changes.", "info");
      return;
    }
    if (data.cms) setCms(data.cms);
    if (data.revisions) setRevisions(data.revisions);
    setNote("");
    showToast("Published Live", "Your changes are now live on the public website.");
  };

  const handleRollback = async (revisionId: string) => {
    if (readOnly) return;
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ revisionId }),
    });
    const data = (await res.json()) as {
      cms?: CmsSiteContent;
      revisions?: CmsRevision[];
      error?: string;
    };
    if (!res.ok) {
      showToast("Rollback Failed", data.error || "Unable to restore revision.", "info");
      return;
    }
    if (data.cms) setCms(data.cms);
    if (data.revisions) setRevisions(data.revisions);
    showToast("Revision Restored", `Site rolled back to snapshot ${revisionId}.`);
  };

  if (!cms) {
    return (
      <AdminShell user={user} title="Page & Site CMS" subtitle="Loading live page content...">
        <div className="h-96 animate-pulse border border-obsidian/10 bg-white" />
      </AdminShell>
    );
  }

  return (
    <AdminShell
      user={user}
      title="Page & Site CMS"
      subtitle="Edit live copy, hero media, announcements, and organisation settings with versioned rollback"
      actions={
        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1.5 border border-gold bg-obsidian px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-gold-light uppercase"
        >
          <span>Preview Live Home</span>
          <ArrowUpRight className="size-3.5" />
        </Link>
      }
    >
      {readOnly && (
        <div className="mb-6 border border-gold/40 bg-gold-pale/60 px-5 py-3.5 text-xs font-medium text-obsidian">
          Signed in as <strong>VIEWER</strong> (Read-Only). Sign in as Super Admin or Content
          Editor to publish CMS changes.
        </div>
      )}

      <div className="grid gap-8 xl:grid-cols-[1.4fr_0.75fr]">
        {/* Editor Panel */}
        <form onSubmit={handlePublish} className="border border-obsidian/12 bg-white shadow-card">
          {/* Section Tabs */}
          <div className="flex flex-wrap border-b border-obsidian/12 bg-alabaster/60">
            {[
              { id: "hero", label: "Home Hero & Banner" },
              { id: "manifesto", label: "Manifesto & Vision" },
              { id: "bio", label: "Dr. Beulah's Bio" },
              { id: "org", label: "Centre & Contact" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as EditorTab)}
                className={`px-5 py-3.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                  tab === item.id
                    ? "border-b-2 border-gold bg-white text-obsidian"
                    : "text-muted hover:text-obsidian"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            {tab === "hero" && (
              <>
                <div className="border border-obsidian/10 bg-alabaster/50 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                      Top Announcement Ribbon
                    </span>
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium">
                      <input
                        type="checkbox"
                        disabled={readOnly}
                        checked={cms.announcement.enabled}
                        onChange={(e) =>
                          setCms({
                            ...cms,
                            announcement: { ...cms.announcement, enabled: e.target.checked },
                          })
                        }
                        className="size-4 accent-obsidian"
                      />
                      <span>Visible on site</span>
                    </label>
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[10px] font-semibold tracking-[0.18em] text-muted uppercase">
                        Primary Ribbon Text
                      </label>
                      <input
                        type="text"
                        disabled={readOnly}
                        value={cms.announcement.primaryText}
                        onChange={(e) =>
                          setCms({
                            ...cms,
                            announcement: { ...cms.announcement, primaryText: e.target.value },
                          })
                        }
                        className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold tracking-[0.18em] text-muted uppercase">
                        Secondary Info
                      </label>
                      <input
                        type="text"
                        disabled={readOnly}
                        value={cms.announcement.secondaryText}
                        onChange={(e) =>
                          setCms({
                            ...cms,
                            announcement: { ...cms.announcement, secondaryText: e.target.value },
                          })
                        }
                        className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                      Hero Eyebrow
                    </label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={cms.hero.eyebrow}
                      onChange={(e) =>
                        setCms({ ...cms, hero: { ...cms.hero, eyebrow: e.target.value } })
                      }
                      className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium text-obsidian">
                      <input
                        type="checkbox"
                        disabled={readOnly}
                        checked={cms.hero.enableBackgroundVideo}
                        onChange={(e) =>
                          setCms({
                            ...cms,
                            hero: { ...cms.hero, enableBackgroundVideo: e.target.checked },
                          })
                        }
                        className="size-4 accent-obsidian"
                      />
                      <span>Enable Hero Ambient Background Video</span>
                    </label>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                      Headline Prefix
                    </label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={cms.hero.headlinePrefix}
                      onChange={(e) =>
                        setCms({ ...cms, hero: { ...cms.hero, headlinePrefix: e.target.value } })
                      }
                      className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold tracking-[0.18em] text-gold-deep uppercase">
                      Gold Italic Accent
                    </label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={cms.hero.headlineAccent}
                      onChange={(e) =>
                        setCms({ ...cms, hero: { ...cms.hero, headlineAccent: e.target.value } })
                      }
                      className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                      Headline Second Line
                    </label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={cms.hero.headlineSuffix}
                      onChange={(e) =>
                        setCms({ ...cms, hero: { ...cms.hero, headlineSuffix: e.target.value } })
                      }
                      className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                    Hero Subheadline
                  </label>
                  <textarea
                    rows={3}
                    disabled={readOnly}
                    value={cms.hero.subheadline}
                    onChange={(e) =>
                      setCms({ ...cms, hero: { ...cms.hero, subheadline: e.target.value } })
                    }
                    className="mt-2 w-full border border-obsidian/20 bg-alabaster/40 p-3 text-sm focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                      Primary CTA Button
                    </label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={cms.hero.primaryCtaLabel}
                      onChange={(e) =>
                        setCms({ ...cms, hero: { ...cms.hero, primaryCtaLabel: e.target.value } })
                      }
                      className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                      Secondary CTA Button
                    </label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={cms.hero.secondaryCtaLabel}
                      onChange={(e) =>
                        setCms({
                          ...cms,
                          hero: { ...cms.hero, secondaryCtaLabel: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            {tab === "manifesto" && (
              <>
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                    Manifesto Eyebrow
                  </label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={cms.manifesto.eyebrow}
                    onChange={(e) =>
                      setCms({ ...cms, manifesto: { ...cms.manifesto, eyebrow: e.target.value } })
                    }
                    className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                    Homepage Manifesto Quote
                  </label>
                  <textarea
                    rows={3}
                    disabled={readOnly}
                    value={cms.manifesto.quote}
                    onChange={(e) =>
                      setCms({ ...cms, manifesto: { ...cms.manifesto, quote: e.target.value } })
                    }
                    className="mt-2 w-full border border-obsidian/20 bg-alabaster/40 p-3 text-sm focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                    Attribution
                  </label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={cms.manifesto.attribution}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        manifesto: { ...cms.manifesto, attribution: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
              </>
            )}

            {tab === "bio" && (
              <>
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                    Dr. Beulah Pull Quote
                  </label>
                  <textarea
                    rows={2}
                    disabled={readOnly}
                    value={cms.drBeulahBio.quote}
                    onChange={(e) =>
                      setCms({ ...cms, drBeulahBio: { ...cms.drBeulahBio, quote: e.target.value } })
                    }
                    className="mt-2 w-full border border-obsidian/20 bg-alabaster/40 p-3 text-sm focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                    Opening Biography Paragraph
                  </label>
                  <textarea
                    rows={4}
                    disabled={readOnly}
                    value={cms.drBeulahBio.introParagraph}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        drBeulahBio: { ...cms.drBeulahBio, introParagraph: e.target.value },
                      })
                    }
                    className="mt-2 w-full border border-obsidian/20 bg-alabaster/40 p-3 text-sm focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                    Ministry &amp; RRC UK Narrative
                  </label>
                  <textarea
                    rows={4}
                    disabled={readOnly}
                    value={cms.drBeulahBio.rrcParagraph}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        drBeulahBio: { ...cms.drBeulahBio, rrcParagraph: e.target.value },
                      })
                    }
                    className="mt-2 w-full border border-obsidian/20 bg-alabaster/40 p-3 text-sm focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>
              </>
            )}

            {tab === "org" && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                    Centre &amp; Church Address
                  </label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={cms.organization.address}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        organization: { ...cms.organization, address: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                    Sunday Service Time
                  </label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={cms.organization.serviceTime}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        organization: { ...cms.organization, serviceTime: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                    Free UK Shipping Threshold (£)
                  </label>
                  <input
                    type="number"
                    disabled={readOnly}
                    value={cms.organization.freeShippingThreshold}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        organization: {
                          ...cms.organization,
                          freeShippingThreshold: Number(e.target.value) || 0,
                        },
                      })
                    }
                    className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                    Public Email
                  </label>
                  <input
                    type="email"
                    disabled={readOnly}
                    value={cms.organization.email}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        organization: { ...cms.organization, email: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.18em] text-obsidian uppercase">
                    Office Phone
                  </label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={cms.organization.phone}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        organization: { ...cms.organization, phone: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Publish Footer Bar */}
            <div className="flex flex-col gap-4 border-t border-obsidian/12 pt-6 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label className="block text-[10px] font-semibold tracking-[0.18em] text-muted uppercase">
                  Revision Change Note (Audit Log)
                </label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Updated Spring Conference hero banner"
                  className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={saving || readOnly}
                className="inline-flex shrink-0 items-center justify-center gap-2 bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian disabled:opacity-50"
              >
                <Save className="size-3.5" />
                <span>{saving ? "Publishing..." : "Publish Live"}</span>
              </button>
            </div>
          </div>
        </form>

        {/* Revision History & 1-Click Rollback */}
        <aside className="h-fit border border-obsidian/12 bg-white p-6 shadow-card">
          <div className="flex items-center justify-between border-b border-obsidian/10 pb-4">
            <div className="flex items-center gap-2">
              <History className="size-4 text-gold-deep" />
              <h2 className="font-serif text-2xl font-normal text-obsidian">Revision History</h2>
            </div>
            <span className="font-mono text-[10px] text-muted">{revisions.length} saved</span>
          </div>

          <ul className="mt-4 divide-y divide-obsidian/10 text-xs">
            {revisions.map((rev, idx) => (
              <li key={rev.id} className="py-4 first:pt-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold text-obsidian">
                    {rev.id}
                  </span>
                  {idx === 0 && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-success">
                      <CheckCircle2 className="size-3" />
                      Live
                    </span>
                  )}
                </div>
                <p className="mt-1 font-medium text-obsidian">{rev.note}</p>
                <p className="mt-1 text-[11px] text-muted">
                  By {rev.savedBy} · {new Date(rev.savedAt).toLocaleString("en-GB")}
                </p>
                {idx > 0 && !readOnly && (
                  <button
                    type="button"
                    onClick={() => handleRollback(rev.id)}
                    className="mt-2.5 inline-flex items-center gap-1.5 border border-obsidian/15 px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-obsidian uppercase hover:border-gold hover:text-gold-deep"
                  >
                    <RotateCcw className="size-3" />
                    Restore Snapshot
                  </button>
                )}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </AdminShell>
  );
}
