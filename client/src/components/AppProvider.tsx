"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { translate, type DictKey, type Lang } from "@/lib/i18n";

type Theme = "light" | "dark";

interface AppContext {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (key: DictKey, params?: Record<string, string | number>) => string;
}

const Ctx = createContext<AppContext | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("vi");
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("kb-lang") as Lang | null;
    if (savedLang) setLang(savedLang);
    const savedTheme = localStorage.getItem("kb-theme") as Theme | null;
    if (savedTheme) setTheme(savedTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("kb-lang", lang);
    document.documentElement.lang = lang;
  }, [lang, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("kb-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme, mounted]);

  const t = (key: DictKey, params?: Record<string, string | number>) =>
    translate(lang, key, params);

  return (
    <Ctx.Provider
      value={{
        lang,
        setLang,
        theme,
        toggleTheme: () => setTheme((th) => (th === "dark" ? "light" : "dark")),
        t,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
