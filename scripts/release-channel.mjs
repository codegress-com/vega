import { readFileSync } from 'node:fs';

const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const version = /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-(alfa)(?:\.(?:0|[1-9]\d*))?)?$/.exec(manifest.version);

if (!version) throw new Error('Use a stable version or a version ending in -alfa or -alfa.<n>.');
const tag = version[1] ?? 'latest';
if (manifest.publishConfig?.tag !== tag) {
  throw new Error(`Version ${manifest.version} requires publishConfig.tag to be "${tag}".`);
}
console.log(tag);
