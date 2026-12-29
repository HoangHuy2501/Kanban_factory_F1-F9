'use client';

import { useNow } from '@/hooks/use-now';
import { formatClock, formatDateTime } from '@/lib/format';

interface ClockProps {
  mode?: 'time' | 'datetime';
  className?: string;
}

export const Clock = ({ mode = 'time', className }: ClockProps) => {
  const now: Date = useNow();
  const value: string = mode === 'time' ? formatClock(now) : formatDateTime(now);

  return <span className={`tnum ${className ?? ''}`}>{value}</span>;
};
