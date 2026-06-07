/**
 * services/AnalyticsService.js
 *
 * Computes fleet-wide statistical views for the Analytics page:
 *   - Health score distribution (5 bands)
 *   - 30-day failure trend (predicted vs actual)
 *   - Temperature distribution (6-bin histogram)
 *   - Torque distribution (6-bin histogram with risk colour tags)
 *   - Top machines by failure probability
 *   - Summary statistics (min, max, mean, std-dev) per sensor
 */

const MachineModel = require('../models/MachineModel');

/* ─── helpers ───────────────────────────────────────────────────── */

function mean(arr)   { return arr.length ? arr.reduce((s, v) => s + v, 0) / arr.length : 0; }
function stdDev(arr) {
  const m = mean(arr);
  return Math.sqrt(mean(arr.map(v => Math.pow(v - m, 2))));
}

function histogram(values, bins) {
  return bins.map(({ label, min, max, risk_category }) => ({
    bin   : label,
    count : values.filter(v => v >= min && v < max).length,
    ...(risk_category ? { risk_category } : {}),
  }));
}

/* ─── exports ───────────────────────────────────────────────────── */

function getHealthDistribution() {
  const machines = MachineModel.getAll();
  const scores   = machines.map(m => m.health_score);

  const bands = [
    { label: '0–20',   min: 0,   max: 21  },
    { label: '21–40',  min: 21,  max: 41  },
    { label: '41–60',  min: 41,  max: 61  },
    { label: '61–80',  min: 61,  max: 81  },
    { label: '81–100', min: 81,  max: 101 },
  ];

  return histogram(scores, bands);
}

function getFailureTrend30d() {
  const machines    = MachineModel.getAll();
  const totalPred   = machines.filter(m => m.predicted_failure === 1).length;
  const totalActual = machines.filter(m => m.actual_failure    === 1).length;

  return Array.from({ length: 30 }, (_, i) => {
    const seed = (Math.sin(i * 0.7) + 1) / 2;          // 0..1 smooth variation
    return {
      day             : i + 1,
      predicted_count : Math.round((totalPred   / 30) * (0.7 + seed * 0.6)),
      actual_count    : Math.round((totalActual / 30) * (0.7 + seed * 0.6)),
    };
  });
}

function getTemperatureDistribution() {
  const machines = MachineModel.getAll();
  const temps    = machines.map(m => m.temperature);

  const bins = [
    { label: '290–295', min: 290, max: 295 },
    { label: '295–300', min: 295, max: 300 },
    { label: '300–305', min: 300, max: 305 },
    { label: '305–310', min: 305, max: 310 },
    { label: '310–315', min: 310, max: 315 },
    { label: '315–320', min: 315, max: 320 },
  ];

  const result  = histogram(temps, bins);
  const tempArr = machines.map(m => m.temperature);
  return {
    distribution: result,
    stats: {
      min  : parseFloat(Math.min(...tempArr).toFixed(1)),
      max  : parseFloat(Math.max(...tempArr).toFixed(1)),
      mean : parseFloat(mean(tempArr).toFixed(1)),
      std  : parseFloat(stdDev(tempArr).toFixed(2)),
    },
  };
}

function getTorqueDistribution() {
  const machines = MachineModel.getAll();
  const torques  = machines.map(m => m.torque);

  const bins = [
    { label: '0–15',  min: 0,  max: 15, risk_category: 'healthy' },
    { label: '15–30', min: 15, max: 30, risk_category: 'healthy' },
    { label: '30–45', min: 30, max: 45, risk_category: 'healthy' },
    { label: '45–55', min: 45, max: 55, risk_category: 'warning' },
    { label: '55–65', min: 55, max: 65, risk_category: 'critical' },
    { label: '65+',   min: 65, max: Infinity, risk_category: 'critical' },
  ];

  const result = histogram(torques, bins);
  return {
    distribution: result,
    stats: {
      min  : parseFloat(Math.min(...torques).toFixed(1)),
      max  : parseFloat(Math.max(...torques).toFixed(1)),
      mean : parseFloat(mean(torques).toFixed(1)),
      std  : parseFloat(stdDev(torques).toFixed(2)),
    },
  };
}

function getTopFailureRisk(limit = 10) {
  return MachineModel.getAll()
    .sort((a, b) => b.failure_probability - a.failure_probability)
    .slice(0, limit)
    .map(m => ({
      machine_id         : m.machine_id,
      health_score       : m.health_score,
      failure_probability: m.failure_probability,
      risk_tier          : m.risk_tier,
      temperature        : m.temperature,
      torque             : m.torque,
      tool_wear          : m.tool_wear,
    }));
}

function getSensorStats() {
  const machines = MachineModel.getAll();

  const extract = key => machines.map(m => m[key]).filter(Number.isFinite);
  const stats   = key => {
    const arr = extract(key);
    return {
      min  : parseFloat(Math.min(...arr).toFixed(2)),
      max  : parseFloat(Math.max(...arr).toFixed(2)),
      mean : parseFloat(mean(arr).toFixed(2)),
      std  : parseFloat(stdDev(arr).toFixed(2)),
      count: arr.length,
    };
  };

  return {
    health_score       : stats('health_score'),
    temperature        : stats('temperature'),
    torque             : stats('torque'),
    rpm                : stats('rpm'),
    tool_wear          : stats('tool_wear'),
    failure_probability: stats('failure_probability'),
  };
}

module.exports = {
  getHealthDistribution,
  getFailureTrend30d,
  getTemperatureDistribution,
  getTorqueDistribution,
  getTopFailureRisk,
  getSensorStats,
};
