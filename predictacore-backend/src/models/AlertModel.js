/**
 * models/AlertModel.js
 *
 * Derives the live alert list from the enriched machine dataset.
 * All seven alert trigger rules from the integration plan are implemented:
 *
 *   CRITICAL  — Imminent Failure  (Failure_Probability ≥ 60 %)
 *   CRITICAL  — High Temperature  (Process_Temperature > temp_ucl_k)
 *   CRITICAL  — Torque Anomaly + High Wear (Torque > ucl AND Tool_Wear > 150)
 *   WARNING   — Torque Approaching Limit   (Torque > 0.8 × ucl)
 *   WARNING   — RPM Out of Range           (Rotational_Speed < 1700)
 *   INFO      — Maintenance Due            (tool_wear_pct > 80)
 *   INFO      — Model Accuracy Drift       (accuracy < 92 %)
 */

const MachineModel = require('./MachineModel');

/* Stable fake timestamps relative to "now" for realism */
const AGO = {
  '14m'  : 14  * 60 * 1000,
  '31m'  : 31  * 60 * 1000,
  '52m'  : 52  * 60 * 1000,
  '1h12m': (60 + 12) * 60 * 1000,
  '2h3m' : (2 * 60 + 3) * 60 * 1000,
  '6h'   : 6 * 60 * 60 * 1000,
};

function ts(agoMs) {
  return new Date(Date.now() - agoMs).toISOString();
}

function buildAlerts() {
  const machines   = MachineModel.getAll();
  const thresholds = MachineModel.getThresholds();
  const alerts     = [];
  let   idSeq      = 1;

  const add = (severity, machine_id, sensor_source, title, description, triggeredAgoMs, action) => {
    alerts.push({
      alert_id      : `ALT-${String(idSeq++).padStart(4, '0')}`,
      severity,
      title,
      description,
      machine_id    : machine_id ?? 'SYSTEM',
      sensor_source,
      triggered_at  : ts(triggeredAgoMs),
      acknowledged  : false,
      action_label  : action,
    });
  };

  // ── Rule 1: Imminent Failure (top critical) ────────────────────
  const imminent = machines
    .filter(m => m.failure_probability >= thresholds.failure_pct_critical)
    .sort((a, b) => b.failure_probability - a.failure_probability)
    .slice(0, 3);

  imminent.forEach((m, i) => {
    add(
      'critical', m.machine_id, 'Temperature + Tool Wear',
      `Critical: ${m.machine_id} Imminent Failure Predicted`,
      `AI model predicts ${m.failure_probability.toFixed(1)}% failure probability. ` +
      `Temperature ${m.temperature.toFixed(1)} K. Tool wear at ${m.tool_wear} min (critical zone).`,
      [AGO['14m'], AGO['31m'], AGO['52m']][i] ?? AGO['52m'],
      'Assign Team',
    );
  });

  // ── Rule 2: High Temperature ───────────────────────────────────
  const highTemp = machines
    .filter(m => m.temperature > thresholds.temp_ucl_k && !imminent.find(im => im.machine_id === m.machine_id))
    .sort((a, b) => b.temperature - a.temperature)
    .slice(0, 2);

  highTemp.forEach((m, i) => {
    const excess = (m.temperature - thresholds.temp_ucl_k).toFixed(1);
    add(
      'critical', m.machine_id, 'Temperature',
      `Critical: ${m.machine_id} High Temperature Alert`,
      `Temperature reading ${m.temperature.toFixed(1)} K — ${excess} K above upper control limit. ` +
      `Failure probability at ${m.failure_probability.toFixed(0)}%. Schedule immediate inspection.`,
      AGO['31m'] + i * 5 * 60 * 1000,
      'Assign Team',
    );
  });

  // ── Rule 3: Torque Anomaly + High Wear ────────────────────────
  const torqueAnomaly = machines
    .filter(m =>
      m.torque > thresholds.torque_ucl_nm &&
      m.tool_wear > 150 &&
      !imminent.find(im => im.machine_id === m.machine_id)
    )
    .sort((a, b) => b.torque - a.torque)
    .slice(0, 2);

  torqueAnomaly.forEach((m, i) => {
    const excess = (m.torque - (thresholds.torque_ucl_nm - 35)).toFixed(0); // baseline ~35 Nm
    add(
      'critical', m.machine_id, 'Torque + Tool Wear',
      `Critical: ${m.machine_id} Torque Anomaly + High Wear`,
      `Torque reading ${m.torque.toFixed(1)} Nm exceeds baseline by ${excess} Nm. ` +
      `Combined with ${m.tool_wear} min tool wear, failure risk is elevated to ${m.failure_probability.toFixed(0)}%.`,
      AGO['52m'] + i * 8 * 60 * 1000,
      'Assign Team',
    );
  });

  // ── Rule 4: Torque Approaching Limit ──────────────────────────
  const torqueWarn = machines
    .filter(m =>
      m.torque > thresholds.torque_ucl_nm * 0.8 &&
      m.torque <= thresholds.torque_ucl_nm &&
      m.risk_tier === 'Warning'
    )
    .slice(0, 2);

  torqueWarn.forEach((m, i) => {
    const pct = ((m.torque / thresholds.torque_ucl_nm) * 100).toFixed(0);
    add(
      'warning', m.machine_id, 'Torque',
      `Warning: ${m.machine_id} Torque Approaching Limit`,
      `Torque reading at ${m.torque.toFixed(1)} Nm — ${pct}% of the upper control limit. ` +
      `Monitor closely. No immediate action required.`,
      AGO['1h12m'] + i * 15 * 60 * 1000,
      'Acknowledge',
    );
  });

  // ── Rule 5: RPM Out of Range ───────────────────────────────────
  const rpmWarn = machines
    .filter(m => m.rpm < 1700 && m.risk_tier !== 'Critical')
    .sort((a, b) => a.rpm - b.rpm)
    .slice(0, 2);

  rpmWarn.forEach((m, i) => {
    add(
      'warning', m.machine_id, 'RPM',
      `Warning: ${m.machine_id} RPM Below Optimal Range`,
      `Rotational speed dropped to ${m.rpm} RPM. Expected range 1700–2000 RPM. ` +
      `Possible belt tension or bearing issue.`,
      AGO['2h3m'] + i * 20 * 60 * 1000,
      'Acknowledge',
    );
  });

  // ── Rule 6: Maintenance Due ────────────────────────────────────
  const maintDue = machines
    .filter(m => m.tool_wear_pct >= 80 && m.risk_tier === 'Healthy')
    .sort((a, b) => b.tool_wear_pct - a.tool_wear_pct)
    .slice(0, 2);

  maintDue.forEach((m) => {
    add(
      'info', m.machine_id, 'Tool Wear',
      `Info: Scheduled Maintenance Reminder`,
      `${m.machine_id} is due for preventive maintenance based on usage cycle. ` +
      `Tool wear at ${m.tool_wear} min of planned ${thresholds.service_interval_min} min service interval (${m.tool_wear_pct.toFixed(0)}%).`,
      AGO['6h'],
      'Schedule',
    );
  });

  // ── Rule 7: Model Accuracy Drift ──────────────────────────────
  const total     = machines.length;
  const correct   = machines.filter(m => m.predicted_failure === m.actual_failure).length;
  const accuracy  = total > 0 ? (correct / total * 100) : 100;

  if (accuracy < 92) {
    add(
      'info', null, 'AI Model Monitor',
      `Info: Model Retrain Recommended`,
      `Prediction model accuracy has drifted to ${accuracy.toFixed(1)}%. ` +
      `Recommend retraining with last 30 days of labeled failure data.`,
      AGO['6h'],
      'Review',
    );
  }

  return { alerts, model_accuracy: parseFloat(accuracy.toFixed(2)) };
}

module.exports = { buildAlerts };
