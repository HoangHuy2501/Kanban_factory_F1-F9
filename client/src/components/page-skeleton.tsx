import { Skeleton } from '@/components/ui/skeleton';

export const PageSkeleton = () => (
  <div className="flex h-dvh flex-col gap-3 overflow-hidden bg-kb-canvas p-4">
    <Skeleton className="h-12 w-full rounded-[20px]" />
    <Skeleton className="h-11 w-full rounded-[16px]" />
    <div className="grid min-h-0 flex-1 auto-rows-fr grid-cols-2 gap-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index: number) => (
        <Skeleton key={index} className="h-full min-h-24 w-full rounded-[20px]" />
      ))}
    </div>
  </div>
);
