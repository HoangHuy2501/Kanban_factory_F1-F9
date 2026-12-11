import { CalendarDays, Factory } from "lucide-react";
import Clock from "./Clock";
import { useApp } from "./AppProvider";

export default function DashboardBar() {
  const { t } = useApp();
  const titleParts = t("app.title").split(" ");
  const titleHead = titleParts[0];
  const titleTail = titleParts.slice(1).join(" ");

  return (
    <header className="top-bar">
      <div className="top-bar-inner">
        <div className="brand">
          <span className="brand-logo">
            <Factory size={20} aria-hidden="true" />
          </span>
          <span>
            {titleHead}
            {titleTail && <span className="brand-name-accent"> {titleTail}</span>}
          </span>
        </div>
        <div className="date-pill">
          <CalendarDays size={16} aria-hidden="true" />
          <Clock />
        </div>
      </div>
    </header>
  );
}
