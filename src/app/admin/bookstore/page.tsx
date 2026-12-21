"use client";

import { Download, Plus, Star, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/context/StoreContext";
import type { Book } from "@/data/mockData";
import type { AdminOrder, AdminRole } from "@/lib/cms-types";

export default function AdminBookstorePage() {
  const router = useRouter();
  const { showToast } = useStore();
  const [user, setUser] = useState<{ name: string; email: string; role: AdminRole } | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    price: "14.99",
    format: "Paperback" as "Paperback" | "eBook",
    category: "Restoration" as Book["category"],
    pages: "220",
    synopsis: "",
    bestseller: false,
  });

  useEffect(() => {
    async function load() {
      const [meRes, dataRes] = await Promise.all([
        fetch("/api/admin/auth/me", { cache: "no-store" }),
        fetch("/api/admin/books", { cache: "no-store" }),
      ]);
      if (meRes.status === 401 || dataRes.status === 401) {
        router.push("/admin/login?next=/admin/bookstore");
        return;
      }
      const me = (await meRes.json()) as { user: { name: string; email: string; role: AdminRole } };
      const data = (await dataRes.json()) as { books: Book[]; orders: AdminOrder[] };
      setUser(me.user);
      setBooks(data.books);
      setOrders(data.orders);
    }
    void load();
  }, [router]);

  const readOnly = user?.role === "VIEWER";

  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (readOnly) return;
    const res = await fetch("/api/admin/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        price: Number(form.price),
        pages: Number(form.pages),
      }),
    });
    const data = (await res.json()) as { books?: Book[]; error?: string };
    if (!res.ok) {
      showToast("Error", data.error || "Could not add book.", "info");
      return;
    }
    if (data.books) setBooks(data.books);
    setShowAdd(false);
    setForm({
      title: "",
      subtitle: "",
      price: "14.99",
      format: "Paperback",
      category: "Restoration",
      pages: "220",
      synopsis: "",
      bestseller: false,
    });
    showToast("Edition Published", "New book is now live in the Online Bookstore.");
  };

  const handleToggleFeatured = async (book: Book) => {
    if (readOnly) return;
    const res = await fetch("/api/admin/books", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: book.id, featured: !book.featured }),
    });
    const data = (await res.json()) as { books?: Book[] };
    if (res.ok && data.books) {
      setBooks(data.books);
      showToast("Spotlight Updated", `"${book.title}" homepage spotlight updated.`);
    }
  };

  const handleDeleteBook = async (book: Book) => {
    if (readOnly) return;
    const res = await fetch(`/api/admin/books?id=${encodeURIComponent(book.id)}`, {
      method: "DELETE",
    });
    const data = (await res.json()) as { books?: Book[] };
    if (res.ok && data.books) {
      setBooks(data.books);
      showToast("Edition Removed", `"${book.title}" removed from catalog.`);
    }
  };

  const handleOrderStatus = async (orderId: string, status: AdminOrder["status"]) => {
    if (readOnly) return;
    const res = await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "order", id: orderId, status }),
    });
    const data = (await res.json()) as { orders?: AdminOrder[] };
    if (res.ok && data.orders) {
      setOrders(data.orders);
      showToast("Order Updated", `${orderId} marked as ${status}.`);
    }
  };

  const exportOrdersCsv = () => {
    const rows = [
      ["Order ID", "Customer", "Email", "Items", "Total (GBP)", "Status", "Date"],
      ...orders.map((o) => [
        o.id,
        o.customerName,
        o.customerEmail,
        o.itemsSummary,
        o.totalGbp.toFixed(2),
        o.status,
        o.date,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rrc-uk-bookstore-orders.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminShell
      user={user}
      title="Bookstore & Orders"
      subtitle="Manage Dr. Beulah's live catalog, spotlight edition, and UK customer orders"
      actions={
        !readOnly ? (
          <button
            type="button"
            onClick={() => setShowAdd((s) => !s)}
            className="inline-flex items-center gap-1.5 bg-obsidian px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
          >
            <Plus className="size-3.5" />
            <span>Add New Book</span>
          </button>
        ) : null
      }
    >
      {showAdd && (
        <form
          onSubmit={handleAddBook}
          className="mb-8 space-y-5 border border-gold/40 bg-white p-6 shadow-editorial sm:p-8"
        >
          <h2 className="font-serif text-2xl font-normal text-obsidian">
            Publish New Book Edition
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                Book Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Walking in Renewed Strength"
                className="mt-1.5 w-full border-b border-obsidian/25 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                Subtitle
              </label>
              <input
                type="text"
                value={form.subtitle}
                onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                placeholder="Short descriptive subtitle"
                className="mt-1.5 w-full border-b border-obsidian/25 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                Price (GBP £) *
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="mt-1.5 w-full border-b border-obsidian/25 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                Primary Format
              </label>
              <select
                value={form.format}
                onChange={(e) =>
                  setForm({ ...form, format: e.target.value as "Paperback" | "eBook" })
                }
                className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
              >
                <option value="Paperback">Paperback</option>
                <option value="eBook">eBook</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as Book["category"] })
                }
                className="mt-1.5 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
              >
                <option>Restoration</option>
                <option>Ministry &amp; Leadership</option>
                <option>Devotional</option>
                <option>Youth</option>
                <option>Women&apos;s Ministry</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                Pages
              </label>
              <input
                type="number"
                value={form.pages}
                onChange={(e) => setForm({ ...form, pages: e.target.value })}
                className="mt-1.5 w-full border-b border-obsidian/25 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
              Synopsis
            </label>
            <textarea
              rows={2}
              value={form.synopsis}
              onChange={(e) => setForm({ ...form, synopsis: e.target.value })}
              placeholder="Book summary shown on the bookstore..."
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
              Publish Book
            </button>
          </div>
        </form>
      )}

      {/* Catalog Table */}
      <div className="border border-obsidian/12 bg-white p-6">
        <div className="border-b border-obsidian/10 pb-4">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
            Live Catalog ({books.length} Editions)
          </p>
          <h2 className="mt-1 font-serif text-2xl font-normal text-obsidian">Authored Books</h2>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead>
              <tr className="border-b border-obsidian/10 text-[10px] tracking-[0.18em] text-muted uppercase">
                <th className="py-2.5 pr-4">Title</th>
                <th className="py-2.5 pr-4">Category</th>
                <th className="py-2.5 pr-4">Format</th>
                <th className="py-2.5 pr-4">Price</th>
                <th className="py-2.5 pr-4">Homepage Spotlight</th>
                <th className="py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-obsidian/8">
              {books.map((book) => (
                <tr key={book.id}>
                  <td className="py-3.5 pr-4">
                    <p className="font-serif text-base font-medium text-obsidian">{book.title}</p>
                    <p className="text-[11px] text-muted">ISBN {book.isbn}</p>
                  </td>
                  <td className="py-3.5 pr-4 text-muted">{book.category}</td>
                  <td className="py-3.5 pr-4">{book.format}</td>
                  <td className="py-3.5 pr-4 font-serif text-base font-medium text-obsidian">
                    £{book.price.toFixed(2)}
                  </td>
                  <td className="py-3.5 pr-4">
                    <button
                      type="button"
                      disabled={readOnly}
                      onClick={() => handleToggleFeatured(book)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold uppercase ${
                        book.featured
                          ? "bg-obsidian text-gold-light"
                          : "border border-obsidian/15 text-muted hover:border-gold"
                      }`}
                    >
                      <Star className="size-3" />
                      {book.featured ? "Featured" : "Set Spotlight"}
                    </button>
                  </td>
                  <td className="py-3.5 text-right">
                    {!readOnly && (
                      <button
                        type="button"
                        onClick={() => handleDeleteBook(book)}
                        aria-label={`Delete ${book.title}`}
                        className="p-1.5 text-muted hover:text-red-700"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Orders Management */}
      <div className="mt-8 border border-obsidian/12 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-obsidian/10 pb-4">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
              Fulfilment
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal text-obsidian">Recent Orders</h2>
          </div>
          <button
            type="button"
            onClick={exportOrdersCsv}
            className="inline-flex items-center gap-1.5 border border-obsidian/15 px-4 py-2 text-[10px] font-semibold tracking-[0.16em] text-obsidian uppercase hover:border-gold"
          >
            <Download className="size-3.5 text-gold-deep" />
            Export CSV
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead>
              <tr className="border-b border-obsidian/10 text-[10px] tracking-[0.18em] text-muted uppercase">
                <th className="py-2.5 pr-4">Order Ref</th>
                <th className="py-2.5 pr-4">Customer</th>
                <th className="py-2.5 pr-4">Items</th>
                <th className="py-2.5 pr-4">Total</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-obsidian/8">
              {orders.map((ord) => (
                <tr key={ord.id}>
                  <td className="py-3.5 pr-4 font-mono font-semibold text-obsidian">{ord.id}</td>
                  <td className="py-3.5 pr-4">
                    <p className="font-medium text-obsidian">{ord.customerName}</p>
                    <p className="text-[11px] text-muted">{ord.customerEmail}</p>
                  </td>
                  <td className="py-3.5 pr-4 text-muted">{ord.itemsSummary}</td>
                  <td className="py-3.5 pr-4 font-serif text-base font-medium text-obsidian">
                    £{ord.totalGbp.toFixed(2)}
                  </td>
                  <td className="py-3.5 pr-4">
                    <select
                      disabled={readOnly}
                      value={ord.status}
                      onChange={(e) =>
                        handleOrderStatus(ord.id, e.target.value as AdminOrder["status"])
                      }
                      className="border border-obsidian/15 bg-alabaster px-2.5 py-1 text-xs font-medium text-obsidian focus:border-gold focus:outline-none"
                    >
                      <option>Processing</option>
                      <option>Dispatched</option>
                      <option>Completed</option>
                      <option>Refunded</option>
                    </select>
                  </td>
                  <td className="py-3.5 text-right font-mono text-[11px] text-muted">{ord.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
