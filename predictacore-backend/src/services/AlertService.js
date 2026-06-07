/**
 * services/AlertService.js
 *
 * Wraps AlertModel, adds filtering and summary badge counts
 * for the Alert Center page.
 */

const AlertModel = require('../models/AlertModel');

function getAlerts({ severity, status } = {}) {
  const { alerts, model_accuracy } = AlertModel.buildAlerts();

  let filtered = [...alerts];

  if (severity && severity !== 'all') {
    filtered = filtered.filter(a => a.severity === severity.toLowerCase());
  }

  if (status === 'unacknowledged') {
    filtered = filtered.filter(a => !a.acknowledged);
  } else if (status === 'acknowledged') {
    filtered = filtered.filter(a => a.acknowledged);
  }

  const counts = {
    total           : alerts.length,
    critical        : alerts.filter(a => a.severity === 'critical').length,
    warning         : alerts.filter(a => a.severity === 'warning').length,
    info            : alerts.filter(a => a.severity === 'info').length,
    unacknowledged  : alerts.filter(a => !a.acknowledged).length,
  };

  return { counts, alerts: filtered, model_accuracy };
}

module.exports = { getAlerts };
