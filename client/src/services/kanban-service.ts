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

const delay = (ms: number): Promise<void> =>
  new Promise((resolve: () => void) => {
    setTimeout(resolve, ms);
  });

/**
 * Mock implementation. To connect the real API, replace the body of
 * `fetchDailyKanban` with a `axiosForBackend.get('/api/kanban/...')` call and
 * map the response to `KanbanDataset`; pages and components stay unchanged.
 */
export const kanbanService: KanbanService = {
  fetchDailyKanban: async ({
    processId,
  }: KanbanFetchParams): Promise<KanbanDataset> => {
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
  },
};
