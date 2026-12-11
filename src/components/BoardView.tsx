"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock as ClockIcon,
  Home,
  Users,
} from "lucide-react";
import type { LineGroup } from "@/data/lineGroups";
import { fetchDashboard, type BoardRow, type BoardTab } from "@/lib/dashboardApi";
import { cn, formatNumber, formatPercent } from "@/lib/format";
import { useNow, isoDate, clockTime, WEEKDAY_SHORT } from "./Clock";
import Controls from "./Controls";
import { useApp } from "./AppProvider";

const REFRESH_MS = 180_000;
const EMPTY_TAB: BoardTab = { title: null, rows: [] };
const PAGINATE_MS = 10_000;
const PANEL_CHROME_PX = 120;
const FALLBACK_ROW_H = 44;

type Tier = "red" | "neutral" | "green";

function tierOf(row: BoardRow): Tier {
  if (row.actualQty === 0) return "neutral";
  return row.actualQty < row.plannedQty ? "red" : "green";
}

const TIER_ORDER: Record<Tier, number> = { red: 0, neutral: 1, green: 2 };

const TIER_CELL: Record<Tier, string> = {
  red: "bg-[var(--bad-bg)] text-[var(--bad-text)]",
  neutral: "",
  green: "bg-[var(--good-bg)] text-[var(--good-text)]",
};

export default function BoardView({ group }: { group: LineGroup }) {
  const { t } = useApp();
  const now = useNow();
  const [pos, setPos] = useState({ tab: 0, page: 1 });
  const [viewH, setViewH] = useState(800);
  const [rowH, setRowH] = useState(FALLBACK_ROW_H);
  const [dockH, setDockH] = useState(64);
  const sectionRef = useRef<HTMLElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);

  const [tabs, setTabs] = useState<BoardTab[]>([]);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const [loadError, setLoadError] = useState(false);
  const tabIdx = Math.min(pos.tab, Math.max(0, tabs.length - 1));
  const active = tabs[tabIdx] ?? EMPTY_TAB;

  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;

    async function refresh() {
      try {
        const data = await fetchDashboard(group.apiKey, controller.signal);
        if (controller.signal.aborted) return;
        setTabs(data);
        setUpdatedAt(new Date());
        setLoadError(false);
      } catch {
        if (controller.signal.aborted) return;
        setLoadError(true);
      }
      timer = setTimeout(refresh, REFRESH_MS);
    }

    void refresh();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [group.apiKey]);

  useEffect(() => {
    const onResize = () => {
      setViewH(window.innerHeight);
      if (dockRef.current) setDockH(dockRef.current.offsetHeight);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const sectionTop = sectionRef.current?.offsetTop ?? 170;
  const bodyH = Math.max(
    60,
    viewH - sectionTop - PANEL_CHROME_PX - dockH
  );
  const perPage = Math.max(1, Math.floor(bodyH / rowH));
  const perPageRef = useRef(perPage);
  perPageRef.current = perPage;

  const sortedRows = useMemo(
    () =>
      [...active.rows].sort(
        (a, b) => TIER_ORDER[tierOf(a)] - TIER_ORDER[tierOf(b)]
      ),
    [active]
  );

  const pageCount = Math.max(1, Math.ceil(sortedRows.length / perPage));
  const safePage = Math.min(pos.page, pageCount);
  const pageRows = sortedRows.slice((safePage - 1) * perPage, safePage * perPage);

  useEffect(() => {
    const tr = sectionRef.current?.querySelector<HTMLTableRowElement>("tbody tr");
    if (tr) setRowH(tr.offsetHeight || FALLBACK_ROW_H);
  }, [active, safePage]);

  useEffect(() => {
    if (tabs.length === 0) return;
    const timer = setInterval(() => {
      setPos((prev) => {
        const tabCount = tabs.length;
        const curTab = Math.min(prev.tab, tabCount - 1);
        const pc = Math.max(
          1,
          Math.ceil(tabs[curTab].rows.length / perPageRef.current)
        );
        if (prev.page < pc) {
          return { tab: curTab, page: prev.page + 1 };
        }
        return { tab: (curTab + 1) % tabCount, page: 1 };
      });
    }, PAGINATE_MS);
    return () => clearInterval(timer);
  }, [tabs]);

  const totals = useMemo<Totals>(() => {
    const total: Totals = {
      plannedQty: 0,
      actualQty: 0,
      plannedWorkers: 0,
      actualWorkers: 0,
      rate: 0,
    };
    for (const r of active.rows) {
      total.plannedQty += r.plannedQty;
      total.actualQty += r.actualQty;
      total.plannedWorkers += r.plannedWorkers;
      total.actualWorkers += r.actualWorkers;
    }
    total.rate = total.plannedQty > 0 ? total.actualQty / total.plannedQty : 0;
    return total;
  }, [active]);

  const stageTitle = active.title ?? t("board.allStages");
  const tableMessage = loadError
    ? t("board.loadError")
    : updatedAt
      ? t("board.empty")
      : t("board.loading");

  return (
    <>
      <main className="app-shell">
        <header className="board-banner">
          <span className="banner-accent">{group.cardLabel}</span>
          {tabs.length > 0 && <span className="banner-sub">{stageTitle}</span>}
        </header>

        {tabs.length > 1 && (
          <div className="stage-picker" role="group" aria-label={t("board.stages")}>
            {tabs.map((tab, i) => (
              <button
                key={tab.title ?? ""}
                type="button"
                onClick={() => setPos({ tab: i, page: 1 })}
                aria-pressed={i === tabIdx}
              >
                {tab.title ?? t("board.allStages")}
              </button>
            ))}
          </div>
        )}

        <section ref={sectionRef} className="board-panel" aria-labelledby="board-details">
          <div className="board-panel-heading">
            <h2 id="board-details">{t("board.details")}</h2>
            {loadError && updatedAt && <span role="status">{t("board.refreshError")}</span>}
          </div>
          <div className="board-scroll" role="region" aria-labelledby="board-details">
            <table className="board-table w-full text-left">
              <thead>
                <tr>
                  <Th>{t("col.group")}</Th>
                  <Th className="">{t("col.plannedWorkers")}</Th>
                  <Th className="">{t("col.actualWorkers")}</Th>
                  <Th>{t("col.styleNo")}</Th>
                  <Th>{t("col.poNo")}</Th>
                  <Th className="">{t("col.poQty")}</Th>
                  <Th>{t("col.endingProcess")}</Th>
                  <Th className="">{t("col.smv")}</Th>
                  <Th className="">{t("col.plannedQty")}</Th>
                  <Th className="">{t("col.actualQty")}</Th>
                  <Th className="">{t("col.completion")}</Th>
                  <Th className="">{t("col.diff")}</Th>
                  <Th className="">{t("col.timeToComplete")}</Th>
                </tr>
              </thead>
              <tbody>
                {pageRows.length === 0 && (
                  <tr>
                    <td colSpan={13} className="px-2 py-4 text-center" role="status">
                      {tableMessage}
                    </td>
                  </tr>
                )}
                {pageRows.map((r) => (
                  <Row key={r.id} row={r} />
                ))}
              </tbody>
              <tfoot>
                <tr className="font-bold text-ink-900">
                  <td className="px-2 py-2">{t("footer.total")}</td>
                  <td className="px-2 py-2  tabular-nums">{totals.plannedWorkers}</td>
                  <td className="px-2 py-2  tabular-nums">{totals.actualWorkers}</td>
                  <td colSpan={5} />
                  <td className="px-2 py-2  tabular-nums">
                    {formatNumber(totals.plannedQty)}
                  </td>
                  <td className="px-2 py-2  tabular-nums">
                    {formatNumber(totals.actualQty)}
                  </td>
                  <td className="px-2 py-2 ">{formatPercent(totals.rate)}</td>
                  <td className="px-2 py-2  tabular-nums">
                    {formatNumber(totals.actualQty - totals.plannedQty)}
                  </td>
                  <td className="px-2 py-2" />
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-3 py-2 text-[11px] text-ink-500">
            <span>
              {t("foot.rowsPage", { rows: active.rows.length, page: safePage, pages: pageCount })}
              {tabs.length > 1 && ` · ${t("foot.tab", { i: tabIdx + 1, n: tabs.length })}`}
            </span>

            <span className="flex items-center gap-1.5">
              <button
                type="button"
                className="icon-btn"
                aria-label="Trang trước"
                disabled={safePage <= 1}
                onClick={() =>
                  setPos((p) => ({ tab: p.tab, page: Math.max(1, p.page - 1) }))
                }
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <span className="min-w-10 text-center font-semibold tabular-nums">
                {safePage}/{pageCount}
              </span>
              <button
                type="button"
                className="icon-btn"
                aria-label="Trang sau"
                disabled={safePage >= pageCount}
                onClick={() =>
                  setPos((p) => ({
                    tab: p.tab,
                    page: Math.min(pageCount, p.page + 1),
                  }))
                }
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </span>

            <span className="flex items-center gap-1.5">
              <Users className="h-3 w-3" />
              {t("board.workers")}: {totals.actualWorkers}/{totals.plannedWorkers}
            </span>
          </div>
        </section>

        {pageCount > 1 && <footer className="dashboard-foot">{t("foot.autoPage")}</footer>}
      </main>

      <div ref={dockRef} className="app-shell dock">
        <div className="dock-left">
          <div className="date-pill">
            <ClockIcon size={16} aria-hidden="true" />
            <span>
              {t("dock.syncTime")} {updatedAt ? `${isoDate(updatedAt)} ${clockTime(updatedAt)}` : "--:--:--"}
            </span>
          </div>
          <div className="date-pill">
            <CalendarDays size={16} aria-hidden="true" />
            <span>
              {now
                ? `${isoDate(now)} ${clockTime(now)} ${WEEKDAY_SHORT[now.getDay()]}`
                : "--:--:--"}
            </span>
          </div>
        </div>
        <div className="dock-controls">
          <Controls />
          <Link href="/" className="icon-btn" aria-label={t("board.back")}>
            <Home size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}

interface Totals {
  plannedQty: number;
  actualQty: number;
  plannedWorkers: number;
  actualWorkers: number;
  rate: number;
}

function Th({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <th scope="col" className={cn("px-2 py-1.5 text-[11px] leading-tight", className)}>
      {children}
    </th>
  );
}

function Row({ row }: { row: BoardRow }) {
  const workerShort = row.actualWorkers < row.plannedWorkers;
  const tier = tierOf(row);
  const tierCell = TIER_CELL[tier];

  return (
    <tr className="border-t border-line">
      <td className="px-2 py-1.5 font-semibold text-ink-900">{row.group ?? "—"}</td>
      <td className="px-2 py-1.5  tabular-nums">{row.plannedWorkers}</td>
      <td
        className={cn(
          "px-2 py-1.5  font-bold tabular-nums",
          workerShort ? "text-amber-700 dark:text-amber-300" : "text-ink-900",
        )}
      >
        <span className="inline-flex items-center gap-1.5">
          {row.actualWorkers}
          {workerShort && <AlertTriangle className="h-3 w-3 text-amber-600 dark:text-amber-300" />}
        </span>
      </td>
      <td className="px-2 py-1.5 tabular-nums">{row.styleNo ?? "—"}</td>
      <td className="px-2 py-1.5 tabular-nums">{row.poNo ?? "—"}</td>
      <td className="px-2 py-1.5  tabular-nums">{formatNumber(row.poQty)}</td>
      <td className="px-2 py-1.5">{row.endingProcess ?? "—"}</td>
      <td className="px-2 py-1.5  tabular-nums">{row.smv?.toFixed(2) ?? "—"}</td>
      <td className="px-2 py-1.5  tabular-nums">{formatNumber(row.plannedQty)}</td>
      <td className="px-2 py-1.5  font-bold tabular-nums">
        {formatNumber(row.actualQty)}
      </td>
      <td className={cn("px-2 py-1.5 font-bold tabular-nums", tierCell)}>
        {formatPercent(row.completionRate / 100)}
      </td>
      <td className={cn("px-2 py-1.5  font-bold tabular-nums", tierCell)}>
        {formatNumber(row.varianceQty)}
      </td>
      <td className={cn("px-2 py-1.5  font-bold tabular-nums", tierCell)}>
        {row.varianceHours.toFixed(3)}
      </td>
    </tr>
  );
}
