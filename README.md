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

Qualquer hospedagem estática (Netlify, Cloudflare Pages ou Vercel) servindo `dist/`. Antes de publicar, trocar o domínio provisório em `astro.config.mjs`. Na Vercel, repetir no `vercel.json` os cabeçalhos de `public/_headers`.

## Documentação

Decisões, regras de texto e SEO, como adicionar um trabalho e pendências estão em [CLAUDE.md](CLAUDE.md).
