export type Lang = "vi" | "en" | "zh";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "vi", label: "VI" },
  { code: "en", label: "EN" },
  { code: "zh", label: "中" },
];

const vi = {
  "app.title": "FACTORY DASHBOARD",
  "app.subtitle": "Bảng Kanban công đoạn sau · Production Kanban Board",
  "kpi.lines": "Số chuyền",
  "kpi.stages": "Tổng công đoạn",
  "card.stages": "{n} công đoạn",
  "board.back": "Về Dashboard",
  "board.completion": "Hoàn thành",
  "board.actualPlan": "SL thực tế / kế hoạch",
  "board.workers": "Công nhân",
  "col.group": "Nhóm",
  "col.plannedWorkers": "Người KH",
  "col.actualWorkers": "Người thực tế",
  "col.styleNo": "Mã hàng",
  "col.poNo": "Số PO",
  "col.poQty": "SL PO",
  "col.endingProcess": "Công đoạn",
  "col.smv": "SMV",
  "col.plannedQty": "SL kế hoạch",
  "col.actualQty": "SL thực tế",
  "col.completion": "Hoàn thành",
  "col.diff": "Chênh lệch",
  "footer.total": "Tổng",
  "status.good": "Đạt mục tiêu",
  "status.warn": "Sát mục tiêu",
  "status.bad": "Chậm mục tiêu",
  "foot.mock": "Dữ liệu mẫu (mock) phục vụ xem giao diện",
  "foot.autoPage": "Tự chuyển trang sau 20 giây",
  "foot.rowsPage": "Tổng {rows} dòng · Trang {page}/{pages}",
  "foot.tab": "Tab {i}/{n}",
  "day.sun": "Chủ nhật",
  "day.mon": "Thứ hai",
  "day.tue": "Thứ ba",
  "day.wed": "Thứ tư",
  "day.thu": "Thứ năm",
  "day.fri": "Thứ sáu",
  "day.sat": "Thứ bảy",
};

const en: Record<keyof typeof vi, string> = {
  "app.title": "FACTORY DASHBOARD",
  "app.subtitle": "Production Kanban Board",
  "kpi.lines": "Lines",
  "kpi.stages": "Stages",
  "card.stages": "{n} stages",
  "board.back": "Back to Dashboard",
  "board.completion": "Completion",
  "board.actualPlan": "Actual / Planned Qty",
  "board.workers": "Workers",
  "col.group": "Group",
  "col.plannedWorkers": "Planned Workers",
  "col.actualWorkers": "Actual Workers",
  "col.styleNo": "Style No.",
  "col.poNo": "PO No.",
  "col.poQty": "PO Qty",
  "col.endingProcess": "Process",
  "col.smv": "SMV",
  "col.plannedQty": "Planned Qty",
  "col.actualQty": "Actual Qty",
  "col.completion": "Completion",
  "col.diff": "Diff",
  "footer.total": "Total",
  "status.good": "On target",
  "status.warn": "Near target",
  "status.bad": "Behind",
  "foot.mock": "Mock data for preview only",
  "foot.autoPage": "Auto page in 20s",
  "foot.rowsPage": "{rows} rows · Page {page}/{pages}",
  "foot.tab": "Tab {i}/{n}",
  "day.sun": "Sunday",
  "day.mon": "Monday",
  "day.tue": "Tuesday",
  "day.wed": "Wednesday",
  "day.thu": "Thursday",
  "day.fri": "Friday",
  "day.sat": "Saturday",
};

const zh: Record<keyof typeof vi, string> = {
  "app.title": "工厂看板",
  "app.subtitle": "后工序生产看板",
  "kpi.lines": "产线",
  "kpi.stages": "工序",
  "card.stages": "{n} 道工序",
  "board.back": "返回看板",
  "board.completion": "完成率",
  "board.actualPlan": "实际 / 计划数量",
  "board.workers": "工人",
  "col.group": "组别",
  "col.plannedWorkers": "计划人数",
  "col.actualWorkers": "实际人数",
  "col.styleNo": "款号",
  "col.poNo": "PO 号",
  "col.poQty": "PO 数量",
  "col.endingProcess": "工序",
  "col.smv": "SMV",
  "col.plannedQty": "计划数量",
  "col.actualQty": "实际数量",
  "col.completion": "完成率",
  "col.diff": "差异",
  "footer.total": "合计",
  "status.good": "达标",
  "status.warn": "接近目标",
  "status.bad": "落后",
  "foot.mock": "示例数据（mock）仅用于界面演示",
  "foot.autoPage": "20 秒后自动翻页",
  "foot.rowsPage": "共 {rows} 行 · 第 {page}/{pages} 页",
  "foot.tab": "工序 {i}/{n}",
  "day.sun": "周日",
  "day.mon": "周一",
  "day.tue": "周二",
  "day.wed": "周三",
  "day.thu": "周四",
  "day.fri": "周五",
  "day.sat": "周六",
};

export const DICTS: Record<Lang, Record<keyof typeof vi, string>> = { vi, en, zh };

export type DictKey = keyof typeof vi;

export function translate(
  lang: Lang,
  key: DictKey,
  params?: Record<string, string | number>
): string {
  let text = DICTS[lang][key] ?? vi[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }
  return text;
}
