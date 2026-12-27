const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const trackingPath = path.join(root, 'tests', 'data', 'test-case-tracking.json');
const planPath = path.join(root, 'artifacts', 'daily-test-plan.json');

if (!fs.existsSync(trackingPath)) {
  throw new Error(`Tracking file not found: ${trackingPath}`);
}

const tracking = JSON.parse(fs.readFileSync(trackingPath, 'utf8'));
const pending = tracking.cases
  .filter((testCase) => testCase.status === 'Pending')
  .sort((left, right) => Number(left.id.replace(/\D/g, '')) - Number(right.id.replace(/\D/g, '')));

const plan = {
  generatedAt: new Date().toISOString(),
  selectionRule: 'ascending website test-case ID, status Pending only',
  selected: pending.slice(0, 2),
  pendingRemaining: pending.length,
};

fs.mkdirSync(path.dirname(planPath), { recursive: true });
fs.writeFileSync(planPath, `${JSON.stringify(plan, null, 2)}\n`);
console.log(`Selected ${plan.selected.length} pending test case(s): ${plan.selected.map((item) => item.id).join(', ') || 'none'}`);
