/**
 * controllers/AlertController.js
 *
 * Handles GET /api/alerts
 * Query params: severity (critical|warning|info|all), status (acknowledged|unacknowledged)
 */

const AlertService = require('../services/AlertService');
const { sendSuccess, sendError } = require('../utils/response');

function getAlerts(req, res) {
  try {
    const { severity, status } = req.query;
    const result = AlertService.getAlerts({ severity, status });
    sendSuccess(res, result);
  } catch (err) {
    sendError(res, 'Failed to load alerts', 500, err.message);
  }
}

module.exports = { getAlerts };
