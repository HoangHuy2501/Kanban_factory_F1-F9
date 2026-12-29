'use client';

import {
  COMPLETION_BAND_ACCENTS,
  COMPLETION_BAND_ORDER,
  COMPLETION_BAND_RANGES,
  type CompletionBand,
  type CompletionBandAccent,
} from '@/config/alert-rules';
import { useAppUi } from '@/providers/app-ui-provider';

export const CompletionLegend = () => {
  const { t } = useAppUi();

  return (
    <div
        className="inline-flex h-[clamp(28px,1.95vw,46px)] max-w-full flex-nowrap items-center gap-x-[clamp(7px,0.65vw,16px)] whitespace-nowrap rounded-full bg-kb-surface px-[clamp(10px,0.85vw,18px)] text-[clamp(10px,0.9vw,20px)] leading-none shadow-xs ring-1 ring-kb-line"
      role="list"
      aria-label={t('legend.title')}
    >
      {COMPLETION_BAND_ORDER.map((band: CompletionBand) => {
        const accent: CompletionBandAccent = COMPLETION_BAND_ACCENTS[band];
        return (
          <span
            key={band}
            role="listitem"
            className="inline-flex items-center gap-[0.4em]"
          >
            <span
              className={`size-[0.62em] shrink-0 rounded-full ${accent.bar}`}
              aria-hidden="true"
            />
            <span className="tnum font-medium text-kb-ink-soft">
              {COMPLETION_BAND_RANGES[band]}
            </span>
          </span>
        );
      })}
    </div>
  );
};
