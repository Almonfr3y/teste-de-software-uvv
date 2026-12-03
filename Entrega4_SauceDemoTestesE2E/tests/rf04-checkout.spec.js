// RF-04 — Concluir a compra
// O sistema deve exigir nome, sobrenome e CEP do comprador, exibir um resumo com subtotal,
// taxa de 8% e total corretos e confirmar o pedido ao final, esvaziando o carrinho.
const { test, expect } = require('@playwright/test');
const { LoginPage, InventarioPage, CarrinhoPage, CheckoutPage } = require('../pages/paginas');

const COMPRADOR = { nome: 'Maria', sobrenome: 'Silva', cep: '29100-000' };

/** Faz login, adiciona os produtos e abre a tela "Checkout: Your Information". */
async function iniciarCheckout(page, produtos, usuario = 'standard_user') {
  const login = new LoginPage(page);
  await login.abrir();
  await login.entrar(usuario);
  const inv = new InventarioPage(page);
  await inv.adicionar(...produtos);
  await inv.abrirCarrinho();
  await new CarrinhoPage(page).checkout.click();
  const checkout = new CheckoutPage(page);
  await expect(checkout.titulo).toHaveText('Checkout: Your Information');
  return checkout;
}

test.describe('RF-04 — Concluir a compra', () => {
  test.describe('CEN-04.01 — Informações do comprador (tabela de decisão)', () => {
    test('CT-036 avançar com todos os campos preenchidos', async ({ page }) => {
      const checkout = await iniciarCheckout(page, ['Sauce Labs Backpack']);
      await checkout.preencher(COMPRADOR);
      await expect(checkout.titulo).toHaveText('Checkout: Overview');
    });

    const camposObrigatorios = [
      { id: 'CT-037', titulo: 'com todos os campos vazios', dados: {}, erro: 'Error: First Name is required' },
      { id: 'CT-038', titulo: 'sem o nome', dados: { sobrenome: 'Silva', cep: '29100-000' }, erro: 'Error: First Name is required' },
      { id: 'CT-039', titulo: 'sem o sobrenome', dados: { nome: 'Maria', cep: '29100-000' }, erro: 'Error: Last Name is required' },
      { id: 'CT-040', titulo: 'sem o CEP', dados: { nome: 'Maria', sobrenome: 'Silva' }, erro: 'Error: Postal Code is required' },
    ];
    for (const c of camposObrigatorios) {
      test(`${c.id} avançar ${c.titulo}`, async ({ page }) => {
        const checkout = await iniciarCheckout(page, ['Sauce Labs Backpack']);
        await checkout.preencher(c.dados);
        await expect(checkout.erro).toHaveText(c.erro);
        await expect(checkout.titulo).toHaveText('Checkout: Your Information');
      });
    }

    test('CT-041 preencher o sobrenome com o perfil error_user @defeito-conhecido', async ({ page }) => {
      const checkout = await iniciarCheckout(page, ['Sauce Labs Backpack'], 'error_user');
      await checkout.sobrenome.fill('Silva');
      await expect(checkout.sobrenome).toHaveValue('Silva');
      await checkout.preencher({ nome: 'Maria', cep: '29100-000' });
      await expect(checkout.titulo).toHaveText('Checkout: Overview');
    });

    test('CT-042 cancelar na tela de informações', async ({ page }) => {
      const checkout = await iniciarCheckout(page, ['Sauce Labs Backpack']);
      await checkout.cancelar.click();
      await expect(page).toHaveURL(/cart\.html/);
      await expect(new CarrinhoPage(page).item('Sauce Labs Backpack')).toHaveCount(1);
    });
  });

  test.describe('CEN-04.02 — Resumo do pedido (valor-limite 1, 2 e 6 itens)', () => {
    const resumos = [
      { id: 'CT-043', titulo: 'um item', produtos: ['Sauce Labs Backpack'],
        subtotal: '$29.99', taxa: '$2.40', total: '$32.39' },
      { id: 'CT-044', titulo: 'dois itens', produtos: ['Sauce Labs Backpack', 'Sauce Labs Bike Light'],
        subtotal: '$39.98', taxa: '$3.20', total: '$43.18' },
      { id: 'CT-045', titulo: 'todos os itens',
        produtos: ['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt',
          'Sauce Labs Fleece Jacket', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)'],
        subtotal: '$129.94', taxa: '$10.40', total: '$140.34' },
    ];
    for (const r of resumos) {
      test(`${r.id} conferir os valores com ${r.titulo}`, async ({ page }) => {
        const checkout = await iniciarCheckout(page, r.produtos);
        await checkout.preencher(COMPRADOR);
        await expect(checkout.subtotal).toHaveText(`Item total: ${r.subtotal}`);
        await expect(checkout.taxa).toHaveText(`Tax: ${r.taxa}`);
        await expect(checkout.total).toHaveText(`Total: ${r.total}`);
      });
    }
  });

  test.describe('CEN-04.03 — Finalização do pedido (transição de estados)', () => {
    test('CT-048 finalizar o pedido', async ({ page }) => {
      const checkout = await iniciarCheckout(page, ['Sauce Labs Backpack']);
      await checkout.preencher(COMPRADOR);
      await checkout.finalizar.click();
      await expect(checkout.titulo).toHaveText('Checkout: Complete!');
      await expect(checkout.mensagemFinal).toHaveText('Thank you for your order!');
      await expect(new InventarioPage(page).badge).toHaveCount(0);
    });

    test('CT-049 voltar ao catálogo após a confirmação', async ({ page }) => {
      const checkout = await iniciarCheckout(page, ['Sauce Labs Backpack']);
      await checkout.preencher(COMPRADOR);
      await checkout.finalizar.click();
      await checkout.voltarAoInicio.click();
      const inv = new InventarioPage(page);
      await expect(page).toHaveURL(/inventory\.html/);
      await expect(inv.badge).toHaveCount(0);
      await expect(inv.botaoAdicionar('Sauce Labs Backpack')).toBeVisible();
    });

    test('CT-050 tentar o checkout com o carrinho vazio @defeito-conhecido', async ({ page }) => {
      // Resultado esperado assumido (o site não especifica): não deve ser possível
      // concluir um pedido sem itens.
      const checkout = await iniciarCheckout(page, []);
      await checkout.preencher(COMPRADOR);
      await expect(checkout.finalizar).toHaveCount(0);
    });

    test('CT-051 finalizar o pedido com o perfil error_user @defeito-conhecido', async ({ page }) => {
      const checkout = await iniciarCheckout(page, ['Sauce Labs Backpack'], 'error_user');
      await checkout.preencher(COMPRADOR);
      await checkout.finalizar.click();
      await expect(checkout.mensagemFinal).toHaveText('Thank you for your order!');
    });
  });
});
