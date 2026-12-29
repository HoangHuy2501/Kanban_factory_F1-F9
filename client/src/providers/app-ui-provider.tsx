'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import {
  isLocale,
  messages,
  type Locale,
  type MessageKey,
} from '@/i18n/messages';

export type ThemeMode = 'light' | 'dark';

const LOCALE_STORAGE_KEY = 'kanban.locale';
const EN_DEFAULT_MARKER_KEY = 'kanban.locale.en-default';
const THEME_STORAGE_KEY = 'kanban.theme';

const readStoredLocale = (): Locale => {
  if (typeof window === 'undefined') return 'en';
  const stored: string | null = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  return stored && isLocale(stored) ? stored : 'en';
};

const readStoredTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'light';
  const stored: string | null = window.localStorage.getItem(THEME_STORAGE_KEY);
  return stored === 'dark' ? 'dark' : 'light';
};

const applyTheme = (theme: ThemeMode): void => {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.style.colorScheme = theme;
};

interface AppUiContextValue {
  locale: Locale;
  theme: ThemeMode;
  setLocale: (locale: Locale) => void;
  toggleTheme: () => void;
  t: (key: MessageKey) => string;
}

const AppUiContext = createContext<AppUiContextValue | null>(null);

export const AppUiProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale);
  const [theme, setTheme] = useState<ThemeMode>(readStoredTheme);

  useEffect(() => {
    applyTheme(theme);
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    if (window.localStorage.getItem(EN_DEFAULT_MARKER_KEY)) return;
    window.localStorage.setItem(EN_DEFAULT_MARKER_KEY, '1');
    setLocaleState('en');
  }, []);

  useEffect(() => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);
  const toggleTheme = useCallback(
    () => setTheme((current: ThemeMode) => (current === 'dark' ? 'light' : 'dark')),
    [],
  );

  const value = useMemo<AppUiContextValue>(
    () => ({
      locale,
      theme,
      setLocale,
      toggleTheme,
      t: (key: MessageKey) => messages[locale][key],
    }),
    [locale, theme, setLocale, toggleTheme],
  );

  return <AppUiContext.Provider value={value}>{children}</AppUiContext.Provider>;
};

export const useAppUi = (): AppUiContextValue => {
  const context = useContext(AppUiContext);
  if (!context) {
    throw new Error('useAppUi must be used inside AppUiProvider');
  }
  return context;
};
