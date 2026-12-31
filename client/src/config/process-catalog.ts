import {
  Flame,
  Layers,
  Package,
  Printer,
  Scissors,
  Shirt,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

import type {
  LocalizedText,
  ProcessAccent,
  ProcessCategory,
  ProcessConfig,
  ProcessGroup,
} from '@/types/kanban';

export const CATEGORY_META: Record<
  ProcessCategory,
  { icon: LucideIcon; lineLabel: LocalizedText }
> = {
  finishing: {
    icon: Shirt,
    lineLabel: { vi: 'Chuyền hoàn thiện', en: 'Finishing Line' },
  },
  packing: {
    icon: Package,
    lineLabel: { vi: 'Chuyền đóng gói', en: 'Packing Line' },
  },
  knitting: {
    icon: Layers,
    lineLabel: { vi: 'Chuyền dệt', en: 'Knitting Line' },
  },
  heatTransfer: {
    icon: Flame,
    lineLabel: { vi: 'Chuyền ép nhiệt', en: 'Heat Transfer Line' },
  },
  cutting: {
    icon: Scissors,
    lineLabel: { vi: 'Chuyền cắt', en: 'Cutting Line' },
  },
  printing: {
    icon: Printer,
    lineLabel: { vi: 'Chuyền in', en: 'Printing Line' },
  },
  embroidery: {
    icon: Sparkles,
    lineLabel: { vi: 'Chuyền thêu', en: 'Embroidery Line' },
  },
};

export const ACCENT_CLASSES: Record<
  ProcessAccent,
  { bar: string; tile: string; icon: string; hover: string }
> = {
  blue: {
    bar: 'bg-kb-accent-blue',
    tile: 'bg-kb-accent-blue-soft',
    icon: 'text-kb-accent-blue',
    hover: 'hover:ring-kb-accent-blue',
  },
  teal: {
    bar: 'bg-kb-accent-teal',
    tile: 'bg-kb-accent-teal-soft',
    icon: 'text-kb-accent-teal',
    hover: 'hover:ring-kb-accent-teal',
  },
  indigo: {
    bar: 'bg-kb-accent-indigo',
    tile: 'bg-kb-accent-indigo-soft',
    icon: 'text-kb-accent-indigo',
    hover: 'hover:ring-kb-accent-indigo',
  },
  pink: {
    bar: 'bg-kb-accent-pink',
    tile: 'bg-kb-accent-pink-soft',
    icon: 'text-kb-accent-pink',
    hover: 'hover:ring-kb-accent-pink',
  },
  violet: {
    bar: 'bg-kb-accent-violet',
    tile: 'bg-kb-accent-violet-soft',
    icon: 'text-kb-accent-violet',
    hover: 'hover:ring-kb-accent-violet',
  },
  graphite: {
    bar: 'bg-kb-accent-graphite',
    tile: 'bg-kb-accent-graphite-soft',
    icon: 'text-kb-accent-graphite',
    hover: 'hover:ring-kb-accent-graphite',
  },
};

export const PROCESSES: ProcessConfig[] = [
  {
    id: 'f1-finishing',
    code: 'F1 FINISHING',
    factory: 'F1',
    category: 'finishing',
    accent: 'blue',
    activity: { vi: 'Đóng nút', en: 'Buttoning' },
  },
  {
    id: 'f7-finishing',
    code: 'F7 FINISHING',
    factory: 'F7',
    category: 'finishing',
    accent: 'blue',
    activity: { vi: 'Hoàn thiện', en: 'Finishing' },
  },
  {
    id: 'f8a-finishing',
    code: 'F8A FINISHING',
    factory: 'F8A',
    category: 'finishing',
    accent: 'blue',
    activity: { vi: 'Hoàn thiện', en: 'Finishing' },
  },
  {
    id: 'f8b-finishing',
    code: 'F8B FINISHING',
    factory: 'F8B',
    category: 'finishing',
    accent: 'blue',
    activity: { vi: 'Hoàn thiện', en: 'Finishing' },
  },
  {
    id: 'f9-finishing',
    code: 'F9 FINISHING',
    factory: 'F9',
    category: 'finishing',
    accent: 'blue',
    activity: { vi: 'Hoàn thiện', en: 'Finishing' },
  },
  {
    id: 'f1-packing',
    code: 'F1 PACKING',
    factory: 'F1',
    category: 'packing',
    accent: 'teal',
    activity: { vi: 'Đóng gói', en: 'Packing' },
  },
  {
    id: 'f7-packing',
    code: 'F7 PACKING',
    factory: 'F7',
    category: 'packing',
    accent: 'teal',
    activity: { vi: 'Đóng gói', en: 'Packing' },
  },
  {
    id: 'f9-01-packing',
    code: 'F9-01 PACKING',
    factory: 'F9',
    category: 'packing',
    accent: 'teal',
    activity: { vi: 'Đóng gói', en: 'Packing' },
  },
  {
    id: 'f9-02-packing',
    code: 'F9-02 PACKING',
    factory: 'F9',
    category: 'packing',
    accent: 'teal',
    activity: { vi: 'Đóng gói', en: 'Packing' },
  },
  {
    id: 'f4-sock-knitting',
    code: 'F4 SOCK - KNITTING',
    factory: 'F4',
    category: 'knitting',
    accent: 'indigo',
    activity: { vi: 'Dệt tất', en: 'Sock Knitting' },
    tabMode: 'single',
    tabPreset: ['SOCK - KNITTING'],
  },
  {
    id: 'f4-sock-finishing',
    code: 'F4 SOCK - FINISHING',
    factory: 'F4',
    category: 'finishing',
    accent: 'indigo',
    activity: { vi: 'Hoàn thiện tất', en: 'Sock Finishing' },
    // 4 tab theo hệ thống mẫu; board vẫn hiện đủ tab khi ngày đó chưa có dữ liệu.
    tabPreset: ['CLOSE SEAM', 'CHECKING', '4N/6T', 'FINAL CHECKING'],
  },
  {
    id: 'f2-heat-transfer',
    code: 'F2 HEAT TRANSFER',
    factory: 'F2',
    category: 'heatTransfer',
    accent: 'pink',
    activity: { vi: 'Ép nhiệt', en: 'Heat Transfer' },
  },
  {
    id: 'f2-cutting',
    code: 'F2 CUTTING',
    factory: 'F2',
    category: 'cutting',
    accent: 'pink',
    activity: { vi: 'Cắt vải', en: 'Cutting' },
    tabMode: 'single',
    tabPreset: ['CUTTING'],
  },
  {
    id: 'f5-printing',
    code: 'F5 PRINTING',
    factory: 'F5',
    category: 'printing',
    accent: 'violet',
    activity: { vi: 'In', en: 'Printing' },
    tabMode: 'single',
  },
  {
    id: 'f5-print-finishing',
    code: 'F5 PRINT - FINISHING',
    factory: 'F5',
    category: 'finishing',
    accent: 'violet',
    activity: { vi: 'Hoàn thiện in', en: 'Print Finishing' },
    tabMode: 'dept',
  },
  {
    id: 'f4-embroidery',
    code: 'F4 EMBROIDERY',
    factory: 'F4',
    category: 'embroidery',
    accent: 'graphite',
    activity: { vi: 'Thêu', en: 'Embroidery' },
    tabMode: 'single',
    tabPreset: ['EMBROIDERY'],
  },
  {
    id: 'f4-emb-finishing',
    code: 'F4 EMB - FINISHING',
    factory: 'F4',
    category: 'finishing',
    accent: 'graphite',
    activity: { vi: 'Hoàn thiện thêu', en: 'Embroidery Finishing' },
    tabMode: 'dept',
  },
];

export const PROCESS_GROUPS: ProcessGroup[] = [
  {
    id: 'all',
    label: 'ALL',
    processIds: PROCESSES.map((process: ProcessConfig) => process.id),
  },
  {
    id: 'finishing',
    label: 'FINISHING',
    processIds: [
      'f1-finishing',
      'f7-finishing',
      'f8a-finishing',
      'f8b-finishing',
      'f9-finishing',
    ],
  },
  {
    id: 'packing',
    label: 'PACKING',
    processIds: [
      'f1-packing',
      'f7-packing',
      'f9-01-packing',
      'f9-02-packing',
    ],
  },
  {
    id: 'sock',
    label: 'SOCK',
    processIds: ['f4-sock-knitting', 'f4-sock-finishing'],
  },
  {
    id: 'f2',
    label: 'F2',
    processIds: ['f2-heat-transfer', 'f2-cutting'],
  },
  {
    id: 'f5',
    label: 'F5',
    processIds: ['f5-printing', 'f5-print-finishing'],
  },
  {
    id: 'f4',
    label: 'F4',
    processIds: ['f4-embroidery', 'f4-emb-finishing'],
  },
];

export const getProcess = (processId: string): ProcessConfig | undefined =>
  PROCESSES.find((process: ProcessConfig) => process.id === processId);
