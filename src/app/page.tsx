"use client";

import { useState } from "react";
import { Factory, Layers, Workflow } from "lucide-react";
import { LINE_GROUPS } from "@/data/mock";
import LineCard from "@/components/LineCard";
import DashboardBar from "@/components/DashboardBar";
import { useApp } from "@/components/AppProvider";

const factories = [...new Set(LINE_GROUPS.map(({ factory }) => factory))].sort();
const factoryLines = factories.map((factory) => ({
  factory,
  count: LINE_GROUPS.filter((group) => group.factory === factory).length,
}));
const maxLines = Math.max(...factoryLines.map(({ count }) => count));
const totalStages = LINE_GROUPS.reduce((count, group) => count + group.tabs.length, 0);

export default function PortalPage() {
  const { t } = useApp();
  const [factory, setFactory] = useState<string | null>(null);
  const groups = factory ? LINE_GROUPS.filter((group) => group.factory === factory) : LINE_GROUPS;
  const metrics = [
    { icon: Factory, label: t("kpi.factories"), value: factories.length },
    { icon: Workflow, label: t("kpi.lines"), value: LINE_GROUPS.length },
    { icon: Layers, label: t("kpi.stages"), value: totalStages },
  ];

  return (
    <>
      <DashboardBar />
      <main className="dashboard-shell">
        <header className="overview-heading">
          <h1>{t("overview.title")}</h1>
          <p>{t("app.subtitle")}</p>
        </header>

        <section className="overview-grid" aria-label={t("overview.title")}>
          <div className="overview-metrics">
            {metrics.map(({ icon: Icon, label, value }) => (
              <div className="overview-metric" key={label}>
                <Icon size={20} aria-hidden="true" />
                <p>{label}</p>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

          <section className="factory-panel" aria-labelledby="factory-heading">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="factory-heading">{t("overview.byFactory")}</h2>
              <button type="button" className="factory-reset" aria-pressed={!factory} onClick={() => setFactory(null)}>
                {t("overview.all")}
              </button>
            </div>
            <div className="factory-chart">
              {factoryLines.map(({ factory: code, count }) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={factory === code}
                  aria-controls="line-directory"
                  aria-label={t("overview.factoryCount", { factory: code, count })}
                  onClick={() => setFactory(factory === code ? null : code)}
                >
                  <span>{code}</span>
                  <span className="factory-track" aria-hidden="true">
                    <span style={{ width: `${(count / maxLines) * 100}%` }} />
                  </span>
                  <strong>{count}</strong>
                </button>
              ))}
            </div>
          </section>
        </section>

        <section id="line-directory" className="line-directory" aria-labelledby="directory-heading">
          <div className="directory-heading">
            <h2 id="directory-heading">{t("overview.directory")}</h2>
            <p role="status">{t("overview.visible", { shown: groups.length, total: LINE_GROUPS.length })}</p>
          </div>
          <div className="line-grid">
            {groups.map((group) => <LineCard key={group.code} group={group} />)}
          </div>
        </section>
        <footer className="dashboard-foot">{t("foot.mock")}</footer>
      </main>
    </>
  );
}
