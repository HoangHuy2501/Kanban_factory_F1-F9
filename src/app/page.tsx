"use client";

import type { ReactNode } from "react";
import { Factory, Layers } from "lucide-react";
import { LINE_GROUPS } from "@/data/mock";
import LineCard from "@/components/LineCard";
import Clock from "@/components/Clock";
import Controls from "@/components/Controls";
import { useApp } from "@/components/AppProvider";

export default function PortalPage() {
  const { t } = useApp();
  const totalStages = LINE_GROUPS.reduce((s, g) => s + g.tabs.length, 0);

  return (
    <main className="mx-auto max-w-[1700px] px-6 py-6">
      {/* ===== Header ===== */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-white shadow-card">
            <Factory className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-ink-900">
              {t("app.title")}
            </h1>
            <p className="text-sm text-ink-500">{t("app.subtitle")}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Controls />
          <div className="rounded-xl bg-card px-4 py-2.5 text-right shadow-card ring-1 ring-line">
            <Clock className="text-base font-semibold text-ink-700" />
          </div>
        </div>
      </header>

      {/* ===== KPI strip ===== */}
      <section className="mt-5 grid grid-cols-2 gap-4 lg:max-w-md">
        <Kpi icon={<Factory className="h-4 w-4" />} label={t("kpi.lines")} value={String(LINE_GROUPS.length)} />
        <Kpi icon={<Layers className="h-4 w-4" />} label={t("kpi.stages")} value={String(totalStages)} />
      </section>

      {/* ===== Line cards ===== */}
      <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {LINE_GROUPS.map((group) => (
          <LineCard key={group.code} group={group} />
        ))}
      </section>

      <footer className="mt-8 text-center text-xs text-ink-300">
        {t("foot.mock")}
      </footer>
    </main>
  );
}

function Kpi({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-card p-4 shadow-card ring-1 ring-line">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
        {icon}
      </span>
      <div>
        <p className="text-[11px] font-medium uppercase tracking-wide text-ink-300">{label}</p>
        <p className="text-xl font-bold tabular-nums text-ink-900">{value}</p>
      </div>
    </div>
  );
}
