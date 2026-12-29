import { formatHourMinute } from '@/lib/format';
import type { KanbanRow } from '@/types/kanban';

export const SHIFT_START_MINUTES = 8 * 60;
export const BREAK_START_MINUTES = 12 * 60;
export const BREAK_END_MINUTES = 13 * 60;
export const SHIFT_END_MINUTES = 17 * 60;

const MORNING_MINUTES: number = BREAK_START_MINUTES - SHIFT_START_MINUTES;
const AFTERNOON_MINUTES: number = SHIFT_END_MINUTES - BREAK_END_MINUTES;
const SHIFT_MINUTES: number = MORNING_MINUTES + AFTERNOON_MINUTES;

const round = (value: number): number => Math.round(value);

const elapsedWorkingMinutes = (minutes: number): number => {
  if (minutes <= SHIFT_START_MINUTES) return 0;
  if (minutes <= BREAK_START_MINUTES) return minutes - SHIFT_START_MINUTES;
  if (minutes <= BREAK_END_MINUTES) return MORNING_MINUTES;
  if (minutes <= SHIFT_END_MINUTES) {
    return MORNING_MINUTES + (minutes - BREAK_END_MINUTES);
  }
  return SHIFT_MINUTES;
};

/**
 * Working minutes already elapsed in the shift (08:00–12:00, 13:00–17:00).
 */
export const resolveWorkedMinutes = (now: Date): number =>
  elapsedWorkingMinutes(now.getHours() * 60 + now.getMinutes());

/**
 * Share of the working shift already elapsed.
 */
export const resolveShiftProgress = (now: Date): number =>
  resolveWorkedMinutes(now) / SHIFT_MINUTES;

/**
 * Target expected at the current time milestone: the day plan spread over the
 * working shift. Rows without a plan, or a moment before the shift starts,
 * carry no milestone target / percentage.
 */
export const withTimeMilestone = (row: KanbanRow, now: Date): KanbanRow => {
  const label: string = formatHourMinute(now);
  const workedMinutes: number = resolveWorkedMinutes(now);
  const progress: number = workedMinutes / SHIFT_MINUTES;

  if (row.plannedQty <= 0 || progress <= 0) {
    return { ...row, timeLabel: label, timeTarget: null, timePct: null, workedMinutes };
  }

  const target: number = Math.max(1, Math.round(row.plannedQty * progress));
  return {
    ...row,
    timeLabel: label,
    timeTarget: target,
    timePct: round((row.actualQty / target) * 100),
    workedMinutes,
  };
};
