import { randomUUID } from 'node:crypto';
import { lstat, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';

const modes = ['run', 'improve', 'validate', 'recommend', 'coach', 'compare'];
const marker = 'Managed by Megrez.';
const targets = { codex: '.agents', claude: '.claude' };

async function statIfPresent(path) {
  try {
    return await lstat(path);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return undefined;
  }
}

export async function installSkills({ agent, user, update, cwd }) {
  if (!Object.hasOwn(targets, agent)) throw new Error('Choose an agent with --agent codex or --agent claude.');
  const root = join(user ? homedir() : cwd, targets[agent], 'skills');
  const pending = [];

  for (const mode of modes) {
    const name = `mgx-${mode}`;
    const folder = join(root, name);
    const files = ['SKILL.md', ...(agent === 'codex' ? ['agents/openai.yaml'] : [])];
    for (const file of files) {
      const path = join(folder, file);
      const parent = file === 'SKILL.md' ? folder : join(folder, 'agents');
      for (const dir of new Set([folder, parent])) {
        const entry = await statIfPresent(dir);
        if (entry && !entry.isDirectory()) throw new Error(`Skill installation conflicts with ${dir}.`);
      }
      let content = await readFile(new URL(`../skills/${name}/${file}`, import.meta.url), 'utf8');
      if (agent === 'claude') {
        content = content.replace(/^---\n/, '---\ndisable-model-invocation: true\n');
      }
      const entry = await statIfPresent(path);
      if (entry && !entry.isFile()) throw new Error(`Skill installation conflicts with ${path}.`);
      const existing = entry ? await readFile(path, 'utf8') : undefined;
      if (existing === content) continue;
      const managed = file === 'SKILL.md' ? existing?.includes(`<!-- ${marker} -->`) :
        existing?.startsWith(`# ${marker}\n`);
      if (entry && !(update && managed)) {
        const action = managed ? 'Rerun with --update to replace this Megrez file.' :
          'Move the existing file to another location to keep it.';
        throw new Error(`${path} already exists. ${action}`);
      }
      pending.push({ path, parent, content, replace: Boolean(entry) });
    }
  }

  for (const { path, parent, content, replace } of pending) {
    await mkdir(parent, { recursive: true });
    if (!replace) {
      await writeFile(path, content, { flag: 'wx' });
      continue;
    }
    const temporary = join(parent, `.mgx-${randomUUID()}.tmp`);
    await writeFile(temporary, content, { flag: 'wx' });
    try {
      await rename(temporary, path);
    } finally {
      await rm(temporary, { force: true });
    }
  }
  return { root, skills: modes.map((mode) => `mgx-${mode}`) };
}
