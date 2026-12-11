// Sync reference/orca.json with Orca's English catalog, prune obsolete keys and list work to translate.
// Usage: node scripts/sync-reference.mjs [git-ref]   (default: latest release tag)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const raw = file => `https://raw.githubusercontent.com/stablyai/orca/${gitRef}/${file}`;
async function get(url, json = true) {
  const headers = { 'User-Agent': 'orca-language-pack-sync' };
  // Anonymous API calls from shared CI IPs get rate-limited; raw files need no token.
  if (process.env.GITHUB_TOKEN && url.startsWith('https://api.github.com/')) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return json ? res.json() : res.text();
}
const file = name => path.join(root, name);
const readJson = name => JSON.parse(fs.readFileSync(file(name), 'utf8'));
const writeJson = (name, data) => fs.writeFileSync(file(name), JSON.stringify(data, null, 2) + '\n');
function flatten(node, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(node)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') out[p] = v; else if (v && typeof v === 'object') flatten(v, p, out);
  }
  return out;
}

// Default to the latest release tag so the reference matches what users run.
const release = await get('https://api.github.com/repos/stablyai/orca/releases/latest');
const gitRef = process.argv[2] ?? release.tag_name;
const [en, protectedCopy, chromeSrc] = await Promise.all([
  get(raw('src/renderer/src/i18n/locales/en.json')),
  get(raw('src/shared/plugins/languages/protected-copy-keys.json')),
  get(raw('src/shared/plugins/languages/plugin-translatable-chrome.ts'), false),
]);

// Mirrors isProtectedPluginTranslationPath in src/shared/plugins/artifacts/plugin-language-pack-artifact.ts.
const protectedKeys = new Set(protectedCopy.keys);
const chrome = new Set([...chromeSrc.matchAll(/'(auto\.components\.settings\.[^']+)'/g)].map(m => m[1]));
function isProtected(key) {
  if (protectedCopy.prefixes.some(p => key.startsWith(p))) return true;
  for (let c = key; c; c = c.includes('.') ? c.slice(0, c.lastIndexOf('.')) : '')
    if (protectedKeys.has(c) || protectedKeys.has(c.replace(/_(?:zero|one|two|few|many|other)$/, ''))) return true;
  const root = 'auto.components.settings.';
  return key.startsWith(root) && !chrome.has(key) && /^plugin/i.test(key.slice(root.length));
}

const version = release.tag_name.replace(/^v/, '');
const oldRef = fs.existsSync(file('reference/orca.json')) ? readJson('reference/orca.json').entries : {};
const entries = {};
for (const [key, text] of Object.entries(flatten(en))) if (text && !isProtected(key)) entries[key] = { text };
writeJson('reference/orca.json', { version, source: `stablyai/orca@${gitRef} src/renderer/src/i18n/locales/en.json`, entries });

// Drop translations whose key no longer exists, then empty parent objects.
const catalog = readJson('locales/vi-VN.json');
const translated = flatten(catalog);
function prune(node, prefix = '') {
  for (const [k, v] of Object.entries(node)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') { if (!entries[p]) delete node[k]; }
    else if (v && typeof v === 'object') { prune(v, p); if (!Object.keys(v).length) delete node[k]; }
  }
}
prune(catalog);
writeJson('locales/vi-VN.json', catalog);

const manifest = readJson('orca-plugin.json');
manifest.engines = { ...manifest.engines, orca: `>=${version}` };
writeJson('orca-plugin.json', manifest);

// Work list: keys with no translation, and keys whose English text changed since the last sync.
// `suggested` maps a missing key to a known translation when another key (renamed by Orca) has the same English text.
const missing = {}, changed = {}, suggested = {};
for (const [k, { text }] of Object.entries(entries)) {
  if (!translated[k]) missing[k] = text;
  else if (oldRef[k] && oldRef[k].text !== text) changed[k] = { old: oldRef[k].text, new: text, vi: translated[k] };
}
const removedViByText = {};
for (const [k, vi] of Object.entries(translated)) {
  if (!(k in entries) && oldRef[k]) removedViByText[oldRef[k].text] = vi;
}
for (const [k, { text }] of Object.entries(missing)) {
  if (removedViByText[text] && !(k in suggested)) suggested[k] = removedViByText[text];
}
writeJson('reference/todo.json', { missing, changed, suggested });
console.log(JSON.stringify({
  ref: gitRef, latestRelease: version, referenceKeys: Object.keys(entries).length,
  removedKeys: Object.keys(translated).filter(k => !entries[k]).length,
  missing: Object.keys(missing).length, changed: Object.keys(changed).length, suggested: Object.keys(suggested).length, todo: 'reference/todo.json',
}, null, 2));
