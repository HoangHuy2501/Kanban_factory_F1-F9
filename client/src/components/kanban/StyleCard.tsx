'use client';

import { CalendarDays, Clock3 } from 'lucide-react';

import {
  COMPLETION_BAND_ACCENTS,
  resolveBandFromPct,
  type CompletionBand,
  type CompletionBandAccent,
} from '@/config/alert-rules';
import { FitText } from '@/components/kanban/FitText';
import {
  formatDecimal,
  formatDifference,
  formatPercent,
  formatQuantity,
} from '@/lib/format';
import { useAppUi } from '@/providers/app-ui-provider';
import type { KanbanRow } from '@/types/kanban';

interface StyleCardProps {
  row: KanbanRow;
  height: number;
}

interface CardFactProps {
  label: string;
  value: string;
  title?: string;
  valueClassName?: string;
}

const NO_VALUE = '—';

const PCT_FONT = 'clamp(17px,2.7vh,58px)';
const PCT_FONT_MIN = 'clamp(11px,1.6vh,38px)';
const TARGET_LABEL_FONT = 'clamp(6px,min(1.9vw,0.95vh),18px)';
const TARGET_VALUE_FONT = 'clamp(7px,min(2.3vw,1.25vh),24px)';
const TARGET_VALUE_FONT_MIN = 'clamp(6px,min(1.7vw,0.9vh),17px)';
const CLOCK_ICON_CLASS =
  'absolute right-[clamp(3px,0.3vw,8px)] top-[clamp(3px,0.4vh,8px)] size-[clamp(9px,1.2vh,22px)] text-kb-label';
const TIME_BLOCK_WIDTH = 'clamp(56px,5.9vw,150px)';
const TIME_BLOCK_PAD = 'clamp(4px,0.45vw,12px)';
const STYLE_FONT = 'clamp(12px,1.8vh,38px)';
const PO_FONT = 'clamp(12px,1.62vh,34px)';
const DAILY_PCT_FONT = 'clamp(12px,1.7vh,35px)';
const VALUE_FONT = 'clamp(10px,1.6vh,34px)';
const VALUE_FONT_MIN = 'clamp(7px,0.95vh,18px)';

const LABEL_FONT = 'clamp(9px,1.15vh,22px)';
const LABEL_FONT_MIN = 'clamp(6px,0.75vh,16px)';
const LABEL_CLASS =
  'min-w-0 flex-1 font-normal leading-[1.3] text-kb-label';
const VALUE_CLASS = 'tnum leading-none';
const STYLE_LABEL_CLASS =
  'shrink-0 text-[clamp(9px,1.3vh,24px)] font-normal leading-none text-kb-label';
const STYLE_CODE_CLASS =
  'font-display font-bold leading-none text-kb-ink';
const PO_VALUE_CLASS = 'font-display min-w-0 leading-none text-kb-ink';
const DAILY_PCT_CLASS =
  'ml-[clamp(4px,0.4vw,10px)] inline-flex shrink-0 items-center gap-[0.28em] whitespace-nowrap rounded-[clamp(6px,0.55vw,14px)] bg-kb-row-alt px-[clamp(5px,0.5vw,12px)] py-[clamp(1px,0.2vh,5px)] font-display font-normal leading-none text-kb-ink ring-1 ring-kb-line';

const CardFact = ({
  label,
  value,
  title,
  valueClassName = 'font-normal text-kb-ink',
}: CardFactProps) => (
  <div className="flex min-w-0 items-baseline justify-between gap-[clamp(2px,0.2vw,6px)]">
    <FitText
      text={`${label}:`}
      className={LABEL_CLASS}
      baseFontSize={LABEL_FONT}
      minFontSize={LABEL_FONT_MIN}
      allowWrap
    />
    <FitText
      text={value}
      title={title}
      className={`${VALUE_CLASS} ${valueClassName} min-w-[45%] shrink-0 text-right`}
      baseFontSize={VALUE_FONT}
      minFontSize={VALUE_FONT_MIN}
    />
  </div>
);

export const StyleCard = ({ row, height }: StyleCardProps) => {
  const { locale, t } = useAppUi();
  const timeBand: CompletionBand = resolveBandFromPct(row.timePct);
  const timeAccent: CompletionBandAccent = COMPLETION_BAND_ACCENTS[timeBand];
  const completionText: string =
    row.completionPct === null ? NO_VALUE : formatPercent(row.completionPct);
  const timePctText: string =
    row.timePct === null ? NO_VALUE : formatPercent(row.timePct);
  const timeTargetText: string =
    row.timeTarget === null ? NO_VALUE : formatQuantity(row.timeTarget, locale);
  const differenceText: string =
    row.difference === null ? NO_VALUE : formatDifference(row.difference, locale);

  return (
    <article
      style={{ height }}
      className="flex min-w-0 flex-col justify-center gap-[clamp(4px,0.9vh,18px)] overflow-hidden rounded-[clamp(6px,0.6vw,14px)] bg-kb-surface p-[clamp(5px,min(0.5vw,0.85vh),13px)] shadow-sm ring-1 ring-kb-line"
    >
      <p className="flex w-full min-w-0 items-baseline gap-[0.3em]">
        <span className={STYLE_LABEL_CLASS}>{t('card.style')}:</span>
        <span
          title={row.styleNo}
          style={{ fontSize: STYLE_FONT }}
          className={`${STYLE_CODE_CLASS} min-w-0 flex-1 truncate`}
        >
          {row.styleNo}
        </span>
      </p>

      <div className="flex min-w-0 flex-1 items-stretch gap-[clamp(8px,0.8vw,20px)]">
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-[clamp(3px,0.5vh,10px)]">
          <p className="flex w-full min-w-0 items-baseline gap-[0.3em]">
            <span className={STYLE_LABEL_CLASS}>{t('card.po')}:</span>
            <span
              title={row.poNo}
              style={{ fontSize: PO_FONT }}
              className={PO_VALUE_CLASS}
            >
              {row.poNo}
            </span>
            <span
              aria-label={t('card.completion')}
              style={{ fontSize: DAILY_PCT_FONT }}
              className={DAILY_PCT_CLASS}
            >
              <CalendarDays className="size-[0.84em]" aria-hidden="true" />
              {completionText}
            </span>
          </p>
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] gap-x-[clamp(6px,0.65vw,18px)]">
            <div className="flex min-w-0 flex-col gap-[clamp(2px,0.45vh,11px)]">
              <CardFact label={t('card.endingProcess')} value={row.endingProcess} />
              <CardFact
                label={t('card.poQty')}
                value={formatQuantity(row.poQty, locale)}
              />
              <CardFact label={t('card.smv')} value={formatDecimal(row.smv, 2)} />
            </div>
            <span aria-hidden="true" className="w-px rounded-full bg-kb-line" />
            <div className="flex min-w-0 flex-col gap-[clamp(2px,0.45vh,11px)]">
              <CardFact
                label={t('card.planQty')}
                value={formatQuantity(row.plannedQty, locale)}
              />
              <CardFact
                label={t('card.actualQty')}
                value={formatQuantity(row.actualQty, locale)}
              />
              <CardFact
                label={t('card.difference')}
                value={differenceText}
                valueClassName="font-normal text-kb-ink"
              />
            </div>
          </div>
        </div>

        <div
          style={{ width: TIME_BLOCK_WIDTH, padding: TIME_BLOCK_PAD }}
          className={`relative flex shrink-0 flex-col items-center justify-center gap-[clamp(5px,1.05vh,18px)] rounded-[clamp(5px,0.5vw,11px)] ${timeAccent.block}`}
          aria-label={t('card.timeProgress')}
        >
          <Clock3 className={CLOCK_ICON_CLASS} aria-hidden="true" />
          <FitText
            text={timePctText}
            className={`tnum font-display w-full text-center font-bold leading-none ${timeAccent.value}`}
            baseFontSize={PCT_FONT}
            minFontSize={PCT_FONT_MIN}
          />
          <div className="mt-[clamp(2px,0.4vh,9px)] flex w-full min-w-0 items-baseline justify-center gap-[0.3em]">
            <span
              style={{ fontSize: TARGET_LABEL_FONT }}
              className="shrink-0 leading-none text-kb-label"
            >
              {t('card.timeTarget')}:
            </span>
            <FitText
              text={timeTargetText}
              className="tnum min-w-0 text-center font-normal leading-none text-kb-ink"
              baseFontSize={TARGET_VALUE_FONT}
              minFontSize={TARGET_VALUE_FONT_MIN}
            />
          </div>
        </div>
      </div>
    </article>
  );
};
