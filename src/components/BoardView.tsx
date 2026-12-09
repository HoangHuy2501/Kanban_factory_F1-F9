"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Users,
} from "lucide-react";
import type { LineGroup, BoardRow } from "@/data/mock";
import {
  cn,
  formatNumber,
  formatPercent,
  statusOfRate,
  STATUS_META,
} from "@/lib/format";
import { LINE_ICON, LINE_ACCENT } from "./lineIcon";
import DashboardBar from "./DashboardBar";
import { useApp } from "./AppProvider";

const PAGINATE_MS = 20_000;
const CHROME_PX = 200;
const FALLBACK_ROW_H = 48;

export default function BoardView({ group }: { group: LineGroup }) {
  const { t, lang } = useApp();
  const [tabIdx, setTabIdx] = useState(0);
  const [page, setPage] = useState(1);
  const [viewH, setViewH] = useState(() =>
    typeof window !== "undefined" ? window.innerHeight : 800
  );
  const [rowH, setRowH] = useState(FALLBACK_ROW_H);
  const sectionRef = useRef<HTMLElement>(null);

  const tabs = group.tabs;
  const active = tabs[Math.min(tabIdx, tabs.length - 1)];

  useEffect(() => {
    const onResize = () => setViewH(window.innerHeight);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const tr = sectionRef.current?.querySelector<HTMLTableRowElement>("tbody tr");
    if (tr) setRowH(tr.offsetHeight || FALLBACK_ROW_H);
  }, [active, page]);

  useEffect(() => {
    setPage(1);
  }, [tabIdx]);

  const sectionTop = sectionRef.current?.offsetTop ?? 170;
  const bodyH = Math.max(60, viewH - sectionTop - CHROME_PX);
  const perPage = Math.max(1, Math.floor(bodyH / rowH));

  const pageCount = Math.max(1, Math.ceil(active.rows.length / perPage));
  const safePage = Math.min(page, pageCount);
  const pageRows = active.rows.slice((safePage - 1) * perPage, safePage * perPage);

  useEffect(() => {
    if (pageCount <= 1) return;
    const timer = setInterval(() => {
      setPage((p) => (p % pageCount) + 1);
    }, PAGINATE_MS);
    return () => clearInterval(timer);
  }, [pageCount]);

  const totals = useMemo<Totals>(() => {
    const t: Totals = {
      plannedQty: 0,
      actualQty: 0,
      plannedWorkers: 0,
      actualWorkers: 0,
      rate: 0,
    };
    for (const r of active.rows) {
      t.plannedQty += r.plannedQty;
      t.actualQty += r.actualQty;
      t.plannedWorkers += r.plannedWorkers;
      t.actualWorkers += r.actualWorkers;
    }
    t.rate = t.plannedQty > 0 ? t.actualQty / t.plannedQty : 0;
    return t;
  }, [active]);

  const totalStatus = statusOfRate(totals.rate);
  const Icon = LINE_ICON[group.type];
  const accent = LINE_ACCENT[group.type];
  const stageTitle = lang === "vi" ? active.titleVi : active.titleEn;

  return (
    <>
      <DashboardBar board />
      <main className="dashboard-shell board-shell">
        <header className="board-hero">
          <div className="board-hero-label">
            <span className={cn("line-icon", accent.tile)}>
              <Icon size={20} aria-hidden="true" />
            </span>
            <div>
              <p>{group.cardLabel} · {group.cardSub}</p>
              <h1>{stageTitle}</h1>
            </div>
          </div>
          <dl className="board-metrics">
            <div className="board-metric">
              <dt>{t("col.actualQty")}</dt>
              <dd>{formatNumber(totals.actualQty)}</dd>
            </div>
            <div className="board-metric">
              <dt>{t("col.plannedQty")}</dt>
              <dd>{formatNumber(totals.plannedQty)}</dd>
            </div>
            <div className="board-metric">
              <dt>{t("board.completion")}</dt>
              <dd>{formatPercent(totals.rate)}</dd>
              <dd className="board-rate-status">
                {totalStatus === "good" ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
                {t(`status.${totalStatus}`)}
              </dd>
            </div>
          </dl>
        </header>

        {tabs.length > 1 && (
          <div className="stage-picker" role="group" aria-label={t("board.stages")}>
            {tabs.map((tab, i) => (
              <button key={tab.code} type="button" onClick={() => setTabIdx(i)} aria-pressed={i === tabIdx}>
                {lang === "vi" ? tab.titleVi : tab.titleEn}
              </button>
            ))}
          </div>
        )}

        <section ref={sectionRef} className="board-panel" aria-labelledby="board-details">
          <div className="board-panel-heading">
            <h2 id="board-details">{t("board.details")}</h2>
            <p className="xl:hidden">{t("board.scroll")}</p>
          </div>
          <div className="board-scroll" tabIndex={0} role="region" aria-labelledby="board-details">
            <table className="board-table w-full text-left text-base">
              <thead>
                <tr className="bg-soft text-ink-700">
                  <Th>{t("col.group")}</Th>
                  <Th className="text-right">{t("col.plannedWorkers")}</Th>
                  <Th className="text-right">{t("col.actualWorkers")}</Th>
                  <Th>{t("col.styleNo")}</Th>
                  <Th>{t("col.poNo")}</Th>
                  <Th className="text-right">{t("col.poQty")}</Th>
                  <Th>{t("col.endingProcess")}</Th>
                  <Th className="text-right">{t("col.smv")}</Th>
                  <Th className="text-right">{t("col.plannedQty")}</Th>
                  <Th className="text-right">{t("col.actualQty")}</Th>
                  <Th className="text-right">{t("col.completion")}</Th>
                  <Th className="text-right">{t("col.diff")}</Th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((r) => (
                  <Row key={r.id} row={r} />
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-brand-50 font-bold text-ink-900">
                  <td className="px-3 py-3">{t("footer.total")}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{totals.plannedWorkers}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{totals.actualWorkers}</td>
                  <td colSpan={5} />
                  <td className="px-3 py-3 text-right tabular-nums">
                    {formatNumber(totals.plannedQty)}
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums">
                    {formatNumber(totals.actualQty)}
                  </td>
                  <td className="px-3 py-3 text-right">{formatPercent(totals.rate)}</td>
                  <td className="px-3 py-3 text-right tabular-nums">
                    {formatNumber(totals.actualQty - totals.plannedQty)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-3 text-xs text-ink-500">
            <span>
              {t("foot.rowsPage", { rows: active.rows.length, page: safePage, pages: pageCount })}
              {tabs.length > 1 && ` · ${t("foot.tab", { i: tabIdx + 1, n: tabs.length })}`}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" />
              {t("board.workers")}: {totals.actualWorkers}/{totals.plannedWorkers}
            </span>
          </div>
        </section>

        <footer className="dashboard-foot">
          {t("foot.mock")}
          {pageCount > 1 && ` · ${t("foot.autoPage")}`}
        </footer>
      </main>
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
    <th scope="col" className={cn("px-3 py-2.5 text-xs leading-snug", className)}>{children}</th>
  );
}

function Row({ row }: { row: BoardRow }) {
  const { lang, t } = useApp();
  const process = lang === "vi" ? row.endingProcessVi : row.endingProcessEn;
  const rate = row.plannedQty > 0 ? row.actualQty / row.plannedQty : 0;
  const status = statusOfRate(rate);
  const meta = STATUS_META[status];
  const workerShort = row.actualWorkers < row.plannedWorkers;
  const diff = row.actualQty - row.plannedQty;

  return (
    <tr className="border-t border-line">
      <td className="px-3 py-2.5 font-semibold text-ink-900">{row.group}</td>
      <td className="px-3 py-2.5 text-right tabular-nums">{row.plannedWorkers}</td>
      <td
        className={cn(
          "px-3 py-2.5 text-right font-bold tabular-nums",
          workerShort ? "text-amber-700 dark:text-amber-300" : "text-ink-900",
        )}
      >
        <span className="inline-flex items-center gap-1.5">
          {row.actualWorkers}
          {workerShort && <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-300" />}
        </span>
      </td>
      <td className="px-3 py-2.5 tabular-nums">{row.styleNo}</td>
      <td className="px-3 py-2.5 tabular-nums">{row.poNo}</td>
      <td className="px-3 py-2.5 text-right tabular-nums">{formatNumber(row.poQty)}</td>
      <td className="px-3 py-2.5">{process}</td>
      <td className="px-3 py-2.5 text-right tabular-nums">{row.smv.toFixed(2)}</td>
      <td className="px-3 py-2.5 text-right tabular-nums">{formatNumber(row.plannedQty)}</td>
      <td className="px-3 py-2.5 text-right font-bold tabular-nums">
        {formatNumber(row.actualQty)}
      </td>
      <td className="px-3 py-2.5 text-right">
        <span
          title={t(`status.${status}`)}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-semibold ring-1",
            meta.badge,
          )}
        >
          {status === "good" ? (
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span className="sr-only">{t(`status.${status}`)} </span>
          {formatPercent(rate)}
        </span>
      </td>
      <td
        className={cn(
          "px-3 py-2.5 text-right font-bold tabular-nums",
          diff >= 0
            ? "text-emerald-700 dark:text-emerald-300"
            : "text-rose-700 dark:text-rose-300",
        )}
      >
        {diff >= 0 ? "+" : ""}
        {formatNumber(diff)}
      </td>
    </tr>
  );
}
