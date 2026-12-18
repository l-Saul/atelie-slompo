# Ateliê Slompo

Site do Ateliê Slompo: tatuagens, pintura, artesanato e gastronomia e eventos. Astro 7 estático com ilhas React.

## Rodar

Precisa do **Node.js 26** (o `.nvmrc` diz a versão: com nvm, `nvm use`) e do `make`.

| Comando           | O que faz                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------ |
| `make`            | Lista os comandos, o mesmo que `make help`                                                 |
| `make setup`      | Instala as dependências (`npm ci`)                                                         |
| `make dev`        | Servidor local em http://localhost:4321                                                    |
| `make check`      | Tipos e formatação. O GitHub Actions roda o mesmo em todo push, mais o `npm audit`         |
| `make format`     | Formata o código                                                                           |
| `make build`      | Build de produção em `dist/`                                                               |
| `make preview`    | Build e servidor do resultado                                                              |
| `make production` | Roda o `check` e dá push da `main`; de outra branch, faz merge na `main` antes. É o deploy |

## Publicar

Na Vercel, importar o repositório do GitHub. O Astro é detectado sozinho e não precisa de variável de ambiente. Cada push na `main` publica em produção, e as outras branches geram previews. Enquanto o endereço for `.vercel.app`, o site não é indexado; ver "Domínio e indexação" em [docs/decisoes.md](docs/decisoes.md).

## Documentação

- [`docs/README.md`](docs/README.md): o índice, a arquitetura, a estrutura de pastas e qual página ler para cada assunto.
- [`CLAUDE.md`](CLAUDE.md): as regras para gerar e alterar o site (textos, SEO, código e entrega).
- [`SECURITY.md`](SECURITY.md): como reportar uma falha e como o site se protege.
