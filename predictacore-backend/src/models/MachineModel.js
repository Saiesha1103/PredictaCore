/**
 * models/MachineModel.js
 *
 * Loads dashboard_data.csv once at startup into memory, enriches every
 * row with all derived fields defined in the integration plan, and
 * exposes query methods used by services.
 *
 * Derived fields computed here:
 *   risk_tier              — Critical / Warning / Healthy label
 *   temp_delta             — Process_Temperature − fleet mean
 *   torque_delta           — Torque − fleet median
 *   failure_alert_status   — Failure Alert / Monitor / Operational
 *   tool_wear_pct          — Tool_Wear / 200 (default service interval)
 *   predicted_in_72h       — bool: Predicted_Failure=1 & Failure_Probability>60
 *   temperature            — alias for Process_Temperature (UI field name)
 *   rpm                    — alias for Rotational_Speed
 */

const path      = require('path');
const { parseCSV } = require('../utils/csvParser');

// Configurable thresholds (mirror Settings defaults shown in the UI)
const THRESHOLDS = {
  failure_pct_critical : 60,
  failure_pct_warning  : 30,
  health_score_critical: 40,
  health_score_warning : 70,
  temp_ucl_k           : 310,
  torque_ucl_nm        : 50,
  service_interval_min : 200,
};

let _machines   = [];   // enriched rows
let _fleetMean  = {};   // pre-computed fleet statistics
let _loaded     = false;

/* ─────────────────────────── helpers ──────────────────────────── */

function median(arr) {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

function mean(arr) {
  if (!arr.length) return 0;
  return arr.reduce((s, v) => s + v, 0) / arr.length;
}

function deriveRiskTier(row) {
  const fp = row.Failure_Probability;
  const hs = row.Health_Score;
  if (fp >= THRESHOLDS.failure_pct_critical || hs < THRESHOLDS.health_score_critical) return 'Critical';
  if (fp >= THRESHOLDS.failure_pct_warning  || hs < THRESHOLDS.health_score_warning)  return 'Warning';
  return 'Healthy';
}

function deriveStatus(tier) {
  if (tier === 'Critical') return 'Failure Alert';
  if (tier === 'Warning')  return 'Monitor';
  return 'Operational';
}

/* ─────────────────────────── loader ───────────────────────────── */

async function load() {
  if (_loaded) return;

  const csvPath = path.join(__dirname, '../../data/dashboard_data.csv');
  const raw     = await parseCSV(csvPath);

  // Pre-compute fleet statistics for delta fields
  const temps   = raw.map(r => r.Process_Temperature).filter(Number.isFinite);
  const torques = raw.map(r => r.Torque).filter(Number.isFinite);
  _fleetMean = {
    temperature : mean(temps),
    torque      : median(torques),
  };

  _machines = raw.map(row => {
    const tier = deriveRiskTier(row);
    return {
      // ── raw CSV fields ──────────────────────────────────────────
      machine_id          : row.Machine_ID,
      product_type        : row.Product_Type,
      air_temperature     : row.Air_Temperature,
      process_temperature : row.Process_Temperature,
      rotational_speed    : row.Rotational_Speed,
      torque              : row.Torque,
      tool_wear           : row.Tool_Wear,
      actual_failure      : row.Actual_Failure,
      predicted_failure   : row.Predicted_Failure,
      failure_probability : row.Failure_Probability,
      health_score        : row.Health_Score,
      risk_level          : row.Risk_Level,

      // ── UI-friendly aliases ──────────────────────────────────────
      temperature : row.Process_Temperature,
      rpm         : row.Rotational_Speed,

      // ── derived fields ──────────────────────────────────────────
      risk_tier            : tier,
      failure_alert_status : deriveStatus(tier),
      temp_delta           : parseFloat((row.Process_Temperature - _fleetMean.temperature).toFixed(2)),
      torque_delta         : parseFloat((row.Torque - _fleetMean.torque).toFixed(2)),
      tool_wear_pct        : parseFloat((row.Tool_Wear / THRESHOLDS.service_interval_min * 100).toFixed(1)),
      predicted_in_72h     : row.Predicted_Failure === 1 && row.Failure_Probability > 60,
    };
  });

  _loaded = true;
  console.log(`[MachineModel] Loaded ${_machines.length} machines from CSV.`);
}

/* ─────────────────────────── query API ─────────────────────────── */

function getAll() {
  return _machines;
}

function getById(id) {
  return _machines.find(m => m.machine_id === id) ?? null;
}

function getByRiskTier(tier) {
  return _machines.filter(m => m.risk_tier === tier);
}

function getFleetStats() {
  return _fleetMean;
}

function getThresholds() {
  return { ...THRESHOLDS };
}

module.exports = { load, getAll, getById, getByRiskTier, getFleetStats, getThresholds };
