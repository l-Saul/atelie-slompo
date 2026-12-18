# Documentação

O "como funciona" do site. As regras para gerar e alterar estão no [CLAUDE.md](../CLAUDE.md).

## Qual página ler

| Assunto                                                                                                                                         | Página                        |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Arquitetura, estrutura de pastas e ferramentas do repositório                                                                                   | esta página                   |
| Por que cada parte funciona como funciona: ilhas, fotos que mudam, galeria, imagens, fontes, domínio, cache, cabeçalhos, medição e dependências | [decisoes.md](decisoes.md)    |
| De onde vêm os textos, correções feitas e como adicionar um trabalho                                                                            | [conteudo.md](conteudo.md)    |
| Estado da demo, diagnóstico do site antigo e pendências com o dono                                                                              | [projeto.md](projeto.md)      |
| Como reportar uma falha e como o site se protege                                                                                                | [SECURITY.md](../SECURITY.md) |

## Arquitetura

- **Astro 7 estático + ilhas React.** Não é SPA: cada rota vira HTML completo no build. React só onde há interação.
- **Uma página por área** (`/tatuagem/`, `/pintura-e-desenho/`, `/artesanato/`, `/gastronomia/`) mais a home. O Google classifica páginas, e cada área disputa a própria busca.
- **Hospedagem: Vercel**, sem adapter (o site é estático). O `vercel.json` liga `trailingSlash` (`/tatuagem` redireciona com 308 para `/tatuagem/`, como os links do Astro), o cache e os cabeçalhos de segurança descritos em [decisoes.md](decisoes.md). A Vercel não lê `public/_headers`.

## Estrutura

- `src/data/site.ts`: nome, cidade, WhatsApp, redes sociais.
- `src/data/areas.ts`: textos, SEO, passos e categorias de cada área.
- `src/data/works.json`: trabalhos (área, categoria, imagem, `alt`). `works.ts` liga cada entrada à imagem e falha o build se a imagem não existir.
- `src/lib/images.ts`: imagens responsivas para as ilhas React e imagem de compartilhamento 1200x630.
- `src/lib/structured-data.ts`: grafo JSON-LD de cada página.
- `src/lib/area-cards.ts`: monta, para as ilhas, cada área com as fotos que podem representá-la.
- `src/lib/photo-rotation.ts`: sorteio de fotos por visita e pré-carregamento da próxima.
- `src/lib/whatsapp.ts`: link `wa.me` com a mensagem codificada.
- `src/components/`: `.astro` é estático; `.tsx` é ilha React.
- `src/styles/global.css`: todo o CSS, dividido por seção.

## Ferramentas do repositório

- **`Makefile`:** `make` sem comando lista os alvos, com a descrição que cada um traz no próprio arquivo. Alvo novo ganha a descrição junto. `make check` é a régua: tipos (`astro check`) e formatação (Prettier). `make production` roda o `check` e dá push da `main`; de outra branch, faz merge na `main` antes, e num conflito desfaz o merge e volta sem publicar.
- **`.github/workflows/check.yml`:** em todo push, `npm ci`, `npm run check` e `npm audit --omit=dev --audit-level=moderate`, com o Node do `.nvmrc`. Falha nova publicada deixa o push vermelho sem mudança no código: a correção é atualizar o pacote, não desligar o passo.
- **`.github/dependabot.yml`:** toda segunda, um PR contra a `main` com as atualizações de npm e do GitHub Actions. As de versão menor e de correção vêm num PR só; versão maior vem em PR próprio. O TypeScript não sobe de versão maior: o `@astrojs/check` 0.9.12 só aceita `^5 || ^6`, e o `npm install` falha com o 7. Tirar o `ignore` quando sair um `@astrojs/check` que aceite o 7.
- **No GitHub:** alertas do Dependabot, reporte privado de vulnerabilidade e busca de segredo com bloqueio de push ficam ligados.
- **Node 26:** o `.nvmrc` vale para o nvm e o Actions, e o `engines` do `package.json` para a Vercel. Trocar a versão é trocar os dois.
- **`.editorconfig` e Prettier:** UTF-8, fim de linha `lf`, 2 espaços e tab no `Makefile`. O `.prettierrc.json` define aspas simples, 100 colunas e o plugin do Astro; o `.prettierignore` deixa de fora `dist/`, `.astro/` e o `package-lock.json`.
