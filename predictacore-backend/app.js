/**
 * app.js
 *
 * PredictaCore Backend — Node.js (built-ins only, zero external deps).
 *
 * Startup sequence:
 *   1. Load + enrich the CSV dataset into memory (MachineModel)
 *   2. Start HTTP server
 *   3. Route requests through MVC stack
 *
 * Middleware (hand-rolled):
 *   - CORS              Allow-Origin: * for development
 *   - Request logger    METHOD path status ms
 *   - JSON body parser  (ready for future POST routes)
 *   - Error boundary    Catch unhandled throws before they crash the process
 */

'use strict';

const http         = require('http');
const MachineModel = require('./src/models/MachineModel');
const { router }   = require('./src/routes/index');

const PORT = process.env.PORT || 3000;

/* ──────────────────────────── middleware ──────────────────────── */

function applyMiddleware(req, res, next) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin',  '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Request logger
  const start = Date.now();
  const origEnd = res.end.bind(res);
  res.end = function (...args) {
    const ms = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} → ${res.statusCode} (${ms}ms)`);
    return origEnd(...args);
  };

  // JSON body parser (for future POST/PATCH routes)
  if (['POST', 'PATCH', 'PUT'].includes(req.method)) {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        req.body = body ? JSON.parse(body) : {};
      } catch {
        req.body = {};
      }
      next(req, res);
    });
  } else {
    next(req, res);
  }
}

/* ──────────────────────────── server ──────────────────────────── */

const server = http.createServer((req, res) => {
  applyMiddleware(req, res, router);
});

/* ──────────────────────────── boot ────────────────────────────── */

async function start() {
  try {
    console.log('[PredictaCore] Loading machine data from CSV…');
    await MachineModel.load();

    server.listen(PORT, () => {
      console.log(`[PredictaCore] Server running on http://localhost:${PORT}`);
      console.log('[PredictaCore] Available endpoints:');
      console.log('  GET /api/dashboard');
      console.log('  GET /api/dashboard/summary');
      console.log('  GET /api/dashboard/health-trend?days=7|30');
      console.log('  GET /api/dashboard/failure-trend?days=7|30');
      console.log('  GET /api/dashboard/sensor-trend');
      console.log('  GET /api/dashboard/risk-distribution');
      console.log('  GET /api/machines?page=&limit=&risk_level=&search=');
      console.log('  GET /api/machines/:id');
      console.log('  GET /api/alerts?severity=&status=');
      console.log('  GET /api/analytics');
      console.log('  GET /api/analytics/health-distribution');
      console.log('  GET /api/analytics/failure-trend');
      console.log('  GET /api/analytics/temperature');
      console.log('  GET /api/analytics/torque');
      console.log('  GET /api/analytics/top-risk?limit=10');
      console.log('  GET /api/analytics/sensor-stats');
    });
  } catch (err) {
    console.error('[PredictaCore] Failed to start:', err);
    process.exit(1);
  }
}

// Unhandled rejection safety net
process.on('unhandledRejection', (err) => {
  console.error('[PredictaCore] Unhandled rejection:', err);
});

start();
