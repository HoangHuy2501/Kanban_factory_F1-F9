'use client';

import { RotateCcw, TriangleAlert } from 'lucide-react';

const GlobalError = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => (
  <div className="flex h-dvh flex-col items-center justify-center gap-4 bg-kb-canvas px-6 text-kb-ink">
    <span className="flex size-16 items-center justify-center rounded-full bg-kb-surface ring-1 ring-kb-line">
      <TriangleAlert className="size-8 text-kb-band-red-fg" aria-hidden="true" />
    </span>
    <h1 className="font-display text-2xl font-bold">Something went wrong</h1>
    <p className="max-w-md break-words text-center text-sm text-kb-label">
      {error.message || 'Unexpected error while rendering the board.'}
    </p>
    <button
      type="button"
      onClick={reset}
      className="mt-1 inline-flex items-center gap-2 rounded-lg bg-kb-surface px-4 py-2 text-sm font-bold text-kb-ink shadow-xs ring-1 ring-kb-line transition-all hover:text-kb-head hover:ring-kb-head"
    >
      <RotateCcw className="size-4" aria-hidden="true" />
      Try again
    </button>
  </div>
);

export default GlobalError;
