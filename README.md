# Ateliê Slompo

Site do Ateliê Slompo: tatuagens, pintura, artesanato e gastronomia e eventos. Astro 7 estático com ilhas React.

## Rodar

Requer Node 22.23.4 ou mais novo.

- `make dev`: servidor local em http://localhost:4321.
- `make build`: build de produção em `dist/`.
- `make preview`: build e servidor do resultado.
- `make check`: tipos e formatação. Rodar antes de commitar.
- `make format`: formata o código.

## Publicar

Na Vercel, importar o repositório do GitHub. O Astro é detectado sozinho e não precisa de variável de ambiente. Cada push na `main` publica em produção, e as outras branches geram previews. Enquanto o endereço for `.vercel.app`, o site não é indexado; ver "Domínio e indexação" em [CLAUDE.md](CLAUDE.md).

## Documentação

Decisões, regras de texto e SEO, como adicionar um trabalho e pendências estão em [CLAUDE.md](CLAUDE.md).
