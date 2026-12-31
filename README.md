![Orca chuẩn giọng Việt: work in Vietnamese, keep code terms in English.](assets/cover.png)

**English** | [Tiếng Việt](README.vi.md)

# Vietnamese for Orca

A community language pack that translates [Orca](https://github.com/stablyai/orca) into Vietnamese: chat, settings, Git, SSH and everyday development workflows.

- Requires Orca **1.4.328** or later.
- Content only: no executable code, no permissions requested.
- Technical names, commands, URLs and template variables stay in English.
- Independent community project, not an official Orca translation.
- ✨ **Auto-synced daily** — a scheduled workflow checks Orca's latest release three times a day and opens an issue when new strings appear, so translations stay current with minimal lag.

> ⭐ If you find this plugin useful and it saves you time, please consider giving the repository a ⭐ on GitHub! Your support motivates me to keep maintaining and improving the plugin.

## Install

1. In Orca, open **Settings → Plugins → Add plugin → From a Git URL**.
2. Enter `https://github.com/longnm2704/orca-language-pack-vi`.
3. Enable the plugin, then choose **Tiếng Việt** under **Settings → Appearance → Language**.

To update, use **Settings → Plugins**, then pick **Tiếng Việt** again if needed. If you installed from a local folder, update that folder yourself.

### Manual install from a release

Download the ZIP from [Releases](https://github.com/longnm2704/orca-language-pack-vi/releases), extract it into your Orca plugin directory and refresh plugins.

## Coverage

Translations are checked against `reference/orca.json`, a snapshot of Orca's English catalog with protected keys removed. The snapshot is refreshed from the latest Orca release tag by `make sync` (default). Some text can still appear in English:

- security dialogs, which Orca does not allow plugins to translate;
- content from other extensions;
- strings added in Orca versions newer than the reference snapshot.

## Development

Requirements: Node.js 26.3.0 (pinned in `.nvmrc`; run `nvm use`), `make`, `zip`, and the `orca` CLI for packaging.

```sh
make help       # list commands
make validate   # check translations
make check      # validate + Orca's plugin validator
make sync       # update reference from the latest release tag (REF=<tag> for another tag)
make todo       # count untranslated and changed keys
make package    # validate, then build dist/orca-language-pack-vi-<version>.zip
make topic      # one-time: add the orca-plugin GitHub topic
make release    # validate, tag vX.Y.Z and push (see Releasing)
make clean      # remove dist/
```

### Project layout

| Path | Purpose |
| --- | --- |
| `orca-plugin.json` | Plugin manifest (version, minimum Orca version) |
| `locales/vi-VN.json` | Vietnamese translations |
| `reference/orca.json` | English reference inventory |
| `reference/todo.json` | Keys to translate (`missing`) or review (`changed`) after a sync |
| `scripts/keep-english.json` | Terms that must stay in English |
| `scripts/forbidden-terms.json` | Phrases that must not appear in translations |

### What `make validate` checks

Key coverage, interpolation and template variables, inline code, URLs, markup tags, invalid keys, control characters, line breaks, length limits and terminology. If Orca is installed in the standard Windows location it also checks the protected-string policy; set `ORCA_RESOURCES` to point at another installation.

### Updating to a new Orca version

1. `make sync` refreshes `reference/orca.json`, drops translations for removed keys, bumps `engines.orca` and writes `reference/todo.json`. `todo.suggested` maps a missing key to a known translation when Orca renamed a key.
2. Translate the keys listed in `reference/todo.json` into `locales/vi-VN.json`.
3. `make validate` must report 0 errors, then follow [Releasing](#releasing).

You do not need to watch Orca's releases: the [Check Orca release](.github/workflows/check-orca.yml) workflow runs three times a day, syncs against the latest release tag and opens (or updates) a GitHub issue when strings are untranslated or changed. It never commits translations for a new Orca version. The one thing it fixes on its own is a published string that breaks an orca.dev rule and would remove the pack from the listing: it retranslates that string with a free OpenRouter model (or falls back to English), publishes a patch release and opens an issue to review the change. Run it on demand from the *Actions* tab or with `gh workflow run check-orca.yml`.

## Releasing

A release is a `vX.Y.Z` git tag. Pushing the tag starts [`.github/workflows/release.yml`](.github/workflows/release.yml), which builds the ZIP and creates the GitHub release; [orca.dev](https://orca.dev/plugins/add) then lists the newest tag by itself. There is no form and no review queue.

### One-time setup

- The repository must be public, with an MIT `LICENSE` and `orca-plugin.json` at the root. Do not add a `publisher` field; `make validate` rejects it.
- Add the GitHub topic so orca.dev finds the repository:

  ```sh
  make topic   # same as: gh repo edit --add-topic orca-plugin
  ```

  `gh` must be signed in to the account that owns the repository. Check with `gh auth status`; switch with `gh auth switch`.

### Every release

1. Make sure `main` is up to date and `make check` passes. It runs `make validate` and `orca plugin validate . --json`.
2. Choose the version ([semver](https://semver.org)): patch for translation fixes, minor for a new Orca baseline or a large batch of new translations.
3. Set `version` in `orca-plugin.json` and add a dated entry at the top of [CHANGELOG.md](CHANGELOG.md):

   ```md
   ## 1.1.2 — 2026-12-08

   - Short English bullet describing the change.
   ```

4. Commit everything:

   ```sh
   git add -A
   git commit -m "chore(release): bump version to 1.1.2"
   ```

5. Release:

   ```sh
   make release
   ```

   It runs `make check`, stops if the working tree is dirty or the tag `vX.Y.Z` already exists, pushes `main`, then creates the annotated tag and pushes it. The version comes from `orca-plugin.json`.

6. Wait for the **Release** workflow in the repository's *Actions* tab. It checks that the tag equals `v<version>` from `orca-plugin.json`, runs `make validate zip` and publishes `orca-language-pack-vi-<version>.zip` on the GitHub release. Or watch it from the terminal:

   ```sh
   gh run watch
   gh release view vX.Y.Z
   ```

7. Check the listing at <https://orca.dev/plugins/longnm2704/orca-language-pack-vi>. It usually updates within an hour and names the problem if the plugin is not listed.

### Creating the tag by hand

`make release` is the same as:

```sh
make check
git push origin main
git tag -a v1.1.2 -m v1.1.2
git push origin v1.1.2
```

The tag must match `version` in `orca-plugin.json`, otherwise the workflow fails.

### Fixing a failed release

- **Never move or reuse a published tag.** orca.dev pins each tag to its commit. Fix the problem, bump to the next patch version and release again.
- **Workflow failed and orca.dev has not listed the tag yet:** delete the tag and retry with the same version.

  ```sh
  git tag -d vX.Y.Z
  git push origin :refs/tags/vX.Y.Z
  gh release delete vX.Y.Z --yes   # only if a release was created
  ```

- **Build the ZIP locally** to inspect it: `make package` writes `dist/orca-language-pack-vi-<version>.zip`.
- **Installed copies** update from **Settings → Plugins**. Orca checks at startup and every 6 hours, and installs a new release about 12 hours after it is listed.

The Orca marketplace listing may lag behind GitHub releases; the version shown on the installed plugin's detail page is authoritative.

## Contributing

Found a wrong or awkward translation? Open an issue with a screenshot (or the page name) and the affected text.

### How to contribute a translation

1. Run `make sync` and translate every key listed in `reference/todo.json` into `locales/vi-VN.json` (see *Updating to a new Orca version*).
2. Run `make validate`; fix every error.
3. Commit with a Conventional Commits message (see `AGENTS.md`).
4. Open a pull request against `main`.

## Terminology glossary

The repo keeps some terms in English and forbids common machine-translation phrases (see `scripts/keep-english.json` and `scripts/forbidden-terms.json`):

| English | Use | Not use |
| --- | --- | --- |
| AI | AI | trí tuệ nhân tạo |
| agent, subagent | agent, subagent | tác nhân, đặc vụ |
| model | model | mô hình, người mẫu |
| prompt | prompt | lời nhắc |
| merge | merge | hợp nhất |
| commit, push, pull, fetch, stage | commit, push, pull, fetch, stage | cam kết, đẩy, kéo, dàn dựng |
| repository | repo, kho mã | kho lưu trữ |
| file | tệp | tập tin |
| rate limit | giới hạn tốc độ | giới hạn tỷ lệ |
| workspace | không gian làm việc | workspace |
| settings | Cài đặt | thiết lập (dùng "Cài đặt" cho tên màn hình) |

When in doubt, match the style of existing translations for similar keys.

## License

[MIT](LICENSE) © 2026 NGUYEN MINH LONG
