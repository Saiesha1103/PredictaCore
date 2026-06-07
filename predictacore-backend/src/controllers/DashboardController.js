/**
 * controllers/DashboardController.js
 *
 * Handles GET /api/dashboard and sub-resource queries.
 */

const DashboardService = require('../services/DashboardService');
const { sendSuccess, sendError } = require('../utils/response');

function getSummary(req, res) {
  try {
    const data = DashboardService.getSummary();
    sendSuccess(res, data);
  } catch (err) {
    sendError(res, 'Failed to load dashboard summary', 500, err.message);
  }
}

function getHealthTrend(req, res) {
  try {
    const days = parseInt(req.query.days, 10) || 7;
    if (![7, 30].includes(days)) {
      return sendError(res, 'days must be 7 or 30', 400);
    }
    sendSuccess(res, DashboardService.getHealthTrend(days));
  } catch (err) {
    sendError(res, 'Failed to load health trend', 500, err.message);
  }
}

function getFailureTrend(req, res) {
  try {
    const days = parseInt(req.query.days, 10) || 7;
    if (![7, 30].includes(days)) {
      return sendError(res, 'days must be 7 or 30', 400);
    }
    sendSuccess(res, DashboardService.getFailureTrend(days));
  } catch (err) {
    sendError(res, 'Failed to load failure trend', 500, err.message);
  }
}

function getSensorTrend(req, res) {
  try {
    const days = parseInt(req.query.days, 10) || 7;
    sendSuccess(res, DashboardService.getSensorTrend(days));
  } catch (err) {
    sendError(res, 'Failed to load sensor trend', 500, err.message);
  }
}

function getRiskDistribution(req, res) {
  try {
    sendSuccess(res, DashboardService.getRiskDistribution());
  } catch (err) {
    sendError(res, 'Failed to load risk distribution', 500, err.message);
  }
}

/** Master endpoint — returns everything the Dashboard page needs in one call */
function getDashboard(req, res) {
  try {
    const days = parseInt(req.query.days, 10) || 7;
    sendSuccess(res, {
      summary           : DashboardService.getSummary(),
      health_trend      : DashboardService.getHealthTrend(days),
      failure_trend     : DashboardService.getFailureTrend(days),
      sensor_trend      : DashboardService.getSensorTrend(days),
      risk_distribution : DashboardService.getRiskDistribution(),
    });
  } catch (err) {
    sendError(res, 'Failed to load dashboard', 500, err.message);
  }
}

module.exports = {
  getDashboard,
  getSummary,
  getHealthTrend,
  getFailureTrend,
  getSensorTrend,
  getRiskDistribution,
};
