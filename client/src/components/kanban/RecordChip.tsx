'use client';

import { Rows3 } from 'lucide-react';

import { useAppUi } from '@/providers/app-ui-provider';

interface RecordChipProps {
  /** Số bản ghi đang hiển thị trên trang hiện tại (chỉ dùng ở header chuyền). */
  shown?: number;
  /** Tổng số bản ghi của chuyền, hoặc của cả tab ở footer. */
  total: number;
  variant?: 'line' | 'footer';
}

const LINE_CHIP_CLASS =
  'inline-flex shrink-0 items-center gap-[0.38em] whitespace-nowrap rounded-full bg-kb-surface py-[0.16em] pl-[0.62em] pr-[0.72em] text-[clamp(9px,min(0.85vw,1.62vh),26px)] leading-tight text-kb-label shadow-xs ring-1 ring-kb-line';
const FOOTER_CHIP_CLASS =
  'inline-flex shrink-0 items-center gap-[clamp(4px,0.42vw,8px)] whitespace-nowrap rounded-full bg-kb-surface px-[clamp(9px,0.75vw,15px)] py-[clamp(3px,0.4vh,8px)] text-[clamp(10px,0.9vw,20px)] leading-tight text-kb-label shadow-xs ring-1 ring-kb-line';

const ICON_CLASS = 'size-[1.15em] shrink-0';
const LABEL_CLASS = 'font-normal text-[0.8em]';
const VALUE_CLASS = 'tnum font-display font-medium';

/**
 * Badge số bản ghi (record) dùng chung cho header chuyền và footer.
 * Màu chữ xám giống nhãn số liệu cùng dòng; `shown/total` thể hiện số bản ghi
 * của trang hiện tại trên tổng số bản ghi của chuyền.
 */
export const RecordChip = ({
  shown,
  total,
  variant = 'line',
}: RecordChipProps) => {
  const { t } = useAppUi();
  const value: string = shown === undefined ? String(total) : `${shown}/${total}`;
  const isFooter: boolean = variant === 'footer';
  const title: string =
    shown === undefined
      ? `${t('line.records')}: ${total}`
      : `${t('line.records')}: ${shown}/${total}`;

  return (
    <span
      className={isFooter ? FOOTER_CHIP_CLASS : LINE_CHIP_CLASS}
      title={title}
      aria-label={title}
    >
      <Rows3 className={ICON_CLASS} aria-hidden="true" />
      <span className={LABEL_CLASS}>{t('line.records')}:</span>
      <b className={VALUE_CLASS}>{value}</b>
    </span>
  );
};
