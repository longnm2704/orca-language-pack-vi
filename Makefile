VERSION := $(shell node -p "require('./orca-plugin.json').version")
ZIP     := dist/orca-language-pack-vi-$(VERSION).zip
REF     ?= main

.PHONY: help check validate orca-validate sync todo package clean

help: ## Show available commands
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk -F ':.*## ' '{printf "  make %-14s %s\n", $$1, $$2}'

check: validate orca-validate ## Run all validations

validate: ## Check translations (keys, variables, terms, lengths)
	node scripts/validate.mjs

orca-validate: ## Run Orca's own plugin validator
	orca plugin validate . --json

sync: ## Sync reference inventory from Orca (REF=<git-ref>, default main)
	node scripts/sync-reference.mjs $(REF)

todo: ## Count untranslated/changed keys in reference/todo.json
	@node -e 'const t=require("./reference/todo.json");for(const k in t)console.log(k+": "+Object.keys(t[k]).length)'

package: check ## Build release ZIP in dist/
	@mkdir -p dist && rm -f $(ZIP)
	zip -r $(ZIP) orca-plugin.json locales/vi-VN.json assets README.md LICENSE
	@echo "Built $(ZIP)"

clean: ## Remove build output
	rm -rf dist
