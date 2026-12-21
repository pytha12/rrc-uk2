"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
        Unexpected Error
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-navy">
        Something went wrong
      </h1>
      <p className="mt-4 text-base text-muted">
        Please try loading the page again, or return to the main homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-border-subtle bg-white px-6 py-3 text-sm font-semibold text-navy hover:border-gold"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
