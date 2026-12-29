import {
  FINISHING_SEEDS,
  type DeptSeedTuple,
} from '@/data/mock/finishing-seeds';
import {
  OTHER_PROCESS_SEEDS,
  type ProcessSeedTuple,
} from '@/data/mock/other-process-seeds';
import { deriveTabName } from '@/lib/kanban-tabs';
import type { KanbanRow } from '@/types/kanban';

const round = (value: number, digits: number): number => {
  const factor: number = 10 ** digits;
  return Math.round(value * factor) / factor;
};

/**
 * Mock-only derivation so sample rows look consistent. Production values must
 * come from the reporting API — the UI never computes these fields.
 */
const createRow = (
  processId: string,
  index: number,
  seed: DeptSeedTuple,
): KanbanRow => {
  const [
    dept,
    tabName,
    plannedWorkers,
    actualWorkers,
    styleNo,
    poNo,
    poQty,
    endingProcess,
    smv,
    plannedQty,
    actualQty,
  ] = seed;

  const hasPlan: boolean = plannedQty > 0;
  const completionPct: number | null = hasPlan
    ? round((actualQty / plannedQty) * 100, 1)
    : null;
  const difference: number | null = hasPlan ? actualQty - plannedQty : null;
  const timeToComplete: number | null =
    hasPlan && actualWorkers > 0
      ? round(((actualQty - plannedQty) * smv) / (actualWorkers * 60), 3)
      : null;

  return {
    id: `${processId}-${index + 1}`,
    dept,
    tabName,
    plannedWorkers,
    actualWorkers,
    styleNo,
    poNo,
    poQty,
    endingProcess,
    smv,
    plannedQty,
    actualQty,
      completionPct,
      difference,
      timeToComplete,
      timeLabel: null,
      timeTarget: null,
      timePct: null,
      workedMinutes: 0,
    };
};

const withTabName = (seeds: ProcessSeedTuple[]): DeptSeedTuple[] =>
  seeds.map(
    (seed: ProcessSeedTuple): DeptSeedTuple => [
      seed[0],
      deriveTabName(seed[0]),
      seed[1],
      seed[2],
      seed[3],
      seed[4],
      seed[5],
      seed[6],
      seed[7],
      seed[8],
      seed[9],
    ],
  );

const ALL_SEEDS: Record<string, DeptSeedTuple[]> = {
  ...Object.fromEntries(
    Object.entries(OTHER_PROCESS_SEEDS).map(
      ([processId, seeds]: [string, ProcessSeedTuple[]]) => [
        processId,
        withTabName(seeds),
      ],
    ),
  ),
  ...FINISHING_SEEDS,
};

export const MOCK_KANBAN_ROWS: Record<string, KanbanRow[]> = Object.fromEntries(
  Object.entries(ALL_SEEDS).map(([processId, seeds]: [string, DeptSeedTuple[]]) => [
    processId,
    seeds.map((seed: DeptSeedTuple, index: number) =>
      createRow(processId, index, seed),
    ),
  ]),
);
