![Orca chuẩn giọng Việt: work in Vietnamese, keep code terms in English.](assets/cover.png)

# Vietnamese for Orca

A community language pack that translates [Orca](https://github.com/stablyai/orca) into Vietnamese: chat, settings, Git, SSH and everyday development workflows.

- Requires Orca **1.4.294** or later.
- Content only: no executable code, no permissions requested.
- Technical names, commands, URLs and template variables stay in English.
- Independent community project, not an official Orca translation.

## Install

1. In Orca, open **Settings → Plugins → Add plugin → From a Git URL**.
2. Enter `https://github.com/longnm2704/orca-language-pack-vi`.
3. Enable the plugin, then choose **Tiếng Việt** under **Settings → Appearance → Language**.

To update, use **Settings → Plugins**, then pick **Tiếng Việt** again if needed. If you installed from a local folder, update that folder yourself.

### Manual install from a release

Download the ZIP from [Releases](https://github.com/longnm2704/orca-language-pack-vi/releases), extract it into your Orca plugin directory and refresh plugins.

## Coverage

Translations are checked against `reference/orca.json`, a snapshot of Orca's English catalog with protected keys removed. Some text can still appear in English:

- security dialogs, which Orca does not allow plugins to translate;
- content from other extensions;
- strings added in Orca versions newer than the reference snapshot.

## Development

Requirements: Node.js 26.3.0 (pinned in `.nvmrc`; run `nvm use`), `make`, `zip`, and the `orca` CLI for packaging.

```sh
make help       # list commands
make validate   # check translations
make check      # validate + Orca's plugin validator
make sync       # update reference from Orca main (REF=<git-ref> for another ref)
make todo       # count untranslated and changed keys
make package    # validate, then build dist/orca-language-pack-vi-<version>.zip
make topic      # one-time: add the orca-plugin GitHub topic
make release    # validate, tag vX.Y.Z and push (triggers CI release)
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

1. `make sync` refreshes `reference/orca.json`, drops translations for removed keys, bumps `engines.orca` and writes `reference/todo.json`.
2. Translate the keys listed in `reference/todo.json` into `locales/vi-VN.json`.
3. Bump `version` in `orca-plugin.json` and add an entry to [CHANGELOG.md](CHANGELOG.md).
4. Commit, then run `make release`. This pushes the tag `vX.Y.Z`; CI attaches the ZIP to a GitHub release, and [orca.dev](https://orca.dev/plugins/add) lists the new tag within about an hour.

The Orca marketplace listing may lag behind GitHub releases; the version shown on the installed plugin's detail page is authoritative.

## Contributing

Found a wrong or awkward translation? Open an issue with a screenshot (or the page name) and the affected text.

## License

[MIT](LICENSE) © 2026 Nguyễn Minh Long
