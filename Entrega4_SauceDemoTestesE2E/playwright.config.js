// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Configuração dos testes E2E do Swag Labs (Entrega 4).
 * Navegadores do ambiente de teste (Tabela 4 do Plano de Teste): Firefox e Brave.
 * O Brave é baseado em Chromium; para usá-lo, defina a variável BRAVE_PATH com o
 * caminho do executável. Sem ela, o projeto "chromium" cobre o mesmo motor.
 */
const projects = [
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
];

if (process.env.BRAVE_PATH) {
  projects.push({
    name: 'brave',
    use: { ...devices['Desktop Chrome'], launchOptions: { executablePath: process.env.BRAVE_PATH } },
  });
}

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  retries: 0,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'resultados/resultados.json' }],
  ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects,
});
