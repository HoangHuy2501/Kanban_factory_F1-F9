import Link from "next/link";
import { ArrowLeft, Clock3, Factory } from "lucide-react";
import Clock from "./Clock";
import Controls from "./Controls";
import { useApp } from "./AppProvider";

export default function DashboardBar({ board = false }: { board?: boolean }) {
  const { t } = useApp();

  return (
    <header className="dashboard-bar">
      <div className="dashboard-bar-inner">
        {board ? (
          <Link href="/" className="dashboard-back">
            <ArrowLeft size={17} aria-hidden="true" /> {t("board.back")}
          </Link>
        ) : (
          <div className="dashboard-brand">
            <span><Factory size={19} aria-hidden="true" /></span>
            {t("app.title")}
          </div>
        )}
        <div className="dashboard-tools">
          <div className="dashboard-time">
            <Clock3 size={16} aria-hidden="true" />
            <Clock />
          </div>
          <Controls />
        </div>
      </div>
    </header>
  );
}
