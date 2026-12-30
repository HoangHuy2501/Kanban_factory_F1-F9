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

export type TabMode = 'single' | 'dept';

/** "F5 PRINTING" → "PRINTING", "F4 SOCK - KNITTING" → "SOCK - KNITTING". */
export const resolveSingleTabLabel = (code: string): string => {
  const parts: string[] = code.trim().split(/\s+/);
  const label: string = parts.length > 1 ? parts.slice(1).join(' ') : code;
  return label.trim().toUpperCase();
};

/**
 * Chuẩn hoá `tabName` của từng dòng theo cấu hình của công đoạn:
 * `single` gộp mọi chuyền vào 1 tab, `dept` tách tab theo tên chuyền.
 */
export const applyTabMode = (
  rows: KanbanRow[],
  mode: TabMode | undefined,
  code: string,
): KanbanRow[] => {
  if (mode === 'single') {
    const tab: string = resolveSingleTabLabel(code);
    return rows.map((row: KanbanRow) => ({ ...row, tabName: tab }));
  }

  if (mode === 'dept') {
    return rows.map((row: KanbanRow) => ({
      ...row,
      tabName: deriveTabName(row.dept),
    }));
  }

  return rows;
};

/**
 * Ghép danh sách tab lấy từ dữ liệu với thứ tự tab cố định của công đoạn:
 * tab có dữ liệu đứng theo `preset`, tab không khai báo trong preset nằm sau.
 * Khi chưa có dòng nào thì trả về chính preset để board vẫn hiện đủ tab.
 */
export const orderTabsByPreset = (
  tabs: string[],
  preset: string[] | undefined,
): string[] => {
  if (!preset || preset.length === 0) {
    return tabs;
  }

  const normalize = (value: string): string => value.trim().toUpperCase();
  const ordered: string[] = [];

  preset.forEach((item: string) => {
    const hit: string | undefined = tabs.find(
      (tab: string) => normalize(tab) === normalize(item),
    );
    if (hit !== undefined && !ordered.includes(hit)) {
      ordered.push(hit);
    }
  });
  tabs.forEach((tab: string) => {
    if (!ordered.includes(tab)) {
      ordered.push(tab);
    }
  });

  return ordered.length > 0 ? ordered : preset.map((item: string) => item.trim());
};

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
