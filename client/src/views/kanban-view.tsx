'use client';

import { TriangleAlert } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

import { EmptyState } from '@/components/kanban/EmptyState';
import { KanbanBanner } from '@/components/kanban/KanbanBanner';
import { KanbanBoard } from '@/components/kanban/KanbanBoard';
import { ToolbarStatus } from '@/components/kanban/ToolbarStatus';
import {
  AUTO_PAGE_ENABLED,
  AUTO_PAGE_INTERVAL_MS,
  getBoardGeometry,
  type BoardGeometry,
} from '@/config/display';
import { getProcess } from '@/config/process-catalog';
import { useAutoPage } from '@/hooks/use-auto-page';
import {
  useElementHeight,
  useViewportHeight,
  useViewportWidth,
} from '@/hooks/use-element-height';
import { useKanbanData } from '@/hooks/use-kanban-data';
import {
  groupRowsByLine,
  paginateLineGroups,
  type LineGroup,
} from '@/lib/kanban-board';
import {
  applyTabMode,
  arrangeRowsForTabs,
  buildTabs,
  filterRowsByTab,
  orderTabsByPreset,
  resolveActiveTab,
  resolveNextTab,
} from '@/lib/kanban-tabs';
import { useAppUi } from '@/providers/app-ui-provider';
import type { KanbanRow, ProcessConfig } from '@/types/kanban';

const PAGE_PADDING =
  'px-[clamp(10px,1.1vw,26px)] pb-[clamp(7px,0.9vh,18px)] pt-[clamp(7px,0.9vh,18px)]';

const KanbanPage = () => {
  const { processId = '' } = useParams<{ processId: string }>();
  const process: ProcessConfig | undefined = getProcess(processId);
  const { t } = useAppUi();

  const viewportWidth: number = useViewportWidth();
  const viewportHeight: number = useViewportHeight();
  const geometry: BoardGeometry = useMemo(
    () => getBoardGeometry(viewportWidth, viewportHeight),
    [viewportWidth, viewportHeight],
  );

  const areaRef = useRef<HTMLDivElement>(null);
  const areaHeight: number = useElementHeight(areaRef);

  const { data, isLoading, isError, refetch } = useKanbanData(process?.id ?? '');
  const rows: KanbanRow[] = useMemo(
    () =>
      applyTabMode(
        data?.rows ?? [],
        process?.tabMode,
        process?.code ?? '',
      ),
    [data, process],
  );

  const tabs: string[] = useMemo(
    () => orderTabsByPreset(buildTabs(rows), process?.tabPreset),
    [rows, process],
  );
  const [selectedTab, setSelectedTab] = useState<string | null>(null);
  const activeTab: string | null = resolveActiveTab(tabs, selectedTab);
  const tabRows: KanbanRow[] = useMemo(
    () => arrangeRowsForTabs(filterRowsByTab(rows, activeTab)),
    [rows, activeTab],
  );

  const lineGroups: LineGroup[] = useMemo(
    () => groupRowsByLine(tabRows),
    [tabRows],
  );
  const pages: LineGroup[][] = useMemo(
    () => paginateLineGroups(lineGroups, geometry, areaHeight),
    [lineGroups, geometry, areaHeight],
  );
  /** Tổng số bản ghi của cả tab hiện tại (mọi chuyền), dùng cho chip ở footer. */
  const recordTotal: number = useMemo(
    () =>
      lineGroups.reduce(
        (sum: number, group: LineGroup): number => sum + group.recordCount,
        0,
      ),
    [lineGroups],
  );
  const pageCount: number = Math.max(1, pages.length);
  const { pageIndex, goToPage } = useAutoPage({
    pageCount,
    intervalMs: AUTO_PAGE_INTERVAL_MS,
    enabled: AUTO_PAGE_ENABLED,
    resetKey: `${processId}:${activeTab ?? ''}`,
    onLastPage: () => {
      const nextTab: string | null = resolveNextTab(rows, tabs, activeTab);
      if (nextTab !== null) {
        setSelectedTab(nextTab);
      }
    },
  });
  const pageSections: LineGroup[] = pages[pageIndex] ?? [];
  /** Số bản ghi đang hiển thị trên trang hiện tại, dùng cho chip record ở footer. */
  const recordShown: number = useMemo(
    () =>
      pageSections.reduce(
        (sum: number, group: LineGroup): number => sum + group.rows.length,
        0,
      ),
    [pageSections],
  );

  if (!process) {
    return (
      <div className={`flex h-dvh flex-col overflow-hidden bg-kb-canvas text-kb-ink ${PAGE_PADDING}`}>
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <EmptyState
            variant="error"
            icon={TriangleAlert}
            title={t('state.unknownProcessTitle')}
            description={t('state.unknownProcessHint')}
            action={
              <Link
                href="/"
                className="mt-1 inline-flex items-center rounded-lg bg-kb-surface px-4 py-1.5 text-[clamp(10px,0.85vw,18px)] font-bold text-kb-ink shadow-xs ring-1 ring-kb-line transition-all hover:text-kb-head hover:ring-kb-head"
              >
                {t('footer.home')}
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex h-dvh flex-col overflow-hidden bg-kb-canvas text-kb-ink ${PAGE_PADDING}`}
    >
      <KanbanBanner
        process={process}
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setSelectedTab}
      />

      <div
        ref={areaRef}
        className="mt-[clamp(6px,0.9vh,16px)] min-h-0 flex-1"
      >
        <KanbanBoard
          sections={pageSections}
          geometry={geometry}
          isLoading={isLoading}
          isError={isError}
          onRetry={() => {
            void refetch();
          }}
        />
      </div>

      <footer className="mt-[clamp(6px,0.9vh,16px)] shrink-0 border-t border-kb-line pt-[clamp(5px,0.7vh,12px)]">
        <ToolbarStatus
          syncedAt={data?.syncedAt}
          pageIndex={pageIndex}
          pageCount={pageCount}
          onPageChange={goToPage}
          recordTotal={recordTotal}
          recordShown={recordShown}
        />
      </footer>
    </div>
  );
};

export default KanbanPage;
