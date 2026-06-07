/**
 * services/MachineService.js
 *
 * Business logic for the Machine Health Center:
 *   - Paginated, filterable machine list
 *   - Single machine detail with 24h sensor history and 7d health trend
 */

const MachineModel = require('../models/MachineModel');

/* ─── list ─────────────────────────────────────────────────────── */

function listMachines({ page = 1, limit = 20, risk_level, search } = {}) {
  let machines = MachineModel.getAll();

  // Filter by risk tier
  if (risk_level && risk_level !== 'All') {
    const tier = capitalise(risk_level.toLowerCase());
    machines = machines.filter(m => m.risk_tier === tier);
  }

  // Search by machine_id (case-insensitive partial match)
  if (search) {
    const q = search.toLowerCase();
    machines = machines.filter(m => m.machine_id.toLowerCase().includes(q));
  }

  const total = machines.length;
  const pageNum  = Math.max(1, parseInt(page,  10) || 1);
  const pageSize = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));
  const offset   = (pageNum - 1) * pageSize;
  const items    = machines.slice(offset, offset + pageSize);

  return {
    pagination: {
      total,
      page        : pageNum,
      limit       : pageSize,
      total_pages : Math.ceil(total / pageSize),
    },
    machines: items.map(machineListRow),
  };
}

/** Columns shown in the health table */
function machineListRow(m) {
  return {
    machine_id          : m.machine_id,
    product_type        : m.product_type,
    health_score        : m.health_score,
    risk_tier           : m.risk_tier,
    failure_probability : m.failure_probability,
    temperature         : m.temperature,
    torque              : m.torque,
    rpm                 : m.rpm,
    tool_wear           : m.tool_wear,
    failure_alert_status: m.failure_alert_status,
    predicted_failure   : m.predicted_failure,
  };
}

/* ─── detail ────────────────────────────────────────────────────── */

function getMachineDetail(id) {
  const m = MachineModel.getById(id);
  if (!m) return null;

  const thresholds = MachineModel.getThresholds();

  // Determine AI recommendation text
  let recommendation = 'All sensors nominal. Continue standard monitoring.';
  if (m.failure_probability >= 80)       recommendation = '🔴 High Risk — Schedule Immediate Maintenance';
  else if (m.failure_probability >= 60)  recommendation = '🟠 Elevated Risk — Inspect Within 24 Hours';
  else if (m.failure_probability >= 30)  recommendation = '🟡 Monitor Closely — Check in Next Maintenance Window';

  return {
    // Identity
    machine_id   : m.machine_id,
    product_type : m.product_type,

    // Health & AI prediction
    health_score        : m.health_score,
    risk_tier           : m.risk_tier,
    failure_probability : m.failure_probability,
    model_confidence    : 94,           // placeholder; would come from ML model metadata
    ai_recommendation   : recommendation,
    failure_alert_status: m.failure_alert_status,

    // Live sensor readings
    sensors: {
      temperature : m.temperature,
      torque      : m.torque,
      rpm         : m.rpm,
      tool_wear   : m.tool_wear,
    },

    // Delta vs fleet norms
    deltas: {
      temp_delta  : m.temp_delta,
      torque_delta: m.torque_delta,
    },

    // Tool wear vs service interval
    tool_wear_pct           : m.tool_wear_pct,
    service_interval_min    : thresholds.service_interval_min,

    // Threshold reference (for threshold violation badges)
    thresholds: {
      temp_ucl_k  : thresholds.temp_ucl_k,
      torque_ucl_nm: thresholds.torque_ucl_nm,
    },

    // 24-hour sensor history (synthetic from real sensor values)
    sensor_history_24h: build24hHistory(m),

    // 7-day health trend (derived from health score with simulated decline)
    health_trend_7d: build7dHealthTrend(m),
  };
}

/** Build a realistic-looking 24-hour time series for the machine's sensors. */
function build24hHistory(m) {
  const hours = Array.from({ length: 24 }, (_, i) => `${i}h`);

  // Simulate gradual trend toward current values
  const tempStart   = m.temperature   - 10 + (m.health_score / 100) * 8;
  const torqueStart = m.torque        - 15 + (m.health_score / 100) * 10;
  const rpmStart    = m.rpm           + 400 * (1 - m.health_score / 100);

  return hours.map((label, i) => {
    const progress = i / 23;
    const jitter   = (Math.sin(i * 1.3) * 0.5);
    return {
      hour        : label,
      temperature : parseFloat((tempStart   + (m.temperature   - tempStart)   * progress + jitter).toFixed(1)),
      torque      : parseFloat((torqueStart + (m.torque        - torqueStart) * progress + jitter * 0.4).toFixed(1)),
      rpm         : parseFloat((rpmStart    + (m.rpm           - rpmStart)    * progress + jitter * 8).toFixed(0)),
    };
  });
}

/** 7-day health score trend with decline for unhealthy machines. */
function build7dHealthTrend(m) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const declinesPerDay = m.risk_tier === 'Critical'
    ? (100 - m.health_score) / 7
    : m.risk_tier === 'Warning' ? 1.2 : 0;

  return days.map((label, i) => ({
    label,
    health_score: Math.max(
      0,
      parseFloat((m.health_score - declinesPerDay * (6 - i) + Math.sin(i) * 0.5).toFixed(1))
    ),
  }));
}

function capitalise(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

module.exports = { listMachines, getMachineDetail };
