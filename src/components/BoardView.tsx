"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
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
import Clock from "./Clock";
import Controls from "./Controls";
import { useApp } from "./AppProvider";

const PAGINATE_MS = 20_000;
const CHROME_PX = 160;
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
    const tr = document.querySelector<HTMLTableRowElement>("tbody tr");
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
  const totalMeta = STATUS_META[totalStatus];
  const Icon = LINE_ICON[group.type];
  const accent = LINE_ACCENT[group.type];
  const stageTitle = lang === "vi" ? active.titleVi : active.titleEn;

  return (
    <main className="mx-auto max-w-[1700px] px-5 py-5">
      {/* ===== Top bar ===== */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg bg-card px-3.5 py-2 text-sm font-semibold text-ink-700 shadow-card ring-1 ring-line transition hover:text-brand-600"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("board.back")}
        </Link>
        <div className="flex items-center gap-3">
          <Controls />
          <div className="flex items-center gap-2.5 rounded-xl bg-card px-4 py-2.5 shadow-card ring-1 ring-line">
            <Clock className="font-semibold text-ink-700" />
          </div>
        </div>
      </div>

      {/* ===== Board header (tổng quan của riêng công đoạn đang hiển thị) ===== */}
      <header className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl bg-card p-5 shadow-card ring-1 ring-line">
        <span className={cn("flex h-12 w-12 items-center justify-center rounded-xl", accent.tile)}>
          <Icon className="h-6 w-6" strokeWidth={2.2} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-300">
            {group.cardLabel} · {group.cardSub}
          </p>
          <h1 className="truncate text-xl font-bold text-ink-900 lg:text-2xl">
            {stageTitle}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <div>
            <p className="text-[11px] text-ink-300">{t("board.actualPlan")}</p>
            <p className="text-base font-bold tabular-nums text-ink-900">
              {formatNumber(totals.actualQty)} / {formatNumber(totals.plannedQty)}
            </p>
          </div>
          <div className={cn("flex items-center gap-2 rounded-xl px-4 py-2 ring-1", totalMeta.tile)}>
            <span className={cn("text-xs", totalMeta.text)}>{t("board.completion")}</span>
            <span className={cn("text-2xl font-bold tabular-nums", totalMeta.text)}>
              {formatPercent(totals.rate)}
            </span>
          </div>
        </div>
      </header>

      {/* ===== Tab selector (chọn thủ công) ===== */}
      {tabs.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-2.5">
          {tabs.map((tab, i) => (
            <button
              key={tab.code}
              onClick={() => setTabIdx(i)}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-semibold transition",
                i === tabIdx
                  ? "bg-brand-500 text-white shadow-card"
                  : "bg-card text-ink-700 ring-1 ring-line hover:bg-brand-50",
              )}
            >
              {i + 1}. {lang === "vi" ? tab.titleVi : tab.titleEn}
            </button>
          ))}
        </div>
      )}

      {/* ===== Table ===== */}
      <section
        ref={sectionRef}
        className="mt-4 overflow-hidden rounded-2xl bg-card shadow-card ring-1 ring-line"
      >
        <div className="overflow-x-auto">
          <table className="board-table w-full text-left text-base">
            <thead>
              <tr className="bg-soft text-ink-700">
                <Th>{t("col.group")}</Th>
                <Th className="text-center">{t("col.plannedWorkers")}</Th>
                <Th className="text-center">{t("col.actualWorkers")}</Th>
                <Th>{t("col.styleNo")}</Th>
                <Th>{t("col.poNo")}</Th>
                <Th className="text-center">{t("col.poQty")}</Th>
                <Th>{t("col.endingProcess")}</Th>
                <Th className="text-center">{t("col.smv")}</Th>
                <Th className="text-center">{t("col.plannedQty")}</Th>
                <Th className="text-center">{t("col.actualQty")}</Th>
                <Th className="text-center">{t("col.completion")}</Th>
                <Th className="text-center">{t("col.diff")}</Th>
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
                <td className="px-3 py-3 text-center tabular-nums">{totals.plannedWorkers}</td>
                <td className="px-3 py-3 text-center tabular-nums">{totals.actualWorkers}</td>
                <td colSpan={5} />
                <td className="px-3 py-3 text-center tabular-nums">
                  {formatNumber(totals.plannedQty)}
                </td>
                <td className="px-3 py-3 text-center tabular-nums">
                  {formatNumber(totals.actualQty)}
                </td>
                <td className="px-3 py-3 text-center">{formatPercent(totals.rate)}</td>
                <td className="px-3 py-3 text-center tabular-nums">
                  {formatNumber(totals.actualQty - totals.plannedQty)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-line px-4 py-3 text-xs text-ink-500">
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

      <footer className="mt-4 text-center text-xs text-ink-300">
        {t("foot.mock")}
        {pageCount > 1 && ` · ${t("foot.autoPage")}`}
      </footer>
    </main>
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
    <th className={cn("px-3 py-2.5 text-xs leading-snug", className)}>{children}</th>
  );
}

function Row({ row }: { row: BoardRow }) {
  const { lang } = useApp();
  const process = lang === "vi" ? row.endingProcessVi : row.endingProcessEn;
  const rate = row.plannedQty > 0 ? row.actualQty / row.plannedQty : 0;
  const status = statusOfRate(rate);
  const meta = STATUS_META[status];
  const workerShort = row.actualWorkers < row.plannedWorkers;
  const diff = row.actualQty - row.plannedQty;

  return (
    <tr
      className={cn(
        "border-t border-line",
        status === "bad"
          ? "bg-rose-50/40 dark:bg-rose-500/10"
          : status === "warn"
            ? "bg-amber-50/30 dark:bg-amber-500/10"
            : "hover:bg-soft",
      )}
    >
      <td className="px-3 py-2.5 font-semibold text-ink-900">{row.group}</td>
      <td className="px-3 py-2.5 text-center tabular-nums">{row.plannedWorkers}</td>
      <td
        className={cn(
          "px-3 py-2.5 text-center font-bold tabular-nums",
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
      <td className="px-3 py-2.5 text-center tabular-nums">{formatNumber(row.poQty)}</td>
      <td className="px-3 py-2.5">{process}</td>
      <td className="px-3 py-2.5 text-center tabular-nums">{row.smv.toFixed(2)}</td>
      <td className="px-3 py-2.5 text-center tabular-nums">{formatNumber(row.plannedQty)}</td>
      <td className="px-3 py-2.5 text-center font-bold tabular-nums">
        {formatNumber(row.actualQty)}
      </td>
      <td className="px-3 py-2.5 text-center">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-semibold ring-1",
            meta.badge,
          )}
        >
          {status === "good" ? (
            <CheckCircle2 className="h-3.5 w-3.5" />
          ) : (
            <AlertTriangle className="h-3.5 w-3.5" />
          )}
          {formatPercent(rate)}
        </span>
      </td>
      <td
        className={cn(
          "px-3 py-2.5 text-center font-bold tabular-nums",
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
