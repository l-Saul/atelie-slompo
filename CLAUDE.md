# CLAUDE.md

Regras para gerar e alterar código, texto e páginas deste repositório. Leia antes de qualquer mudança.

Site de um ateliê de arte experimental: tatuagens, pintura, artesanato e gastronomia e eventos. Substitui 6 sites Carrd grátis (`attelieslompo`, `artesdiversas`, `costuracat`, `tattoosart`, `outrosservicos`, `artesanatos`, todos em `.carrd.co`). Hoje é uma demo com textos a aprovar pelo dono ([docs/projeto.md](docs/projeto.md)).

| Onde                               | Responde                                                                                |
| ---------------------------------- | --------------------------------------------------------------------------------------- |
| `CLAUDE.md`                        | **Como gerar**: objetivo, regras de texto, SEO e código, comandos e entrega.            |
| [`docs/README.md`](docs/README.md) | O índice, a arquitetura, a estrutura de pastas e **qual página ler** para cada assunto. |
| `docs/*.md`                        | **Como funciona**: decisões, conteúdo e estado do projeto.                              |

Regra de geração nova entra aqui; comportamento novo do site entra na página de `docs/` do assunto.

## Antes de gerar

1. Leia a página de `docs/` do assunto (tabela "Qual página ler" em [docs/README.md](docs/README.md)).
2. Ao terminar, passe pela lista de [Antes de entregar](#antes-de-entregar).

## Comandos

```bash
make             # lista os comandos (o mesmo que make help)
make setup       # npm ci
make dev         # servidor local em http://localhost:4321
make check       # tipos (astro check) e formatação (Prettier), o mesmo que o GitHub Actions roda
make format      # formata o código com Prettier
make build       # build de produção em dist/
make preview     # build e servidor do resultado
make production  # check e push da main: PUBLICA O SITE
```

⚠️ **`make production` publica o site.** A Vercel faz o deploy de produção a partir da `main`. Só rodar com pedido explícito do dono. Recusa rodar com alteração sem commit; de outra branch, faz merge na `main` antes, e num conflito desfaz o merge sem publicar.

## Objetivo

- O visitante abre uma página, no máximo, e sai. Cada página precisa funcionar sozinha como porta de entrada e levar ao WhatsApp.
- SEO vem antes de efeito visual. Nenhum conteúdo pode depender de JavaScript para aparecer.

## Textos

- Todo texto visível vem do portfólio original (Carrd). Só se corrige ortografia. Não inventar descrição, processo, promessa nem slogan. Rótulos de navegação (Início, Todos, Ver mais) podem ser criados.
- Cidade: Curitiba, PR (confirmada em dez/2026; o original não cita). Vem de `site.address` e aparece no rótulo da home ("Catálogo artístico · Curitiba"), no rodapé ("Curitiba, PR"), em todos os `title` e `description` e no JSON-LD, porque pesa no SEO local.
- Os textos ficam em `src/data/site.ts` (home e Sobre) e `src/data/areas.ts` (cada área). Botões e mensagens de WhatsApp também seguem o original: "Orçamentos aqui", "Faça seu orçamento", "Contato", "Ver mais", "Conheça outros serviços".
- As correções já feitas no original e o único acréscimo a ele estão em [docs/conteudo.md](docs/conteudo.md).
- Nenhum texto é cortado com reticências (`line-clamp`), em nenhum tamanho de tela. Ele pediu: frase pela metade quebra o objetivo e tira credibilidade.
- `title` e `description` das áreas (`areas.ts`) e da home (`site.seoDescription`) são montados com palavras do original. Limite: 60 caracteres no título, já com " | Ateliê Slompo", e 155 na descrição, para o Google não cortar com reticências (mesmo motivo do item acima). As descrições das áreas terminam em "Faça seu orçamento pelo WhatsApp.", que junta palavras dos botões originais.

## Regras de SEO (valem para toda página nova)

- `title`, `description` e `canonical` próprios. `og:image` 1200x630 gerado por `toSocialImage`.
- Um H1 que diz o serviço. Texto de verdade na página, não só imagem.
- Todo trabalho tem `alt` descritivo em `works.json`: o que é, técnica e, em tatuagem, o local do corpo.
- A primeira imagem visível usa `priority`; as outras carregam sob demanda. Nas áreas, é a primeira miniatura da galeria (`fetchPriority="high"`, e o React gera o `preload`); as duas primeiras usam `loading="eager"`.
- JSON-LD num único `@graph`, montado por `toStructuredData` a partir das props do `BaseLayout`:
  - Em todas as páginas: `LocalBusiness` (`/#business`, com `logo` e `address`), `WebSite` (`/#website`, de onde o Google tira o nome do site nos resultados) e a página (`WebPage`).
  - Nas áreas, a página vira `ImageGallery`, com `BreadcrumbList` e um `ImageObject` por trabalho. Cada `ImageObject` tem `creator`, `creditText` e `copyrightNotice` do ateliê, para o Google Imagens mostrar o crédito.
  - O `contentUrl` de cada `ImageObject` é a imagem grande: a mesma URL do link da miniatura e do `src` do `<img>` da galeria. O navegador escolhe pelo `srcSet` e nunca baixa o `src`; o buscador vê um arquivo só por trabalho.
  - `address` vem de `site.address`: cidade, estado e país. Rua e CEP ficam de fora até ele decidir se divulga o endereço.
- Páginas indexáveis saem com `<meta name="robots" content="max-image-preview:large">`, que libera prévia grande das fotos na busca e no Discover.
- Sitemap (`@astrojs/sitemap`) e `robots.txt` (`src/pages/robots.txt.ts`) usam o `site` de `astro.config.mjs`.
- Metas de Core Web Vitals: LCP < 2,5 s, CLS < 0,1, INP < 200 ms. Testar no PageSpeed Insights antes de publicar.
- Referência (Lighthouse mobile, dez/2026): 100 em SEO, acessibilidade e boas práticas nas 5 páginas; desempenho entre 95 e 100 (a simulação varia entre execuções; o LCP simulado das áreas fica perto de 2,5 s porque soma o download do React, mas o LCP real sai junto com a primeira pintura); CLS 0. Mudança que derrube isso precisa de motivo.

## Código

O porquê de cada regra está em [docs/decisoes.md](docs/decisoes.md).

- ⚠️ **Conteúdo não depende de JavaScript.** Animação é melhoria progressiva. Ilha React só onde há interação, e a que não é crítica hidrata com `client:idle` ou `client:visible`: com `client:load`, a colagem da home derrubou o Lighthouse de 98 para 89.
- ⚠️ **`compressHTML: true` e `trailingSlash: 'always'`** no `astro.config.mjs`. O padrão do Astro 7 cola palavras, e todo link interno termina com `/`.
- ⚠️ **Cabeçalho fixo sem transparência nem `blur`.** O Safari do iOS 26 mostra o conteúdo rolado atrás da barra de status.
- ⚠️ **Galeria sem animação de saída** (`AnimatePresence`): o CSS conta os filhos do HTML para recolher a grade.
- **Imagem:** o `sizes` é a largura medida no layout, não porcentagem da tela. Mudou o layout, meça de novo.
- **Cor:** texto branco em botão vermelho usa `--accent`; `--accent-strong` só para texto sobre fundo escuro.
- **Idioma:** URLs, textos e nomes de arquivo de imagem em português (são conteúdo e contam para SEO). Código, comentários e identificadores em inglês.

## Antes de entregar

1. `make check` e `make build` passam.
2. A página de `docs/` do assunto mudou no mesmo trabalho: arquivo novo, removido ou movido, comportamento ou decisão.
3. Texto novo segue [Textos](#textos); página nova segue as [Regras de SEO](#regras-de-seo-valem-para-toda-página-nova).
4. Mudança que derrube a referência do Lighthouse tem o motivo escrito.
5. Proteção que entrou ou saiu muda o [SECURITY.md](SECURITY.md).
