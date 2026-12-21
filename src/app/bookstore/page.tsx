"use client";

import { BookOpen, CheckCircle2, Eye, Search, ShoppingBag, Truck, X } from "lucide-react";
import { useMemo, useState } from "react";
import { BookCover } from "@/components/BookCover";
import { PageHero } from "@/components/PageHero";
import { useCms } from "@/context/CmsContext";
import { useStore } from "@/context/StoreContext";
import type { Book } from "@/data/mockData";

const formatFilters = ["All", "Paperback", "eBook"] as const;
type FormatFilter = (typeof formatFilters)[number];

export default function BookstorePage() {
  const { books, cms } = useCms();
  const { addToCart } = useStore();
  const [search, setSearch] = useState("");
  const [formatFilter, setFormatFilter] = useState<FormatFilter>("All");
  const [quickViewBook, setQuickViewBook] = useState<Book | null>(null);
  const [modalFormat, setModalFormat] = useState<"Paperback" | "eBook">("Paperback");

  const filteredBooks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return books.filter((book) => {
      const matchesFormat = formatFilter === "All" || book.format === formatFilter;
      const matchesQuery =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.subtitle.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query) ||
        book.synopsis.toLowerCase().includes(query);
      return matchesFormat && matchesQuery;
    });
  }, [books, search, formatFilter]);

  const openQuickView = (book: Book) => {
    setQuickViewBook(book);
    setModalFormat(book.format);
  };

  return (
    <>
      <PageHero
        eyebrow="RRC UK Press · Published Works"
        title="The Dr. Beulah Bookstore"
        description="Thoughtfully crafted paperbacks, devotionals, conference workbooks, and youth editions authored by Dr. Beulah. Every purchase sustains RRC UK outreach."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Refined Architectural Filter Bar */}
        <div className="flex flex-col gap-5 border-b border-obsidian/15 pb-7 md:flex-row md:items-end md:justify-between">
          <div className="relative max-w-md flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-0 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <label htmlFor="bookstore-search" className="sr-only">
              Search books
            </label>
            <input
              id="bookstore-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search titles, topics, or keywords..."
              className="w-full border-b border-obsidian/25 bg-transparent py-2.5 pr-4 pl-7 text-sm text-ink placeholder:text-muted/70 focus:border-gold focus:outline-none"
            />
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter by book format"
          >
            {formatFilters.map((fmt) => (
              <button
                key={fmt}
                type="button"
                role="tab"
                aria-selected={formatFilter === fmt}
                onClick={() => setFormatFilter(fmt)}
                className={`px-5 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                  formatFilter === fmt
                    ? "bg-obsidian text-gold-light"
                    : "border border-obsidian/15 bg-white text-muted hover:border-gold hover:text-obsidian"
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-2 text-[11px] font-medium tracking-[0.12em] text-muted uppercase lg:flex">
            <Truck className="size-4 text-gold-deep" aria-hidden="true" />
            <span>Free UK Delivery over £{cms.organization.freeShippingThreshold}</span>
          </div>
        </div>

        {/* Luxury Editorial Catalog */}
        {filteredBooks.length === 0 ? (
          <div className="mt-14 border border-obsidian/12 bg-white p-14 text-center">
            <BookOpen className="mx-auto size-10 text-muted/40" />
            <h2 className="mt-4 font-serif text-3xl font-normal text-obsidian">
              No matching editions found
            </h2>
            <p className="mt-2 text-sm text-muted">
              Try clearing your search term or viewing all formats.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setFormatFilter("All");
              }}
              className="mt-6 bg-obsidian px-7 py-3 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-obsidian-soft"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBooks.map((book) => (
              <article
                key={book.id}
                className="group flex flex-col border border-obsidian/12 bg-white transition-all duration-300 hover:border-gold/60 hover:shadow-editorial"
              >
                {/* Book Plinth */}
                <div className="relative flex justify-center border-b border-obsidian/10 bg-limestone/55 px-8 py-10">
                  <div className="w-44 transition-transform duration-500 group-hover:-translate-y-1.5 sm:w-48">
                    <BookCover book={book} />
                  </div>
                  {book.bestseller && (
                    <span className="absolute top-4 right-4 bg-obsidian px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-gold-light uppercase">
                      Bestseller
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.2em] text-gold-deep uppercase">
                    <span>{book.format}</span>
                    <span className="text-muted">{book.pages} Pages</span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-medium leading-snug text-obsidian">
                    {book.title}
                  </h2>
                  <p className="mt-1 font-serif text-sm italic text-muted">{book.subtitle}</p>
                  <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
                    {book.synopsis}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-obsidian/10 pt-5">
                    <div>
                      <span className="block text-[10px] tracking-[0.18em] text-muted uppercase">
                        GBP
                      </span>
                      <span className="font-serif text-2xl font-medium text-obsidian">
                        £{book.price.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openQuickView(book)}
                        aria-label={`Quick view ${book.title}`}
                        className="inline-flex items-center gap-1.5 border border-obsidian/15 bg-alabaster px-4 py-2.5 text-[10px] font-semibold tracking-[0.16em] text-obsidian uppercase transition-colors hover:border-gold"
                      >
                        <Eye className="size-3.5 text-gold-deep" />
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(book, book.format)}
                        className="inline-flex items-center gap-1.5 bg-obsidian px-4 py-2.5 text-[10px] font-semibold tracking-[0.16em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
                      >
                        <ShoppingBag className="size-3.5" />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Quick-View Edition Modal */}
      {quickViewBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close book details"
            onClick={() => setQuickViewBook(null)}
            className="fixed inset-0 bg-obsidian/75 backdrop-blur-xs"
          />
          <div className="animate-fade-up relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-gold/30 bg-white p-7 shadow-2xl sm:p-10">
            <button
              type="button"
              onClick={() => setQuickViewBook(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 border border-obsidian/15 p-2 text-muted hover:border-gold hover:text-obsidian"
            >
              <X className="size-4" />
            </button>

            <div className="grid items-start gap-10 md:grid-cols-[0.75fr_1.25fr]">
              <div className="mx-auto w-48 sm:w-56">
                <BookCover book={quickViewBook} />
              </div>

              <div>
                <p className="text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
                  {quickViewBook.category} · {quickViewBook.publishedYear}
                </p>
                <h2
                  id="quick-view-title"
                  className="mt-2 font-serif text-3xl font-medium text-obsidian"
                >
                  {quickViewBook.title}
                </h2>
                <p className="mt-1 font-serif text-base italic text-muted">
                  {quickViewBook.subtitle}
                </p>
                <p className="mt-2 text-xs text-muted">
                  By {quickViewBook.author} · {quickViewBook.pages} pages · ISBN{" "}
                  {quickViewBook.isbn}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-ink/85">
                  {quickViewBook.synopsis}
                </p>

                <div className="mt-6 border-t border-obsidian/10 pt-5">
                  <h3 className="text-[10px] font-semibold tracking-[0.22em] text-obsidian uppercase">
                    Key Themes
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    {quickViewBook.keyTakeaways.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <span className="block text-[10px] font-semibold tracking-[0.22em] text-obsidian uppercase">
                    Select Format
                  </span>
                  <div className="mt-2 inline-flex border border-obsidian/20">
                    {quickViewBook.availableFormats.map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setModalFormat(fmt)}
                        className={`px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                          modalFormat === fmt
                            ? "bg-obsidian text-gold-light"
                            : "bg-white text-muted hover:text-obsidian"
                        }`}
                      >
                        {fmt} — £{quickViewBook.price.toFixed(2)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-obsidian/10 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(quickViewBook, modalFormat);
                      setQuickViewBook(null);
                    }}
                    className="inline-flex items-center gap-2.5 bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
                  >
                    <ShoppingBag className="size-3.5" />
                    Add to Bag · £{quickViewBook.price.toFixed(2)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickViewBook(null)}
                    className="px-4 py-3 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase hover:text-obsidian"
                  >
                    Continue Browsing
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
