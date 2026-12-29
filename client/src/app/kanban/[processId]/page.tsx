'use client';

import dynamic from 'next/dynamic';

import { PageSkeleton } from '@/components/page-skeleton';

const KanbanView = dynamic(() => import('@/views/kanban-view'), {
  ssr: false,
  loading: () => <PageSkeleton />,
});

const KanbanPage = () => <KanbanView />;

export default KanbanPage;
