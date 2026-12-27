const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const resultPath = path.join(root, 'artifacts', 'playwright-results.json');
const trackingPath = path.join(root, 'tests', 'data', 'test-case-tracking.json');
const reportPath = path.join(root, 'stakeholder-report.html');
const now = new Date();

function allTests(suites, inherited = []) {
  return (suites || []).flatMap((suite) => {
    const titles = [...inherited, suite.title].filter(Boolean);
    return [...allTests(suite.suites, titles), ...(suite.specs || []).flatMap((spec) =>
      (spec.tests || []).map((test) => ({ ...test, title: [...titles, spec.title, test.title].filter(Boolean).join(' / ') }))
    )];
  });
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
}

function displayStatus(status) {
  return ({ expected: 'passed', passed: 'passed', unexpected: 'failed', failed: 'failed', skipped: 'skipped', flaky: 'flaky' })[status] || status || 'unknown';
}

function caseId(title) {
  return title.match(/TC\d+/i)?.[0].toUpperCase() || '';
}

const results = fs.existsSync(resultPath) ? JSON.parse(fs.readFileSync(resultPath, 'utf8')) : { suites: [] };
const tests = allTests(results.suites);
const executionSummary = tests.reduce((acc, test) => {
  const status = displayStatus(test.status || test.results?.at(-1)?.status || 'unknown');
  acc[status] = (acc[status] || 0) + 1;
  return acc;
}, {});

let tracking = { cases: [] };
if (fs.existsSync(trackingPath)) {
  tracking = JSON.parse(fs.readFileSync(trackingPath, 'utf8'));
  for (const item of tracking.cases) {
    const latest = tests.filter((test) => test.title.includes(item.id)).at(-1);
    if (!latest) continue;
    const latestResult = latest.results?.at(-1);
    item.lastExecutionStatus = displayStatus(latest.status || latestResult?.status || 'unknown');
    item.durationMs = latestResult?.duration ?? null;
    item.failureDetails = item.lastExecutionStatus === 'failed'
      ? (latestResult?.error?.message || latestResult?.errors?.[0]?.message || 'Failure details were not provided by Playwright.')
      : null;
  }
  tracking.lastUpdated = now.toISOString();
  fs.writeFileSync(trackingPath, `${JSON.stringify(tracking, null, 2)}\n`);
}

const pendingCount = tracking.cases.filter((item) => item.status === 'Pending').length;
const rows = tests.map((test) => {
  const result = test.results?.at(-1);
  const status = displayStatus(test.status || result?.status || 'unknown');
  const details = result?.error?.message || result?.errors?.[0]?.message || '';
  const evidence = status === 'failed' ? '<a href="./test-results/">failure evidence</a>' : '';
  return `<tr><td>${escapeHtml(caseId(test.title))}</td><td>${escapeHtml(test.title)}</td><td class="${escapeHtml(status)}">${escapeHtml(status)}</td><td>${escapeHtml(result?.duration ?? '')}</td><td>${escapeHtml(details)}</td><td>${evidence}</td></tr>`;
}).join('\n');

const cards = [
  ['Total executed', tests.length], ['Passed', executionSummary.passed || 0],
  ['Failed', executionSummary.failed || 0], ['Skipped', executionSummary.skipped || 0],
  ['Pending cases', pendingCount], ['Tracked cases', tracking.cases.length],
].map(([label, value]) => `<div class="card"><strong>${escapeHtml(label)}</strong><br>${escapeHtml(value)}</div>`).join('');

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Daily Test Case Automation Report</title><style>body{font:14px system-ui;margin:2rem;color:#17202a}h1{color:#123b63}.summary{display:flex;gap:1rem;flex-wrap:wrap}.card{border:1px solid #ccd6e0;border-radius:8px;padding:1rem;min-width:110px}.passed{color:#16733a}.failed{color:#b42318}.skipped{color:#8a5a00}table{border-collapse:collapse;width:100%;margin-top:1.5rem}th,td{border-bottom:1px solid #e1e7ec;padding:.6rem;text-align:left;vertical-align:top}th{background:#f2f6fa}</style></head><body><h1>Daily Test Case Automation Report</h1><p><strong>Project:</strong> Automation Exercise Playwright<br><strong>Execution date:</strong> ${escapeHtml(now.toISOString())}</p><div class="summary">${cards}</div><p>Standard Playwright report: <a href="./playwright-report/">HTML report</a>. Failure artifacts: <a href="./test-results/">traces and screenshots</a>, <a href="./videos/">videos</a>.</p><table><thead><tr><th>Case ID</th><th>Test case</th><th>Status</th><th>Duration (ms)</th><th>Failure details</th><th>Evidence</th></tr></thead><tbody>${rows || '<tr><td colspan="6">No Playwright result file was available.</td></tr>'}</tbody></table></body></html>`;
fs.writeFileSync(reportPath, html);
console.log(`Generated ${reportPath} and updated ${trackingPath}`);
