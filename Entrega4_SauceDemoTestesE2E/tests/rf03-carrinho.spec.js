// RF-03 — Gerenciar o carrinho
// O sistema deve permitir adicionar e remover produtos, manter a contagem do ícone do
// carrinho igual ao número de itens e exibir no carrinho os mesmos dados do catálogo.
const { test, expect } = require('@playwright/test');
const { LoginPage, InventarioPage, CarrinhoPage } = require('../pages/paginas');

const PRODUTOS = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

async function entrarComo(page, usuario = 'standard_user') {
  const login = new LoginPage(page);
  await login.abrir();
  await login.entrar(usuario);
  await expect(page).toHaveURL(/inventory\.html/);
  return new InventarioPage(page);
}

test.describe('RF-03 — Gerenciar o carrinho', () => {
  test.describe('CEN-03.01 — Adicionar itens ao carrinho (valor-limite 0, 1 e 6)', () => {
    test('CT-026 verificar o carrinho sem itens', async ({ page }) => {
      const inv = await entrarComo(page);
      await expect(inv.badge).toHaveCount(0);
      await inv.abrirCarrinho();
      const carrinho = new CarrinhoPage(page);
      await expect(carrinho.itens).toHaveCount(0);
      await expect(carrinho.continuarComprando).toBeVisible();
      await expect(carrinho.checkout).toBeVisible();
    });

    test('CT-027 adicionar um produto ao carrinho', async ({ page }) => {
      const inv = await entrarComo(page);
      await inv.adicionar('Sauce Labs Backpack');
      await expect(inv.badge).toHaveText('1');
      await expect(inv.botaoRemover('Sauce Labs Backpack')).toBeVisible();
    });

    test('CT-028 adicionar todos os produtos ao carrinho', async ({ page }) => {
      const inv = await entrarComo(page);
      await inv.adicionar(...PRODUTOS);
      await expect(inv.badge).toHaveText('6');
      for (const p of PRODUTOS) await expect(inv.botaoRemover(p)).toBeVisible();
    });
  });

  test.describe('CEN-03.02 — Remover itens do carrinho', () => {
    test('CT-029 remover um item pelo catálogo', async ({ page }) => {
      const inv = await entrarComo(page);
      await inv.adicionar('Sauce Labs Backpack', 'Sauce Labs Bike Light');
      await expect(inv.badge).toHaveText('2');
      await inv.remover('Sauce Labs Bike Light');
      await expect(inv.badge).toHaveText('1');
      await expect(inv.botaoAdicionar('Sauce Labs Bike Light')).toBeVisible();
    });

    test('CT-030 remover um item na página do carrinho', async ({ page }) => {
      const inv = await entrarComo(page);
      await inv.adicionar('Sauce Labs Backpack', 'Sauce Labs Bike Light');
      await inv.abrirCarrinho();
      await inv.remover('Sauce Labs Backpack');
      const carrinho = new CarrinhoPage(page);
      await expect(carrinho.item('Sauce Labs Backpack')).toHaveCount(0);
      await expect(carrinho.itens).toHaveCount(1);
      await expect(inv.badge).toHaveText('1');
    });

    test('CT-031 remover o último item do carrinho', async ({ page }) => {
      const inv = await entrarComo(page);
      await inv.adicionar('Sauce Labs Backpack');
      await inv.abrirCarrinho();
      await inv.remover('Sauce Labs Backpack');
      await expect(new CarrinhoPage(page).itens).toHaveCount(0);
      await expect(inv.badge).toHaveCount(0);
    });

    test('CT-032 remover um item pelo catálogo com o perfil error_user @defeito-conhecido', async ({ page }) => {
      const inv = await entrarComo(page, 'error_user');
      await inv.adicionar('Sauce Labs Backpack');
      await expect(inv.badge).toHaveText('1');
      await inv.remover('Sauce Labs Backpack');
      await expect(inv.badge).toHaveCount(0);
    });
  });

  test.describe('CEN-03.03 — Conteúdo e navegação do carrinho', () => {
    test('CT-033 conferir os dados dos itens no carrinho', async ({ page }) => {
      const inv = await entrarComo(page);
      await inv.adicionar('Sauce Labs Backpack', 'Sauce Labs Onesie');
      await inv.abrirCarrinho();
      const carrinho = new CarrinhoPage(page);
      await expect(carrinho.nomes).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Onesie']);
      await expect(carrinho.quantidades).toHaveText(['1', '1']);
      await expect(carrinho.precos).toHaveText(['$29.99', '$7.99']);
    });

    test('CT-034 voltar ao catálogo pelo carrinho', async ({ page }) => {
      const inv = await entrarComo(page);
      await inv.adicionar('Sauce Labs Backpack', 'Sauce Labs Onesie');
      await inv.abrirCarrinho();
      await new CarrinhoPage(page).continuarComprando.click();
      await expect(page).toHaveURL(/inventory\.html/);
      await expect(inv.badge).toHaveText('2');
      await expect(inv.botaoRemover('Sauce Labs Backpack')).toBeVisible();
      await expect(inv.botaoRemover('Sauce Labs Onesie')).toBeVisible();
    });

    test('CT-035 recarregar a página com itens no carrinho', async ({ page }) => {
      const inv = await entrarComo(page);
      await inv.adicionar('Sauce Labs Backpack', 'Sauce Labs Onesie');
      await inv.abrirCarrinho();
      await page.reload();
      await expect(new CarrinhoPage(page).itens).toHaveCount(2);
      await expect(inv.badge).toHaveText('2');
    });
  });
});
