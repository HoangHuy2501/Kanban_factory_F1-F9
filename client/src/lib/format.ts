export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

export function formatPercent(rate: number): string {
  return `${Math.round(rate * 100)}%`;
}

export type Status = "good" | "warn" | "bad";

export function statusOfRate(rate: number): Status {
  if (rate >= 0.95) return "good";
  if (rate >= 0.8) return "warn";
  return "bad";
}

export const STATUS_META: Record<
  Status,
  { label: string; badge: string; dot: string; rowTone: string; tile: string; text: string }
> = {
  good: {
    label: "status.good",
    badge: "bg-[var(--good-bg)] text-[var(--good-text)] ring-[var(--good-ring)]",
    dot: "bg-[var(--good-dot)]",
    rowTone: "text-[var(--good-text)]",
    tile: "bg-[var(--good-bg)] ring-[var(--good-ring)]",
    text: "text-[var(--good-text)]",
  },
  warn: {
    label: "status.warn",
    badge: "bg-[var(--warn-bg)] text-[var(--warn-text)] ring-[var(--warn-ring)]",
    dot: "bg-[var(--warn-dot)]",
    rowTone: "text-[var(--warn-text)]",
    tile: "bg-[var(--warn-bg)] ring-[var(--warn-ring)]",
    text: "text-[var(--warn-text)]",
  },
  bad: {
    label: "status.bad",
    badge: "bg-[var(--bad-bg)] text-[var(--bad-text)] ring-[var(--bad-ring)]",
    dot: "bg-[var(--bad-dot)]",
    rowTone: "text-[var(--bad-text)]",
    tile: "bg-[var(--bad-bg)] ring-[var(--bad-ring)]",
    text: "text-[var(--bad-text)]",
  },
};
