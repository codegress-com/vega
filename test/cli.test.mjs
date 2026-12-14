import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { createProvider } from '../lib/provider.mjs';

const cli = fileURLToPath(new URL('../bin/vgx.mjs', import.meta.url));
const draft = { prompt: 'Draft a short neutral summary.', technique: 'direct', assumptions: [], questions: [] };

function run(args, { env, cwd, stdin = '' } = {}) {
  const cleanEnv = Object.fromEntries(Object.entries(process.env)
    .filter(([key]) => !key.startsWith('VGX_') && key !== 'OPENAI_API_KEY'));
  const child = spawn(process.execPath, [cli, ...args], { cwd, env: { ...cleanEnv, ...env } });
  let stdout = '';
  let stderr = '';
  child.stdout.setEncoding('utf8').on('data', (data) => { stdout += data; });
  child.stderr.setEncoding('utf8').on('data', (data) => { stderr += data; });
  child.stdin.end(stdin);
  return once(child, 'close').then(([code]) => ({ code, stdout, stderr }));
}

async function workspace(t) {
  const folder = await mkdtemp(join(tmpdir(), 'vgx-test-'));
  t.after(() => rm(folder, { recursive: true, force: true }));
  return folder;
}

async function fixture(t, ...replies) {
  const requests = [];
  const server = createServer(async (req, res) => {
    let raw = '';
    for await (const chunk of req.setEncoding('utf8')) raw += chunk;
    requests.push({ path: req.url, headers: req.headers, body: JSON.parse(raw) });
    const answer = replies.shift();
    if (answer?.http) {
      res.writeHead(answer.http, answer.headers).end(answer.body);
      return;
    }
    const content = typeof answer === 'string' ? answer : JSON.stringify(answer);
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({
      choices: [{ finish_reason: 'stop', message: { content }, ...answer?.choice }],
    }));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  return { requests, env: { VGX_BASE_URL: `http://127.0.0.1:${server.address().port}/v1/` } };
}

test('do uses two calls, preserving the original task and verbatim context', async (t) => {
  const { requests, env } = await fixture(t, draft, 'Krátké shrnutí.');
  const cwd = await workspace(t);
  const text = 'Poznámky k jednání\n\n';
  await writeFile(join(cwd, 'notes.txt'), text);
  const result = await run([
    'do', '--json', '--show-prompt', '--max-output-tokens', '900', '--context', 'notes.txt',
  ], { cwd, env: { ...env, VGX_MODEL: 'editor', VGX_EXECUTOR_MODEL: 'writer', VGX_API_KEY: 'test-key' },
    stdin: 'Shrň poznámky.\n' });
  assert.equal(result.code, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), { status: 'ok', ...draft, answer: 'Krátké shrnutí.' });
  assert.equal(result.stderr, `${draft.prompt}\n`);
  assert.equal(requests.length, 2);
  assert.equal(requests[0].path, '/v1/chat/completions');
  assert.equal(requests[0].headers.authorization, 'Bearer test-key');
  assert.equal(requests[0].body.model, 'editor');
  assert.deepEqual(requests[0].body.response_format, { type: 'json_object' });
  assert.deepEqual(JSON.parse(requests[0].body.messages[1].content), {
    request: 'Shrň poznámky.\n', context: [{ name: 'notes.txt', text }],
  });
  assert.equal(requests[1].body.model, 'writer');
  assert.equal(requests[1].body.max_completion_tokens, 900);
  assert.equal(requests[1].body.response_format, undefined);
  assert.equal(requests[1].body.tools, undefined);
  assert.deepEqual(JSON.parse(requests[1].body.messages[1].content), {
    originalTask: 'Shrň poznámky.\n', prompt: draft.prompt, context: [{ name: 'notes.txt', text }],
  });
});

test('show-prompt takes precedence over fast and keeps the table on stdout', async (t) => {
  const prompt = 'Return only a table with Currency and Total columns.';
  const table = '| Currency | Total |\n| --- | ---: |\n| CZK | 1550 |';
  const { requests, env } = await fixture(t, { ...draft, prompt }, table);
  const result = await run(['do', '--fast', '--show-prompt', 'Return a table for the approved total of CZK 1550.'], { env });

  assert.equal(result.code, 0, result.stderr);
  assert.equal(result.stdout, table + '\n');
  assert.equal(result.stderr, prompt + '\n');
  assert.equal(requests.length, 2);
  assert.equal(requests[1].body.response_format, undefined);
  const [planner, executor] = requests.map(({ body }) => body.messages);
  assert.match(planner[0].content, /Preserve the exact deliverable/);
  assert.match(executor[0].content, /return only that artifact unless the user asks for other text/);
  assert.match(executor[0].content, /Do not fill factual gaps/);
  assert.equal(JSON.parse(executor[1].content).prompt, prompt);
});

test('fast do sends original inputs and a strict text schema to the executor in one call', async (t) => {
  const answer = '| Currency | Total |\n| --- | ---: |\n| CZK | 1550 |';
  const { requests, env } = await fixture(t, { status: 'ok', answer, questions: [] });
  const cwd = await workspace(t);
  const text = 'CZK,1550,approved\n';
  await writeFile(join(cwd, 'totals.txt'), text);
  const request = 'Return only a table of approved totals.';
  const result = await run(['do', '--fast', '--json', '--max-output-tokens', '900', '--context', 'totals.txt', request],
    { cwd, env: { ...env, VGX_MODEL: 'editor', VGX_EXECUTOR_MODEL: 'writer' } });

  assert.equal(result.code, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), { status: 'ok', answer, questions: [] });
  assert.equal(result.stderr, '');
  assert.equal(requests.length, 1);
  const { body } = requests[0];
  assert.equal(body.model, 'writer');
  assert.equal(body.max_completion_tokens, 900);
  assert.equal(body.response_format.type, 'json_schema');
  const { strict, schema } = body.response_format.json_schema;
  assert.equal(strict, true);
  assert.equal(schema.additionalProperties, false);
  assert.deepEqual(schema.properties.answer, { type: 'string' });
  assert.match(body.messages[0].content, /Keep qualifications on source facts/);
  assert.deepEqual(JSON.parse(body.messages[1].content), { request, context: [{ name: 'totals.txt', text }] });
});

test('fast do asks for essential missing material in one call and exits with code 2', async (t) => {
  const { requests, env } = await fixture(t, {
    status: 'needs-input', answer: '', questions: ['Please provide the complaint.'],
  });
  const result = await run(['do', '--fast', 'Draft a reply to the attached complaint.'], { env });

  assert.equal(result.code, 2);
  assert.equal(result.stdout, '');
  assert.equal(result.stderr, 'Please provide the complaint.\n');
  assert.equal(requests.length, 1);
});

test('fast do fails safely on invalid results or unsupported Structured Outputs', async (t) => {
  const { requests, env } = await fixture(t,
    { status: 'ok', answer: ['Not a text deliverable'], questions: [] },
    { status: 'needs-input', answer: 'An answer without the input', questions: ['Attach the source.'] },
    { http: 400 });
  for (const diagnostic of [/invalid fast result/, /invalid fast result/, /Structured Outputs support/]) {
    const result = await run(['do', '--fast', '--json', 'Summarize the attached notes.'], { env });
    assert.equal(result.code, 1);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, diagnostic);
  }
  assert.equal(requests.length, 3);
});

test('the OpenAI API uses GPT-6 Luna when no model is configured', async (t) => {
  const models = [];
  t.mock.method(globalThis, 'fetch', async (_url, { body }) => {
    models.push(JSON.parse(body).model);
    return Response.json({ choices: [{ finish_reason: 'stop', message: { content: 'Test answer.' } }] });
  });

  await createProvider({ OPENAI_API_KEY: 'test-key' })({ instructions: 'Test.', input: {}, maxTokens: 10 });
  await createProvider({ OPENAI_API_KEY: 'test-key', VGX_MODEL: 'chosen-model' })({
    instructions: 'Test.', input: {}, maxTokens: 10,
  });
  assert.deepEqual(models, ['gpt-6-luna', 'chosen-model']);
});

test('essential gaps stop do before the answer request', async (t) => {
  const { requests, env } = await fixture(t, { ...draft, prompt: '', questions: ['Which source should I use?'] });
  const result = await run(['do', '--json', 'Summarize the attachment.'], { env });
  assert.equal(result.code, 2);
  assert.deepEqual(JSON.parse(result.stdout).questions, ['Which source should I use?']);
  assert.equal(requests.length, 1);
});

test('rewrite emits only the prompt and omits unrelated model fields', async (t) => {
  const { requests, env } = await fixture(t, { ...draft, status: 'wrong', answer: 'unwanted' });
  const result = await run(['rewrite', '--json', 'Summarize these notes.'], { env });
  assert.equal(result.code, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), { status: 'ok', ...draft });
  assert.equal(requests.length, 1);
});

test('coach sends the answer and returns a prompt without executing it', async (t) => {
  const { requests, env } = await fixture(t,
    { question: 'Who is the report for?', prompt: '', summary: '', assumptions: [] },
    { question: '', prompt: 'Draft a report for the manager.', summary: 'Monthly team report.', assumptions: [] });
  const result = await run(['coach', 'Help with a report.'], { env, stdin: 'My manager\n' });
  assert.equal(result.code, 0, result.stderr);
  assert.equal(result.stdout, 'Draft a report for the manager.\n');
  assert.match(result.stderr, /Who is the report for\?/);
  assert.match(result.stderr, /Monthly team report/);
  assert.equal(requests.length, 2);
  assert.deepEqual(JSON.parse(requests[1].body.messages[1].content).history, [
    { question: 'Who is the report for?', answer: 'My manager' },
  ]);
});

test('coach moves from a deferred decision to a distinct question and suppresses a paraphrased repeat', async (t) => {
  const opening = { question: 'Má report pokrývat jednu směnu?', decision: 'timeframe', prompt: '', summary: '', assumptions: [] };
  const format = { ...opening, question: 'Jaký formát má report mít?', decision: 'output-format' };
  const repeat = { ...opening, question: 'Za kterou směnu se má report sestavit?' };
  const draft = { question: '', decision: '', prompt: 'Sepiš pět bodů za [období].', summary: 'Report za směnu.', assumptions: [] };
  const { requests, env } = await fixture(t, opening, format, repeat, draft);
  const result = await run(['coach', '--json', 'Potřebuji report.'], { env, stdin: 'To není určeno.\nPět bodů.\n' });

  assert.equal(result.code, 0, result.stderr);
  assert.equal(result.stderr, 'Má report pokrývat jednu směnu?\nJaký formát má report mít?\n');
  assert.deepEqual(JSON.parse(result.stdout), {
    status: 'ok', question: '', prompt: draft.prompt, summary: draft.summary, assumptions: [],
  });
  assert.equal(requests.length, 4);
  const finalRequest = JSON.parse(requests[3].body.messages[1].content);
  assert.equal(finalRequest.questionsLeft, 0);
  assert.deepEqual(finalRequest.history, [
    { question: opening.question, answer: 'To není určeno.', decision: 'timeframe' },
    { question: format.question, answer: 'Pět bodů.', decision: 'output-format' },
  ]);
});

test('coach suppresses a repeated question without a decision identifier', async (t) => {
  const opening = { question: 'Which period?', prompt: '', summary: '', assumptions: [] };
  const { requests, env } = await fixture(t, opening,
    { ...opening, question: 'WHICH  PERIOD !' },
    { ...opening, question: '', prompt: 'Write a report for [period].', summary: 'Shift report.' });
  const result = await run(['coach', '--json', 'Help with a shift report.'], { env, stdin: 'I don’t know.\n' });

  assert.equal(result.code, 0, result.stderr);
  assert.equal(result.stderr, 'Which period?\n');
  assert.equal(JSON.parse(result.stdout).prompt, 'Write a report for [period].');
  assert.equal(requests.length, 3);
  assert.equal(JSON.parse(requests[2].body.messages[1].content).questionsLeft, 0);
});

test('check, suggest-technique, and compare return their mode-specific results', async (t) => {
  const checks = ['goal', 'context', 'inputs', 'constraints', 'output', 'verification', 'efficiency']
    .map((criterion) => ({ criterion, status: 'pass', reason: 'Sufficient for this task.', fix: '' }));
  const recommendation = { primary: 'examples', secondary: '', reason: 'Shows exact style.', example: 'A → B' };
  const comparison = { verdict: 'b', reason: 'Names the deliverable.', differences: ['B names it.'], test: 'Try a blank input.' };
  const { requests, env } = await fixture(t, { checks }, recommendation, comparison);
  const cwd = await workspace(t);
  await writeFile(join(cwd, 'b.txt'), 'Summarize notes in two bullets.');
  const validation = await run(['check', '--json', draft.prompt], { env });
  const choice = await run(['suggest-technique', '--json', draft.prompt], { env });
  const evaluation = await run(['compare', '--json', '--against', 'b.txt', draft.prompt], { env, cwd });
  assert.deepEqual(JSON.parse(validation.stdout).checks, checks);
  assert.deepEqual(JSON.parse(choice.stdout), { status: 'ok', ...recommendation });
  assert.deepEqual(JSON.parse(evaluation.stdout), { status: 'ok', ...comparison });
  assert.deepEqual(JSON.parse(requests[2].body.messages[1].content), {
    candidateA: draft.prompt, candidateB: 'Summarize notes in two bullets.', context: [],
  });
});

test('previous command names remain CLI aliases', async (t) => {
  const checks = ['goal', 'context', 'inputs', 'constraints', 'output', 'verification', 'efficiency']
    .map((criterion) => ({ criterion, status: 'pass', reason: 'Sufficient for this task.', fix: '' }));
  const recommendation = { primary: 'direct', secondary: '', reason: 'The task is clear.', example: 'Summarize in a sentence.' };
  const { requests, env } = await fixture(t, draft, 'Summary.', draft, { checks }, recommendation);
  const cases = [
    [['run', '--show-prompt'], { ...draft, answer: 'Summary.' }, `${draft.prompt}\n`],
    [['improve'], draft, ''],
    [['validate'], { checks }, ''],
    [['recommend'], recommendation, ''],
  ];
  for (const [command, result, stderr] of cases) {
    const output = await run([...command, '--json', 'Summarize these notes.'], { env });
    assert.equal(output.code, 0, output.stderr);
    assert.deepEqual(JSON.parse(output.stdout), { status: 'ok', ...result });
    assert.equal(output.stderr, stderr);
  }
  assert.equal(requests.length, 5);
});

test('bad model responses never launch execution', async (t) => {
  const { requests, env } = await fixture(t, { ...draft, technique: 'unknown' },
    { choice: { finish_reason: 'content_filter' } }, 'invalid JSON');
  for (const message of [/invalid rewrite result/, /declined/, /invalid JSON/]) {
    const result = await run(['do', 'Summarize this.'], { env });
    assert.equal(result.code, 1);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, message);
  }
  assert.equal(requests.length, 3);
});

test('custom endpoints never receive an implicit OpenAI key or follow redirects', async (t) => {
  const target = await fixture(t, draft);
  const { requests, env } = await fixture(t, {
    http: 307, headers: { location: `${target.env.VGX_BASE_URL}chat/completions` },
  });
  const result = await run(['rewrite', 'Improve this.'], { env: { ...env, OPENAI_API_KEY: 'only-for-openai' } });
  assert.equal(result.code, 1);
  assert.match(result.stderr, /HTTP 307/);
  assert.equal(requests[0].headers.authorization, undefined);
  assert.equal(target.requests.length, 0);
});

test('missing credentials, invalid argument combinations, and oversized input are reported', async () => {
  assert.match((await run(['do', 'Write an answer.'])).stderr, /Set OPENAI_API_KEY/);
  assert.match((await run(['do', '--file', 'unused', 'Write an answer.'])).stderr, /argument text or --file/);
  assert.match((await run(['do', '--max-output-tokens', '0', 'Write an answer.'])).stderr, /positive integer/);
  assert.match((await run(['rewrite'], { stdin: 'x'.repeat(120_001) })).stderr, /exceeds 120000/);
});

test('installation is repeatable and protects existing files', async (t) => {
  const cwd = await workspace(t);
  const file = join(cwd, '.agents', 'skills', 'vgx-check', 'SKILL.md');
  await mkdir(join(cwd, '.agents', 'skills', 'vgx-check'), { recursive: true });
  await writeFile(file, 'Existing user skill');

  assert.equal((await run(['install', '--agent', 'codex', '--update'], { cwd })).code, 1);
  assert.equal(await readFile(file, 'utf8'), 'Existing user skill');
  await assert.rejects(readFile(join(cwd, '.agents', 'skills', 'vgx-do', 'SKILL.md')), { code: 'ENOENT' });

  await rm(file);
  const result = await run(['install', '--agent', 'codex', '--json'], { cwd });
  assert.equal(result.code, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).skills.length, 6);
  assert.equal((await run(['install', '--agent', 'codex'], { cwd })).code, 0);

  const original = await readFile(file, 'utf8');
  await writeFile(file, `${original}\nLocal edit\n`);
  assert.equal((await run(['install', '--agent', 'codex'], { cwd })).code, 1);
  assert.equal((await run(['install', '--agent', 'codex', '--update'], { cwd })).code, 0);
  assert.equal(await readFile(file, 'utf8'), original);
});
