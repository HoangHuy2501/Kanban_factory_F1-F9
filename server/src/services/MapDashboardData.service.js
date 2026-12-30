/**
 * Map dữ liệu thô (SQL Server: kế hoạch / nhân lực / giờ ca, MySQL: sản lượng thực tế)
 * sang các cột mà FE hiển thị. Toàn bộ công thức tính ở đây, FE chỉ hiển thị.
 *
 *   (1) % hoàn thành  = SLTT / KH ngày × 100
 *   (2) % mốc giờ     = SLTT / MHTHT × 100
 *   (3) MHTHT (mục tiêu theo giờ) = KH ngày × (giờ làm thực tế / tổng giờ làm KH)
 *
 * Quy ước: dòng không có kế hoạch (KH = 0) trả `null` cho các cột phần trăm / lệch,
 * để FE hiển thị "—" thay vì 0.
 */

// Giờ nghỉ trưa trong ca (không tính vào giờ làm). Đặt null để bỏ qua.
const BREAK_START_MINUTES = 12 * 60;
const BREAK_END_MINUTES = 13 * 60;

// Ca mặc định khi dòng dữ liệu không có def02/def03.
const DEFAULT_SHIFT_START_MINUTES = 8 * 60;
const DEFAULT_SHIFT_END_MINUTES = 17 * 60;

const round = (value, digits) => {
    const factor = 10 ** digits;
    return Math.round(value * factor) / factor;
};

/** "08:00" | "08:00:00" | "2026-12-30 07:30" | Date(mssql TIME) → phút kể từ 00:00. null nếu không đọc được. */
const toMinutesOfDay = (value) => {
    if (value == null || value === '') return null;

    if (value instanceof Date) {
        // driver mssql trả kiểu TIME thành Date đúng ngày 1970-01-01 theo UTC
        const isEpochDay =
            value.getUTCFullYear() === 1970 &&
            value.getUTCMonth() === 0 &&
            value.getUTCDate() === 1;
        return isEpochDay
            ? value.getUTCHours() * 60 + value.getUTCMinutes()
            : value.getHours() * 60 + value.getMinutes();
    }

    const str = String(value).trim();
    // Lấy phần giờ trong "YYYY-MM-DD HH:mm[:ss]" hoặc ISO "YYYY-MM-DDTHH:mm:ss"
    const timePart = str.includes('T')
        ? str.split('T')[1]
        : str.includes(' ')
            ? str.split(' ')[1]
            : str;
    const match = timePart.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?/);
    return match ? Number(match[1]) * 60 + Number(match[2]) : null;
};

/** Phút nghỉ trưa nằm trong đoạn [from, to]. */
const breakOverlap = (from, to) => {
    if (BREAK_START_MINUTES == null || BREAK_END_MINUTES == null) return 0;
    return Math.max(0, Math.min(to, BREAK_END_MINUTES) - Math.max(from, BREAK_START_MINUTES));
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/**
 * Thông tin giờ ca của một dòng: phút bắt đầu / kết thúc, tổng giờ làm KH,
 * và giờ làm thực tế tại thời điểm `now` (đã trừ giờ nghỉ trưa).
 */
const resolveShift = (shiftStartRaw, shiftEndRaw, now) => {
    const start = toMinutesOfDay(shiftStartRaw) ?? DEFAULT_SHIFT_START_MINUTES;
    let end = toMinutesOfDay(shiftEndRaw) ?? DEFAULT_SHIFT_END_MINUTES;
    if (end <= start) end += 24 * 60; // ca qua nửa đêm

    const shiftMinutes = end - start - breakOverlap(start, end);

    let nowMinutes = now.getHours() * 60 + now.getMinutes();
    if (nowMinutes < start && nowMinutes + 24 * 60 <= end) nowMinutes += 24 * 60;
    const workedUntil = clamp(nowMinutes, start, end);

    return {
        shiftStartMinutes: start % (24 * 60),
        shiftEndMinutes: end % (24 * 60),
        shiftMinutes,
        workedMinutes: workedUntil - start - breakOverlap(start, workedUntil),
    };
};

const formatClock = (minutes) =>
    `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

function mapDashboardData(sqlRows, mysqlRows, { now = new Date() } = {}) {
    if (!Array.isArray(sqlRows) || !Array.isArray(mysqlRows)) {
        throw new Error("sqlRows và mysqlRows phải là mảng");
    }

    const makeKey = ({ dept, last_step, style_no, po_no }) =>
        JSON.stringify(
            [dept, last_step, style_no, po_no].map(value =>
                String(value ?? "").trim()
            )
        );

    const actualByKey = new Map();

    for (const row of mysqlRows) {
        const key = makeKey(row);
        const actualOutput = Number(row.actual_output ?? 0);
        actualByKey.set(key, (actualByKey.get(key) ?? 0) + actualOutput);
    }

    const resultRows = [];
    const generatedAt = now.toISOString();
    let rowIndex = 0;

    for (const row of sqlRows) {
        const key = makeKey(row);

        // Không gộp dòng trùng: giữ lại toàn bộ bản ghi mà query đã trả về.
        // Các dòng cùng khóa (dept + last_step + style_no + po_no) hiển thị
        // cùng một sản lượng thực tế của khóa đó (SLTT gộp từ MySQL theo khóa).
        const plannedQty = Number(row.plan_qty ?? 0);
        const actualQty = actualByKey.get(key) ?? 0;
        const actualWorkers = Number(row.cntt ?? 0);
        const smv = row.smv == null ? null : Number(row.smv);
        const hasPlan = plannedQty > 0;

        const shift = resolveShift(row.shift_start, row.shift_end, now);

        // (1) % hoàn thành
        const completionRate = hasPlan
            ? round((actualQty / plannedQty) * 100, 1)
            : null;

        // (3) MHTHT = KH ngày × (giờ làm thực tế / tổng giờ làm KH)
        const timeTarget =
            hasPlan && shift.workedMinutes > 0 && shift.shiftMinutes > 0
                ? Math.max(1, Math.round(plannedQty * (shift.workedMinutes / shift.shiftMinutes)))
                : null;

        // (2) % mốc giờ = SLTT / MHTHT × 100
        const timePct = timeTarget ? round((actualQty / timeTarget) * 100, 1) : null;

        const varianceQty = hasPlan ? actualQty - plannedQty : null;

        // TG hoàn thành (giờ): (TT − KH) × SMV / (CN thực tế × 60)
        const varianceHours =
            hasPlan && actualWorkers > 0 && smv != null
                ? round((varianceQty * smv) / (actualWorkers * 60), 3)
                : null;

        resultRows.push({
            id: `${key}#${rowIndex++}`,
            groupName: row.dept,
            process: row.process ?? null,
            plannedWorkers: Number(row.cnkh ?? 0),
            actualWorkers,
            itemCode: row.style_no ?? null,
            poCode: row.po_no ?? null,
            poQty: Number(row.po_qty ?? 0),
            operationStaff: row.last_step ?? null,
            smv,
            plannedQty,
            actualQty,
            completionRate,
            varianceQty,
            varianceHours,
            shiftStart: formatClock(shift.shiftStartMinutes),
            shiftEnd: formatClock(shift.shiftEndMinutes),
            shiftMinutes: shift.shiftMinutes,
            workedMinutes: shift.workedMinutes,
            timeTarget,
            timePct,
            generatedAt,
        });
    }

    return attachLineEfficiency(resultRows);
}

/**
 * Hiệu suất lao động theo chuyền (dept), tính theo phút:
 *
 *   EarnedMinutes = Σ(TT từng thể × SMV tương ứng)
 *   CapacityMin   = CN thực tế × số phút đã làm
 *   Hiệu suất     = EarnedMinutes / CapacityMin × 100%
 *
 * Tổng hợp trên cùng chuyền: phút công earned theo SMV, số CN thực tế lớn nhất,
 * số phút làm việc lớn nhất. Gắn kết quả vào mọi dòng của chuyền để FE đọc thẳng.
 */
function attachLineEfficiency(rows) {
    const byLine = new Map();

    for (const row of rows) {
        const agg = byLine.get(row.groupName) ?? {
            earnedMinutes: 0,
            workers: 0,
            workedMinutes: 0,
        };
        agg.earnedMinutes += row.actualQty * (row.smv ?? 0);
        agg.workers = Math.max(agg.workers, row.actualWorkers);
        agg.workedMinutes = Math.max(agg.workedMinutes, row.workedMinutes);
        byLine.set(row.groupName, agg);
    }

    for (const row of rows) {
        const agg = byLine.get(row.groupName);
        const capacityMinutes = agg.workers * agg.workedMinutes;

        row.earnedMinutes = round(agg.earnedMinutes, 3);
        row.lineEfficiencyPct =
            capacityMinutes > 0
                ? round((agg.earnedMinutes / capacityMinutes) * 100, 1)
                : null;
    }

    return rows;
}

module.exports = mapDashboardData;
