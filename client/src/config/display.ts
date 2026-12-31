/** Bật tự chuyển trang trên TV. */
export const AUTO_PAGE_ENABLED = true;
/** Mỗi 30 giây tự sang trang kế tiếp. */
export const AUTO_PAGE_INTERVAL_MS = 30000;
/** Dữ liệu được làm mới (gọi lại API) mỗi 10 phút. */
export const DATA_REFRESH_MS = 600000;

export interface BoardGeometry {
  columns: number;
  cardHeight: number;
  headerHeight: number;
  gap: number;
  padding: number;
  stackHeader: boolean;
}

const getColumns = (viewportWidth: number): number => {
  if (viewportWidth >= 1200) return 4;
  if (viewportWidth >= 600) return 2;
  return 1;
};

export const getBoardGeometry = (
  viewportWidth: number,
  viewportHeight: number,
): BoardGeometry => {
  const columns: number = getColumns(viewportWidth);
  const stackHeader: boolean = viewportWidth < 900;
  const stackScale: number = viewportWidth < 380 ? 1.95 : 1.65;
  const cardHeight: number = Math.min(
    300,
    Math.max(92, Math.round(viewportHeight * 0.14)),
  );

  const build = (headerHeight: number, gap: number, padding: number): BoardGeometry => ({
    columns,
    cardHeight,
    headerHeight: stackHeader ? Math.round(headerHeight * stackScale) : headerHeight,
    gap,
    padding,
    stackHeader,
  });

  if (viewportHeight >= 2000) return build(76, 34, 18);
  if (viewportHeight >= 1400) return build(64, 28, 14);
  if (viewportHeight >= 1000) return build(52, 24, 12);
  if (viewportHeight >= 720) return build(44, 20, 10);
  return build(38, 16, 8);
};
