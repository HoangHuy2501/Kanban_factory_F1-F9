'use client';

import { Factory } from 'lucide-react';

import { useAppUi } from '@/providers/app-ui-provider';

export const DashboardHeader = () => {
  const { t } = useAppUi();

  return (
    <header className="flex shrink-0 items-center gap-[clamp(9px,0.85vw,20px)] px-[clamp(14px,1.6vw,36px)] pb-[clamp(6px,0.9vh,16px)] pt-[clamp(9px,1.2vh,22px)]">
        <span className="grid h-[clamp(30px,2.4vw,76px)] w-[clamp(30px,2.4vw,76px)] shrink-0 place-items-center rounded-[clamp(14px,1.1vw,26px)] bg-gradient-to-br from-kb-head to-kb-head-deep text-kb-on-head shadow-sm">
          <Factory
            className="size-[clamp(16px,1.5vw,44px)]"
            aria-hidden="true"
          />
        </span>
        <h1 className="font-display min-w-0 truncate text-[clamp(16px,1.95vw,62px)] font-bold leading-tight tracking-tight">
        <span className="text-kb-ink">{t('brand.primary')}</span>{' '}
        <span className="text-kb-head">{t('brand.secondary')}</span>
      </h1>
    </header>
  );
};
