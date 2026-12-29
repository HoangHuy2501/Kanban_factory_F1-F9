'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { CONTROL_ICON_COMPACT_CLASS } from '@/components/kanban/control-styles';
import { useAppUi } from '@/providers/app-ui-provider';

interface PaginationProps {
  pageIndex: number;
  pageCount: number;
  onPageChange: (index: number) => void;
}

const NAV_BUTTON_CLASS =
  'inline-flex h-[clamp(22px,1.5vw,34px)] w-[clamp(22px,1.5vw,34px)] items-center justify-center rounded-full text-kb-ink-soft transition-colors hover:bg-kb-row-alt hover:text-kb-head focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kb-head/50 disabled:pointer-events-none disabled:opacity-35';

export const Pagination = ({
  pageIndex,
  pageCount,
  onPageChange,
}: PaginationProps) => {
  const { t } = useAppUi();

  if (pageCount <= 1) return null;

  return (
    <div className="inline-flex h-[clamp(28px,1.95vw,46px)] shrink-0 items-center gap-[clamp(2px,0.2vw,4px)] rounded-full bg-kb-surface p-[clamp(3px,0.24vw,5px)] shadow-xs ring-1 ring-kb-line">
      <button
        type="button"
        aria-label={t('pagination.previous')}
        title={t('pagination.previous')}
        onClick={() => onPageChange(pageIndex - 1)}
        disabled={pageIndex <= 0}
        className={NAV_BUTTON_CLASS}
      >
        <ChevronLeft className={CONTROL_ICON_COMPACT_CLASS} aria-hidden="true" />
      </button>
      <span className="tnum whitespace-nowrap px-[clamp(2px,0.3vw,6px)] text-[clamp(10px,0.8vw,18px)] font-medium text-kb-ink-soft">
        {pageIndex + 1} / {pageCount}
      </span>
      <button
        type="button"
        aria-label={t('pagination.next')}
        title={t('pagination.next')}
        onClick={() => onPageChange(pageIndex + 1)}
        disabled={pageIndex >= pageCount - 1}
        className={NAV_BUTTON_CLASS}
      >
        <ChevronRight className={CONTROL_ICON_COMPACT_CLASS} aria-hidden="true" />
      </button>
    </div>
  );
};
