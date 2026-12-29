'use client';

import { Moon, Sun } from 'lucide-react';

import {
  CONTROL_BUTTON_CLASS,
  CONTROL_BUTTON_COMPACT_CLASS,
  CONTROL_ICON_CLASS,
  CONTROL_ICON_COMPACT_CLASS,
} from '@/components/kanban/control-styles';
import { useAppUi } from '@/providers/app-ui-provider';

interface ThemeSwitcherProps {
  compact?: boolean;
}

export const ThemeSwitcher = ({ compact = false }: ThemeSwitcherProps) => {
  const { theme, toggleTheme, t } = useAppUi();
  const label =
    theme === 'dark' ? t('footer.theme.toLight') : t('footer.theme.toDark');
  const buttonClass: string = compact
    ? CONTROL_BUTTON_COMPACT_CLASS
    : CONTROL_BUTTON_CLASS;
  const iconClass: string = compact
    ? CONTROL_ICON_COMPACT_CLASS
    : CONTROL_ICON_CLASS;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={buttonClass}
    >
      {theme === 'dark' ? (
        <Sun
          className={`${iconClass} transition-transform duration-300 group-hover:rotate-45`}
          aria-hidden="true"
        />
      ) : (
        <Moon
          className={`${iconClass} transition-transform duration-300 group-hover:-rotate-12`}
          aria-hidden="true"
        />
      )}
    </button>
  );
};
