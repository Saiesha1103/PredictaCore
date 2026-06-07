/**
 * controllers/AnalyticsController.js
 *
 * Handles GET /api/analytics and sub-resource endpoints.
 */

const AnalyticsService = require('../services/AnalyticsService');
const { sendSuccess, sendError } = require('../utils/response');

/** Master endpoint — all analytics data in one call */
function getAnalytics(req, res) {
  try {
    sendSuccess(res, {
      health_distribution    : AnalyticsService.getHealthDistribution(),
      failure_trend_30d      : AnalyticsService.getFailureTrend30d(),
      temperature_distribution: AnalyticsService.getTemperatureDistribution(),
      torque_distribution    : AnalyticsService.getTorqueDistribution(),
      top_failure_risk       : AnalyticsService.getTopFailureRisk(),
      sensor_stats           : AnalyticsService.getSensorStats(),
    });
  } catch (err) {
    sendError(res, 'Failed to load analytics', 500, err.message);
  }
}

function getHealthDistribution(req, res) {
  try { sendSuccess(res, AnalyticsService.getHealthDistribution()); }
  catch (err) { sendError(res, 'Failed', 500, err.message); }
}

function getFailureTrend(req, res) {
  try { sendSuccess(res, AnalyticsService.getFailureTrend30d()); }
  catch (err) { sendError(res, 'Failed', 500, err.message); }
}

function getTemperatureDistribution(req, res) {
  try { sendSuccess(res, AnalyticsService.getTemperatureDistribution()); }
  catch (err) { sendError(res, 'Failed', 500, err.message); }
}

function getTorqueDistribution(req, res) {
  try { sendSuccess(res, AnalyticsService.getTorqueDistribution()); }
  catch (err) { sendError(res, 'Failed', 500, err.message); }
}

function getTopFailureRisk(req, res) {
  try {
    const limit = parseInt(req.query.limit, 10) || 10;
    sendSuccess(res, AnalyticsService.getTopFailureRisk(limit));
  } catch (err) { sendError(res, 'Failed', 500, err.message); }
}

function getSensorStats(req, res) {
  try { sendSuccess(res, AnalyticsService.getSensorStats()); }
  catch (err) { sendError(res, 'Failed', 500, err.message); }
}

module.exports = {
  getAnalytics,
  getHealthDistribution,
  getFailureTrend,
  getTemperatureDistribution,
  getTorqueDistribution,
  getTopFailureRisk,
  getSensorStats,
};
