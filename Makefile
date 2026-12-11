VERSION := $(shell node -p "require('./orca-plugin.json').version")
ZIP     := dist/orca-language-pack-vi-$(VERSION).zip
REF     ?=

.PHONY: help check validate orca-validate sync todo zip package topic release clean

help: ## Show available commands
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk -F ':.*## ' '{printf "  make %-14s %s\n", $$1, $$2}'

check: validate orca-validate ## Run all validations

validate: ## Check translations (keys, variables, terms, lengths)
	node scripts/validate.mjs

orca-validate: ## Run Orca's own plugin validator
	orca plugin validate . --json

sync: ## Sync reference inventory from Orca (default: latest release tag; REF=<git-ref> for another ref)
	node scripts/sync-reference.mjs $(REF)

todo: ## Count untranslated/changed keys in reference/todo.json
	@node -e 'const t=require("./reference/todo.json");for(const k in t)console.log(k+": "+Object.keys(t[k]).length)'

zip: ## Build release ZIP in dist/ (no checks)
	@mkdir -p dist && rm -f $(ZIP)
	zip -r $(ZIP) orca-plugin.json locales/vi-VN.json assets README.md LICENSE
	@echo "Built $(ZIP)"

package: check zip ## Validate, then build release ZIP

topic: ## One-time: add the orca-plugin topic so orca.dev lists the repo
	gh repo edit --add-topic orca-plugin

release: check ## Tag v$(VERSION) and push it (CI builds the release, orca.dev lists it)
	@test -z "$$(git status --porcelain)" || { echo "Working tree not clean"; exit 1; }
	@! git rev-parse -q --verify "refs/tags/v$(VERSION)" >/dev/null || { echo "Tag v$(VERSION) exists: bump version in orca-plugin.json"; exit 1; }
	git push origin HEAD
	git tag -a v$(VERSION) -m v$(VERSION)
	git push origin v$(VERSION)
	@echo "Listing status: https://orca.dev/plugins/longnm2704/orca-language-pack-vi"

clean: ## Remove build output
	rm -rf dist
