# Conteúdo

As regras de texto estão no [CLAUDE.md](../CLAUDE.md#textos). Aqui ficam o que já mudou em relação ao original e como adicionar um trabalho.

## Correções e acréscimos ao original

- Correções feitas: "Desehos" → "Desenhos", "Costumizaçõs" → "Customizações", "custura" → "costura", "servicos" → "serviços". "Desehos, pinturas e que telas mais a arte..." virou "Desenhos, pinturas, telas e o que mais a arte..." (interpretação, confirmar com ele).
- Único acréscimo: a mensagem de WhatsApp aberta por uma foto termina com "Referência: <alt da foto>", para ele saber de qual trabalho se trata.

## Adicionar um trabalho

1. Salvar a foto em `src/assets/works/<área>/<categoria>-NN.jpg`, com lado maior de até 1600 px.
2. Adicionar a entrada no fim de `src/data/works.json` (a ordem do arquivo é a ordem de chegada; a última entrada de cada área vira a miniatura dela na home) com `area`, `category`, `image`, `alt` e `featured` (`true` para poder aparecer na colagem da home).
3. Se a categoria for nova, incluir em `categories` da área em `src/data/areas.ts`.

O build falha com mensagem clara se a imagem não existir, se `area` ou `category` não existirem em `areas.ts` (um erro de digitação esconderia o trabalho do site) ou se uma área ficar sem nenhum trabalho com `featured: true`.
