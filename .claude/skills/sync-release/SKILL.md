---
name: sync-release
description: Use when Orca has a new release, a "Orca X.Y.Z: translations need an update" issue is open, or the user asks to sync, update translations, or release a new version of the vi-VN language pack.
---

# Sync with Orca, translate, release

End-to-end: pull Orca's latest English catalog, translate what changed, ship a new tag.
Rules for translation style, commits and publishing live in `AGENTS.md`; follow them.

## 0. Preflight

```sh
nvm use
git status --porcelain          # uncommitted work? ask the user before going on
gh issue list --state open      # note any "translations need an update" issue
```

## 1. Sync

```sh
make sync      # or: make sync REF=<tag>
make todo      # counts of missing / changed / suggested
```

`make sync` rewrites `reference/orca.json`, drops translations of deleted keys, bumps `engines.orca`, writes `reference/todo.json` (`{missing, changed, suggested}`).

If `missing` and `changed` are both 0 and `git diff` shows only `engines.orca` or nothing: tell the user there is nothing to translate and ask whether to release anyway.

## 2. Translate

Never hand-edit the 20k-key `locales/vi-VN.json`. Write flat keys to a scratch file, then merge:

- `todo.missing[key]` → new translation. If `todo.suggested[key]` exists, reuse it after checking it fits.
- `todo.changed[key]` → compare `old` vs `new`, adjust `vi`.
- Before wording a key, grep `locales/vi-VN.json` for similar keys and match their terms.

Merge script (flat `{ "a.b.c": "..." }` → nested):

```sh
node -e '
const fs=require("fs"),p="locales/vi-VN.json",loc=JSON.parse(fs.readFileSync(p));
const add=JSON.parse(fs.readFileSync(process.argv[1]));
for(const[k,v]of Object.entries(add)){const ks=k.split(".");let o=loc;
  for(const s of ks.slice(0,-1))o=(o[s]??={});o[ks.at(-1)]=v;}
fs.writeFileSync(p,JSON.stringify(loc,null,2)+"\n");' /path/to/new.json
```

Large batch (hundreds of keys): split `todo.missing` (sorted) into ~200-key chunk files in the scratchpad and dispatch one subagent per chunk in parallel. Each writes `outN.json`, and none of them touches the repo. Give each one the translation rules from `AGENTS.md`. Then merge all outputs and grep them for forbidden phrasing (`Việc `, `một cái`, terms in `forbidden-terms.json`).

## 3. Validate

```sh
make validate   # loop until 0 errors; "Missing:" = still untranslated
make check      # also runs orca plugin validate
```

`validate.mjs` also applies the protection policy of the **locally installed** Orca app. If that app is older than the baseline (`defaults read /Applications/Orca.app/Contents/Info.plist CFBundleShortVersionString`), `Protected string:` errors can be stale: compare against `src/shared/plugins/languages/protected-copy-keys.json` at the baseline tag. If the key is no longer protected there, skip the local policy with `ORCA_RESOURCES=/nonexistent make validate` (also needed for `make release`) and tell the user afterwards that updating Orca fixes it.

Lines like `Untranslated (identical to English)` are warnings. Templates, CSS and shell commands can stay identical; real UI text needs translating.

Fix the translation, not the validator. Recurring bad term → add to `scripts/forbidden-terms.json`; term that must stay English → `scripts/keep-english.json`.

## 4. Commit the work

Separate commits, English Conventional Commits (see `AGENTS.md`):

- `chore(reference): sync inventory with Orca X.Y.Z` — `reference/orca.json`, `orca-plugin.json` engines
- `feat(locale): translate new strings for Orca X.Y.Z` — `locales/vi-VN.json`
- `fix(locale): ...` / `feat(terms): ...` if applicable

Never commit `reference/todo.json`, `dist/`, `*.zip`.

## 5. Release

1. Bump `version` in `orca-plugin.json`: **minor** for a new Orca baseline or big batch, **patch** for fixes only.
2. Add at top of `CHANGELOG.md`: `## x.y.z — YYYY-MM-DD` (today's date) with short English bullets: new baseline, count of new / updated translations, main feature areas, term changes. Match the style of previous entries.
3. Commit: `chore(release): bump version to x.y.z`.
4. Release right away, without asking the user again: `make release` (runs check, refuses dirty tree or existing tag, pushes `main` and tag `vx.y.z`).
5. Confirm CI: `gh run list --workflow release.yml --limit 1`, then `gh release view vx.y.z`.
6. Close the sync issue: `gh issue close <n> --comment "Released vx.y.z"`.
7. Tell the user orca.dev picks up the tag within ~1h: https://orca.dev/plugins/longnm2704/orca-language-pack-vi

## Common mistakes

| Mistake | Fix |
| --- | --- |
| Re-pointing an existing tag | Never; bump the version |
| Translating placeholders, inline code, URLs, product names | Keep identical; validator will flag |
| Adding a line break or trailing period the English lacks | Mirror the English |
| `make release` with uncommitted changes | Commit first; it refuses a dirty tree |
| Forgetting `README.md` + `README.vi.md` together | Change both or neither |
