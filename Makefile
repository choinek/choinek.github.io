# Thin wrapper over the pnpm scripts in package.json (the source of truth).
.DEFAULT_GOAL := help
.PHONY: help install dev build test check preview catalogue clean

help: ## List targets
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  %-9s %s\n", $$1, $$2}'

node_modules: package.json pnpm-lock.yaml
	pnpm install
	@touch $@

install: node_modules ## Install dependencies

dev: install ## Dev server with live reload (http://localhost:4321)
	pnpm dev

build: install ## Build packages, type-check, build the site into dist/
	pnpm build

test: install ## Unit and parity tests for both design-system packages
	pnpm test

check: install ## Everything CI runs: typecheck, tests, build, WCAG 2.2 AA + reflow + SEO + budget checks
	pnpm check

preview: build ## Serve the built site locally
	pnpm preview

catalogue: install ## Build the design-system catalogue (packages/chojnicki-design-system/catalogue/index.html)
	pnpm --filter chojnicki-design-system catalogue

clean: ## Remove build output
	rm -rf dist .astro packages/*/dist packages/*/catalogue packages/workflow-studio/preview-out
