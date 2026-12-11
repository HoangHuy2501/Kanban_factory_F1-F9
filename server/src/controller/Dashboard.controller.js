const DashboardService = require("../services/Dashboard.service");
const ApiSuccess = require("../utils/ApiSuccess");
const kanbanRequests = require("../config/kanbanRequests");

const kanbanByKey = new Map(
    kanbanRequests.map(({ key, factory, process_group }) => [
        key,
        { factory, process_group },
    ])
);

exports.dashboardDetails = async (req, res, next) => {
    try {
        const { key } = req.query;
        if (typeof key !== 'string' || key.trim() === '') {
            return res.status(400).json({ error: 'Missing required parameter: key' });
        }
        const config = kanbanByKey.get(key.trim());
        if (!config) {
            return res.status(400).json({ error: 'Invalid dashboard key' });
        }
        const { factory, process_group } = config;
        const data = await DashboardService.GetDashboardData(factory, process_group);
        return res.json(ApiSuccess.getSelect('dashboard', [data]));
    } catch (error) {
        return next(error);
    }
};
