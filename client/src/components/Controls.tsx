"use client";

import { Sun, Moon } from "lucide-react";
import { LANGS } from "@/lib/i18n";
import { useApp } from "./AppProvider";

export default function Controls() {
  const { lang, setLang, theme, toggleTheme, t } = useApp();

  return (
    <div className="dock-controls">
      <div className="seg" role="group" aria-label={t("control.lang")}>
        {LANGS.map((l) => (
          <button
            key={l.code}
            type="button"
            onClick={() => setLang(l.code)}
            aria-pressed={lang === l.code}
          >
            {l.label}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={t("control.theme")}
        aria-pressed={theme === "dark"}
        className="icon-btn"
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </div>
  );
}
