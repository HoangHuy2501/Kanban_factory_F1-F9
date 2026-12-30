'use client';

import { useQuery } from '@tanstack/react-query';

import { DATA_REFRESH_MS } from '@/config/display';
import { kanbanService } from '@/services/kanban-service';
import type { KanbanDataset } from '@/types/kanban';

export const useKanbanData = (processId: string) =>
  useQuery<KanbanDataset, Error>({
    queryKey: ['kanban', processId],
    queryFn: () => kanbanService.fetchDailyKanban({ processId }),
    enabled: Boolean(processId),
    retry: false,
    staleTime: DATA_REFRESH_MS,
    /** Đồng bộ lại dữ liệu mỗi 10 phút, độc lập với nhịp chuyển trang. */
    refetchInterval: DATA_REFRESH_MS,
    refetchIntervalInBackground: true,
  });
