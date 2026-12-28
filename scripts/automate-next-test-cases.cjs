const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const planPath = path.join(root, 'artifacts', 'daily-test-plan.json');
const trackingPath = path.join(root, 'tests', 'data', 'test-case-tracking.json');
const resultPath = path.join(root, 'artifacts', 'daily-automation-result.json');

const allowedPrefixes = [
  'tests/ui/',
  'tests/data/test-data.json',
  'tests/ui/pages/',
  'tests/ui/helpers.ts',
  'docs/',
];

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

function isAllowedPath(filePath) {
  const normalized = filePath.replaceAll('\\', '/');
  return !path.posix.isAbsolute(normalized)
    && !normalized.split('/').includes('..')
    && allowedPrefixes.some((prefix) => normalized === prefix || normalized.startsWith(prefix));
}

function repositoryContext() {
  const files = [
    'tests/ui/PageObjects.ts',
    'tests/ui/fixtures.ts',
    'tests/ui/helpers.ts',
    'tests/data/test-data.json',
    ...fs.readdirSync(path.join(root, 'tests', 'ui', 'pages')).map((file) => path.join('tests/ui/pages', file)),
  ];
  return files
    .filter((file) => fs.existsSync(path.join(root, file)))
    .map((file) => `--- ${file} ---\n${fs.readFileSync(path.join(root, file), 'utf8')}`)
    .join('\n\n');
}

function parseJsonResponse(content) {
  const trimmed = content.trim();
  const withoutFence = trimmed.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
  return JSON.parse(withoutFence);
}

async function generateFiles(selected) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is not configured; no generated code was written or pushed.');
  }

  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${apiKey}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model,
      temperature: 0,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: [
            'You are the repository automation agent for an Automation Exercise Playwright TypeScript project.',
            'Generate maintainable Playwright code that follows the supplied project standard.',
            'Use tests/ui/fixtures.ts for test and expect, fixture-provided pages, existing Page Objects and helpers.',
            'Put reusable business inputs in tests/data/test-data.json.',
            'Do not instantiate Page Objects in tests, use raw selectors in tests, add arbitrary sleeps, weaken assertions, or modify existing tests.',
            'Return only valid JSON with this shape: {"files":[{"path":"tests/ui/TC##-name.spec.ts","content":"..."}],"cases":[{"id":"TC##","script":"tests/ui/...spec.ts"}]}',
            'Create one new spec per selected case. Every generated test title must contain its exact TC## ID.',
            'Only generate files under tests/ui/, tests/data/test-data.json, tests/ui/pages/, tests/ui/helpers.ts, or docs/.',
          ].join(' '),
        },
        {
          role: 'user',
          content: [
            `Selected pending cases:\n${JSON.stringify(selected, null, 2)}`,
            'Repository context:',
            repositoryContext(),
          ].join('\n\n'),
        },
      ],
    }),
  });

  const body = await response.json();
  if (!response.ok) {
    const code = body.error?.code ? `, code ${body.error.code}` : '';
    throw new Error(`OpenAI generation failed (${response.status}${code}). Check the OPENAI_API_KEY repository secret.`);
  }
  return parseJsonResponse(body.choices?.[0]?.message?.content || '');
}

function validateGeneration(generated, selected) {
  if (!generated || !Array.isArray(generated.files) || !Array.isArray(generated.cases)) {
    throw new Error('The coding agent response did not contain files and cases arrays.');
  }

  const selectedIds = new Set(selected.map((item) => item.id));
  const generatedIds = new Set(generated.cases.map((item) => item.id));
  for (const id of selectedIds) {
    if (!generatedIds.has(id)) throw new Error(`The coding agent did not generate a result for ${id}.`);
  }

  for (const file of generated.files) {
    if (!file || typeof file.path !== 'string' || typeof file.content !== 'string') {
      throw new Error('Every generated file must contain string path and content fields.');
    }
    if (!isAllowedPath(file.path)) throw new Error(`Generated path is not allowed: ${file.path}`);
    const absolute = path.join(root, file.path);
    const normalized = path.normalize(absolute);
    if (normalized !== absolute && fs.existsSync(absolute)) {
      throw new Error(`Generated path escapes the repository: ${file.path}`);
    }
    if (file.path.endsWith('.spec.ts') && fs.existsSync(absolute)) {
      throw new Error(`Refusing to overwrite an existing test: ${file.path}`);
    }
    if (file.path.endsWith('.spec.ts') && !/TC\d+/i.test(file.content)) {
      throw new Error(`Generated test has no TC## identifier: ${file.path}`);
    }
  }
}

function applyGeneration(generated, selected, tracking) {
  for (const file of generated.files) {
    const absolute = path.join(root, file.path);
    fs.mkdirSync(path.dirname(absolute), { recursive: true });
    fs.writeFileSync(absolute, file.content.endsWith('\n') ? file.content : `${file.content}\n`);
  }

  const generatedCases = new Map(generated.cases.map((item) => [item.id, item]));
  for (const item of tracking.cases) {
    const generatedCase = generatedCases.get(item.id);
    if (!generatedCase) continue;
    item.status = 'Covered';
    item.script = generatedCase.script;
    item.dateAutomated = new Date().toISOString().slice(0, 10);
    item.lastExecutionStatus = 'Not run';
    item.durationMs = null;
    item.failureDetails = null;
  }
  tracking.lastUpdated = new Date().toISOString();
  writeJson(trackingPath, tracking);
}

async function main() {
  if (!fs.existsSync(planPath) || !fs.existsSync(trackingPath)) {
    throw new Error('The daily plan or tracking file is missing. Run npm run plan:daily first.');
  }

  const plan = readJson(planPath);
  const tracking = readJson(trackingPath);
  const selected = plan.selected || [];
  if (selected.length === 0) {
    writeJson(resultPath, { generatedAt: new Date().toISOString(), selected: [], files: [], message: 'No pending cases remain.' });
    console.log('No pending test cases remain.');
    return;
  }

  const generated = await generateFiles(selected);
  validateGeneration(generated, selected);
  applyGeneration(generated, selected, tracking);
  writeJson(resultPath, {
    generatedAt: new Date().toISOString(),
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    selected,
    files: generated.files.map((file) => file.path),
    cases: generated.cases,
  });
  console.log(`Generated and staged ${generated.files.length} file(s) for ${selected.map((item) => item.id).join(', ')}.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
