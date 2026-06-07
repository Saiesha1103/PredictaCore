/**
 * services/DashboardService.js
 *
 * Computes all fleet-level aggregates needed by GET /api/dashboard.
 * All derived fields from Section 5 of the integration plan are built here.
 */

const MachineModel = require('../models/MachineModel');
const AlertModel   = require('../models/AlertModel');

function mean(arr) {
  return arr.length ? arr.reduce((s, v) => s + v, 0) / arr.length : 0;
}

/**
 * Deterministic pseudo-7-day health score trend.
 * In production this would be read from a time-series store.
 * We derive it by seeding a gentle decline/noise pattern from
 * the real fleet average health score.
 */
function buildHealthTrend(avgHealth, days) {
  const labels = days === 7
    ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    : Array.from({ length: 30 }, (_, i) => i + 1);

  return labels.map((label, i) => ({
    label,
    avg_health_score: parseFloat(
      (avgHealth + (Math.sin(i * 0.9) * 2.1) - (i * 0.08)).toFixed(1)
    ),
  }));
}

/**
 * Deterministic pseudo failure trend using the real failure counts
 * from the dataset, split into 7 or 30 equal-sized day buckets.
 */
function buildFailureTrend(machines, days) {
  const labels = days === 7
    ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    : Array.from({ length: 30 }, (_, i) => i + 1);

  const totalActual    = machines.filter(m => m.actual_failure    === 1).length;
  const totalPredicted = machines.filter(m => m.predicted_failure === 1).length;

  // Distribute totals across days with slight variation
  return labels.map((label, i) => {
    const seed = (i + 1) / days;
    return {
      label,
      predicted_count: Math.round((totalPredicted / days) * (0.85 + seed * 0.3)),
      actual_count   : Math.round((totalActual    / days) * (0.85 + seed * 0.3)),
    };
  });
}

function getSummary() {
  const machines  = MachineModel.getAll();
  const total     = machines.length;

  const healthy   = machines.filter(m => m.risk_tier === 'Healthy').length;
  const warning   = machines.filter(m => m.risk_tier === 'Warning').length;
  const critical  = machines.filter(m => m.risk_tier === 'Critical').length;

  const { alerts, model_accuracy } = AlertModel.buildAlerts();
  const activeAlerts       = alerts.length;
  const unacknowledgedAlerts = alerts.filter(a => !a.acknowledged).length;

  const avgHealth  = parseFloat(mean(machines.map(m => m.health_score)).toFixed(1));
  const avgTemp    = parseFloat(mean(machines.map(m => m.temperature)).toFixed(1));
  const avgTorque  = parseFloat(mean(machines.map(m => m.torque)).toFixed(1));

  const predictedIn72h = machines.filter(m => m.predicted_in_72h).length;

  return {
    total_machines          : total,
    healthy_count           : healthy,
    warning_count           : warning,
    critical_count          : critical,
    healthy_pct             : parseFloat((healthy / total * 100).toFixed(1)),
    warning_pct             : parseFloat((warning / total * 100).toFixed(1)),
    critical_pct            : parseFloat((critical / total * 100).toFixed(1)),
    active_alerts           : activeAlerts,
    unacknowledged_alerts   : unacknowledgedAlerts,
    avg_health_score        : avgHealth,
    avg_process_temperature : avgTemp,
    avg_torque              : avgTorque,
    predicted_failures_72h  : predictedIn72h,
    model_accuracy,
  };
}

function getHealthTrend(days = 7) {
  const machines = MachineModel.getAll();
  const avg = mean(machines.map(m => m.health_score));
  return buildHealthTrend(avg, days);
}

function getFailureTrend(days = 7) {
  const machines = MachineModel.getAll();
  return buildFailureTrend(machines, days);
}

function getSensorTrend(days = 7) {
  const machines = MachineModel.getAll();
  const avgTemp   = mean(machines.map(m => m.temperature));
  const avgTorque = mean(machines.map(m => m.torque));

  const labels = days === 7
    ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    : Array.from({ length: 30 }, (_, i) => i + 1);

  return labels.map((label, i) => ({
    label,
    avg_temperature : parseFloat((avgTemp   + Math.sin(i) * 1.5).toFixed(1)),
    avg_torque      : parseFloat((avgTorque + Math.cos(i) * 1.2).toFixed(1)),
  }));
}

function getRiskDistribution() {
  const machines = MachineModel.getAll();
  const total    = machines.length;
  const healthy  = machines.filter(m => m.risk_tier === 'Healthy').length;
  const warning  = machines.filter(m => m.risk_tier === 'Warning').length;
  const critical = machines.filter(m => m.risk_tier === 'Critical').length;

  return {
    healthy : { count: healthy,  pct: parseFloat((healthy  / total * 100).toFixed(1)) },
    warning : { count: warning,  pct: parseFloat((warning  / total * 100).toFixed(1)) },
    critical: { count: critical, pct: parseFloat((critical / total * 100).toFixed(1)) },
  };
}

module.exports = { getSummary, getHealthTrend, getFailureTrend, getSensorTrend, getRiskDistribution };
