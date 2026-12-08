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

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function Clock({ className }: { className?: string }) {
  const { t } = useApp();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!now) {
    return <span className={className}>--:--:--</span>;
  }

  const date = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const day = t(DAY_KEYS[now.getDay()]);

  return (
    <span className={className}>
      {day}, {date} · {time}
    </span>
  );
}
