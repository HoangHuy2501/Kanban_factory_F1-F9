'use client';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

import { FitText } from '@/components/kanban/FitText';
import {
  ACCENT_CLASSES,
  CATEGORY_META,
} from '@/config/process-catalog';
import { useAppUi } from '@/providers/app-ui-provider';
import type { ProcessConfig } from '@/types/kanban';

interface FactoryCardProps {
  process: ProcessConfig;
  index: number;
}

const TILE_TITLE_FONT = 'clamp(12px,min(1.12vw,2.2vh),40px)';
const TILE_TITLE_FONT_MIN = 'clamp(9px,min(0.82vw,1.7vh),28px)';
const TILE_SUB_FONT = 'clamp(8px,min(0.7vw,1.35vh),26px)';
const TILE_SUB_FONT_MIN = 'clamp(7px,min(0.58vw,1.1vh),20px)';

export const FactoryCard = ({ process, index }: FactoryCardProps) => {
  const { locale, t } = useAppUi();
  const meta = CATEGORY_META[process.category];
  const accent = ACCENT_CLASSES[process.accent];
  const Icon = meta.icon;
  const ariaLabel: string = t('aria.openProcess').replace('{name}', process.code);
  const indexLabel: string = String(index + 1).padStart(2, '0');

  return (
    <Link
      href={`/kanban/${process.id}`}
      aria-label={ariaLabel}
      title={ariaLabel}
      className="group relative flex min-h-0 flex-row items-center gap-[clamp(8px,min(0.8vw,1.6vh),18px)] overflow-hidden rounded-[clamp(16px,min(1.4vw,2.6vh),28px)] bg-kb-surface p-[clamp(8px,min(0.8vw,1.4vh),20px)] shadow-sm ring-1 ring-kb-line transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-kb-head/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kb-head/60"
    >
      <span
        className={`grid h-[clamp(28px,min(2.6vw,4vh),72px)] w-[clamp(28px,min(2.6vw,4vh),72px)] shrink-0 place-items-center rounded-[clamp(12px,min(1vw,2vh),24px)] ${accent.tile} ${accent.icon}`}
      >
        <Icon
          className="size-[clamp(15px,min(1.4vw,2.2vh),44px)]"
          aria-hidden="true"
        />
      </span>

      <span className="min-w-0 flex-1">
        <FitText
          text={process.code}
          className="font-display font-bold leading-tight text-kb-ink"
          baseFontSize={TILE_TITLE_FONT}
          minFontSize={TILE_TITLE_FONT_MIN}
        />
        <FitText
          text={meta.lineLabel[locale]}
          className="mt-[2px] font-normal leading-tight text-kb-ink-soft"
          baseFontSize={TILE_SUB_FONT}
          minFontSize={TILE_SUB_FONT_MIN}
        />
      </span>

      <span
        className={`tnum font-display hidden shrink-0 text-[clamp(14px,min(1.2vw,2.2vh),44px)] font-bold leading-none opacity-35 sm:block ${accent.icon}`}
        aria-hidden="true"
      >
        {indexLabel}
      </span>
      <span
        className={`hidden h-[clamp(26px,min(2.1vw,3.4vh),68px)] w-[clamp(26px,min(2.1vw,3.4vh),68px)] shrink-0 place-items-center rounded-[clamp(11px,min(0.85vw,1.7vh),22px)] transition-transform group-hover:translate-x-0.5 sm:grid ${accent.tile} ${accent.icon}`}
        aria-hidden="true"
      >
        <ChevronRight
          className="size-[clamp(14px,min(1.25vw,2vh),42px)]"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
};
