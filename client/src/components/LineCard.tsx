import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import type { LineGroup } from "@/data/mock";
import { cn } from "@/lib/format";
import { LINE_ICON, LINE_ACCENT } from "./lineIcon";
import { useApp } from "./AppProvider";

export default function LineCard({ group }: { group: LineGroup }) {
  const { t } = useApp();
  const Icon = LINE_ICON[group.type];

  return (
    <Link href={`/board/${group.code}`} className="line-card">
      <div className="line-card-top">
        <span className={cn("line-icon", LINE_ACCENT[group.type].tile)}>
          <Icon size={20} aria-hidden="true" />
        </span>
        <ArrowUpRight className="line-arrow" size={18} aria-hidden="true" />
      </div>
      <h3>{group.cardLabel}</h3>
      <p>{group.cardSub}</p>
      <div className="line-card-meta">
        <span>{group.factory}</span>
        <span><Layers size={14} aria-hidden="true" /> {t("card.stages", { n: group.tabs.length })}</span>
      </div>
    </Link>
  );
}
