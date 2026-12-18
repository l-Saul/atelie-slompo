.PHONY: install dev build preview check format production

node_modules: package.json package-lock.json
	npm install
	@touch node_modules

install: node_modules

dev: node_modules
	npm run dev

build: node_modules
	npm run build

preview: build
	npm run preview

check: node_modules
	npm run check

format: node_modules
	npm run format

production:
	@set -e; \
	branch=$$(git rev-parse --abbrev-ref HEAD); \
	if [ "$$branch" != "main" ]; then \
		git checkout main; \
		git merge --no-edit "$$branch"; \
	fi; \
	git push origin main; \
	if [ "$$branch" != "main" ]; then git checkout "$$branch"; fi
