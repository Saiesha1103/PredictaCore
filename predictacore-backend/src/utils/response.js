/**
 * utils/response.js
 * Standardised JSON response helpers for all controllers.
 */

function sendSuccess(res, data, statusCode = 200) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ success: true, data }));
}

function sendError(res, message, statusCode = 500, details = null) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    success: false,
    error:   message,
    ...(details ? { details } : {}),
  }));
}

module.exports = { sendSuccess, sendError };
