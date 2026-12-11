const dashboardRepository = require("../repository/Dashboard.repository");
const MapDashboardDataService = require("./MapDashboardData.service");
class DashboardService {
    async GetDashboardData(factory, process_group) {
        try {
            const [sqlRows, mysqlResult] = await Promise.all([
                dashboardRepository.GetDashboardData(factory, process_group),
                dashboardRepository.GetActualQuantity(factory, process_group)
            ]);
            // mysql2.execute() trả về [rows, fields]
            const mysqlRows = Array.isArray(mysqlResult?.[0])
                ? mysqlResult[0]
                : mysqlResult;
            return MapDashboardDataService(sqlRows, mysqlRows)
        } catch (error) {
            throw error;
        }
    }
}
module.exports = new DashboardService(); 