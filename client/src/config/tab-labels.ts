import type { LocalizedText } from '@/types/kanban';
import type { Locale } from '@/i18n/messages';

/**
 * Tên hiển thị của tab công đoạn theo từng ngôn ngữ.
 * Khoá là "khoá chuẩn" (tên tiếng Anh sau khi đã đổi tên), không phải tên thô trong DB.
 */
const TAB_LABELS: Record<string, LocalizedText> = {
  BUTTONING: { vi: 'ĐÓNG NÚT', en: 'BUTTONING' },
  IRONING: { vi: 'ỦI', en: 'IRONING' },
  CHECKING: { vi: 'KIỂM HÀNG', en: 'CHECKING' },
  'SEWING - KCS': { vi: 'KCS KIỂM HÀNG', en: 'SEWING - KCS' },
  PACKING: { vi: 'ĐÓNG GÓI', en: 'PACKING' },
  KNITTING: { vi: 'DỆT TẤT', en: 'KNITTING' },
  'HEAT TRANSFER': { vi: 'ÉP NHÃN', en: 'HEAT TRANSFER' },
  CUTTING: { vi: 'CẮT HÀNG', en: 'CUTTING' },
  PRINTING: { vi: 'IN', en: 'PRINTING' },
  DRYING: { vi: 'SẤY', en: 'DRYING' },
  EMBROIDERING: { vi: 'THÊU', en: 'EMBROIDERING' },
  'TEARING PAPER': { vi: 'XÉ GIẤY', en: 'TEARING PAPER' },
  'CLOSE SEAM': { vi: 'MAY ĐẦU TẤT', en: 'CLOSE SEAM' },
  'SOCK CHECKING': { vi: 'KIỂM TẤT', en: 'CHECKING' },
  '4N/6T': { vi: '4N/6T', en: '4N/6T' },
  'FINAL CHECKING': { vi: 'KIỂM THÀNH PHẨM', en: 'FINAL CHECKING' },
};

/** Tên thô từ DB → khoá chuẩn, áp dụng cho mọi xưởng. */
const GLOBAL_ALIASES: Record<string, string> = {
  'FINISHING CHECK': 'CHECKING',
  'FIN - CHECKING WF': 'SEWING - KCS',
  'SOCK - KNITTING': 'KNITTING',
  'SOCK-KNITTING': 'KNITTING',
  'HEAT XFER905': 'HEAT TRANSFER',
  'HEAT_XFER905': 'HEAT TRANSFER',
  PRINT_CHECK: 'CHECKING',
  PRINTING_DRYING: 'DRYING',
  EMBROIDERY: 'EMBROIDERING',
};

/**
 * Ngoại lệ theo từng xưởng (cùng một tên thô nhưng nghĩa khác nhau):
 * F4 EMB - FINISHING có tab "EMBROIDERY" là công đoạn xé giấy, không phải thêu.
 */
const PROCESS_ALIASES: Record<string, Record<string, string>> = {
  'f4-emb-finishing': { EMBROIDERY: 'TEARING PAPER', EMB_CHECK: 'CHECKING' },
  'f4-sock-finishing': { CHECKING: 'SOCK CHECKING' },
};

const normalizeTabKey = (tab: string): string => tab.trim().toUpperCase();

/** Tên tab hiển thị theo ngôn ngữ đang chọn; không khớp bảng thì giữ nguyên tên thô. */
export const resolveTabLabel = (
  processId: string,
  tab: string,
  locale: Locale,
): string => {
  const raw: string = normalizeTabKey(tab);
  const key: string =
    PROCESS_ALIASES[processId]?.[raw] ?? GLOBAL_ALIASES[raw] ?? raw;
  const entry: LocalizedText | undefined = TAB_LABELS[key];
  if (!entry) {
    return tab.trim().toUpperCase();
  }
  return entry[locale];
};
