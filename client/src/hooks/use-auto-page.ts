'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface AutoPageOptions {
  pageCount: number;
  intervalMs: number;
  enabled: boolean;
  resetKey?: string;
  onLastPage?: () => void;
  onCycle?: () => void;
}

interface AutoPageResult {
  pageIndex: number;
  goToPage: (index: number) => void;
}

/**
 * One timer drives the whole board: every `intervalMs` it moves to the next
 * page, and from the last page it hands over to `onLastPage` (the owner switches
 * to the next tab) and restarts at page 1. `onCycle` runs on every tick so data
 * can be refreshed at the moment the view moves. Live values are read from a
 * ref, so a data refresh never restarts the timer or the current position.
 */
export const useAutoPage = ({
  pageCount,
  intervalMs,
  enabled,
  resetKey,
  onLastPage,
  onCycle,
}: AutoPageOptions): AutoPageResult => {
  const [pageIndex, setPageIndex] = useState(0);
  const [manualTick, setManualTick] = useState(0);

  const liveRef = useRef({ pageIndex, pageCount });
  const lastPageRef = useRef(onLastPage);
  const cycleRef = useRef(onCycle);

  useEffect(() => {
    liveRef.current = { pageIndex, pageCount };
    lastPageRef.current = onLastPage;
    cycleRef.current = onCycle;
  });

  useEffect(() => {
    setPageIndex(0);
  }, [resetKey]);

  useEffect(() => {
    setPageIndex((current: number) =>
      Math.min(current, Math.max(0, pageCount - 1)),
    );
  }, [pageCount]);

  useEffect(() => {
    if (!enabled) return;

    const timer = window.setInterval(() => {
      const live = liveRef.current;
      if (live.pageIndex < live.pageCount - 1) {
        setPageIndex(live.pageIndex + 1);
      } else {
        setPageIndex(0);
        lastPageRef.current?.();
      }
      cycleRef.current?.();
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [enabled, intervalMs, manualTick, resetKey]);

  const goToPage = useCallback((index: number) => {
    const last: number = Math.max(0, liveRef.current.pageCount - 1);
    setPageIndex(Math.min(Math.max(0, index), last));
    setManualTick((tick: number) => tick + 1);
  }, []);

  return { pageIndex, goToPage };
};