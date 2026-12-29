# AGENTS.md

How to work on this repo: Vietnamese language pack (`vi-VN`) for [Orca](https://github.com/stablyai/orca). The plugin is data only, with no runtime code. Most work means syncing with Orca and translating strings.

## Layout

| Path | Role | Edit? |
| --- | --- | --- |
| `locales/vi-VN.json` | The translations. Nested JSON; a key like `a.b.c` is `{"a":{"b":{"c":"..."}}}` | Yes |
| `reference/orca.json` | Orca's English strings, with protected keys removed. Every key here needs a translation | Only via `make sync` |
| `reference/todo.json` | Keys still to translate (`missing`), keys whose English changed (`changed`), and suggested translations (`suggested`) when Orca renamed a key. Gitignored | Only via `make sync` |
| `orca-plugin.json` | Manifest: `version` and `engines.orca` | `version` by hand; `engines.orca` via `make sync` |
| `scripts/keep-english.json` | Terms that must stay in English | Add terms when needed |
| `scripts/forbidden-terms.json` | Bad translations, mapped to the term to use instead | Add terms when needed |
| `scripts/validate.mjs`, `scripts/sync-reference.mjs`, `scripts/check-listing.mjs` | Tooling | Rarely |
| `CHANGELOG.md` | Release notes | Every release |
| `README.md`, `README.vi.md` | English and Vietnamese READMEs with the same structure | Change both together |

## Commands

Requirements: Node.js 26.3.0 (pinned in `.nvmrc`; run `nvm use`), `make`, `zip`, and the `orca` CLI for `orca-validate` and `package`.

```sh
make validate        # must pass before any commit
make check           # validate + orca plugin validate
make sync [REF=<tag>] # pull the latest English catalog from the latest release tag (default)
make todo            # count missing/changed keys
make package         # check, then build dist/orca-language-pack-vi-<version>.zip
```

## Workflow: update to a new Orca version

1. Run `make sync`. It rewrites `reference/orca.json`, removes translations for keys Orca deleted, sets `engines.orca` to Orca's latest release, and writes `reference/todo.json`.
2. Translate every key in `todo.missing` into `locales/vi-VN.json`, using the same key paths. For every entry in `todo.suggested`, the known translation of the removed key can be reused after checking it.
3. For every entry in `todo.changed`, compare `old` with `new` and update `vi` to match.
4. Run `make validate` and fix every error. A `Missing:` error means a key is still untranslated.
5. Release (see below).

`locales/vi-VN.json` holds more than 20k keys. Don't rewrite it by hand: write the new translations to a temporary JSON file of flat keys, then merge it in with a short Node script that sets each nested key. Keep 2-space indent and a trailing newline.

A workflow that runs three times a day (`.github/workflows/check-orca.yml`) syncs against Orca's latest release and opens a GitHub issue titled `Orca X.Y.Z: translations need an update` when `missing` or `changed` is not empty. It never commits these translations. Check open issues first when picking up work; close the issue once the release is published.

The same workflow runs `scripts/check-listing.mjs` on the newest tag, against Orca's latest release and `main`. When Orca changes the English, a published translation can break an orca.dev rule (too long, or an extra line break), and one bad string removes the pack from the listing. The workflow then runs the script with `--fix`: it retranslates only those strings with free OpenRouter models (`OPENROUTER_API_KEY` secret), falls back to English when no answer passes `validate.mjs`, updates their English in `reference/orca.json`, and publishes a patch release.

- `Review the automatic fix in vX.Y.Z`: a patch was published. Read the strings, translate any left in English, then close the issue.
- `Urgent: orca.dev will drop the published pack`: the fix failed or `main` has unreleased changes. Fix the listed strings and publish a patch release right away; the workflow closes the issue on its next run.

## Translation rules

The validator enforces these, so `make validate` fails if one is broken:

- **Placeholders stay identical**: `{{name}}`, `{name}`, `${x}`, `%s`/`%d`. Same set, any order.
- **Inline code, URLs and HTML tags stay identical**: the content of `` `...` ``, `https://...`, `<b>`.
- **Line breaks**: only where the English has them.
- **Length**: at most `max(64, 4 × English length)`.
- **No control characters, no CJK script, no leftover machine-translation markers.**
- **Terms listed in `scripts/keep-english.json`** (agent, worktree, commit, pull request, …) stay in English whenever the source uses them.
- **No phrase from `scripts/forbidden-terms.json`** (for example "tác nhân" or "chi nhánh"). Use the replacement given there.
- **No extra keys**: a key that is not in `reference/orca.json` is an error.

Style:

- Natural, concise Vietnamese written for developers. Address the user as "bạn".
- Leave product names, commands, file paths, CLI flags, model names and keyboard shortcuts unchanged.
- Match the style of existing translations for similar keys before adding new wording. Search `locales/vi-VN.json` for related keys.
- Keep UI labels (buttons, menu items) short and give them no trailing period, as in English.
- When you fix a mistranslation that keeps coming back, add it to `forbidden-terms.json`. When a term must stay English, add it to `keep-english.json`.

## Release

1. Run `make validate`; it must report 0 errors.
2. Bump `version` in `orca-plugin.json` using semver: patch for fixes, minor for a new Orca baseline or a large batch of translations.
3. Add a dated entry at the top of `CHANGELOG.md` (`## x.y.z — YYYY-MM-DD`) with short English bullets.
4. Commit these changes (`chore(release): bump version to x.y.z`).
5. Run `make release`. It runs `make check`, refuses a dirty tree or an existing tag, pushes `main`, then creates and pushes the tag `vX.Y.Z`.
6. The tag triggers `.github/workflows/release.yml`. It checks that the tag matches `orca-plugin.json`, runs `make validate zip` and creates a GitHub release with the ZIP.
7. orca.dev indexes the new tag on its own, usually within an hour. Check `https://orca.dev/plugins/longnm2704/orca-language-pack-vi`. Installed copies update automatically about 12 hours after the listing changes.

Publishing rules from <https://orca.dev/plugins/add>:

- The repo stays public and keeps the GitHub topic `orca-plugin`. Run `make topic` once to add it.
- orca.dev lists the newest `vX.Y.Z` tag. A push without a new tag changes nothing, and a tag is never re-pointed: bump the version instead.
- `orca-plugin.json` uses manifest format 2 and `license`. Leave out `publisher`: it is deprecated for `engines.orca >= 1.4.246`, and `validate.mjs` rejects it.
- Never add binaries: no executables, archives, symlinks or TTF/OTF fonts. Images and WOFF/WOFF2 are fine.
- `cover` must be 16:10 and at least 800×500. Up to 6 `screenshots`, each at least 1280×800.

## Git

- Default branch: `main`. The repo uses SHA-1 because GitHub rejects SHA-256 repos.
- Commit messages follow the rules in the next section.
- Never commit `dist/`, `*.zip` or `reference/todo.json`.
- Don't edit `reference/orca.json` by hand; regenerate it with `make sync`.

## Commit messages (Conventional Commits)

Every commit follows [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/).

### Language

The **entire** commit message (type, scope, description, body, footer) **must be in English**. Write clear, natural and grammatical English, with no other language anywhere, the body included.

### Format

```
<type>[optional (<scope>)][!]: <description>

[optional body]

[optional footer(s)]
```

- **type**: the kind of change (see the table below).
- **scope** (optional): the area affected: `locale` (`locales/vi-VN.json`), `reference`, `scripts`, `terms` (`keep-english.json` / `forbidden-terms.json`), `manifest`, `assets`, `release`, `docs`, `deps`.
- **description**: a short summary of the change.
- **body** (optional): what changed and why. Separate it from the header with one blank line and wrap lines at 72 characters.
- **footer** (optional): `BREAKING CHANGE: ...`, `Refs: #123`, `Co-authored-by: ...`.

### Allowed types

| Type       | Purpose                                                        |
|------------|----------------------------------------------------------------|
| `feat`     | New feature, such as new translations or a new Orca baseline   |
| `fix`      | Bug fix, such as a wrong or broken translation                 |
| `docs`     | Documentation only                                             |
| `style`    | Formatting or whitespace, no change in behavior                |
| `refactor` | Code change that neither fixes a bug nor adds a feature        |
| `perf`     | Performance improvement                                        |
| `test`     | Add or update tests or validation checks                       |
| `build`    | Build system or dependencies (`Makefile`, packaging)           |
| `ci`       | CI configuration and scripts                                   |
| `chore`    | Maintenance that touches neither source nor tests              |
| `revert`   | Revert a previous commit                                       |

### Description rules

- English, **imperative present tense**: `add`, `fix`, `update`. Not `added`, `adds` or `fixing`.
- Start with a **lowercase** letter.
- **No trailing period** (`.`).
- The header line (type + scope + description) is **at most 72 characters**.

### Breaking changes

Mark them with `!` after the type/scope, with a `BREAKING CHANGE:` footer, or both:

```
feat(manifest)!: require Orca 1.5.0 or later

BREAKING CHANGE: the language pack no longer loads on Orca 1.4.x.
```

### Examples

**Correct**

```
feat(locale): translate queue batch strings for Orca 1.4.294
fix(locale): shorten the active-agent branch warning
chore(reference): sync inventory with Orca 1.4.294
feat(terms): forbid "chi nhánh" as a translation of branch
build: add Makefile with validate and package targets
docs: add agent workflow guide
chore(release): bump version to 1.1.1
```

**Incorrect**

| Message                                     | Problem                                          |
|---------------------------------------------|--------------------------------------------------|
| `feat: thêm bản dịch mới`                   | Not in English                                   |
| `fix(locale): fixed typo in settings`       | Wrong tense (past); use `fix`                    |
| `Docs: Update README.`                      | Capitalized type and description, ends with `.`  |
| `update stuff`                              | Missing type; vague description                  |
| `feat(locale): adds translations for queue batch, sidebar notices and browser panes` | Wrong tense (`adds`); header longer than 72 characters |

### Instructions for AI agents

Any AI agent that writes a commit message for this repository **must** follow every rule in this section exactly and **write only in English**, whatever language the user speaks or the diff contains. If the user asks for something that breaks these rules (for example, a commit message in another language), still write the message in English and point to the rule it would break.
