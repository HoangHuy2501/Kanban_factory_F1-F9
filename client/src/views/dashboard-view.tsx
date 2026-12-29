'use client';

import { CalendarDays } from 'lucide-react';
import { useMemo, useState } from 'react';

import { Clock } from '@/components/kanban/Clock';
import { CONTROL_PILL_CLASS } from '@/components/kanban/control-styles';
import { DashboardHeader } from '@/components/kanban/DashboardHeader';
import { FactoryCard } from '@/components/kanban/FactoryCard';
import { LanguageSwitcher } from '@/components/kanban/LanguageSwitcher';
import { ProcessTabs } from '@/components/kanban/ProcessTabs';
import { ThemeSwitcher } from '@/components/kanban/ThemeSwitcher';
import { PROCESS_GROUPS, PROCESSES } from '@/config/process-catalog';
import { useNow } from '@/hooks/use-now';
import { formatWeekdayDate } from '@/lib/format';
import { useAppUi } from '@/providers/app-ui-provider';
import type {
  ProcessConfig,
  ProcessGroup,
  ProcessGroupId,
} from '@/types/kanban';

interface IndexedProcess {
  process: ProcessConfig;
  index: number;
}

const DashboardPage = () => {
  const { locale, t } = useAppUi();
  const now: Date = useNow();
  const [activeGroup, setActiveGroup] = useState<ProcessGroupId>('all');

  const activeGroupConfig: ProcessGroup =
    PROCESS_GROUPS.find((group: ProcessGroup) => group.id === activeGroup) ??
    PROCESS_GROUPS[0];

  const groupTabs: string[] = useMemo(
    () => PROCESS_GROUPS.map((group: ProcessGroup) => group.label),
    [],
  );

  const visibleProcesses: IndexedProcess[] = useMemo(() => {
    const allowedIds: string[] = activeGroupConfig.processIds;
    return PROCESSES.map((process: ProcessConfig, index: number) => ({
      process,
      index,
    })).filter(({ process }: IndexedProcess) =>
      allowedIds.includes(process.id),
    );
  }, [activeGroupConfig]);

  const handleTabChange = (label: string): void => {
    const found = PROCESS_GROUPS.find(
      (group: ProcessGroup) => group.label === label,
    );
    if (found) {
      setActiveGroup(found.id);
    }
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-kb-canvas text-kb-ink">
      <DashboardHeader />

      <main className="kb-rise flex min-h-0 flex-1 flex-col gap-[clamp(12px,1.8vh,32px)] px-[clamp(14px,1.6vw,36px)] py-[clamp(8px,1.1vh,22px)]">
        <ProcessTabs
          tabs={groupTabs}
          activeTab={activeGroupConfig.label}
          onTabChange={handleTabChange}
          ariaLabel={t('dashboard.groupTabs')}
        />

        <section
          aria-label="Factory processes"
          className="kb-tiles grid min-h-0 flex-1 auto-rows-[clamp(56px,9vh,200px)] content-start grid-cols-2 gap-[clamp(8px,0.9vw,20px)] max-sm:overflow-y-auto lg:grid-cols-3 xl:grid-cols-4"
        >
          {visibleProcesses.map(({ process, index }: IndexedProcess) => (
            <FactoryCard key={process.id} process={process} index={index} />
          ))}
        </section>
      </main>

      <footer className="flex shrink-0 items-center justify-between gap-[clamp(8px,1vw,24px)] px-[clamp(14px,1.6vw,36px)] pb-[clamp(8px,1vh,18px)]">
        <div
          className={CONTROL_PILL_CLASS}
          aria-label={t('footer.currentDate')}
        >
          <CalendarDays
            className="size-[clamp(15px,1.25vw,28px)] text-kb-head"
            aria-hidden="true"
          />
          <span className="tnum font-medium text-kb-ink-soft">
            {formatWeekdayDate(now, locale)}
          </span>
          <span
            className="mx-[clamp(2px,0.3vw,6px)] h-[1em] w-px bg-kb-line"
            aria-hidden="true"
          />
          <Clock className="font-medium text-kb-ink-soft" />
        </div>

        <div className="flex shrink-0 items-center gap-[clamp(4px,0.4vw,8px)]">
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>
      </footer>
    </div>
  );
};

export default DashboardPage;
