function mapDashboardData(sqlRows, mysqlRows) {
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

    const resultByKey = new Map();

    for (const row of sqlRows) {
        const key = makeKey(row);

        // Giữ dòng SQL Server đầu tiên cho mỗi khóa.
        if (resultByKey.has(key)) continue;

        const plannedQty = Number(row.plan_qty ?? 0);
        const actualQty = actualByKey.get(key) ?? 0;
        const actualWorkers = Number(row.cntt ?? 0);
        const smv = row.smv == null ? null : Number(row.smv);
        const varianceQty = actualQty - plannedQty;

        resultByKey.set(key, {
            groupName: row.dept,
            plannedWorkers: Number(row.cnkh ?? 0),
            actualWorkers,
            itemCode: row.style_no ?? null,
            poCode: row.po_no ?? null,
            wrkOrder: null,
            poQty: Number(row.po_qty ?? 0),
            operationStaff: row.last_step ?? null,
            goodsNo: null,
            goodsName: null,
            smv,
            plannedQty,
            actualQty,
            completionRate: plannedQty > 0
                ? Math.round((actualQty / plannedQty) * 100)
                : 0,
            varianceQty,
            varianceHours: actualWorkers > 0 && smv != null
                ? Number(
                    ((varianceQty * smv) / (actualWorkers * 60)).toFixed(3)
                )
                : 0
        });
    }

    return Array.from(resultByKey.values());
}

module.exports = mapDashboardData;