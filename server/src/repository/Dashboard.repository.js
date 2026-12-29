const { getPool, sql } = require("../config/connectData");
const { getIgPool } = require("../config/connectDataMsqls");
class DashboardRepository {
    async GetDashboardData(factory, process_group) {
        try {
            const pool = await getPool();
            const result = await pool.request()
                .input('factory', sql.VarChar(20), factory)
                .input('process_group', sql.VarChar(50), process_group)
                .query(`
                    DECLARE @now DATETIME = DATEADD(HOUR, -1, GETDATE());
                    SELECT
                        COALESCE(NULLIF(k.process, ''),
                            CASE WHEN x.dept LIKE 'CHECKING-%' THEN 'FINISHING CHECK'
                                WHEN x.dept LIKE 'HEAT[_]XFER-%' THEN 'HEAT XFER'
                                ELSE LEFT(x.dept, CHARINDEX('-', x.dept + '-') - 1)
                            END) AS process,
                        x.dept, x.emp_num AS cnkh, x.fact_emp_num AS cntt,
                        x.short_code AS style_no, x.ord_no AS po_no, x.ord_qty AS po_qty,
                        x.pro_no AS last_step, k.smv, x.plan_qty,
                        x.def02 AS shift_start, x.def03 AS shift_end
                    FROM [RDS].[erp_t8_GI].[dbo].[sfc_pro_emp_num_def01] x
                    LEFT JOIN [TongeBi].[dbo].[kanban_smv] k
                        ON k.style = x.short_code AND k.ord_no = x.ord_no AND k.step = x.pro_no
                    WHERE DATEDIFF(DAY, x.pro_date, @now) = 0
                        -- Ca làm việc
                        AND (
                            (CONVERT(TIME, x.def02) <= CONVERT(TIME, x.def03)
                            AND CONVERT(TIME, @now) BETWEEN CONVERT(TIME, x.def02) AND CONVERT(TIME, x.def03))
                            OR
                            (CONVERT(TIME, x.def02) > CONVERT(TIME, x.def03)
                            AND (CONVERT(TIME, @now) >= CONVERT(TIME, x.def02)
                                OR CONVERT(TIME, @now) <= CONVERT(TIME, x.def03)))
                        )
                        AND (
                            -- FINISHING: F1, F7, F8A, F8B, F9
                            (@process_group = 'FINISHING' AND @factory IN ('F1', 'F7', 'F8A', 'F8B', 'F9')
                            AND x.dept LIKE '%-' + @factory + '-%' AND x.dept NOT LIKE 'PACKING-%')
                            -- PACKING: F1, F7, F9-01, F9-02
                            OR (@process_group = 'PACKING' AND @factory IN ('F1', 'F7', 'F9-01', 'F9-02')
                                AND x.dept LIKE 'PACKING-GI-' + @factory + '-%')
                            -- F4 SOCK KNITTING
                            OR (@factory = 'F4' AND @process_group = 'SOCK_KNITTING'
                                AND x.dept LIKE 'SOCK[_]KNIT-GI-F4-%')
                            -- F4 SOCK FINISHING
                            OR (@factory = 'F4' AND @process_group = 'SOCK_FINISHING'
                                AND (x.dept LIKE 'SOCK[_]CHECK-GI-F4-%'
                                    OR x.dept LIKE 'SOCK[_]SEWING-GI-F4-%'
                                    OR x.dept = 'SOCK-GI-F4-G'))
                            -- F2 HEAT TRANSFER
                            OR (@factory = 'F2' AND @process_group = 'HEAT_TRANSFER'
                                AND x.dept LIKE 'HEAT[_]XFER-GI-%')
                            -- F2 CUTTING
                            OR (@factory = 'F2' AND @process_group = 'CUTTING'
                                AND x.dept LIKE 'CUTTING-GI-%')
                            -- F5 PRINTING
                            OR (@factory = 'F5' AND @process_group = 'PRINTING'
                                AND x.dept LIKE 'PRINTING-GI-%')
                            -- F5 PRINT FINISHING
                            OR (@factory = 'F5' AND @process_group = 'PRINT_FINISHING'
                                AND (x.dept LIKE 'PRINT[_]CHECK-GI-%'
                                    OR x.dept LIKE 'PRINTING[_]DRYING-GI-%'))
                            -- F4 EMBROIDERY
                            OR (@factory = 'F4' AND @process_group = 'EMBROIDERY'
                                AND x.dept LIKE 'EMBROIDERY-GI-%'
                                AND x.dept <> 'EMBROIDERY-GI-G-M')
                            -- F4 EMB FINISHING
                            OR (@factory = 'F4' AND @process_group = 'EMB_FINISHING'
                                AND (x.dept LIKE 'EMB[_]CHECK-GI-%'
                                    OR x.dept = 'EMBROIDERY-GI-G-M'))
                        )
                    ORDER BY process, x.dept, x.short_code, x.ord_no, x.pro_no;
                `);
            return result.recordset;
        } catch (error) {
            throw error
        }
    }
    //lấy số lượng thực tế
    async GetActualQuantity(factory, process_group) {
        try {
            const pool = await getIgPool();
            const result = await pool.execute(`
                SELECT v.flow AS dept, v.cust_style AS style_no, v.order_no AS po_no,
                    v.step AS last_step, SUM(v.qty)   AS actual_output
                FROM payroll.v_regsum1h_v2 AS v
                INNER JOIN (SELECT CAST(? AS CHAR(20)) AS factory, CAST(? AS CHAR(50)) AS process_group) AS p
                    ON (
                        (
                            p.process_group = 'FINISHING'
                            AND p.factory IN ('F1', 'F7', 'F8A', 'F8B', 'F9')
                            AND v.flow LIKE (
                                CONVERT(CONCAT('%-', p.factory, '-%') USING latin1)
                                COLLATE latin1_swedish_ci
                            )
                            AND v.flow NOT LIKE ( _latin1'PACKING-%' COLLATE latin1_swedish_ci)
                        )
                        OR (
                            p.process_group = 'PACKING'
                            AND p.factory IN ('F1', 'F7', 'F9-01', 'F9-02')
                            AND v.flow LIKE (
                                CONVERT(CONCAT('PACKING-GI-', p.factory, '-%') USING latin1)
                                COLLATE latin1_swedish_ci
                            )
                        )
                        OR (
                            p.factory = 'F2'
                            AND p.process_group = 'CUTTING'
                            AND v.flow LIKE ( _latin1'CUTTING-GI-%' COLLATE latin1_swedish_ci)
                        )
                        OR (
                            p.factory = 'F2'
                            AND p.process_group = 'HEAT_TRANSFER'
                            AND v.flow LIKE ( _latin1'HEAT!_XFER-GI-%' COLLATE latin1_swedish_ci) ESCAPE '!'
                        )
                        OR (
                            p.factory = 'F4'
                            AND p.process_group = 'SOCK_KNITTING'
                            AND v.flow LIKE ( _latin1'SOCK!_KNIT-GI-F4-%' COLLATE latin1_swedish_ci) ESCAPE '!'
                        )
                        OR (
                            p.factory = 'F4'
                            AND p.process_group = 'SOCK_FINISHING'
                            AND (
                                v.flow LIKE (
                                    _latin1'SOCK!_CHECK-GI-F4-%' COLLATE latin1_swedish_ci
                                ) ESCAPE '!'
                                OR v.flow LIKE (
                                    _latin1'SOCK!_SEWING-GI-F4-%' COLLATE latin1_swedish_ci
                                ) ESCAPE '!'
                                OR v.flow = _latin1'SOCK-GI-F4-G'
                            )
                        )
                        OR (
                            p.factory = 'F4'
                            AND p.process_group = 'EMBROIDERY'
                            AND v.flow LIKE ( _latin1'EMBROIDERY-GI-%' COLLATE latin1_swedish_ci)
                            AND v.flow <> _latin1'EMBROIDERY-GI-G-M'
                        )
                        OR (
                            p.factory = 'F4'
                            AND p.process_group = 'EMB_FINISHING'
                            AND (
                                v.flow LIKE ( _latin1'EMB!_CHECK-GI-%' COLLATE latin1_swedish_ci) ESCAPE '!'
                                OR v.flow = _latin1'EMBROIDERY-GI-G-M'
                            )
                        )
                        OR (
                            p.factory = 'F5'
                            AND p.process_group = 'PRINTING'
                            AND v.flow LIKE ( _latin1'PRINTING-GI-%' COLLATE latin1_swedish_ci)
                        )
                        OR (
                            p.factory = 'F5'
                            AND p.process_group = 'PRINT_FINISHING'
                            AND (
                                v.flow LIKE ( _latin1'PRINT!_CHECK-GI-%' COLLATE latin1_swedish_ci ) ESCAPE '!'
                                OR v.flow LIKE ( _latin1'PRINTING!_DRYING-GI-%' COLLATE latin1_swedish_ci) ESCAPE '!'
                            )
                        )
                    )
                WHERE v.reg_date = DATE(NOW() - INTERVAL 1 HOUR)
                GROUP BY v.flow, v.cust_style, v.order_no, v.step
                ORDER BY v.flow, v.cust_style, v.order_no, v.step;
            `, [factory, process_group]);
            return result
        } catch (error) {
            throw error
        }
    }
}
module.exports = new DashboardRepository();