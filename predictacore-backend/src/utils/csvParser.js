/**
 * utils/csvParser.js
 * Native Node.js CSV parser — no external dependencies.
 * Reads a CSV file and returns an array of typed-value objects.
 */

const fs   = require('fs');
const path = require('path');
const readline = require('readline');

/**
 * Parse a CSV file into an array of objects.
 * Numeric columns are auto-cast; everything else stays a string.
 * @param {string} filePath  Absolute path to the CSV file.
 * @returns {Promise<Object[]>}
 */
async function parseCSV(filePath) {
  return new Promise((resolve, reject) => {
    const rows    = [];
    let   headers = null;

    const rl = readline.createInterface({
      input:    fs.createReadStream(filePath, { encoding: 'utf8' }),
      crlfDelay: Infinity,
    });

    rl.on('line', (line) => {
      const trimmed = line.trim();
      if (!trimmed) return;

      const cols = splitCSVLine(trimmed);

      if (!headers) {
        headers = cols.map(h => h.trim());
        return;
      }

      const row = {};
      headers.forEach((header, i) => {
        const raw = (cols[i] ?? '').trim();
        const num = Number(raw);
        row[header] = raw !== '' && !isNaN(num) ? num : raw;
      });
      rows.push(row);
    });

    rl.on('close', () => resolve(rows));
    rl.on('error', reject);
  });
}

/** Handle quoted fields and commas inside quotes. */
function splitCSVLine(line) {
  const result = [];
  let current  = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

module.exports = { parseCSV };
