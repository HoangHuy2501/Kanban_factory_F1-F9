'use client';

import { CalendarDays, Clock3 } from 'lucide-react';

import { CompletionLegend } from '@/components/kanban/CompletionLegend';
import { CONTROL_PILL_COMPACT_CLASS } from '@/components/kanban/control-styles';
import { HomeButton } from '@/components/kanban/HomeButton';
import { LanguageSwitcher } from '@/components/kanban/LanguageSwitcher';
import { Pagination } from '@/components/kanban/Pagination';
import { RecordChip } from '@/components/kanban/RecordChip';
import { ThemeSwitcher } from '@/components/kanban/ThemeSwitcher';
import { useNow } from '@/hooks/use-now';
import { formatDateTime, formatTimeWithWeekday } from '@/lib/format';
import { useAppUi } from '@/providers/app-ui-provider';

interface ToolbarStatusProps {
  syncedAt?: string;
  pageIndex: number;
  pageCount: number;
  onPageChange: (index: number) => void;
  /** Tổng số bản ghi của tab đang xem (tất cả chuyền), hiển thị ở cuối thanh trạng thái. */
  recordTotal?: number;
  /** Số bản ghi đang hiển thị trên trang hiện tại của tab. */
  recordShown?: number;
}

export const ToolbarStatus = ({
  syncedAt,
  pageIndex,
  pageCount,
  onPageChange,
  recordTotal,
  recordShown,
}: ToolbarStatusProps) => {
  const { locale, t } = useAppUi();
  const now: Date = useNow();
  const syncValue: string = syncedAt
    ? formatDateTime(new Date(syncedAt))
    : t('footer.noSync');

  return (
    <div className="kb-no-scrollbar w-full overflow-x-auto">
      <div className="flex w-full items-center gap-x-[clamp(8px,0.9vw,20px)]">
        <div className="flex min-w-max flex-1 flex-nowrap items-center gap-[clamp(5px,0.7vw,14px)]">
          <div className={CONTROL_PILL_COMPACT_CLASS} title={t('footer.syncTime')}>
            <Clock3
              className="size-[clamp(12px,0.9vw,18px)] text-kb-head"
              aria-hidden="true"
            />
            <span className="truncate text-[0.82em]">
              {t('footer.syncTime')}:
            </span>
            <span className="tnum truncate font-medium text-kb-ink-soft">
              {syncValue}
            </span>
          </div>
          <div className={CONTROL_PILL_COMPACT_CLASS} title={t('footer.currentDate')}>
            <CalendarDays
              className="size-[clamp(12px,0.9vw,18px)] text-kb-head"
              aria-hidden="true"
            />
            <span className="tnum truncate font-medium text-kb-ink-soft">
              {formatTimeWithWeekday(now, locale)}
            </span>
          </div>
        </div>

        <div className="shrink-0">
          <CompletionLegend />
        </div>

        <div className="flex min-w-max flex-1 items-center justify-end gap-2">
          {recordTotal !== undefined ? (
            <RecordChip
              shown={recordShown}
              total={recordTotal}
              variant="footer"
            />
          ) : null}
            <ThemeSwitcher compact />
          <Pagination
            pageIndex={pageIndex}
            pageCount={pageCount}
            onPageChange={onPageChange}
          />
            <LanguageSwitcher compact />
          <HomeButton />
        </div>
      </div>
    </div>
  );
};
