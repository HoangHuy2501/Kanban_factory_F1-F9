import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { LineGroup } from "@/data/lineGroups";
import { cn } from "@/lib/format";
import { LINE_ICON, LINE_ACCENT } from "./lineIcon";

export default function LineCard({ group }: { group: LineGroup }) {
  const Icon = LINE_ICON[group.type];
  const accent = LINE_ACCENT[group.type];

  return (
    <Link href={`/board/${group.code}`} className="ref-card">
      <span className={cn("ref-bar", accent.bar)} aria-hidden="true" />
      <span className={cn("ref-icon", accent.tile)}>
        <Icon size={24} aria-hidden="true" />
      </span>
      <span className="ref-body">
        <h3 className="ref-title">{group.cardLabel}</h3>
        <p className="ref-sub">
          {group.cardSub}
        </p>
      </span>
      <ChevronRight className={cn("ref-chevron", accent.tile)} size={22} aria-hidden="true" />
    </Link>
  );
}
