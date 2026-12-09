"use client";

import { Sun, Moon } from "lucide-react";
import { LANGS } from "@/lib/i18n";
import { useApp } from "./AppProvider";
import { cn } from "@/lib/format";

export default function Controls() {
  const { lang, setLang, theme, toggleTheme, t } = useApp();

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1 rounded-lg bg-soft p-1 ring-1 ring-line">
        {LANGS.map((l) => (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            aria-pressed={lang === l.code}
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-semibold transition",
              lang === l.code
                ? "control-active"
                : "text-ink-500 hover:text-ink-900"
            )}
          >
            {l.label}
          </button>
        ))}
      </div>
      <button
        onClick={toggleTheme}
        aria-label={t("control.theme")}
        aria-pressed={theme === "dark"}
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-soft text-ink-700 ring-1 ring-line transition hover:text-brand-600"
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    </div>
  );
}
