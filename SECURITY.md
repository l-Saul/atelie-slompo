# Segurança

## Como reportar uma falha

Use o reporte privado do GitHub: aba **Security** do repositório, botão **Report a vulnerability**. Não abra issue pública com os detalhes da falha. Conte o que acontece, como reproduzir e o que fica exposto.

## O que está coberto

A versão em produção, em `https://atelie-slompo.vercel.app`, publicada a partir da branch `main`.

## Como o site se protege

- **Site estático:** cada página é HTML pronto no build. Não há servidor de aplicação, login, banco, formulário nem segredo. O contato sai do site pelo link do WhatsApp.
- **Medição sem cookie:** o Web Analytics e o Speed Insights da Vercel não gravam cookie nem identificam a pessoa.
- **Cabeçalhos:** o `vercel.json` manda `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` e `X-Frame-Options: DENY`.
- **Segredos:** o GitHub procura segredo em todo push e recusa o push que tiver um.

## Dependências

- O GitHub Actions roda `npm audit --omit=dev --audit-level=moderate` em todo push. Falha nova deixa o push vermelho.
- O Dependabot avisa de falha conhecida nas dependências e abre, toda segunda, um PR contra a `main` com as atualizações de npm e do GitHub Actions.
- Quando a correção de uma dependência indireta ainda não chegou ao pacote que a usa, o `overrides` do `package.json` força a versão corrigida. O caso atual está em [docs/decisoes.md](docs/decisoes.md).
