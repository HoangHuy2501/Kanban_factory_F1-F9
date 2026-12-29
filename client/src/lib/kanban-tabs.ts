import type { KanbanRow } from '@/types/kanban';

const LINE_TOKEN = '-GI-';

/**
 * Tab = process category (BUTTONING, CHECKING, IRONING, SEWING, …), never a
 * single production line. `tab_name` from the API wins; otherwise the tab is
 * read from the dept prefix (`BUTTONING-GI-F9-01` → `BUTTONING`).
 */
export const deriveTabName = (dept: string): string => {
  const tokenIndex: number = dept.indexOf(LINE_TOKEN);
  if (tokenIndex > 0) {
    return dept.slice(0, tokenIndex);
  }

  const [prefix = ''] = dept.split('-');
  return prefix.trim() || dept.trim();
};

export const resolveRowTabName = (row: KanbanRow): string =>
  row.tabName?.trim() || deriveTabName(row.dept);

export const buildTabs = (rows: KanbanRow[]): string[] => {
  const tabs: string[] = [];
  rows.forEach((row: KanbanRow) => {
    const tab: string = resolveRowTabName(row);
    if (tab !== '' && !tabs.includes(tab)) {
      tabs.push(tab);
    }
  });

  return tabs;
};

export const filterRowsByTab = (
  rows: KanbanRow[],
  tab: string | null,
): KanbanRow[] =>
  tab === null
    ? rows
    : rows.filter((row: KanbanRow) => resolveRowTabName(row) === tab);

/** Rows stay separate per line; they are only ordered so each line is contiguous. */
export const arrangeRowsForTabs = (rows: KanbanRow[]): KanbanRow[] => {
  const tabOrder: Map<string, number> = new Map();
  const deptOrder: Map<string, number> = new Map();

  rows.forEach((row: KanbanRow) => {
    const tab: string = resolveRowTabName(row);
    if (!tabOrder.has(tab)) {
      tabOrder.set(tab, tabOrder.size);
    }
    if (!deptOrder.has(row.dept)) {
      deptOrder.set(row.dept, deptOrder.size);
    }
  });

  return [...rows].sort((left: KanbanRow, right: KanbanRow) => {
    const tabDelta: number =
      (tabOrder.get(resolveRowTabName(left)) ?? 0) -
      (tabOrder.get(resolveRowTabName(right)) ?? 0);
    if (tabDelta !== 0) {
      return tabDelta;
    }

    return (deptOrder.get(left.dept) ?? 0) - (deptOrder.get(right.dept) ?? 0);
  });
};

/**
 * Next tab in the rotation, skipping tabs that currently hold no rows so an
 * empty tab never puts a blank board on the TV.
 */
export const resolveNextTab = (
  rows: KanbanRow[],
  tabs: string[],
  current: string | null,
): string | null => {
  const withData: string[] = tabs.filter(
    (tab: string) => filterRowsByTab(rows, tab).length > 0,
  );
  if (withData.length === 0) {
    return null;
  }

  const index: number = current === null ? -1 : withData.indexOf(current);
  return withData[(index + 1) % withData.length] ?? null;
};

export const resolveActiveTab = (
  tabs: string[],
  activeTab: string | null,
): string | null => {
  if (tabs.length === 0) {
    return null;
  }

  return activeTab !== null && tabs.includes(activeTab) ? activeTab : tabs[0];
};
