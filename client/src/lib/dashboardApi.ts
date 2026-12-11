const apiBaseUrl = process.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

interface DashboardRow {
  groupName: string | null;
  process: string | null;
  plannedWorkers: number;
  actualWorkers: number;
  itemCode: string | number | null;
  poCode: string | number | null;
  poQty: number;
  operationStaff: string | number | null;
  smv: number | null;
  plannedQty: number;
  actualQty: number;
  completionRate: number;
  varianceQty: number;
  varianceHours: number;
}

export interface BoardRow {
  id: string;
  group: string | null;
  plannedWorkers: number;
  actualWorkers: number;
  styleNo: string | number | null;
  poNo: string | number | null;
  poQty: number;
  endingProcess: string | number | null;
  smv: number | null;
  plannedQty: number;
  actualQty: number;
  completionRate: number;
  varianceQty: number;
  varianceHours: number;
}

export interface BoardTab {
  title: string | null;
  rows: BoardRow[];
}

export async function fetchDashboard(key: string, signal: AbortSignal): Promise<BoardTab[]> {
  if (!apiBaseUrl) throw new Error("VITE_API_BASE_URL is missing");

  const query = new URLSearchParams({ key });
  const response = await fetch(`${apiBaseUrl}/api/dashboard?${query}`, { signal, cache: "no-store" });
  if (!response.ok) throw new Error(`Dashboard API returned HTTP ${response.status}`);

  const payload: { success: boolean; data?: DashboardRow[][] } = await response.json();
  if (payload?.success !== true || !Array.isArray(payload.data?.[0])) {
    throw new Error("Invalid dashboard response");
  }

  const tabs = new Map<string | null, BoardTab>();
  for (const row of payload.data[0]) {
    const title = row.process?.trim() || null;
    let tab = tabs.get(title);
    if (!tab) {
      tab = { title, rows: [] };
      tabs.set(title, tab);
    }

    tab.rows.push({
      id: JSON.stringify([row.groupName, row.operationStaff, row.itemCode, row.poCode]),
      group: row.groupName,
      plannedWorkers: row.plannedWorkers,
      actualWorkers: row.actualWorkers,
      styleNo: row.itemCode,
      poNo: row.poCode,
      poQty: row.poQty,
      endingProcess: row.operationStaff,
      smv: row.smv,
      plannedQty: row.plannedQty,
      actualQty: row.actualQty,
      completionRate: row.completionRate,
      varianceQty: row.varianceQty,
      varianceHours: row.varianceHours,
    });
  }

  return Array.from(tabs.values());
}
