'use client';

import { useQuery } from '@tanstack/react-query';

import { kanbanService } from '@/services/kanban-service';
import type { KanbanDataset } from '@/types/kanban';

export const useKanbanData = (processId: string) =>
  useQuery<KanbanDataset, Error>({
    queryKey: ['kanban', processId],
    queryFn: () => kanbanService.fetchDailyKanban({ processId }),
    enabled: Boolean(processId),
    retry: false,
    staleTime: 60_000,
  });
