/**
 * routes/index.js
 *
 * Lightweight URL router built on Node's built-in http module.
 * Maps METHOD + path patterns to controller functions.
 * Supports :param placeholders and ?query strings.
 */

const DashboardController = require('../controllers/DashboardController');
const MachineController   = require('../controllers/MachineController');
const AlertController     = require('../controllers/AlertController');
const AnalyticsController = require('../controllers/AnalyticsController');

/**
 * Route table.
 * Each entry: { method, pattern, handler }
 * Pattern may contain :param segments.
 */
const ROUTES = [
  // ── Dashboard ────────────────────────────────────────────────
  { method: 'GET', pattern: '/api/dashboard',                      handler: DashboardController.getDashboard },
  { method: 'GET', pattern: '/api/dashboard/summary',              handler: DashboardController.getSummary },
  { method: 'GET', pattern: '/api/dashboard/health-trend',         handler: DashboardController.getHealthTrend },
  { method: 'GET', pattern: '/api/dashboard/failure-trend',        handler: DashboardController.getFailureTrend },
  { method: 'GET', pattern: '/api/dashboard/sensor-trend',         handler: DashboardController.getSensorTrend },
  { method: 'GET', pattern: '/api/dashboard/risk-distribution',    handler: DashboardController.getRiskDistribution },

  // ── Machines ─────────────────────────────────────────────────
  { method: 'GET', pattern: '/api/machines',                       handler: MachineController.listMachines },
  { method: 'GET', pattern: '/api/machines/:id',                   handler: MachineController.getMachineById },

  // ── Alerts ───────────────────────────────────────────────────
  { method: 'GET', pattern: '/api/alerts',                         handler: AlertController.getAlerts },

  // ── Analytics ────────────────────────────────────────────────
  { method: 'GET', pattern: '/api/analytics',                      handler: AnalyticsController.getAnalytics },
  { method: 'GET', pattern: '/api/analytics/health-distribution',  handler: AnalyticsController.getHealthDistribution },
  { method: 'GET', pattern: '/api/analytics/failure-trend',        handler: AnalyticsController.getFailureTrend },
  { method: 'GET', pattern: '/api/analytics/temperature',          handler: AnalyticsController.getTemperatureDistribution },
  { method: 'GET', pattern: '/api/analytics/torque',               handler: AnalyticsController.getTorqueDistribution },
  { method: 'GET', pattern: '/api/analytics/top-risk',             handler: AnalyticsController.getTopFailureRisk },
  { method: 'GET', pattern: '/api/analytics/sensor-stats',         handler: AnalyticsController.getSensorStats },
];

/**
 * Match a URL pathname against a pattern.
 * Returns { matched: true, params: {...} } or { matched: false }.
 */
function matchRoute(pattern, pathname) {
  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts    = pathname.split('/').filter(Boolean);

  if (patternParts.length !== pathParts.length) return { matched: false };

  const params = {};
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(':')) {
      params[patternParts[i].slice(1)] = decodeURIComponent(pathParts[i]);
    } else if (patternParts[i] !== pathParts[i]) {
      return { matched: false };
    }
  }
  return { matched: true, params };
}

/**
 * Parse ?key=value query string into a plain object.
 */
function parseQuery(search) {
  const q = {};
  if (!search) return q;
  search.replace(/^\?/, '').split('&').forEach(pair => {
    const [k, v] = pair.split('=');
    if (k) q[decodeURIComponent(k)] = v ? decodeURIComponent(v) : '';
  });
  return q;
}

/**
 * Main router function — call from the http server's request handler.
 */
function router(req, res) {
  const url      = new URL(req.url, `http://${req.headers.host ?? 'localhost'}`);
  const pathname = url.pathname.replace(/\/$/, '') || '/';
  const method   = req.method.toUpperCase();

  // Parse query string once; attach to req for controllers
  req.query = parseQuery(url.search);

  for (const route of ROUTES) {
    if (route.method !== method) continue;
    const { matched, params } = matchRoute(route.pattern, pathname);
    if (matched) {
      req.params = params || {};
      return route.handler(req, res);
    }
  }

  // 404
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ success: false, error: `Cannot ${method} ${pathname}` }));
}

module.exports = { router };
