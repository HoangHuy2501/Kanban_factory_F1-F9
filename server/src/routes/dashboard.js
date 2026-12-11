const express = require('express');
const DashboardController = require('../controller/Dashboard.controller');

const router = express.Router();

router.get('/dashboard', DashboardController.dashboardDetails);

module.exports = router;
