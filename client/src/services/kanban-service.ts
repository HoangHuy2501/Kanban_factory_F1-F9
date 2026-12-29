import { PROCESSES } from '@/config/process-catalog';
import { MOCK_KANBAN_ROWS } from '@/data/mock/mock-kanban-rows';
import { withTimeMilestone } from '@/lib/time-target';
import type { KanbanDataset, KanbanRow } from '@/types/kanban';

export interface KanbanFetchParams {
  processId: string;
  date?: string;
}

export interface KanbanService {
  fetchDailyKanban: (params: KanbanFetchParams) => Promise<KanbanDataset>;
}

const MOCK_LATENCY_MS = 220;

/** Base URL của server kanban (vd. http://localhost:3001). Không set → dùng mock. */
const API_BASE_URL: string | undefined = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(
  /\/+$/,
  '',
);

const delay = (ms: number): Promise<void> =>
  new Promise((resolve: () => void) => {
    setTimeout(resolve, ms);
  });

/** Dòng dữ liệu do server trả về (MapDashboardData.service.js). */
interface ApiKanbanRow {
  id: string;
  groupName: string;
  process: string | null;
  plannedWorkers: number;
  actualWorkers: number;
  itemCode: string | null;
  poCode: string | null;
  poQty: number;
  operationStaff: string | null;
  smv: number | null;
  plannedQty: number;
  actualQty: number;
  completionRate: number | null;
  varianceQty: number | null;
  varianceHours: number | null;
  shiftStart: string;
  shiftEnd: string;
  shiftMinutes: number;
  workedMinutes: number;
  timeTarget: number | null;
  timePct: number | null;
  earnedMinutes: number;
  lineEfficiencyPct: number | null;
  generatedAt: string;
}

interface ApiPayload {
  success: boolean;
  data?: ApiKanbanRow[][];
}

/**
 * processId của FE (`f1-finishing`) → key của server (`F1_FINISHING`),
 * lấy theo `code` khai báo trong process catalog ("F1 FINISHING").
 */
const resolveApiKey = (processId: string): string | undefined => {
  const code: string | undefined = PROCESSES.find(
    (process) => process.id === processId,
  )?.code;
  // "F4 SOCK - KNITTING" → "F4_SOCK_KNITTING", "F9-01 PACKING" → "F9-01_PACKING"
  return code?.replace(/ - /g, '_').replace(/ /g, '_');
};

/** Server đã tính sẵn mọi công thức; FE chỉ đổi tên field về kiểu hiển thị. */
const toKanbanRow = (row: ApiKanbanRow): KanbanRow => ({
  id: row.id,
  dept: row.groupName,
  tabName: row.process?.trim() || undefined,
  plannedWorkers: row.plannedWorkers,
  actualWorkers: row.actualWorkers,
  styleNo: row.itemCode ?? '—',
  poNo: row.poCode ?? '—',
  poQty: row.poQty,
  endingProcess: row.operationStaff ?? '—',
  smv: row.smv ?? 0,
  plannedQty: row.plannedQty,
  actualQty: row.actualQty,
  completionPct: row.completionRate,
  difference: row.varianceQty,
  timeToComplete: row.varianceHours,
  timeLabel: null,
  timeTarget: row.timeTarget,
  timePct: row.timePct,
  workedMinutes: row.workedMinutes,
  earnedMinutes: row.earnedMinutes,
  lineEfficiencyPct: row.lineEfficiencyPct,
});

const fetchFromApi = async ({ processId }: KanbanFetchParams): Promise<KanbanDataset> => {
  const apiKey: string | undefined = resolveApiKey(processId);
  if (!apiKey) {
    throw new Error('KANBAN_PROCESS_NOT_FOUND');
  }

  const query = new URLSearchParams({ key: apiKey });
  const response = await fetch(`${API_BASE_URL}/api/dashboard?${query}`, {
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error(`Kanban API returned HTTP ${response.status}`);
  }

  const payload: ApiPayload = await response.json();
  if (payload?.success !== true || !Array.isArray(payload.data?.[0])) {
    throw new Error('Invalid kanban response');
  }

  const apiRows: ApiKanbanRow[] = payload.data[0];
  const rows: KanbanRow[] = apiRows.map(toKanbanRow);
  return {
    processId,
    syncedAt: apiRows[0]?.generatedAt ?? new Date().toISOString(),
    rows,
  };
};

const fetchFromMock = async ({ processId }: KanbanFetchParams): Promise<KanbanDataset> => {
  await delay(MOCK_LATENCY_MS);

  const rows: KanbanRow[] | undefined = MOCK_KANBAN_ROWS[processId];
  if (!rows) {
    throw new Error('KANBAN_PROCESS_NOT_FOUND');
  }

  const now: Date = new Date();
  return {
    processId,
    syncedAt: now.toISOString(),
    rows: rows.map((row: KanbanRow) => withTimeMilestone(row, now)),
  };
};

export const kanbanService: KanbanService = {
  fetchDailyKanban: API_BASE_URL ? fetchFromApi : fetchFromMock,
};
