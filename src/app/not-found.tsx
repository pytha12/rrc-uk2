import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center">
      <p className="text-[11px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
        404 · Page Not Found
      </p>
      <h1 className="mt-4 font-serif text-5xl font-normal text-obsidian sm:text-6xl">
        This page could not be found
      </h1>
      <p className="mt-4 text-base text-muted">
        The address may have moved. Return to our homepage or explore Dr. Beulah&apos;s published
        editions.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
        >
          Return Home
        </Link>
        <Link
          href="/bookstore"
          className="border border-obsidian/20 bg-white px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase hover:border-gold"
        >
          Visit Bookstore
        </Link>
      </div>
    </section>
  );
}
