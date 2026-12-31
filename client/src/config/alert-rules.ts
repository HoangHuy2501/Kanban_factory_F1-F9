import type { KanbanRow } from '@/types/kanban';

export type CompletionBand = 'red' | 'orange' | 'yellow' | 'green' | 'neutral';

/**
 * Candy colour band for the style card, from the completion %. Thresholds
 * follow the sewing Kanban legend: red < 75%, orange 75–89%, yellow 90–99%,
 * green ≥ 100%. Rows without planned qty have no completion value and stay
 * neutral.
 */
export const resolveBandFromPct = (completionPct: number | null): CompletionBand => {
  if (completionPct === null) {
    return 'neutral';
  }
  if (completionPct >= 100) {
    return 'green';
  }
  if (completionPct >= 90) {
    return 'yellow';
  }
  if (completionPct >= 75) {
    return 'orange';
  }
  return 'red';
};

export const resolveCompletionBand = (row: KanbanRow): CompletionBand =>
  resolveBandFromPct(row.completionPct);

/**
 * Cảnh báo đỏ cho % sản lượng theo ngày vượt ngưỡng: sản lượng thực tế cao hơn
 * kế hoạch ngày từ 150% trở lên — bộ phận PPC cần kiểm tra lại kế hoạch/ghi nhận.
 */
export const PPC_ALERT_PCT = 150;

export const isPpcAlert = (completionPct: number | null): boolean =>
  completionPct !== null && completionPct >= PPC_ALERT_PCT;

export interface CompletionBandAccent {
  block: string;
  value: string;
  bar: string;
  edge: string;
}

export const COMPLETION_BAND_ACCENTS: Record<
  CompletionBand,
  CompletionBandAccent
> = {
  red: {
    block: 'bg-kb-band-red-bg',
    value: 'text-kb-band-red-fg',
    bar: 'bg-kb-band-red-fg',
    edge: 'ring-kb-band-red-edge',
  },
  orange: {
    block: 'bg-kb-band-orange-bg',
    value: 'text-kb-band-orange-fg',
    bar: 'bg-kb-band-orange-fg',
    edge: 'ring-kb-band-orange-edge',
  },
  yellow: {
    block: 'bg-kb-band-yellow-bg',
    value: 'text-kb-band-yellow-fg',
    bar: 'bg-kb-band-yellow-fg',
    edge: 'ring-kb-band-yellow-edge',
  },
  green: {
    block: 'bg-kb-band-green-bg',
    value: 'text-kb-band-green-fg',
    bar: 'bg-kb-band-green-fg',
    edge: 'ring-kb-band-green-edge',
  },
  neutral: {
    block: 'bg-kb-band-none-bg',
    value: 'text-kb-ink-soft',
    bar: 'bg-kb-band-none-edge',
    edge: 'ring-kb-band-none-edge',
  },
};

export const COMPLETION_BAND_ORDER: CompletionBand[] = [
  'red',
  'orange',
  'yellow',
  'green',
];

export const COMPLETION_BAND_RANGES: Record<CompletionBand, string> = {
  red: '< 75%',
  orange: '75–89%',
  yellow: '90–99%',
  green: '≥ 100%',
  neutral: '—',
};
