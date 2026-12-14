#!/usr/bin/env node
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { basename } from 'node:path';
import { createInterface } from 'node:readline';
import { parseArgs } from 'node:util';
import { installSkills } from '../lib/install.mjs';
import { createProvider, positiveInteger } from '../lib/provider.mjs';
import { design, execute, executeFast } from '../lib/prompting.mjs';

const commands = new Set(['do', 'rewrite', 'check', 'suggest-technique', 'coach', 'compare', 'install']);
const aliases = { run: 'do', improve: 'rewrite', validate: 'check', recommend: 'suggest-technique' };
const maxInput = 120_000;
const maxCoachQuestions = 5;
const inputOptions = {
  file: { type: 'string' },
  context: { type: 'string', multiple: true },
  json: { type: 'boolean' },
};
const help = `Usage: vgx <command> [options] [request]

Commands
  do                  Rewrite a request and execute the result
  rewrite             Return a reusable prompt or questions
  check               Review a prompt against seven criteria
  suggest-technique   Recommend a technique with an example
  coach               Build a prompt one question at a time
  compare             Compare candidate A with --against <file>
  install             Install skills with --agent codex|claude

Options
  --file <path>               Read the request from a UTF-8 text file
  --context <path>            Attach reference text (repeatable)
  --json                      Emit the result as JSON
  --fast                      Answer in one model request (do)
  --show-prompt               Show the improved prompt on stderr with two requests (do)
  --max-output-tokens <n>     Set the answer token budget (do, default 4096)
  --against <path>            Read candidate B (compare)
  --agent codex|claude        Select the skill host (install)
  --user                      Install in the user's home directory (install)
  --update                    Replace existing Vega skill files (install)
  -h, --help                  Show help
  -v, --version               Show the version

Pass the request as text, via --file, or on stdin. Coach uses stdin for replies.`;

function printable(value, output) {
  // Avoid interpreting model output or a path as a terminal control sequence.
  return output.isTTY ? value.replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f]/gu, '') : value;
}

function stdout(value) {
  process.stdout.write(`${printable(value, process.stdout)}\n`);
}

function stderr(value) {
  process.stderr.write(`${printable(value, process.stderr)}\n`);
}

async function readText(stream, limit = maxInput) {
  let text = '';
  for await (const chunk of stream.setEncoding('utf8')) {
    text += chunk;
    if (text.length > limit) throw new Error(`Input exceeds ${maxInput} characters across the request and inputs.`);
  }
  return text;
}

async function readTextFile(path, limit) {
  const entry = await stat(path);
  if (!entry.isFile()) throw new Error(`Expected a regular UTF-8 text file at ${path}.`);
  return readText(createReadStream(path), limit);
}

async function readInputs(command, positionals, options) {
  if (options.file !== undefined && positionals.length) {
    throw new Error('Pass the request as argument text or --file.');
  }
  let request = positionals.join(' ');
  if (options.file !== undefined) {
    request = await readTextFile(options.file);
  } else if (!positionals.length && !process.stdin.isTTY && command !== 'coach') {
    request = await readText(process.stdin);
  }
  if (!request.trim()) {
    throw new Error(command === 'coach'
      ? 'Give coach an initial request as argument text or through --file.'
      : 'Provide a request as argument text, through --file, or on stdin.');
  }
  if (request.length > maxInput) throw new Error(`Input exceeds ${maxInput} characters.`);

  let remaining = maxInput - request.length;
  const context = [];
  for (const path of options.context ?? []) {
    const text = await readTextFile(path, remaining);
    remaining -= text.length;
    context.push({ name: basename(path), text });
  }
  return { request, context, remaining };
}

function coachQuestionKey(question) {
  return question.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

async function coach(complete, input, remaining) {
  const history = [];
  let draftOnly = false;
  let terminal;
  try {
    while (true) {
      const questionsLeft = draftOnly ? 0 : maxCoachQuestions - history.length;
      const { decision, ...result } = await design(complete, 'coach', { ...input, history, questionsLeft });
      if (result.prompt.trim()) return result;
      if (!questionsLeft) throw new Error('The model did not draft a prompt when asked to finish.');

      const question = result.question.trim();
      const questionKey = coachQuestionKey(question);
      if (history.some((entry) => (decision && entry.decision === decision) ||
        coachQuestionKey(entry.question) === questionKey)) {
        draftOnly = true;
        continue;
      }

      if (!terminal) {
        const readline = createInterface({ input: process.stdin, output: process.stderr, terminal: process.stdin.isTTY });
        terminal = { readline, lines: readline[Symbol.asyncIterator]() };
      }
      stderr(question);
      if (process.stderr.isTTY) process.stderr.write('> ');
      const line = await terminal.lines.next();
      if (line.done) throw new Error('Coach ended before receiving an answer.');
      const answer = line.value.trim();
      remaining -= answer.length;
      if (remaining < 0) throw new Error(`Input exceeds ${maxInput} characters.`);
      history.push({ question, answer, ...(decision && { decision }) });
    }
  } finally {
    terminal?.readline.close();
    if (terminal) process.stdin.pause();
  }
}

function render(command, result) {
  switch (command) {
    case 'do':
      return result.answer;
    case 'rewrite':
      return result.prompt.trim();
    case 'check':
      return result.checks.map(({ criterion, status, reason, fix }) =>
        `[${status}] ${criterion} — ${reason}${fix ? `\n  Fix: ${fix}` : ''}`).join('\n');
    case 'suggest-technique':
      return [result.primary, result.secondary, result.reason, result.example].filter(Boolean).join('\n\n');
    case 'coach':
      return result.prompt.trim();
    case 'compare':
      return [`Verdict: ${result.verdict.toUpperCase()}`, result.reason,
        ...result.differences.map((difference) => `- ${difference}`), `Suggested test: ${result.test}`].join('\n');
  }
}

async function main(args) {
  const [name, ...rest] = args;
  const command = Object.hasOwn(aliases, name) ? aliases[name] : name;
  if (!command || ['-h', '--help', 'help'].includes(command)) return stdout(help);
  if (['-v', '--version'].includes(command)) {
    const manifest = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
    return stdout(manifest.version);
  }
  if (!commands.has(command)) throw new Error(`Unknown command "${command}". Run vgx --help.`);

  const options = command === 'install'
    ? { agent: { type: 'string' }, user: { type: 'boolean' }, update: { type: 'boolean' }, json: { type: 'boolean' } }
    : { ...inputOptions };
  if (command === 'do') {
    options.fast = { type: 'boolean' };
    options['show-prompt'] = { type: 'boolean' };
    options['max-output-tokens'] = { type: 'string', default: '4096' };
  }
  if (command === 'compare') options.against = { type: 'string' };
  const { values, positionals } = parseArgs({
    args: rest, options: { ...options, help: { type: 'boolean', short: 'h' } }, allowPositionals: command !== 'install',
  });
  if (values.help) return stdout(help);
  if (command === 'install') {
    const result = await installSkills({ ...values, cwd: process.cwd() });
    return stdout(values.json ? JSON.stringify(result) : `Installed ${result.skills.length} Vega skills in ${result.root}`);
  }
  if (command === 'compare' && !values.against) throw new Error('Supply the second prompt with --against <file>.');
  const maxTokens = command === 'do' ? positiveInteger(values['max-output-tokens'], '--max-output-tokens') : undefined;
  const { request, context, remaining } = await readInputs(command, positionals, values);
  const input = values.against
    ? { candidateA: request, candidateB: await readTextFile(values.against, remaining), context }
    : { request, context };
  if (input.candidateB !== undefined && !input.candidateB.trim()) throw new Error('Candidate B is empty.');
  const complete = createProvider(process.env);
  const fast = command === 'do' && values.fast && !values['show-prompt'];
  let result;
  if (fast) {
    result = await executeFast(complete, input, maxTokens);
  } else if (command === 'coach') {
    result = await coach(complete, input, remaining);
  } else {
    result = await design(complete, command === 'do' ? 'rewrite' : command, input);
  }

  if (result.questions?.length) {
    if (values.json) stdout(JSON.stringify({ status: 'needs-input', ...result }));
    else for (const question of result.questions) stderr(question);
    process.exitCode = 2;
    return;
  }
  if (command === 'do' && !fast) {
    if (values['show-prompt']) stderr(result.prompt.trim());
    const answer = await execute(complete, {
      originalTask: request,
      prompt: result.prompt.trim(),
      context,
    }, maxTokens);
    result = { ...result, answer };
  }
  if (values.json) return stdout(JSON.stringify({ status: 'ok', ...result }));
  if (result.summary) stderr(result.summary.trim());
  for (const assumption of result.assumptions ?? []) stderr(`Assumption: ${assumption}`);
  stdout(render(command, result));
}

main(process.argv.slice(2)).catch((error) => {
  stderr(`vgx: ${error.message}`);
  process.exitCode = 1;
});
