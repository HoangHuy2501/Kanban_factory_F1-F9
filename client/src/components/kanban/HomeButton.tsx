'use client';

import { Home } from 'lucide-react';
import Link from 'next/link';

import {
  CONTROL_BUTTON_COMPACT_CLASS,
  CONTROL_ICON_COMPACT_CLASS,
} from '@/components/kanban/control-styles';
import { useAppUi } from '@/providers/app-ui-provider';

export const HomeButton = () => {
  const { t } = useAppUi();
  const label = t('aria.home');

  return (
    <Link href="/" aria-label={label} title={label} className={CONTROL_BUTTON_COMPACT_CLASS}>
      <Home className={CONTROL_ICON_COMPACT_CLASS} aria-hidden="true" />
    </Link>
  );
};
