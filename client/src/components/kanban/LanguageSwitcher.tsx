'use client';

import {
  LOCALES,
  LOCALE_SHORT_LABELS,
  type Locale,
} from '@/i18n/messages';
import { useAppUi } from '@/providers/app-ui-provider';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export const LanguageSwitcher = ({ compact = false }: LanguageSwitcherProps) => {
  const { locale, setLocale, t } = useAppUi();
  const trackHeight: string = compact
    ? 'h-[clamp(28px,1.95vw,46px)]'
    : 'h-[clamp(32px,2.3vw,56px)]';
  const itemSize: string = compact
    ? 'px-[clamp(8px,0.65vw,14px)] text-[clamp(9px,0.82vw,18px)]'
    : 'px-[clamp(9px,0.75vw,16px)] text-[clamp(10px,0.95vw,21px)]';

  return (
    <div
      role="group"
      aria-label={t('footer.language')}
      className={`inline-flex ${trackHeight} items-center gap-[clamp(2px,0.2vw,4px)] rounded-full bg-kb-row-alt p-[clamp(3px,0.28vw,5px)] shadow-xs ring-1 ring-kb-line`}
    >
      {LOCALES.map((item: Locale) => {
        const isActive: boolean = item === locale;
        return (
          <button
            key={item}
            type="button"
            onClick={() => setLocale(item)}
            aria-pressed={isActive}
              className={`inline-flex h-full items-center justify-center rounded-full ${itemSize} font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kb-head/50 ${
              isActive
                ? 'bg-gradient-to-br from-kb-head to-kb-head-deep text-kb-on-head shadow-sm'
                : 'text-kb-label hover:bg-kb-surface hover:text-kb-head'
            }`}
          >
            {LOCALE_SHORT_LABELS[item]}
          </button>
        );
      })}
    </div>
  );
};
