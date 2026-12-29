'use client';

import { Inbox, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  variant?: 'neutral' | 'error';
}

export const EmptyState = ({
  icon: Icon = Inbox,
  title,
  description,
  action,
  variant = 'neutral',
}: EmptyStateProps) => {
  const tileClass =
    variant === 'error'
      ? 'border-kb-line bg-kb-surface text-kb-ink-soft'
      : 'border-kb-line bg-kb-neutral-bg text-kb-neutral-fg';

  return (
    <div className="flex h-full flex-col items-center justify-center gap-[clamp(6px,0.8vh,14px)] px-[clamp(12px,2vw,40px)] text-center">
      <span
        className={`grid place-items-center rounded-[clamp(14px,1.05vw,24px)] border-2 ${tileClass} h-[clamp(36px,3.1vw,70px)] w-[clamp(36px,3.1vw,70px)]`}
      >
        <Icon
          className="size-[clamp(18px,1.65vw,36px)]"
          aria-hidden="true"
        />
      </span>
      <p className="font-display text-[clamp(13px,1.15vw,28px)] font-bold text-kb-ink">
        {title}
      </p>
      {description ? (
        <p className="max-w-[70ch] text-[clamp(10px,0.86vw,19px)] font-semibold leading-snug text-kb-ink-soft">
          {description}
        </p>
      ) : null}
      {action}
    </div>
  );
};
