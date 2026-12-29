'use client';

import dynamic from 'next/dynamic';

import { PageSkeleton } from '@/components/page-skeleton';

const DashboardView = dynamic(() => import('@/views/dashboard-view'), {
  ssr: false,
  loading: () => <PageSkeleton />,
});

const DashboardPage = () => <DashboardView />;

export default DashboardPage;
