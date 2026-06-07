/**
 * controllers/MachineController.js
 *
 * Handles:
 *   GET /api/machines          — paginated, filterable list
 *   GET /api/machines/:id      — single machine detail
 */

const MachineService = require('../services/MachineService');
const { sendSuccess, sendError } = require('../utils/response');

function listMachines(req, res) {
  try {
    const { page, limit, risk_level, search } = req.query;
    const result = MachineService.listMachines({ page, limit, risk_level, search });
    sendSuccess(res, result);
  } catch (err) {
    sendError(res, 'Failed to list machines', 500, err.message);
  }
}

function getMachineById(req, res) {
  try {
    const { id } = req.params;
    const machine = MachineService.getMachineDetail(id);
    if (!machine) {
      return sendError(res, `Machine '${id}' not found`, 404);
    }
    sendSuccess(res, machine);
  } catch (err) {
    sendError(res, 'Failed to fetch machine detail', 500, err.message);
  }
}

module.exports = { listMachines, getMachineById };
