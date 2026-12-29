'use client';

import { TriangleAlert } from 'lucide-react';
import Link from 'next/link';

const NotFound = () => (
  <div className="flex h-dvh flex-col items-center justify-center gap-4 bg-kb-canvas px-6 text-kb-ink">
    <span className="flex size-16 items-center justify-center rounded-full bg-kb-surface ring-1 ring-kb-line">
      <TriangleAlert className="size-8 text-kb-head" aria-hidden="true" />
    </span>
    <h1 className="font-display text-2xl font-bold">Page not found</h1>
    <p className="max-w-md text-center text-sm text-kb-label">
      The board you are looking for does not exist. Go back to the factory
      dashboard and pick a process.
    </p>
    <Link
      href="/"
      className="mt-1 inline-flex items-center rounded-lg bg-kb-surface px-4 py-2 text-sm font-bold text-kb-ink shadow-xs ring-1 ring-kb-line transition-all hover:text-kb-head hover:ring-kb-head"
    >
      Back to dashboard
    </Link>
  </div>
);

export default NotFound;
