# Entrega 4 — Testes de sistema (E2E) do Swag Labs com Playwright

Disciplina de Teste de Software · Engenharia de Software, 3º período · UVV
Aluno: Miguel Astori Almonfrey · Professora: Gabriela Martins de Jesus
Sistema em teste: https://www.saucedemo.com/

## Requisitos validados

| Requisito | Arquivo | Casos automatizados |
| --- | --- | --- |
| RF-01 — Autenticar usuários | `tests/rf01-autenticacao.spec.js` | CT-001, CT-004 a CT-008, CT-010 a CT-013, CT-057 (11) |
| RF-03 — Gerenciar o carrinho | `tests/rf03-carrinho.spec.js` | CT-026 a CT-035 (10) |
| RF-04 — Concluir a compra | `tests/rf04-checkout.spec.js` | CT-036 a CT-045, CT-048 a CT-051 (14) |

São 35 casos, e os IDs são os do Projeto de Casos de Teste (entrega 2). Cada caso roda no Firefox e no Chromium, o que dá 70 execuções. O Brave pode entrar como terceiro navegador (veja abaixo).

Os casos marcados com `@defeito-conhecido` (CT-032, CT-041, CT-050 e CT-051) verificam o comportamento correto em situações em que o site tem falhas intencionais (perfil `error_user`) ou em que o resultado esperado foi assumido (CT-050). A reprovação deles registra uma inconsistência no relatório.

## Estrutura

```
playwright.config.js   URL base, navegadores, relatórios e evidências
pages/paginas.js       Page Objects (login, catálogo, carrinho, checkout)
tests/*.spec.js        um arquivo por requisito
```

## Como executar

Requer Node.js 18 ou superior.

```bash
npm install
npx playwright install firefox chromium   # baixa os navegadores (só na primeira vez)
npm test                                   # executa todos os casos
npm run test:sem-defeitos-conhecidos       # executa sem os casos @defeito-conhecido
npm run report                             # abre o relatório HTML da última execução
```

Para incluir o Brave, informe o caminho do executável:

```bash
# Linux (Fedora)
BRAVE_PATH=/usr/bin/brave-browser npm test
# Windows (PowerShell)
$env:BRAVE_PATH="C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe"; npm test
```

Evidências geradas a cada execução:

- `playwright-report/`: relatório HTML, com captura de tela e trace dos casos que falharem;
- `resultados/resultados.json`: resultado de cada caso, usado para preencher o relatório da entrega.
