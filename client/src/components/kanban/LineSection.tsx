'use client';

import { ChartColumn, Package, TrendingUp, UserCheck, UsersRound } from 'lucide-react';

import { FitText } from '@/components/kanban/FitText';
import { RecordChip } from '@/components/kanban/RecordChip';
import { StyleCard } from '@/components/kanban/StyleCard';
import {
  COMPLETION_BAND_ACCENTS,
  resolveBandFromPct,
  type CompletionBand,
  type CompletionBandAccent,
} from '@/config/alert-rules';
import type { BoardGeometry } from '@/config/display';
import type { LineGroup } from '@/lib/kanban-board';
import { formatPercent, formatQuantity } from '@/lib/format';
import { useAppUi } from '@/providers/app-ui-provider';
import type { KanbanRow } from '@/types/kanban';

interface LineSectionProps {
  group: LineGroup;
  geometry: BoardGeometry;
}

const LINE_FONT = 'clamp(14px,min(1.35vw,3vh),52px)';
const LINE_FONT_MIN = 'clamp(9px,min(0.9vw,1.8vh),30px)';

const CHIP_CLASS =
  'inline-flex shrink-0 items-center gap-[0.42em] whitespace-nowrap rounded-full bg-kb-surface py-[0.16em] pl-[0.62em] pr-[0.7em] text-[clamp(9px,min(0.85vw,1.62vh),26px)] leading-tight ring-1 ring-kb-line';
const CHIP_ICON_CLASS = 'size-[1.15em] shrink-0 text-kb-label';
const CHIP_CAPTION_CLASS = 'text-[0.8em] font-normal text-kb-label';
const CHIP_VALUE_CLASS = 'tnum font-display font-medium text-kb-ink';

export const LineSection = ({ group, geometry }: LineSectionProps) => {
  const { locale, t } = useAppUi();
  const { columns, cardHeight, headerHeight, gap, padding, stackHeader } = geometry;
  const overallBand: CompletionBand = resolveBandFromPct(group.overallPct);
  const overallAccent: CompletionBandAccent =
    COMPLETION_BAND_ACCENTS[overallBand];
  const overallText: string =
    group.overallPct === null ? '—' : formatPercent(group.overallPct);

  return (
    <section
      aria-label={group.dept}
      className="min-h-0 shrink-0 overflow-hidden rounded-[clamp(16px,1.2vw,26px)] bg-kb-panel-tint shadow-sm ring-1 ring-kb-line"
    >
      <header
        className={`flex min-w-0 border-b border-kb-line bg-kb-panel-band ${stackHeader ? 'flex-col justify-center gap-[clamp(3px,0.5vh,8px)]' : 'items-center gap-[clamp(6px,min(0.75vw,1.4vh),18px)]'}`}
        style={{
          height: headerHeight + padding,
          paddingLeft: padding,
          paddingRight: padding,
        }}
      >
        <div
          className={
            stackHeader
              ? 'flex min-w-0 items-center gap-[clamp(6px,min(0.75vw,1.4vh),18px)]'
              : 'contents'
          }
        >
          <span className="shrink-0 font-display text-[clamp(12px,min(1.15vw,2.2vh),34px)] font-normal leading-none text-kb-label">
            {t('line.label')}
          </span>
          <h2 className="flex min-w-0 flex-1 items-center">
            <FitText
              text={group.dept}
              title={group.dept}
              className="min-w-0 flex-1 gap-[clamp(14px,min(1.5vw,3vh),40px)] font-display font-bold leading-tight text-kb-ink"
              baseFontSize={LINE_FONT}
              minFontSize={LINE_FONT_MIN}
              trailing={
                <RecordChip shown={group.rows.length} total={group.recordCount} />
              }
            />
          </h2>
        </div>
        <div
          className={
            stackHeader
              ? 'flex min-w-0 flex-wrap items-center gap-[clamp(4px,1.2vw,10px)]'
              : 'contents'
          }
        >
          <span className={CHIP_CLASS}>
            <UsersRound className={CHIP_ICON_CLASS} aria-hidden="true" />
            <span className={CHIP_CAPTION_CLASS}>{t('line.planWorkers')}:</span>
            <b className={CHIP_VALUE_CLASS}>{group.plannedWorkers}</b>
          </span>
          <span className={CHIP_CLASS}>
            <UserCheck className={CHIP_ICON_CLASS} aria-hidden="true" />
            <span className={CHIP_CAPTION_CLASS}>{t('line.actualWorkers')}:</span>
            <b className={CHIP_VALUE_CLASS}>{group.actualWorkers}</b>
          </span>
          <span className={CHIP_CLASS}>
            <ChartColumn className={CHIP_ICON_CLASS} aria-hidden="true" />
            <span className={CHIP_CAPTION_CLASS}>{t('line.totalPlan')}:</span>
            <b className={CHIP_VALUE_CLASS}>
              {formatQuantity(group.totalPlan, locale)}
            </b>
          </span>
          <span className={CHIP_CLASS}>
            <Package className={CHIP_ICON_CLASS} aria-hidden="true" />
            <span className={CHIP_CAPTION_CLASS}>{t('line.totalActual')}:</span>
            <b className={CHIP_VALUE_CLASS}>
              {formatQuantity(group.totalActual, locale)}
            </b>
          </span>
          <span
            className={`inline-flex shrink-0 items-center gap-[0.42em] whitespace-nowrap rounded-full py-[0.22em] pl-[0.68em] pr-[0.86em] text-[clamp(9px,min(0.85vw,1.62vh),26px)] leading-tight ring-1 ${overallAccent.block} ${overallAccent.edge} ${overallAccent.value}`}
          >
            <TrendingUp
              className={`size-[1.15em] shrink-0 ${overallAccent.value}`}
              aria-hidden="true"
            />
            <span className="text-[0.8em] font-normal">
              {`${t('line.overall')}:`}
            </span>
            <b className="tnum font-display font-bold">{overallText}</b>
          </span>
        </div>
      </header>

      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gap,
          marginTop: gap,
          paddingLeft: padding,
          paddingRight: padding,
          paddingBottom: padding,
        }}
      >
        {group.rows.map((row: KanbanRow) => (
          <StyleCard key={row.id} row={row} height={cardHeight} />
        ))}
      </div>
    </section>
  );
};
