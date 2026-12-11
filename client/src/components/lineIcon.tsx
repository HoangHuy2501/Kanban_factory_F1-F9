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
import type { LineType } from "@/data/lineGroups";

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
    tile: "bg-[#e8f1fd] text-[#0e6ae1] dark:bg-blue-500/20 dark:text-blue-300",
    bar: "bg-[#0e6ae1] dark:bg-[#55a6f0]",
  },
  packing: {
    tile: "bg-[#e7f5ec] text-[#239554] dark:bg-green-500/20 dark:text-green-300",
    bar: "bg-[#239554] dark:bg-[#43c77e]",
  },
  sock: {
    tile: "bg-[#fdf3e0] text-[#d98a0b] dark:bg-amber-500/20 dark:text-amber-300",
    bar: "bg-[#f59e0b]",
  },
  cutting: {
    tile: "bg-[#fdecee] text-[#be123c] dark:bg-rose-500/20 dark:text-rose-300",
    bar: "bg-[#f43f5e]",
  },
  transfer: {
    tile: "bg-[#fdeee0] text-[#e9730c] dark:bg-orange-500/20 dark:text-orange-300",
    bar: "bg-[#e9730c] dark:bg-[#f59a3d]",
  },
  print: {
    tile: "bg-[#f0e9fc] text-[#68489a] dark:bg-violet-500/20 dark:text-violet-300",
    bar: "bg-[#8b5cf6]",
  },
  embroidery: {
    tile: "bg-[#fbeaf5] text-[#a21caf] dark:bg-fuchsia-500/20 dark:text-fuchsia-300",
    bar: "bg-[#d946ef]",
  },
};
