// Find translations that would make orca.dev drop the pack, and optionally fix them for a patch release.
// orca.dev re-checks the published pack against Orca's current English, so a pack can break without changing.
// Usage: node scripts/check-listing.mjs <vi-VN.json> <orca-ref>...   print one Markdown bullet per problem
//        node scripts/check-listing.mjs --fix <orca-ref>...          rewrite the bad strings, bump the patch version
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [target, ...refs] = process.argv.slice(2);
if (!target || !refs.length) throw new Error('Usage: check-listing.mjs <vi-VN.json>|--fix <orca-ref>...');
const fix = target === '--fix';
const file = name => path.join(root, name);
const readJson = name => JSON.parse(fs.readFileSync(name, 'utf8'));
const writeJson = (name, data) => fs.writeFileSync(name, JSON.stringify(data, null, 2) + '\n');
function flatten(node, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(node)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') out[p] = v; else if (v && typeof v === 'object') flatten(v, p, out);
  }
  return out;
}
const catalog = readJson(fix ? file('locales/vi-VN.json') : target);
const pack = flatten(catalog);

// Mirrors the English-dependent rules in Orca's src/shared/plugins/languages/plugin-translation-string-policy.ts.
// shortcut: protected keys are not skipped as Orca does, add that if one ever raises a false alarm.
const problems = {};
for (const ref of refs) {
  const url = `https://api.github.com/repos/stablyai/orca/contents/src/renderer/src/i18n/locales/en.json?ref=${ref}`;
  const headers = { Accept: 'application/vnd.github.raw+json', 'User-Agent': 'orca-language-pack-sync' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const en = flatten(await res.json());
  for (const [key, vi] of Object.entries(pack)) {
    const base = key.replace(/_(?:zero|one|two|few|many|other)$/, '');
    const source = en[key] ?? (base === key ? undefined : en[`${base}_other`] ?? en[base]);
    const limit = source === undefined ? 8192 : Math.min(8192, Math.max(64, source.length * 4));
    const lineBreak = vi.includes('\n') && !source?.includes('\n');
    if (vi.length <= limit && !lineBreak) continue;
    const p = problems[key] ??= { limit: Infinity, refs: [], lineBreak: false };
    p.refs.push(ref);
    p.lineBreak ||= lineBreak;
    // Refs can differ: fix against the strictest English so the result passes on all of them.
    if (limit < p.limit) Object.assign(p, { limit, source });
  }
}
if (!fix) {
  for (const [key, p] of Object.entries(problems)) {
    const why = [pack[key].length > p.limit && `${pack[key].length} characters, limit ${p.limit}`, p.lineBreak && 'line break the English does not have'];
    console.log(`- \`${key}\`: ${why.filter(Boolean).join('; ')} (Orca ${p.refs.join(', ')})`);
  }
  process.exit();
}

// Free models only, best first. The router picks a random free model, so it is the last resort.
const MODELS = ['z-ai/glm-5.3:free', 'google/gemma-4-31b-it:free', 'openrouter/free'];
const terms = name => readJson(file(`scripts/${name}.json`)).terms;
async function translate(model, keys, attempts = 4) {
  const strings = Object.fromEntries(keys.map(k => [k, { english: problems[k].source, previous: pack[k], maxCharacters: problems[k].limit }]));
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(180_000),
    body: JSON.stringify({
      model, temperature: 0.2,
      messages: [{ role: 'system', content: `You translate UI strings of Orca, an app for running coding agents, from English to Vietnamese.
Translate "english". "previous" translates an older, longer English text: reuse its wording, but drop anything "english" no longer says.
- Natural, concise Vietnamese for developers. Address the user as "bạn".
- Keep placeholders, inline code, URLs, HTML tags, product names and commands exactly as they are. No line breaks unless the English has them.
- Stay within maxCharacters. Add a trailing period only if the English has one.
- Keep these terms in English: ${terms('keep-english').map(t => t.term ?? t).join(', ')}.
- Never use these phrases (use the replacement): ${Object.entries(terms('forbidden-terms')).map(([bad, use]) => `${bad} (${use})`).join('; ')}.
Reply with only a JSON object that maps each key to its translation.` }, { role: 'user', content: JSON.stringify(strings) }],
    }),
  });
  const body = await res.json();
  // Free models are often rate-limited upstream for a few seconds.
  if ((res.status === 429 || body.error?.code === 429) && attempts > 1) {
    await new Promise(done => setTimeout(done, 15_000));
    return translate(model, keys, attempts - 1);
  }
  if (!res.ok || body.error) throw new Error(`${res.status} ${JSON.stringify(body.error ?? body).slice(0, 300)}`);
  const text = body.choices?.[0]?.message?.content;
  if (!text) throw new Error(`empty answer from ${body.model}`);
  return { model: body.model, answers: JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)) };
}
function set(key, value) {
  const parts = key.split('.');
  parts.slice(0, -1).reduce((node, k) => node[k], catalog)[parts.at(-1)] = value;
}
// Keys the repo's validator rejects; the installed Orca app's rules may be older, so leave them out.
function rejected() {
  writeJson(file('locales/vi-VN.json'), catalog);
  const run = spawnSync(process.execPath, [file('scripts/validate.mjs')], { encoding: 'utf8', env: { ...process.env, ORCA_RESOURCES: '/nonexistent' } });
  if (run.status === 0) return [];
  const keys = Object.keys(problems).filter(k => run.stderr.split('\n').some(line => line.endsWith(`: ${k}`)));
  if (!keys.length) throw new Error(`validate failed:\n${run.stderr}`);
  return keys;
}

const keys = Object.keys(problems);
if (!keys.length) throw new Error('Nothing to fix');
// The reference holds the English each translation is based on, so validate checks against the new text.
const reference = readJson(file('reference/orca.json'));
for (const k of keys) if (problems[k].source !== undefined) reference.entries[k].text = problems[k].source;
writeJson(file('reference/orca.json'), reference);

const how = {};
let pending = [];
for (const k of keys) {
  // Orca deleted the key: only the line break can be wrong, no new English to translate.
  if (problems[k].source === undefined) { set(k, pack[k].replace(/\s*\n\s*/g, ' ')); how[k] = 'line breaks removed'; }
  else { set(k, problems[k].source); pending.push(k); }
}
for (const model of process.env.OPENROUTER_API_KEY ? MODELS : []) {
  const retry = [];
  for (let i = 0; i < pending.length; i += 40) {
    const batch = pending.slice(i, i + 40);
    try {
      const { model: used, answers } = await translate(model, batch);
      for (const k of batch) if (typeof answers[k] === 'string') { set(k, answers[k].trim()); how[k] = `translated by ${used}`; }
      const bad = new Set(rejected());
      for (const k of batch) if (!how[k] || bad.has(k)) { set(k, problems[k].source); delete how[k]; retry.push(k); }
    } catch (error) {
      console.error(`${model}: ${error.message}`);
      for (const k of batch) { set(k, problems[k].source); delete how[k]; }
      retry.push(...batch);
    }
  }
  pending = retry;
  if (!pending.length) break;
}
if (rejected().length) throw new Error(`Still rejected: ${rejected().join(', ')}`);

const manifest = readJson(file('orca-plugin.json'));
manifest.version = manifest.version.replace(/\d+$/, n => Number(n) + 1);
writeJson(file('orca-plugin.json'), manifest);
const log = fs.readFileSync(file('CHANGELOG.md'), 'utf8');
const entry = `## ${manifest.version} — ${new Date().toISOString().slice(0, 10)}

- Automatic fix: update ${keys.length} ${keys.length === 1 ? 'translation' : 'translations'} that broke orca.dev's rules after Orca changed the English.
${pending.length ? `- Show ${pending.length} of them in English until they are translated.\n` : ''}
`;
fs.writeFileSync(file('CHANGELOG.md'), log.replace(/^## /m, () => `${entry}## `));

const done = flatten(catalog);
const quote = s => '`` ' + s.replace(/\s+/g, ' ') + ' ``';
for (const k of keys) console.log(`- \`${k}\` (${how[k] ?? '**left in English, needs a translation**'})
  - English: ${problems[k].source === undefined ? '(deleted by Orca)' : quote(problems[k].source)}
  - Before: ${quote(pack[k])}
  - After: ${quote(done[k])}`);
