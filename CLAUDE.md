# Ateliê Slompo

Site de um ateliê de arte experimental: tatuagens, pintura, artesanato e gastronomia e eventos. Substitui 6 sites Carrd grátis (`attelieslompo`, `artesdiversas`, `costuracat`, `tattoosart`, `outrosservicos`, `artesanatos`, todos em `.carrd.co`).

Estado em dez/2026: demo para apresentar ao dono do ateliê, publicada na Vercel em https://atelie-slompo.vercel.app (endereço provisório, sem indexação). Textos, fotos e dados de contato ainda precisam da aprovação dele (ver Pendências).

## Objetivo

- O visitante abre uma página, no máximo, e sai. Cada página precisa funcionar sozinha como porta de entrada e levar ao WhatsApp.
- SEO vem antes de efeito visual. Nenhum conteúdo pode depender de JavaScript para aparecer.

## Textos

- Todo texto visível vem do portfólio original (Carrd). Só se corrige ortografia. Não inventar descrição, processo, promessa nem slogan. Rótulos de navegação (Início, Todos, Ver mais) podem ser criados.
- Cidade: Curitiba, PR (confirmada em dez/2026; o original não cita). Vem de `site.address` e aparece no rótulo da home ("Catálogo artístico · Curitiba"), no rodapé ("Curitiba, PR"), em todos os `title` e `description` e no JSON-LD, porque pesa no SEO local.
- Os textos ficam em `src/data/site.ts` (home e Sobre) e `src/data/areas.ts` (cada área). Botões e mensagens de WhatsApp também seguem o original: "Orçamentos aqui", "Faça seu orçamento", "Contato", "Ver mais", "Conheça outros serviços".
- Correções feitas: "Desehos" → "Desenhos", "Costumizaçõs" → "Customizações", "custura" → "costura", "servicos" → "serviços". "Desehos, pinturas e que telas mais a arte..." virou "Desenhos, pinturas, telas e o que mais a arte..." (interpretação, confirmar com ele).
- Único acréscimo: a mensagem de WhatsApp aberta por uma foto termina com "Referência: <alt da foto>", para ele saber de qual trabalho se trata.
- Nenhum texto é cortado com reticências (`line-clamp`), em nenhum tamanho de tela. Ele pediu: frase pela metade quebra o objetivo e tira credibilidade.
- `title` e `description` das áreas (`areas.ts`) e da home (`site.seoDescription`) são montados com palavras do original. Limite: 60 caracteres no título, já com " | Ateliê Slompo", e 155 na descrição, para o Google não cortar com reticências (mesmo motivo do item acima). As descrições das áreas terminam em "Faça seu orçamento pelo WhatsApp.", que junta palavras dos botões originais.

## Decisões

- **Astro 7 estático + ilhas React.** Não é SPA: cada rota vira HTML completo no build. React só onde há interação.
- **Uma página por área** (`/tatuagem/`, `/pintura-e-desenho/`, `/artesanato/`, `/gastronomia/`) mais a home. O Google classifica páginas, e cada área disputa a própria busca.
- **Animação é melhoria progressiva.** O conteúdo aparece sem JS. Animação ao rolar usa CSS scroll-driven dentro de `@supports`. Troca de página usa View Transitions nativas (`@view-transition`), sem `ClientRouter`. `prefers-reduced-motion` desliga tudo.
- **Ilhas:** `Gallery` (`client:visible`) nas áreas, `HeroCollage` (`client:idle`) na home e `OtherAreas` (`client:visible` com `rootMargin` de 400 px) no "Conheça outros serviços" das áreas. A lista de áreas da home é estática e não tem prévia com imagem no hover; ele pediu para tirar. O HTML do servidor já traz todas as imagens da galeria com `alt`; antes de hidratar, cada miniatura é um link para a imagem. O lightbox e a biblioteca `motion` (cerca de 40 KB comprimidos) ficam fora da carga da página: baixam quando a pessoa passa o mouse, toca ou foca a grade, ou abre uma foto. A galeria não é hidratada só depois do `load`, embora isso melhorasse o LCP simulado: até hidratar, tocar numa miniatura abre o arquivo da imagem fora do site.
- **Fotos que mudam a cada visita** (colagem da home e cards de "Conheça outros serviços"): uma foto por área, sorteada entre as marcadas com `featured` em `works.json`. Como o site é estático, o sorteio acontece no navegador, no hook `useRotatingPhotos` (`src/lib/photo-rotation.ts`):
  - O servidor renderiza molduras vazias do tamanho final (CLS 0), com nome e link da área, e a foto entra com fade quando carrega. Sem JS, um `<noscript>` mostra a primeira foto de cada área.
  - Depois do `load`, em tempo ocioso, o hook sorteia as fotos da próxima visita, baixa e guarda os ids por área em `localStorage` (`photo-rotation:hero` e `photo-rotation:other-areas`). Da segunda visita em diante, as fotos vêm do cache HTTP. Guardar por área, e não por posição, mantém a escolha válida nas páginas de área, onde os cards mudam. Com economia de dados ligada, não pré-carrega.
  - As fotos usam as larguras e a qualidade das miniaturas da galeria (`THUMB_WIDTHS` e `THUMB_QUALITY` em `images.ts`), então home, cards e galerias compartilham os arquivos em cache. Os cards ganham também 720 px, porque ocupam a largura toda no celular.
  - A colagem usa `client:idle`, e não `client:load`: com `load`, o React entrava no caminho crítico e o desempenho no Lighthouse caía de cerca de 98 para 89.
- **Hospedagem: Vercel**, sem adapter (o site é estático). O `vercel.json` liga `trailingSlash` (`/tatuagem` redireciona com 308 para `/tatuagem/`, como os links do Astro) e os cabeçalhos abaixo. A Vercel não lê `public/_headers`.
- **Web Analytics e Speed Insights:** o `BaseLayout` termina o `<body>` com o `<Analytics />` de `@vercel/analytics/astro`, que conta páginas vistas e visitantes sem cookie, e o `<SpeedInsights />` de `@vercel/speed-insights/astro`, que mede as Core Web Vitals das visitas reais. Os dois mandam para a Vercel. Os scripts carregam com `defer` de `/_vercel/insights/` e `/_vercel/speed-insights/` e não bloqueiam o conteúdo; no `astro dev` só registram no console. O Speed Insights complementa o Lighthouse, que é simulado.
- **`overrides` de `css-what` no `package.json`:** o `svgo` 4.1.0, que o Astro usa para otimizar SVG no build, pede `css-what` 7, com duas falhas moderadas corrigidas só na 8.1.0. O `npm audit fix --force` resolveria rebaixando o Astro para a 5, então o `overrides` força a 8.1.0. A API é a mesma (exports e saída do `parse` idênticos); a 8 só passou a ser só ESM e exigir Node 20.19. Quando o `svgo` pedir `css-what` 8, tire o `overrides`.
- **Domínio e indexação:** o `site` vem de `VERCEL_PROJECT_PRODUCTION_URL`, que a Vercel preenche em todo build com o domínio de produção: o próprio, se houver, ou o `.vercel.app`. Fora da Vercel, vale `atelieslompo.com.br`. Canonical, sitemap, `robots.txt` e imagem de compartilhamento seguem o `site`. Enquanto o domínio for `.vercel.app`, todas as páginas saem com `noindex`: é uma demo com textos a aprovar. Ao ligar o domínio próprio e refazer o deploy, a indexação liga sozinha. Previews da Vercel já recebem `X-Robots-Tag: noindex`.
- **Cache:** o `vercel.json` marca `/_astro/*` como `immutable` por um ano. Sem isso, as fotos da próxima visita não vêm do cache. O `astro preview` manda `no-cache`, então não serve para testar cache.
- **Segurança:** o `vercel.json` também manda `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` e `X-Frame-Options: DENY` (o site não abre dentro de `iframe`).
- **Celular:** o botão do cabeçalho mostra só o ícone do WhatsApp (o texto "Contato" fica oculto na tela, mas é lido por leitores de tela), porque o botão "Contato" do topo aparece logo abaixo. Grupos de botões põem o principal (WhatsApp) numa linha inteira e dividem a seguinte entre os outros, em vez de deixar um botão sozinho na quebra. Na lista de áreas da home, a miniatura fica ao lado do nome e o resumo ocupa a largura toda. O cabeçalho tem fundo opaco, sem transparência nem `blur`: o Safari do iOS 26 pinta a área atrás da barra de status com a cor do cabeçalho fixo, e com fundo translúcido o conteúdo rolado aparecia ali.
- **Miniatura de cada área na lista da home:** o trabalho mais novo da área, que é a última entrada dela em `works.json` (`newestWork`). O `cover` de `areas.ts` serve só para a imagem de compartilhamento da página da área.
- **Galeria recolhida:** mostra três linhas por tamanho de tela (6, 9 ou 12 fotos), só com CSS, até clicar em "Ver mais". As outras ficam no HTML, mas ocultas, para não disputarem banda com o primeiro carregamento. O Lighthouse acusou isso: as fotos "lazy" num raio de cerca de 2500 px da tela baixavam junto com as fontes. O CSS conta os filhos do HTML (`nth-child`), então o filtro não pode usar animação de saída: com `AnimatePresence`, os itens antigos ficavam no HTML e escondiam os novos. Os itens só entram com animação CSS depois que a pessoa filtra ou clica em "Ver mais".
- **Contraste:** texto branco em botão vermelho usa `--accent` (#cf3d27, contraste 4,8). `--accent-strong` só para texto sobre fundo escuro.
- **Imagens** ficam em `src/assets/works/<área>/<categoria>-NN.jpg`, com lado maior de até 1600 px. A galeria gera só WebP para o build continuar rápido. `<Picture>` (hero, sobre, cards) gera AVIF e WebP. O `sizes` de cada imagem é a largura medida no layout (colunas, margens e o container, que para de crescer com 1376 px de tela), não uma porcentagem da tela: com `50vw`, um celular de 412 px baixava a miniatura de 540 px em vez da de 360. Se o layout mudar, medir de novo.
- **Fontes** pela Fonts API do Astro (Fontsource), servidas pelo próprio site, com fallback ajustado para não deslocar o layout: Instrument Serif (títulos) e Inter (texto).
- **`compressHTML: true`.** O padrão do Astro 7 (`'jsx'`) apaga o espaço entre texto e tag quando há quebra de linha, e isso cola palavras.
- **`trailingSlash: 'always'`.** Todo link interno termina com `/`.
- **Idioma:** URLs, textos e nomes de arquivo de imagem em português (são conteúdo e contam para SEO). Código, comentários e identificadores em inglês.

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

## Adicionar um trabalho

1. Salvar a foto em `src/assets/works/<área>/<categoria>-NN.jpg`, com lado maior de até 1600 px.
2. Adicionar a entrada no fim de `src/data/works.json` (a ordem do arquivo é a ordem de chegada; a última entrada de cada área vira a miniatura dela na home) com `area`, `category`, `image`, `alt` e `featured` (`true` para poder aparecer na colagem da home).
3. Se a categoria for nova, incluir em `categories` da área em `src/data/areas.ts`.

O build falha com mensagem clara se a imagem não existir, se `area` ou `category` não existirem em `areas.ts` (um erro de digitação esconderia o trabalho do site) ou se uma área ficar sem nenhum trabalho com `featured: true`.

## Comandos

- `make dev`: servidor local.
- `make build` e `make preview`: build de produção e servidor do build.
- `make check`: tipos (`astro check`) e formatação (Prettier). Rodar antes de commitar.
- `make format`: formata o código com Prettier.
- `make production`: merge da branch atual na `main` e push. Só rodar com pedido explícito.

## Diagnóstico do site antigo (Carrd, dez/2026)

- Plano grátis: selo "Made with Carrd" e endereço `.carrd.co`.
- Link de WhatsApp da home quebrado (`%Vim`, `or%20C3%A7amento`).
- Erros de português: "Desehos", "Costumizaçõs", "custura". Título "CatálogoArtístico". Legendas das galerias com lorem ipsum do template.
- Três Instagrams (`olslompo`, `nikotatoo`, `nico_slompo`) e um TikTok, sem dizer qual é o principal. Não cita a cidade.
- Planos do Carrd: Pro Lite US$ 9/ano (tira o selo), Pro Standard US$ 19/ano (domínio, analytics, código embutido), Pro Plus US$ 49/ano.

## Pendências (confirmar com o dono)

- Endereço: se ele atende num endereço fixo e se quer divulgá-lo. Com rua e CEP, o JSON-LD fica completo e o Google Business Profile pode mostrar o ateliê no mapa; sem eles, o perfil vira de área de atendimento (Curitiba).
- TikTok: o link do Carrd (`vm.tiktok.com/ZMLaYGNXP/`) abre a página inicial do TikTok, não um perfil (testado em 18/12/2026, fora do app). Pedir o @ dele, trocar `site.tiktokUrl` pela URL do perfil e voltar com ela para o `sameAs` do JSON-LD, de onde saiu.
- `alt` que citam obra ou personagem pelo nome, para aparecer em buscas como "tatuagem fairy tail": fogueira de Dark Souls, espada Kusabimaru de Sekiro, Fairy Tail, Spamton de Deltarune, Iemanjá e Oxóssi, Simpsons, álbum Clancy do Twenty One Pilots e Homem-Aranha. Confirmar com ele, principalmente os orixás.
- Domínio: registrar no Registro.br (cerca de R$ 40/ano) e ligar na Vercel. O `site` e a indexação mudam sozinhos no próximo deploy. Se não for `atelieslompo.com.br`, trocar também o valor padrão em `astro.config.mjs`.
- Instagram principal (hoje `@olslompo`) e se `@nico_slompo` entra no site.
- Nome dele na seção Sobre (o Carrd não cita).
- Revisar os `alt` das fotos (escritos por nós a partir das imagens).
- Fotos em resolução maior. Quatro ficaram de fora por serem pequenas demais: leão amigurumi, boneca de pano, capa de isqueiro e um chaveiro.
- Site `artesanatos.carrd.co` (o "Ver mais" do Carrd de artesanato) ficou de fora da importação: texto "Em um estilo clássico, bonecas, bolsas e enfeites perfeitos para presentear ou deixar sua casa mais bonita." e 8 fotos em Bolsas (2), Porta-sacolas (1) e Bonecas (5). O Carrd só tem versões pequenas delas (274 px de largura em 7); pedir as originais antes de incluir.
- Como ele vai publicar fotos novas sem mexer em código (CMS como Decap, Keystatic ou Sanity).
- Google Search Console e Google Business Profile depois do domínio.
