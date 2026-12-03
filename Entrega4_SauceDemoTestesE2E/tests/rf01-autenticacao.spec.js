// RF-01 — Autenticar usuários
// O sistema deve permitir o acesso à loja apenas a usuários cadastrados e não bloqueados,
// informar o motivo de cada recusa e encerrar a sessão no logout.
const { test, expect } = require('@playwright/test');
const { LoginPage, InventarioPage } = require('../pages/paginas');

const MSG_CREDENCIAIS = 'Epic sadface: Username and password do not match any user in this service';

test.describe('RF-01 — Autenticar usuários', () => {
  let login;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    await login.abrir();
  });

  test.describe('CEN-01.01 — Login com credenciais válidas', () => {
    test('CT-001 validar o login com credenciais válidas do usuário padrão', async ({ page }) => {
      await expect(login.senha).toHaveAttribute('type', 'password'); // senha mascarada
      await login.entrar('standard_user');
      const inventario = new InventarioPage(page);
      await expect(page).toHaveURL(/inventory\.html/);
      await expect(inventario.titulo).toHaveText('Products');
      await expect(inventario.itens).toHaveCount(6);
    });
  });

  test.describe('CEN-01.02 — Login com credenciais inválidas', () => {
    const casos = [
      { id: 'CT-004', titulo: 'senha incorreta', usuario: 'standard_user', senha: 'senha123' },
      { id: 'CT-005', titulo: 'usuário inexistente', usuario: 'usuario_teste', senha: 'secret_sauce' },
      { id: 'CT-006', titulo: 'usuário em letras maiúsculas', usuario: 'STANDARD_USER', senha: 'secret_sauce' },
    ];
    for (const c of casos) {
      test(`${c.id} tentar o login com ${c.titulo}`, async ({ page }) => {
        await login.entrar(c.usuario, c.senha);
        await expect(login.erro).toHaveText(MSG_CREDENCIAIS);
        await expect(page).not.toHaveURL(/inventory\.html/);
      });
    }
  });

  test.describe('CEN-01.03 — Campos obrigatórios do login', () => {
    test('CT-007 clicar em Login com os dois campos vazios', async () => {
      await login.botaoLogin.click();
      await expect(login.erro).toHaveText('Epic sadface: Username is required');
    });

    test('CT-008 clicar em Login sem informar a senha', async () => {
      await login.usuario.fill('standard_user');
      await login.botaoLogin.click();
      await expect(login.erro).toHaveText('Epic sadface: Password is required');
    });

    test('CT-010 fechar a mensagem de erro no botão X', async () => {
      await login.botaoLogin.click();
      await expect(login.erro).toBeVisible();
      await login.fecharErro.click();
      await expect(login.erro).toBeHidden();
    });
  });

  test.describe('CEN-01.04 — Usuário bloqueado', () => {
    test('CT-011 tentar o login com usuário bloqueado', async ({ page }) => {
      await login.entrar('locked_out_user');
      await expect(login.erro).toHaveText('Epic sadface: Sorry, this user has been locked out.');
      await expect(page).not.toHaveURL(/inventory\.html/);
    });
  });

  test.describe('CEN-01.05 — Logout e encerramento da sessão', () => {
    test('CT-012 fazer logout pelo menu lateral', async ({ page }) => {
      await login.entrar('standard_user');
      await new InventarioPage(page).sair();
      await expect(login.botaoLogin).toBeVisible();
      await expect(login.usuario).toHaveValue('');
      await expect(login.senha).toHaveValue('');
    });

    test('CT-013 usar o botão Voltar do navegador após o logout', async ({ page }) => {
      await login.entrar('standard_user');
      await new InventarioPage(page).sair();
      await page.goBack();
      await expect(login.erro).toHaveText(
        "Epic sadface: You can only access '/inventory.html' when you are logged in."
      );
    });

    test('CT-057 acessar o catálogo pela URL sem login', async ({ page }) => {
      await page.goto('/inventory.html');
      await expect(login.erro).toHaveText(
        "Epic sadface: You can only access '/inventory.html' when you are logged in."
      );
    });
  });
});
