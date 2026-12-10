// ===== Dữ liệu mock cho bảng Kanban TV (không kết nối dữ liệu thật) =====

export interface BoardRow {
  id: string;
  group: string;
  plannedWorkers: number;
  actualWorkers: number;
  styleNo: string;
  poNo: string;
  poQty: number;
  endingProcessEn: string;
  endingProcessVi: string;
  smv: number;
  plannedQty: number;
  actualQty: number;
  timeToComplete: number;
}

export interface BoardTab {
  code: string;
  titleEn: string;
  titleVi: string;
  rows: BoardRow[];
}

export type LineType =
  | "finishing"
  | "packing"
  | "sock"
  | "cutting"
  | "transfer"
  | "print"
  | "embroidery";

export interface LineGroup {
  code: string;
  cardLabel: string;
  cardSub: string;
  factory: string;
  type: LineType;
  tabs: BoardTab[];
}

// --- PRNG tất định để dữ liệu ổn định giữa các lần load ---
function hashCode(str: string): number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STYLE_POOL = ["1X140210", "1X536810B", "2X907412", "1X620355A", "2X881176", "1X774029C"];
const PO_POOL = ["19173349", "19178707", "19180211", "19179563", "19181044", "19176820"];

function makeRows(seedKey: string, processEn: string, processVi: string, factory: string, count: number): BoardRow[] {
  const rand = mulberry32(hashCode(seedKey));
  const rows: BoardRow[] = [];
  for (let i = 0; i < count; i++) {
    const plannedWorkers = 6 + Math.floor(rand() * 7);
    const workerDelta = Math.floor(rand() * 5) - 1; // -1..3
    const actualWorkers = Math.max(1, plannedWorkers + workerDelta);
    const plannedQty = 220 + Math.floor(rand() * 4200);
    const smv = Math.round((0.2 + rand() * 3.2) * 100) / 100;
    const isZero = rand() < 0.15;
    const factor = 0.55 + rand() * 0.6;
    const actualQty = isZero ? 0 : Math.round(plannedQty * factor);
    const gapRatio = plannedQty > 0 ? (actualQty - plannedQty) / plannedQty : 0;
    const timeToComplete =
      actualQty === 0 ? 0 : Math.round(gapRatio * smv * 1000) / 1000;
    rows.push({
      id: `${seedKey}-r${i + 1}`,
      group: `${processEn.replace(/\s+/g, "-")}-GI-${factory}-0${(i % 3) + 1}`,
      plannedWorkers,
      actualWorkers,
      styleNo: STYLE_POOL[Math.floor(rand() * STYLE_POOL.length)],
      poNo: PO_POOL[Math.floor(rand() * PO_POOL.length)],
      poQty: 3000 + Math.floor(rand() * 17000),
      endingProcessEn: processEn,
      endingProcessVi: processVi,
      smv,
      plannedQty,
      actualQty,
      timeToComplete,
    });
  }
  return rows;
}

interface TabSeed {
  en: string;
  vi: string;
  rows: number;
}

function buildTabs(factory: string, seeds: TabSeed[]): BoardTab[] {
  return seeds.map((s, idx) => ({
    code: `tab-${idx + 1}`,
    titleEn: s.en,
    titleVi: s.vi,
    rows: makeRows(`${factory}-${s.en}`, s.en, s.vi, factory, s.rows),
  }));
}

export const LINE_GROUPS: LineGroup[] = [
  {
    code: "def01",
    cardLabel: "F1 Finishing",
    cardSub: "Production Line",
    factory: "F1",
    type: "finishing",
    tabs: buildTabs("F1", [
      { en: "BUTTONING", vi: "Đóng nút", rows: 18 },
      { en: "IRONING", vi: "Ủi", rows: 18 },
      { en: "CHECKING", vi: "Kiểm hàng", rows: 18 },
    ]),
  },
  {
    code: "def02",
    cardLabel: "F7 Finishing",
    cardSub: "Production Line",
    factory: "F7",
    type: "finishing",
    tabs: buildTabs("F7", [
      { en: "BUTTONING", vi: "Đóng nút", rows: 2 },
      { en: "IRONING", vi: "Ủi", rows: 2 },
      { en: "CHECKING", vi: "Kiểm hàng", rows: 3 },
    ]),
  },
  {
    code: "def03",
    cardLabel: "F8A Finishing",
    cardSub: "Production Line",
    factory: "F8A",
    type: "finishing",
    tabs: buildTabs("F8A", [
      { en: "BUTTONING", vi: "Đóng nút", rows: 3 },
      { en: "IRONING", vi: "Ủi", rows: 2 },
      { en: "CHECKING", vi: "Kiểm hàng", rows: 2 },
    ]),
  },
  {
    code: "def04",
    cardLabel: "F8B Finishing",
    cardSub: "Production Line",
    factory: "F8B",
    type: "finishing",
    tabs: buildTabs("F8B", [
      { en: "BUTTONING", vi: "Đóng nút", rows: 2 },
      { en: "IRONING", vi: "Ủi", rows: 3 },
      { en: "CHECKING", vi: "Kiểm hàng", rows: 2 },
    ]),
  },
  {
    code: "def05",
    cardLabel: "F9 Finishing",
    cardSub: "Production Line",
    factory: "F9",
    type: "finishing",
    tabs: buildTabs("F9", [
      { en: "KCS", vi: "KCS Kiểm hàng", rows: 2 },
      { en: "BUTTONING", vi: "Đóng nút", rows: 2 },
      { en: "IRONING", vi: "Ủi", rows: 3 },
      { en: "CHECKING", vi: "Kiểm hàng", rows: 2 },
    ]),
  },
  {
    code: "def06",
    cardLabel: "F1 Packing",
    cardSub: "Packing Line",
    factory: "F1",
    type: "packing",
    tabs: buildTabs("F1", [{ en: "PACKING", vi: "Đóng gói", rows: 18 }]),
  },
  {
    code: "def07",
    cardLabel: "F7 Packing",
    cardSub: "Packing Line",
    factory: "F7",
    type: "packing",
    tabs: buildTabs("F7", [{ en: "PACKING", vi: "Đóng gói", rows: 3 }]),
  },
  {
    code: "def08",
    cardLabel: "F9-01 Packing",
    cardSub: "Packing Line",
    factory: "F9",
    type: "packing",
    tabs: buildTabs("F901", [{ en: "PACKING", vi: "Đóng gói", rows: 3 }]),
  },
  {
    code: "def09",
    cardLabel: "F9-02 Packing",
    cardSub: "Packing Line",
    factory: "F9",
    type: "packing",
    tabs: buildTabs("F902", [{ en: "PACKING", vi: "Đóng gói", rows: 2 }]),
  },
  {
    code: "def10",
    cardLabel: "F4 Sock Knitting",
    cardSub: "Production Line",
    factory: "F4",
    type: "sock",
    tabs: buildTabs("F4", [{ en: "KNITTING", vi: "Dệt tất", rows: 10 }]),
  },
  {
    code: "def11",
    cardLabel: "F4 Sock Finishing",
    cardSub: "Production Line",
    factory: "F4",
    type: "sock",
    tabs: buildTabs("F4", [
      { en: "CLOSE SEAM", vi: "May đầu tất", rows: 3 },
      { en: "CHECKING", vi: "Kiểm tất", rows: 2 },
      { en: "4N/6T", vi: "4N/6T", rows: 2 },
      { en: "FINAL CHECKING", vi: "Kiểm thành phẩm", rows: 3 },
    ]),
  },
  {
    code: "def12",
    cardLabel: "F2 Cutting",
    cardSub: "Cutting Line",
    factory: "F2",
    type: "cutting",
    tabs: buildTabs("F2", [{ en: "CUTTING", vi: "Cắt hàng", rows: 4 }]),
  },
  {
    code: "def13",
    cardLabel: "F2 Heat Transfer",
    cardSub: "Heat Transfer Line",
    factory: "F2",
    type: "transfer",
    tabs: buildTabs("F2", [{ en: "HEAT TRANSFER", vi: "Ép nhãn", rows: 3 }]),
  },
  {
    code: "def14",
    cardLabel: "F5 Printing",
    cardSub: "Printing Line",
    factory: "F5",
    type: "print",
    tabs: buildTabs("F5", [{ en: "PRINTING", vi: "In", rows: 4 }]),
  },
  {
    code: "def15",
    cardLabel: "F5 Print Finishing",
    cardSub: "Printing Line",
    factory: "F5",
    type: "print",
    tabs: buildTabs("F5", [
      { en: "DRYING", vi: "Sấy", rows: 2 },
      { en: "CHECKING", vi: "Kiểm hàng", rows: 3 },
    ]),
  },
  {
    code: "def16",
    cardLabel: "F4 Embroidery",
    cardSub: "Embroidery Line",
    factory: "F4",
    type: "embroidery",
    tabs: buildTabs("F4", [{ en: "EMBROIDERING", vi: "Thêu", rows: 3 }]),
  },
  {
    code: "def17",
    cardLabel: "F4 Emb Finishing",
    cardSub: "Embroidery Line",
    factory: "F4",
    type: "embroidery",
    tabs: buildTabs("F4", [
      { en: "TEARING PAPER", vi: "Xé giấy", rows: 2 },
      { en: "CHECKING", vi: "Kiểm hàng", rows: 2 },
    ]),
  },
];

export function getGroup(code: string): LineGroup | undefined {
  return LINE_GROUPS.find((g) => g.code === code);
}

// --- Tổng hợp nhanh cho thẻ portal ---
export interface GroupSummary {
  plannedQty: number;
  actualQty: number;
  plannedWorkers: number;
  actualWorkers: number;
  rate: number; // 0..1
  status: "good" | "warn" | "bad";
}

export function summarize(group: LineGroup): GroupSummary {
  let plannedQty = 0;
  let actualQty = 0;
  let plannedWorkers = 0;
  let actualWorkers = 0;
  for (const tab of group.tabs) {
    for (const r of tab.rows) {
      plannedQty += r.plannedQty;
      actualQty += r.actualQty;
      plannedWorkers += r.plannedWorkers;
      actualWorkers += r.actualWorkers;
    }
  }
  const rate = plannedQty > 0 ? actualQty / plannedQty : 0;
  const status: GroupSummary["status"] =
    rate >= 0.95 ? "good" : rate >= 0.8 ? "warn" : "bad";
  return { plannedQty, actualQty, plannedWorkers, actualWorkers, rate, status };
}

