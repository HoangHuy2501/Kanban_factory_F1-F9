import {
  Shirt,
  Package,
  Layers,
  Scissors,
  Flame,
  Printer,
  PenTool,
  type LucideIcon,
} from "lucide-react";
import type { LineType } from "@/data/mock";

export const LINE_ICON: Record<LineType, LucideIcon> = {
  finishing: Shirt,
  packing: Package,
  sock: Layers,
  cutting: Scissors,
  transfer: Flame,
  print: Printer,
  embroidery: PenTool,
};

export const LINE_ACCENT: Record<LineType, { tile: string; bar: string }> = {
  finishing: {
    tile: "bg-sky-100 text-sky-700 dark:bg-sky-500/25 dark:text-sky-300",
    bar: "bg-sky-500",
  },
  packing: {
    tile: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/25 dark:text-emerald-300",
    bar: "bg-emerald-500",
  },
  sock: {
    tile: "bg-amber-100 text-amber-700 dark:bg-amber-500/25 dark:text-amber-300",
    bar: "bg-amber-500",
  },
  cutting: {
    tile: "bg-rose-100 text-rose-700 dark:bg-rose-500/25 dark:text-rose-300",
    bar: "bg-rose-500",
  },
  transfer: {
    tile: "bg-orange-100 text-orange-700 dark:bg-orange-500/25 dark:text-orange-300",
    bar: "bg-orange-500",
  },
  print: {
    tile: "bg-violet-100 text-violet-700 dark:bg-violet-500/25 dark:text-violet-300",
    bar: "bg-violet-500",
  },
  embroidery: {
    tile: "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-500/25 dark:text-fuchsia-300",
    bar: "bg-fuchsia-500",
  },
};
