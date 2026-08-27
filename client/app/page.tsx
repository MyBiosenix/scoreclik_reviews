'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import ReviewGridCard from '@/components/ReviewGridCard';
import { getReviews, type Review } from '@/lib/api';
import { Star } from 'lucide-react';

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
          <br className="hidden md:block" />Google, Trustpilot, &amp; Glassdoor   — together.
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

      <section className="mx-auto max-w-7xl px-6 pb-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <SourceCard
           href='/reviews'
            label="Scoreclik Solution"
            desc="Reviews clicked in right here."
            accent="#F5A623"
          />
           <SourceCard
            href="/reviews/google"
            label="Google Reviews"
            desc="Imported from your Glassdoor profile."
            accent="#0CAA8F"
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

function StarBoxes({
  score,
}: {
  score: number;
}) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => {
        const starValue = index + 1;

        const isFull = score >= starValue;

        const isHalf =
          score >= starValue - 0.5 &&
          score < starValue;

        if (isHalf) {
          return (
            <div
              key={index}
              className="relative h-[18px] w-[18px]"
            >
              {/* Empty star */}
              <Star
                size={18}
                strokeWidth={1.8}
                className="absolute inset-0 fill-gray-200 text-gray-300"
              />

              {/* Half filled star */}
              <div className="absolute inset-0 w-1/2 overflow-hidden">
                <Star
                  size={18}
                  strokeWidth={1.8}
                  className="fill-yellow-500 text-yellow-500"
                />
              </div>
            </div>
          );
        }

        return (
          <Star
            key={index}
            size={18}
            strokeWidth={1.8}
            className={
              isFull
                ? "fill-yellow-500 text-yellow-500"
                : "fill-gray-200 text-gray-300"
            }
          />
        );
      })}
    </div>
  );
}

function SourceCard({
  href,
  onClick,
  label,
  desc,
  accent,
}: {
  href?: string;
  onClick?: () => void;
  label: string;
  desc: string;
  accent: string;
}) {
  const content = (
    <>
      <div>
        <span
          className="mb-3 inline-flex h-2.5 w-2.5 rounded-full"
          style={{ background: accent }}
          aria-hidden="true"
        />

        <h3 className="font-display text-lg font-semibold text-dash-text">
          {label}
        </h3>

        <p className="mt-1 text-sm text-dash-muted">
          {desc}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <StarBoxes score={4.5} />

          <span className="text-sm font-semibold text-dash-text">
            4.5
          </span>
        </div>

        <span className="text-sm font-medium text-dash-text group-hover:underline">
          View reviews →
        </span>
      </div>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="group flex w-full flex-col justify-between rounded-2xl border border-dash-border bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full flex-col justify-between rounded-2xl border border-dash-border bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
    >
      {content}
    </button>
  );
}
