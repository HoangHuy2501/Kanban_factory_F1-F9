const DashboardService = require("../services/Dashboard.service");
const ApiSuccess = require("../utils/ApiSuccess");
const { getValueByTime } = require("../utils/timeUtils");

const kanbanRequests = [
    { factory: 'F1', process_group: 'FINISHING', key: 'F1_FINISHING' },
    { factory: 'F1', process_group: 'PACKING', key: 'F1_PACKING' },

    { factory: 'F2', process_group: 'CUTTING', key: 'F2_CUTTING' },
    { factory: 'F2', process_group: 'HEAT_TRANSFER', key: 'F2_HEAT_TRANSFER' },

    { factory: 'F4', process_group: 'SOCK_KNITTING', key: 'F4_SOCK_KNITTING' },
    { factory: 'F4', process_group: 'SOCK_FINISHING', key: 'F4_SOCK_FINISHING' },
    { factory: 'F4', process_group: 'EMBROIDERY', key: 'F4_EMBROIDERY' },
    { factory: 'F4', process_group: 'EMB_FINISHING', key: 'F4_EMB_FINISHING' },

    { factory: 'F5', process_group: 'PRINTING', key: 'F5_PRINTING' },
    { factory: 'F5', process_group: 'PRINT_FINISHING', key: 'F5_PRINT_FINISHING' },

    { factory: 'F7', process_group: 'FINISHING', key: 'F7_FINISHING' },
    { factory: 'F7', process_group: 'PACKING', key: 'F7_PACKING' },

    { factory: 'F8A', process_group: 'FINISHING', key: 'F8A_FINISHING' },
    { factory: 'F8B', process_group: 'FINISHING', key: 'F8B_FINISHING' },

    { factory: 'F9', process_group: 'FINISHING', key: 'F9_FINISHING' },
    { factory: 'F9-01', process_group: 'PACKING', key: 'F9-01_PACKING' },
    { factory: 'F9-02', process_group: 'PACKING', key: 'F9-02_PACKING' },
];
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