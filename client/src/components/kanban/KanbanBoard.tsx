'use client';

import { Inbox, RefreshCw, TriangleAlert } from 'lucide-react';

import { EmptyState } from '@/components/kanban/EmptyState';
import { LineSection } from '@/components/kanban/LineSection';
import { Skeleton } from '@/components/ui/skeleton';
import type { BoardGeometry } from '@/config/display';
import type { LineGroup } from '@/lib/kanban-board';
import { useAppUi } from '@/providers/app-ui-provider';

interface KanbanBoardProps {
  sections: LineGroup[];
  geometry: BoardGeometry;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

const BoardSkeleton = ({ geometry }: { geometry: BoardGeometry }) => {
  const { columns, cardHeight, headerHeight, gap, padding } = geometry;

  return (
    <>
      {[0, 1].map((panel: number) => (
        <div
          key={panel}
          className="shrink-0 rounded-[clamp(14px,1vw,24px)] bg-kb-panel"
          style={{ padding }}
        >
          <div className="flex items-center" style={{ height: headerHeight }}>
            <Skeleton className="h-[55%] w-1/4 rounded-full" />
          </div>
          <div
            className="grid"
            style={{
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
              gap,
              marginTop: gap,
            }}
          >
            {Array.from({ length: columns }).map((_, index: number) => (
              <Skeleton
                key={index}
                className="rounded-[clamp(11px,0.85vw,20px)]"
                style={{ height: cardHeight }}
              />
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

export const KanbanBoard = ({
  sections,
  geometry,
  isLoading,
  isError,
  onRetry,
}: KanbanBoardProps) => {
  const { t } = useAppUi();

  if (isLoading) {
    return (
      <div
        className="flex h-full min-h-0 flex-col overflow-hidden"
        style={{ gap: geometry.gap }}
      >
        <BoardSkeleton geometry={geometry} />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-full min-h-0 items-center justify-center overflow-hidden rounded-[clamp(14px,1vw,24px)] bg-kb-panel">
        <EmptyState
          variant="error"
          icon={TriangleAlert}
          title={t('state.errorTitle')}
          description={t('state.errorHint')}
          action={
            <button
              type="button"
              onClick={onRetry}
              className="mt-1 inline-flex items-center gap-2 rounded-full border-2 border-kb-line bg-kb-surface px-4 py-1.5 text-[clamp(10px,0.85vw,18px)] font-bold text-kb-ink transition-colors hover:border-kb-head hover:text-kb-head"
            >
              <RefreshCw className="size-[1em]" aria-hidden="true" />
              {t('state.retry')}
            </button>
          }
        />
      </div>
    );
  }

  if (sections.length === 0) {
    return (
      <div className="flex h-full min-h-0 items-center justify-center overflow-hidden rounded-[clamp(14px,1vw,24px)] bg-kb-panel">
        <EmptyState
          icon={Inbox}
          title={t('state.emptyTitle')}
          description={t('state.emptyHint')}
        />
      </div>
    );
  }

  return (
    <div
      className="flex h-full min-h-0 flex-col overflow-hidden"
      style={{ gap: geometry.gap }}
    >
      {sections.map((group: LineGroup, index: number) => (
        <LineSection
          key={`${group.dept}-${index}`}
          group={group}
          geometry={geometry}
        />
      ))}
    </div>
  );
};
