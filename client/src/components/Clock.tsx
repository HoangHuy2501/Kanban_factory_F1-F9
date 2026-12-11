"use client";

import { useEffect, useState } from "react";
import { useApp } from "./AppProvider";
import type { DictKey } from "@/lib/i18n";

const DAY_KEYS: DictKey[] = [
  "day.sun",
  "day.mon",
  "day.tue",
  "day.wed",
  "day.thu",
  "day.fri",
  "day.sat",
];

export const WEEKDAY_SHORT = [
  "SUN",
  "MON",
  "TUE",
  "WED",
  "THU",
  "FRI",
  "SAT",
];

export function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function useNow() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return now;
}

export function isoDate(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function clockTime(d: Date) {
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export default function Clock({ className }: { className?: string }) {
  const { t } = useApp();
  const now = useNow();

  if (!now) {
    return <span className={className}>--:--:--</span>;
  }

  const date = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;
  const time = clockTime(now);
  const day = t(DAY_KEYS[now.getDay()]);

  return (
    <span className={className}>
      {day}, {date} · {time}
    </span>
  );
}
