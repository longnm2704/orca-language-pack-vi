# Changelog

## 1.14.0 — 2026-12-31

- Update translation baseline and minimum supported Orca version to 1.4.328.
- Add 412 new translations for Orca 1.4.327–1.4.328 features: Microsoft Teams bots and automations, chat app plugins for bots, optional bot worker agents, custom ACP and CLI agents, host updates from the start page, thread snooze, moving tabs between workspaces, stopping agents with Esc, MCP tool apps, and WSL move limits.
- Update 20 changed translations (chat restart notices, Antigravity conversations, voice input, sidebar sections, outdated server message).
- Remove 204 translations for keys Orca deleted.

## 1.13.0 — 2026-12-29

- Update translation baseline and minimum supported Orca version to 1.4.326.
- Add 995 new translations for Orca 1.4.322–1.4.326 features: start page, unified sidebar and threads, pull request reviews, emulator controls and file drop, WSL hosts and project moves, native chat workflow runs and prompt suggestions, Telegram and Feishu / Lark automations, settings file, and shallow clone maintenance.
- Update 71 changed translations (terminal splits renamed to panes, signed-out account notices, supported `orca.yaml` keys, managed server updates, offline WSL projects, Gitea setup).
- Remove 227 translations for keys Orca deleted.

## 1.12.0 — 2026-12-24

- Update translation baseline and minimum supported Orca version to 1.4.321.
- Add 115 new translations for Orca 1.4.321 features: customizable sidebar sections, phone removal, Copilot CLI cached usage, live agent status hooks, agent CLI auto-update, Pi goals, chat draft restore, terminal pane moves, and Azure DevOps Server support.
- Update 16 changed translations (devices renamed to phones in mobile settings, resume running agents on restart, App rail settings location, OpenCode Go auth cookie).
- Remove 29 translations for keys Orca deleted.

## 1.11.0 — 2026-12-22

- Update translation baseline and minimum supported Orca version to 1.4.318.
- Add 83 new translations for Orca 1.4.318 features: Mistral Vibe usage tracking, native chat context usage breakdown, bundled Bun AOT runtime, terminal daemon uninstall checks, WSL offline workspaces, multi-repo source control, and bot item search.
- Update 3 changed translations (voice cleanup agent hint, WSL drive project split, bot Home Chat agent switch).
- Remove 54 translations for keys Orca deleted.

## 1.10.0 — 2026-12-21

- Update translation baseline and minimum supported Orca version to 1.4.316.
- Add 358 new translations for Orca 1.4.314–1.4.316 features: threads sidebar view, native chat skills and slash commands, bot folders, browser data import, WSL drive projects and offline move, keep-screen-on and experimental settings, and Antigravity accounts.
- Update 18 changed translations (SSH browser routing, artifact and skill publishing on older hosts, MCP server moves, MiniMax and Codex sign-in, link previews).
- Remove 87 translations for keys Orca deleted.

## 1.9.0 — 2026-12-18

- Update translation baseline and minimum supported Orca version to 1.4.313.
- Add 115 new translations for Orca 1.4.313 features: settings page groups and search retries, Lark bots, native chat slash commands, project folder linking, startup failure recovery, account pausing, and resource cleanup.
- Update 454 changed translations, mostly for Orca's shorter settings copy (appearance, agents, chat names, bots, browser, terminal).
- Remove 18 translations for keys Orca deleted.

## 1.8.0 — 2026-12-17

- Update translation baseline and minimum supported Orca version to 1.4.312.
- Add 359 new translations for Orca 1.4.311–1.4.312 features: redesigned plugins page, App rail introduction and tour, multi-repo source control, force push and diverged branches, Codex account restart, bot follow-ups and agent switching, native chat usage and uploads, Android clipboard, and WSL offline move.
- Update 29 changed translations (remote server update help, workspace creation tour, Claude CLI subagent navigation, native chat usage, browser cookie import).
- Remove 99 translations for keys Orca deleted.

## 1.7.0 — 2026-12-15

- Update translation baseline and minimum supported Orca version to 1.4.310.
- Add 358 new translations for Orca 1.4.310 features: multi-window workspaces, tabs and bots, AI account directory and Antigravity sign-in, usage reporting, automation run failures, WSL move, resource cleanup, relayed port forwards, and native chat attachments.
- Update 19 changed translations (browser tab menu labels, AI accounts and Codex/Claude login prompts, browser sign-in import, Linear agent skill guide).
- Remove 60 translations for keys Orca deleted.

## 1.6.1 — 2026-12-14

- Shorten the plugin description so it fits the orca.dev listing.

## 1.6.0 — 2026-12-14

- Update translation baseline and minimum supported Orca version to 1.4.309.
- Add 1,014 new translations for Orca 1.4.305–1.4.309 features: native chat memory and notes, Telegram/Lark/Google bot connectors and access settings, browser cookie/password/sign-in import and cookie refresh, workspace cleanup, server recovery, experimental and uninstall settings, WSL offline move, and Orca profiles.
- Update 15 changed translations (chat naming, agent CLI updates, bot permissions and paired-server access, Linux system tray, orchestration worker auto-close, Windows-drive runtime prompt).
- Remove 302 translations for keys Orca deleted.
- Translate "Stage all & commit" labels.

## 1.5.0 — 2026-12-11

- Fix 10 mistranslated strings (GitHub rate limits, gutter, probe, passive-voice rewrites, escape cancel message, token, batch commit placeholder).
- Standardize terminology: "tập tin" → "tệp", "kho lưu trữ" → "kho mã", "hoá" → "hóa", "giới hạn tỷ lệ" → "giới hạn tốc độ", "mã thông báo" → "token", "đầu dò" → "kiểm tra", "Huỷ" → "Hủy"; add these to `forbidden-terms.json`.
- Extend `keep-english.json` with `model`, `merge` and `merging`.
- Rework ~140 machine-translated strings (leading "Việc", "một cái", "bề mặt", "được biết đến", passive voice) into natural Vietnamese.
- Default `make sync` to the latest Orca release tag; add `todo.suggested` for renamed keys.
- Fix validator gaps: backslash count check, tag literals, untranslated-string warnings, macOS policy path.
- Remove `scripts/translate-missing.mjs`; update README/AGENTS (coverage, contributing, terminology glossary); release notes now come from CHANGELOG.

## 1.4.0 — 2026-12-11

- Update translation baseline and minimum supported Orca version to 1.4.304.
- Add 276 new translations for Orca 1.4.304 features: Bun AOT runtime settings, OpenCode agent launch errors, browser fit-to-width and cookie import, default worktree host setting, mobile remote pairing improvements, WSL move/offline handling, terminal predictive local echo, bot Telegram connector and ask flow, native chat notes on video frames, agent switching on usage limits, performance notices, and status bar usage chips.
- Update 6 changed translations for bot model/permissions, WSL bridge prompt, Windows drive runtime prompt, and bot sharing link.

## 1.3.1 — 2026-12-10

- Resync with the final Orca 1.4.302 catalog and drop 68 keys Orca removed.
- Add 14 new translations: browser import hints for remote hosts, bot permission defaults, and mobile settings notices.
- Update 3 changed translations for agent model description, WSL move prompt, and bot sharing link.

## 1.3.0 — 2026-12-10

- Update translation baseline and minimum supported Orca version to 1.4.302.
- Add 67 new translations for Orca 1.4.302 features: OpenCode agent launch, browser toolbar and cookie import, default worktree host setting, mobile remote pairing, WSL move/repair, bot waiting states and ask flow, automations bot target, and status bar plugin availability.
- Update 3 changed translations for agent model description, WSL bridge prompt, and bot sharing link.

## 1.2.0 — 2026-12-09

- Update translation baseline and minimum supported Orca version to 1.4.300.
- Add 379 new translations for Orca 1.4.300 features: browser data import, WSL host move/repair, Discord bot roles and connections, workspace cleanup rules, native chat agent switching and usage limits, bot project context panel, and various UI improvements.

## 1.1.4 — 2026-12-07

- Redesign the marketplace cover and the plugin icon.
- Translations are unchanged from 1.1.3.

## 1.1.3 — 2026-12-07

- Update the translation baseline and minimum supported Orca version to 1.4.295.
- Orca 1.4.295 adds no new or changed strings, so translations are unchanged.

## 1.1.2 — 2026-12-07

- Rename the plugin to "Vietnamese for Orca" so its listing no longer collides with other Vietnamese packs.
- Rewrite the listing description.
- Add a Vietnamese README (`README.vi.md`) and a full release guide.
- Add a daily workflow that opens an issue when a new Orca release has untranslated strings.
- Translations are unchanged from 1.1.1.

## 1.1.1 — 2026-12-07

- Keep provider and product names in English (Freebuff, Autohand Code, Claude Code, OpenCode, Qwen Code, MiMo Code, Antigravity, ZCode, Orca Relay, and others).
- Fix Git and developer terms translated with the wrong meaning (stage, checkout, worker, issue, fork, clone, squash).
- Restore commands, file names, flags and search syntax that had been translated.
- Remove stray text appended to translations and fix word order in counted labels.
- Extend `forbidden-terms.json` to block these mistranslations.

## 1.1.0 — 2026-12-07

- Vietnamese (`vi-VN`) language pack for Orca 1.4.294 and later.
- Validation and reference-sync scripts, Makefile and release workflow.
