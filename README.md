# Módulo 34 — testes end-to-end

Exercício de Cypress com uma agenda local isolada: cadastrar, alterar e excluir contatos fictícios. Os dados da agenda vivem apenas na memória da página; recarregar a página reinicia o exercício. Nenhum teste altera o antigo serviço externo.

## Executar

Requer Node.js 22 ou superior.

```bash
npm ci
npm start
```

A aplicação está disponível em http://127.0.0.1:4173.

## Testes automatizados

Com o servidor manual desligado, execute (o próprio runner inicia o servidor):

```bash
npm test
npm run cypress:open
```

Também há uma suíte independente de Chromium/Playwright:

```bash
npx playwright install chromium
npm run test:browser
```

A suíte cobre inclusão, edição, exclusão, formulário inválido e renderização de conteúdo como texto.

## Resultado da revisão (22/12/2026)

Os cinco testes da suíte Playwright passaram no Chromium local. Apesar do bloqueio HTTP 403 no download local do executável Cypress, as duas suítes foram executadas com sucesso no [GitHub Actions](https://github.com/ChaosXS/modulo34/actions/runs/51154591797). O workflow está configurado para repetir os testes a cada push e pull request.
