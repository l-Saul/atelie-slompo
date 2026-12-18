# Projeto

## Estado

Estado em dez/2026: demo para apresentar ao dono do ateliê, publicada na Vercel em https://atelie-slompo.vercel.app (endereço provisório, sem indexação). Textos, fotos e dados de contato ainda precisam da aprovação dele (ver Pendências).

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
