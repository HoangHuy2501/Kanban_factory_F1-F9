export type ProcessAccent =
  | 'blue'
  | 'teal'
  | 'indigo'
  | 'pink'
  | 'violet'
  | 'graphite';

export type ProcessCategory =
  | 'finishing'
  | 'packing'
  | 'knitting'
  | 'heatTransfer'
  | 'cutting'
  | 'printing'
  | 'embroidery';

export type ProcessGroupId =
  | 'all'
  | 'finishing'
  | 'packing'
  | 'sock'
  | 'f2'
  | 'f5'
  | 'f4';

export interface ProcessGroup {
  id: ProcessGroupId;
  label: string;
  processIds: string[];
}

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface ProcessConfig {
  id: string;
  code: string;
  factory: string;
  category: ProcessCategory;
  accent: ProcessAccent;
  activity: LocalizedText;
  /**
   * Cách chia tab trên board:
   * - `single`: gộp tất cả chuyền của công đoạn vào 1 tab duy nhất.
   * - `dept`: tách tab theo tên chuyền (dept), dùng khi dữ liệu trả về nhiều nhóm máy.
   * - bỏ trống: giữ nguyên hành vi cũ (ưu tiên `process` do API trả về).
   */
  tabMode?: 'single' | 'dept';
  /**
   * Thứ tự tab cố định (tên thô trong DB). Dùng cho công đoạn đã biết trước
   * danh sách tab nhưng hôm nay chưa có dữ liệu, để board vẫn hiện đủ tab.
   */
  tabPreset?: string[];
}

export interface KanbanRow {
  id: string;
  dept: string;
  tabName?: string;
  plannedWorkers: number;
  actualWorkers: number;
  styleNo: string;
  poNo: string;
  poQty: number;
  endingProcess: string;
  smv: number;
  plannedQty: number;
  actualQty: number;
  completionPct: number | null;
  difference: number | null;
  timeToComplete: number | null;
  timeLabel: string | null;
  timeTarget: number | null;
  timePct: number | null;
  /** Working minutes elapsed in the shift at fetch time (drives line efficiency). */
  workedMinutes: number;
  /** Earned minutes: Σ(actualQty × smv) for the whole line, returned by the server. */
  earnedMinutes?: number;
  /** Line labor efficiency %, returned by the server (null when capacity is 0). */
  lineEfficiencyPct?: number | null;
}

export interface KanbanDataset {
  processId: string;
  syncedAt: string;
  rows: KanbanRow[];
}
