"use client";

import { LINE_GROUPS } from "@/data/mock";
import LineCard from "@/components/LineCard";
import DashboardBar from "@/components/DashboardBar";
import Controls from "@/components/Controls";
import { useApp } from "@/components/AppProvider";

export default function PortalPage() {
  const { t } = useApp();

  return (
    <>
      <DashboardBar />
      <main className="app-shell">
        <section className="line-grid" aria-label={t("overview.directory")}>
          {LINE_GROUPS.map((group) => (
            <LineCard key={group.code} group={group} />
          ))}
        </section>
        <footer className="dashboard-foot">{t("foot.mock")}</footer>
      </main>
      <div className="app-shell dock">
        <Controls />
      </div>
    </>
  );
}
