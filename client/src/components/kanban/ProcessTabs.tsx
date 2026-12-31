'use client';

import { useEffect, useRef } from 'react';

import { useAppUi } from '@/providers/app-ui-provider';

interface ProcessTabsProps<T extends string> {
  tabs: T[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  ariaLabel?: string;
  scrollable?: boolean;
  /** Nhãn hiển thị theo ngôn ngữ; mặc định in nguyên giá trị tab. */
  renderLabel?: (tab: T) => string;
}

export const ProcessTabs = <T extends string>({
  tabs,
  activeTab,
  onTabChange,
  ariaLabel,
  scrollable = false,
  renderLabel,
}: ProcessTabsProps<T>) => {
  const { t } = useAppUi();
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollable) return;
    const active: HTMLElement | null =
      trackRef.current?.querySelector<HTMLElement>('[aria-selected="true"]') ??
      null;
    active?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'nearest',
    });
  }, [activeTab, scrollable]);

  const layoutClass: string = scrollable
    ? 'flex-nowrap overflow-x-auto kb-no-scrollbar'
    : 'flex-wrap';

  return (
    <div
      ref={trackRef}
      role="tablist"
      aria-label={ariaLabel ?? t('tabs.label')}
      className={`inline-flex w-fit max-w-full min-w-0 items-center gap-[clamp(2px,0.3vw,8px)] rounded-full bg-kb-surface/85 p-[clamp(3px,0.3vw,8px)] shadow-xs ring-1 ring-kb-line backdrop-blur-sm ${layoutClass}`}
    >
      {tabs.map((tab: T) => {
        const isActive: boolean = tab === activeTab;
        const stateClass: string = isActive
          ? 'bg-gradient-to-b from-kb-head to-kb-head-deep text-kb-on-head shadow-[0_4px_14px_-4px_var(--kb-head)] scale-[1.02]'
          : 'text-kb-label/75 hover:bg-kb-row-alt hover:text-kb-head hover:-translate-y-px';

        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab)}
            className={`font-display shrink-0 whitespace-nowrap rounded-full px-[clamp(10px,1vw,28px)] py-[clamp(4px,0.5vh,11px)] text-[clamp(11px,0.9vw,28px)] font-medium uppercase leading-tight tracking-[0.02em] transition-[color,background-color,box-shadow,transform] duration-200 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kb-head/60 ${stateClass}`}
          >
            {renderLabel ? renderLabel(tab) : tab}
          </button>
        );
      })}
    </div>
  );
};
