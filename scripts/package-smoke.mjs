import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { access, mkdtemp, mkdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const temp = await mkdtemp(join(tmpdir(), 'vega-pack-'));
const npm = (...args) => execFileSync(process.execPath, [process.env.npm_execpath, ...args], { encoding: 'utf8' });
const invoke = (bin, args, cwd) => execFileSync(process.execPath, [bin, ...args], { cwd, encoding: 'utf8' });

try {
  const [packed] = JSON.parse(npm('pack', root, '--ignore-scripts', '--json', '--pack-destination', temp));
  const shipped = new Set(packed.files.map(({ path }) => path));
  for (const file of [
    'LICENSE',
    'README.md',
    'assets/logo_main_dark_full.svg',
    'assets/logo_main_dark_short.png',
    'bin/vgx.mjs',
    'docs/images/vega-hero.webp',
    'docs/install.md',
    'docs/quickstart-cs.md',
    'docs/tutorial/meeting-notes.txt',
    'lib/provider.mjs',
  ]) {
    assert.ok(shipped.has(file), `Missing ${file}`);
  }
  for (const file of shipped) {
    assert.doesNotMatch(file, /^(?:\.github\/|test\/|scripts\/|\.env)/);
  }

  const prefix = join(temp, 'prefix');
  const project = join(temp, 'project');
  await mkdir(project);
  npm('install', '--prefix', prefix, '--offline', '--ignore-scripts', '--no-audit', '--no-fund',
    join(temp, packed.filename));
  const modules = join(prefix, 'node_modules');
  const installed = join(modules, '@codegress', 'vega');
  for (const file of shipped) {
    if (!file.endsWith('.md')) continue;
    const markdown = await readFile(join(installed, file), 'utf8');
    for (const [, target] of markdown.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
      if (/^(?:[a-z][a-z+.-]*:|\/)/i.test(target)) continue;
      const link = posix.join(posix.dirname(file), target);
      assert.ok(shipped.has(link), `Missing link target ${target} in ${file}`);
    }
  }
  const bin = process.platform === 'win32'
    ? join(modules, '@codegress', 'vega', 'bin', 'vgx.mjs')
    : join(modules, '.bin', 'vgx');
  if (process.platform === 'win32') await access(join(modules, '.bin', 'vgx.cmd'));

  assert.equal(invoke(bin, ['--version'], project).trim(), packed.version);
  const help = invoke(bin, ['--help'], project);
  assert.match(help, /vgx <command>/);
  const commands = [...help.matchAll(/^  ([a-z][a-z-]*) {2,}(?=\S)/gm)].map(([, command]) => command);
  assert.deepEqual(commands, ['do', 'rewrite', 'check', 'suggest-technique', 'coach', 'compare', 'install']);
  assert.match(help, /--show-prompt.*\(do\)/);
  for (const [agent, folder] of [['codex', '.agents'], ['claude', '.claude']]) {
    const result = JSON.parse(invoke(bin, ['install', '--agent', agent, '--json'], project));
    assert.deepEqual(result.skills, commands.filter((command) => command !== 'install').map((command) => `vgx-${command}`));
    for (const name of result.skills) {
      const file = await readFile(join(project, folder, 'skills', name, 'SKILL.md'), 'utf8');
      assert.match(file, new RegExp(`^name: ${name}$`, 'm'));
      assert.doesNotMatch(file, /TODO/);
      if (agent === 'claude') assert.match(file, /^disable-model-invocation: true$/m);
      if (agent === 'codex') {
        const metadata = await readFile(join(project, folder, 'skills', name, 'agents', 'openai.yaml'), 'utf8');
        assert.ok(metadata.includes(`$${name} `), `Missing default prompt invocation for ${name}`);
        assert.match(metadata, /allow_implicit_invocation: false/);
      }
    }
  }
  console.log(`Verified ${packed.name}@${packed.version} by installing the tarball and running vgx.`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
