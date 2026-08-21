'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-dash-border bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber font-display text-sm font-bold text-court">
            SC
          </span>
          <span className="font-display text-lg font-bold tracking-wide text-dash-text">ScoreClick</span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link href="/" className="rounded-full px-4 py-2 text-sm font-medium text-dash-text hover:bg-dash-bg">
            Home
          </Link>
          <Link
            href="/reviews"
            className="rounded-full px-4 py-2 text-sm font-medium text-dash-text hover:bg-dash-bg"
          >
            All Reviews
          </Link>

          <div className="relative" ref={ref}>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-haspopup="menu"
              className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-dash-text hover:bg-dash-bg"
            >
              Imported reviews
              <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-dash-border bg-white shadow-lg"
              >
                <Link
                  href="/reviews/trustpilot"
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 text-sm text-dash-text hover:bg-trustpilot-bg"
                >
                  <span className="h-2 w-2 rounded-full bg-trustpilot" />
                  Trustpilot
                </Link>
                <Link
                  href="/reviews/glassdoor"
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 text-sm text-dash-text hover:bg-glassdoor-bg"
                >
                  <span className="h-2 w-2 rounded-full bg-glassdoor" />
                  Glassdoor
                </Link>
              </div>
            )}
          </div>
        </nav>

        <Link
          href="/reviews/new"
          className="rounded-full bg-amber px-4 py-2 font-display text-sm font-semibold uppercase tracking-wide text-court"
        >
          Write a review
        </Link>
      </div>
    </header>
  );
}
