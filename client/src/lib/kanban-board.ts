import type { BoardGeometry } from '@/config/display';
import type { KanbanRow } from '@/types/kanban';

export interface LineGroup {
  dept: string;
  plannedWorkers: number;
  actualWorkers: number;
  totalPlan: number;
  totalActual: number;
  overallPct: number | null;
  /** Tổng số bản ghi (dòng dữ liệu) của chuyền, giữ nguyên khi chuyền bị chia trang. */
  recordCount: number;
  rows: KanbanRow[];
}

const sumOf = (values: number[]): number =>
  values.reduce((sum: number, value: number) => sum + value, 0);

/**
 * Labour efficiency of a line:
 * sum(actual qty of each style x its SMV) / (actual workers x worked minutes) x 100.
 */
const laborEfficiency = (rows: KanbanRow[], workers: number): number | null => {
  const workedMinutes: number = maxOf(
    rows.map((row: KanbanRow) => row.workedMinutes),
  );
  const capacity: number = workers * workedMinutes;
  if (capacity <= 0) {
    return null;
  }
  const earnedMinutes: number = sumOf(
    rows.map((row: KanbanRow) => row.actualQty * row.smv),
  );
  return (earnedMinutes / capacity) * 100;
};

const maxOf = (values: number[]): number =>
  values.reduce(
    (max: number, value: number) => Math.max(max, value),
    0,
  );

/**
 * Line efficiency: prefer the value already computed by the server
 * (`lineEfficiencyPct`); fall back to the local formula for mock data.
 */
const resolveEfficiency = (rows: KanbanRow[], workers: number): number | null => {
  const serverPct: number | null | undefined = rows[0]?.lineEfficiencyPct;
  if (serverPct != null) return serverPct;
  return laborEfficiency(rows, workers);
};
/** Lowest completion first; rows without a completion value go last. */
const compareCompletion = (left: KanbanRow, right: KanbanRow): number => {
  const leftPct: number | null = left.completionPct;
  const rightPct: number | null = right.completionPct;
  if (leftPct === null && rightPct === null) {
    return 0;
  }
  if (leftPct === null) {
    return 1;
  }
  if (rightPct === null) {
    return -1;
  }
  return leftPct - rightPct;
};

/**
 * Groups rows by production line (dept) keeping first-seen order, with the
 * style cards of each line sorted by completion % from lowest to highest. The
 * row worker values repeat the line headcount, so the line header takes the
 * peak planned / actual workers across its rows.
 */
export const groupRowsByLine = (rows: KanbanRow[]): LineGroup[] => {
  const rowsByDept: Map<string, KanbanRow[]> = new Map();

  rows.forEach((row: KanbanRow) => {
    const existing: KanbanRow[] | undefined = rowsByDept.get(row.dept);
    if (existing) {
      existing.push(row);
    } else {
      rowsByDept.set(row.dept, [row]);
    }
  });

  return Array.from(rowsByDept.entries()).map(
    ([dept, lineRows]: [string, KanbanRow[]]): LineGroup => {
      const totalPlan: number = sumOf(
        lineRows.map((row: KanbanRow) => row.plannedQty),
      );
      const totalActual: number = sumOf(
        lineRows.map((row: KanbanRow) => row.actualQty),
      );
      const actualWorkers: number = maxOf(
        lineRows.map((row: KanbanRow) => row.actualWorkers),
      );
      return {
        dept,
        plannedWorkers: maxOf(
          lineRows.map((row: KanbanRow) => row.plannedWorkers),
        ),
        actualWorkers,
        totalPlan,
        totalActual,
        overallPct: resolveEfficiency(lineRows, actualWorkers),
        recordCount: lineRows.length,
        rows: [...lineRows].sort(compareCompletion),
      };
    },
  );
};

const MIN_ROWS = 1;

/**
 * Packs line sections into pages that fit the measured board height. A line
 * too tall for the remaining space continues on the next page with its header
 * repeated. Height per section = padding*2 + header + rows of cards with a gap
 * between cards and before the grid.
 */
export const paginateLineGroups = (
  groups: LineGroup[],
  geometry: BoardGeometry,
  availableHeight: number,
): LineGroup[][] => {
  if (groups.length === 0) {
    return [];
  }

  const { columns, cardHeight, headerHeight, gap, padding } = geometry;
  const rowPitch: number = cardHeight + gap;
  const sectionChrome: number = padding * 2 + headerHeight;
  const pages: LineGroup[][] = [];
  let page: LineGroup[] = [];
  let usedHeight = 0;

  const flushPage = (): void => {
    if (page.length > 0) {
      pages.push(page);
      page = [];
      usedHeight = 0;
    }
  };

  groups.forEach((group: LineGroup) => {
    let offset = 0;

    while (offset < group.rows.length) {
      const hasContent: boolean = page.length > 0;
      const leadGap: number = hasContent ? gap : 0;
      const remaining: number =
        availableHeight - usedHeight - leadGap - sectionChrome;

      let rowsFit: number = Math.floor(remaining / rowPitch);
      if (rowsFit < MIN_ROWS) {
        if (hasContent) {
          flushPage();
          continue;
        }
        rowsFit = MIN_ROWS;
      }

      const take: number = Math.min(
        group.rows.length - offset,
        rowsFit * columns,
      );
      const rowsUsed: number = Math.ceil(take / columns);
      const chunk: LineGroup = {
        dept: group.dept,
        plannedWorkers: group.plannedWorkers,
        actualWorkers: group.actualWorkers,
        totalPlan: group.totalPlan,
        totalActual: group.totalActual,
        overallPct: group.overallPct,
        recordCount: group.recordCount,
        rows: group.rows.slice(offset, offset + take),
      };

      page.push(chunk);
      usedHeight += leadGap + sectionChrome + rowsUsed * rowPitch;
      offset += take;

      if (offset < group.rows.length) {
        flushPage();
      }
    }
  });

  flushPage();
  return pages;
};
