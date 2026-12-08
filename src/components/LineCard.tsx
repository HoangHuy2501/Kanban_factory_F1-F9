import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { LineGroup } from "@/data/mock";
import { cn } from "@/lib/format";
import { LINE_ICON, LINE_ACCENT } from "./lineIcon";
import { useApp } from "./AppProvider";

export default function LineCard({ group }: { group: LineGroup }) {
  const { t } = useApp();
  const Icon = LINE_ICON[group.type];
  const accent = LINE_ACCENT[group.type];

  return (
    <Link
      href={`/board/${group.code}`}
      className="group relative flex items-center gap-3 rounded-xl bg-card p-3.5 shadow-card ring-1 ring-line transition hover:shadow-pop"
    >
      <span className={cn("absolute inset-y-2.5 left-0 w-1 rounded-r-full", accent.bar)} />

      <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", accent.tile)}>
        <Icon className="h-4 w-4" strokeWidth={2.2} />
      </span>

      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold leading-tight text-ink-900">
          {group.cardLabel}
        </h3>
        <p className="truncate text-xs text-ink-500">
          {group.cardSub} · {t("card.stages", { n: group.tabs.length })}
        </p>
      </div>

      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-300 transition group-hover:text-brand-500" />
    </Link>
  );
}
