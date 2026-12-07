import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const manifest = read('orca-plugin.json');
const reference = read('reference/orca.json');
const catalog = read('locales/vi-VN.json');
const keepEnglish = read('scripts/keep-english.json').terms;
const forbiddenTerms = Object.entries(read('scripts/forbidden-terms.json').terms);
const word = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const keepPatterns = keepEnglish.map(t => typeof t === 'string' ? { term: t } : t)
  .map(({ term, except = [] }) => [term, new RegExp(`(?<![\\p{L}\\d-])${word(term)}`, 'iu'), except.map(e => new RegExp(e))]);
const forbiddenPatterns = forbiddenTerms.map(([t, use]) => [t, use, new RegExp(`(?<!\\p{L})${word(t)}(?!\\p{L})`, 'iu')]);
const errors = [];
function flatten(node, prefix = '', result = {}) {
  for (const [key, value] of Object.entries(node)) {
    const full = prefix ? `${prefix}.${key}` : key;
    if (!key || key.length > 128 || key.includes('.') || ['__proto__', 'prototype', 'constructor'].includes(key)) errors.push(`Invalid key: ${full}`);
    if (typeof value === 'string') result[full] = value;
    else if (value && typeof value === 'object' && !Array.isArray(value)) flatten(value, full, result);
    else errors.push(`Invalid value: ${full}`);
  }
  return result;
}
const translated = flatten(catalog);
const tokens = text => [...text.matchAll(/\{\{[^{}]+\}\}|\$\{[^{}]+\}|(?<!\{)\{[A-Za-z_][\w.:-]*\}(?!\})|%[sdif]/g)].map(m => m[0]).sort().join('|');
const forbidden = /[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u2028\u2029\ufeff]|\p{Bidi_Control}/u;
for (const [key, source] of Object.entries(reference.entries)) {
  const value = translated[key];
  if (typeof value !== 'string' || (!value.trim() && source.text.trim())) { errors.push(`Missing: ${key}`); continue; }
  if (tokens(source.text) !== tokens(value)) errors.push(`Placeholder mismatch: ${key}`);
  for (const [term, re, except] of keepPatterns) if (re.test(source.text) && !except.some(e => e.test(source.text)) && !re.test(value)) errors.push(`Keep "${term}" in English: ${key}`);
  for (const [term, use, re] of forbiddenPatterns) if (re.test(value)) errors.push(`Forbidden "${term}" (use "${use}"): ${key}`);
  const inlineCode = s => [...s.matchAll(/`([^`]+)`/g)].map(m => m[1]).sort().join('|');
  if (inlineCode(source.text) !== inlineCode(value)) errors.push(`Inline code changed: ${key}`);
  for (const [label, pattern] of Object.entries({
    URL: /https?:\/\/[A-Za-z0-9][^\s<>"`\])]+/g,
    tag: /<\/?[A-Za-z][A-Za-z0-9_-]*>/g,
  })) {
    const literals = s => [...s.matchAll(pattern)].map(m => m[0].replace(/[.,;:]$/, '')).sort().join('|');
    if (literals(source.text) !== literals(value)) errors.push(`${label} changed: ${key}`);
  }
  if (forbidden.test(value)) errors.push(`Forbidden control character: ${key}`);
  if (/\[\[\[|ZXQ\d+QXZ|ORCA_\d+/.test(value)) errors.push(`Translation marker: ${key}`);
  if (value.includes('\n') && !source.text.includes('\n')) errors.push(`Added line break: ${key}`);
  if (value.length > Math.min(8192, Math.max(64, source.text.length * 4))) errors.push(`Overlong translation: ${key}`);
  if (/[\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(value) && !/[\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(source.text)) errors.push(`Unexpected foreign script: ${key}`);
}
for (const key of Object.keys(translated)) if (!reference.entries[key]) errors.push(`Unrecognized key: ${key}`);
if (manifest.id !== 'vietnamese' || manifest.execution !== 'data') errors.push('Unexpected plugin identity or execution mode');
if (manifest.publisher !== undefined) errors.push('Remove deprecated publisher field');
if (manifest.engines?.orca !== `>=${reference.version}`) errors.push('Engine requirement must match catalog baseline');
if (manifest.contributes?.languagePacks?.[0]?.path !== 'locales/vi-VN.json') errors.push('Invalid language pack path');

// Optionally use the installed Orca policy without requiring Orca on CI or other platforms.
const resources = process.env.ORCA_RESOURCES ?? (process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Programs/orca/resources'));
const artifactFile = resources && path.join(resources, 'app.asar.unpacked/out/shared/plugins/artifacts/plugin-language-pack-artifact.js');
let installedPolicy = 'not available';
if (artifactFile && fs.existsSync(artifactFile)) {
  const require = createRequire(import.meta.url);
  const artifact = require(artifactFile);
  for (const key of Object.keys(translated)) if (artifact.isProtectedPluginTranslationPath(key)) errors.push(`Protected string: ${key}`);
  const parsed = artifact.parsePluginLanguagePackArtifact(JSON.stringify(catalog), 'strict', key => reference.entries[key]?.text);
  if (!parsed.ok) errors.push(parsed.error);
  installedPolicy = parsed.ok ? 'passed' : 'failed';
}
console.log(JSON.stringify({ version: manifest.version, orcaBaseline: reference.version, referenceKeys: Object.keys(reference.entries).length, translatedKeys: Object.keys(translated).length, installedPolicy, errors: errors.length }, null, 2));
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
