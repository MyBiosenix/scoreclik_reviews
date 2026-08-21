'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import ReviewGridCard from '@/components/ReviewGridCard';
import { getReviews, type Review } from '@/lib/api';

export default function HomePage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getReviews({ limit: 8 })
      .then((data) => setReviews(data.reviews))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-dash-bg">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 pb-10 pt-14 text-center md:pt-20">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-dim">Every score, in one place</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-dash-text md:text-5xl">
          Reviews from ScoreClick,
          <br className="hidden md:block" /> Trustpilot &amp; Glassdoor — together.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-dash-muted md:text-base">
          Click in your own score, or browse what people are already saying across
          Trustpilot and Glassdoor without leaving the page.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/reviews/new"
            className="rounded-full bg-amber px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-wide text-court"
          >
            Write a review
          </Link>
          <Link
            href="/reviews"
            className="rounded-full border border-dash-border bg-white px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-wide text-dash-text"
          >
            Browse all reviews
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SourceCard
            href="/reviews"
            label="ScoreClick"
            desc="Reviews clicked in right here."
            accent="#F5A623"
          />
          <SourceCard
            href="/reviews/trustpilot"
            label="Trustpilot"
            desc="Imported from your Trustpilot profile."
            accent="#00B67A"
          />
          <SourceCard
            href="/reviews/glassdoor"
            label="Glassdoor"
            desc="Imported from your Glassdoor profile."
            accent="#0CAA8F"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.18em] text-dash-muted">
          Recent reviews
        </h2>

        {loading && <p className="text-sm text-dash-muted">Loading…</p>}

        {!loading && reviews.length === 0 && (
          <div className="rounded-2xl border border-dashed border-dash-border bg-white p-10 text-center text-sm text-dash-muted">
            No reviews yet — <Link href="/reviews/new" className="font-medium text-amber-dim">write the first one</Link>.
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {reviews.map((review) => (
            <ReviewGridCard key={review._id} review={review} accent="#F5A623" />
          ))}
        </div>
      </section>
    </div>
  );
}

function SourceCard({
  href,
  label,
  desc,
  accent,
}: {
  href: string;
  label: string;
  desc: string;
  accent: string;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col justify-between rounded-2xl border border-dash-border bg-white p-5 transition-shadow hover:shadow-md"
    >
      <div>
        <span
          className="mb-3 inline-flex h-2.5 w-2.5 rounded-full"
          style={{ background: accent }}
          aria-hidden="true"
        />
        <h3 className="font-display text-lg font-semibold text-dash-text">{label}</h3>
        <p className="mt-1 text-sm text-dash-muted">{desc}</p>
      </div>
      <span className="mt-4 text-sm font-medium text-dash-text group-hover:underline">View reviews →</span>
    </Link>
  );
}
