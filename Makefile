PROD_BRANCH ?= main
BRANCH := $(shell git rev-parse --abbrev-ref HEAD 2>/dev/null)

.DEFAULT_GOAL := help
.PHONY: help setup dev check format build preview production

help: ## Lista os comandos
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk -F ':.*## ' '{printf "  make %-12s %s\n", $$1, $$2}'

setup: ## Instala as dependências
	npm ci

dev: ## Servidor de desenvolvimento em http://localhost:4321
	npm run dev

check: ## Tipos (astro check) e formatação (Prettier), os mesmos passos do GitHub Actions
	npm run check

format: ## Formata o código com Prettier
	npm run format

build: ## Build de produção em dist/
	npm run build

preview: build ## Build e servidor do resultado
	npm run preview

production: ## Roda o check e publica a main; de outra branch, faz merge na main antes
	@test -z "$$(git status --porcelain)" || { echo "Há alterações sem commit. Faça commit ou stash antes."; exit 1; }
	@$(MAKE) --no-print-directory check
	git fetch origin
ifeq ($(BRANCH),$(PROD_BRANCH))
	git pull --ff-only origin $(PROD_BRANCH)
	git push origin $(PROD_BRANCH)
	@echo "A $(PROD_BRANCH) foi publicada."
else
	git push origin $(BRANCH)
	git checkout $(PROD_BRANCH)
	git pull --ff-only origin $(PROD_BRANCH) || { git checkout $(BRANCH); exit 1; }
	git merge --no-edit $(BRANCH) || { git merge --abort; git checkout $(BRANCH); echo "Conflito no merge. Nada foi publicado."; exit 1; }
	git push origin $(PROD_BRANCH) || { git checkout $(BRANCH); exit 1; }
	git checkout $(BRANCH)
	@echo "$(BRANCH) entrou na $(PROD_BRANCH) e foi publicada."
endif
