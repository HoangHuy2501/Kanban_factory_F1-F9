'use client';

import { ProcessTabs } from '@/components/kanban/ProcessTabs';
import { resolveTabLabel } from '@/config/tab-labels';
import { useAppUi } from '@/providers/app-ui-provider';
import type { ProcessConfig } from '@/types/kanban';

interface KanbanBannerProps {
  process: ProcessConfig;
  tabs: string[];
  activeTab: string | null;
  onTabChange: (tab: string) => void;
}

export const KanbanBanner = ({
  process,
  tabs,
  activeTab,
  onTabChange,
}: KanbanBannerProps) => {
  const { locale, t } = useAppUi();
  const headline: string =
    activeTab === null
      ? process.activity[locale]
      : resolveTabLabel(process.id, activeTab, locale);

  return (
    <section className="shrink-0 rounded-[clamp(16px,1.3vw,28px)] bg-kb-surface px-[clamp(12px,1.3vw,42px)] py-[clamp(7px,1.05vh,26px)] text-kb-ink shadow-sm ring-1 ring-kb-line">
      <div className="flex flex-nowrap items-center justify-between gap-[clamp(8px,1vw,24px)]">
        <div className="flex min-w-0 flex-1 items-center gap-[clamp(8px,0.95vw,26px)]">
          <span className="font-display shrink-0 rounded-full bg-gradient-to-b from-kb-head to-kb-head-deep px-[clamp(9px,0.78vw,22px)] py-[clamp(1px,0.24vh,6px)] text-[clamp(11px,1.15vw,38px)] font-bold leading-tight tracking-[0.02em] text-kb-on-head shadow-sm ring-1 ring-kb-on-head/25">
            {process.code}
          </span>
          <h1
            title={`${t('banner.prefix')} · ${headline}`}
            className="font-display min-w-0 flex-1 truncate text-[clamp(12px,1.25vw,42px)] font-bold leading-tight"
          >
            <span className="text-kb-ink-soft">{t('banner.prefix')}</span>
            <span className="text-kb-label"> · </span>
            <span className="text-kb-head/80">{headline}</span>
          </h1>
        </div>
        {activeTab !== null && tabs.length > 1 ? (
          <div className="min-w-0 max-w-[46%] shrink-0 sm:max-w-[54%] lg:max-w-[62%]">
            <ProcessTabs
              tabs={tabs}
              activeTab={activeTab}
              onTabChange={onTabChange}
              scrollable
              renderLabel={(tab: string) => resolveTabLabel(process.id, tab, locale)}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
};
