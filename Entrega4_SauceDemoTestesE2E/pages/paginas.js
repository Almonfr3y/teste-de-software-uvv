// Page Objects do Swag Labs: cada classe reúne os seletores e ações de uma tela.
const { expect } = require('@playwright/test');

const SENHA = 'secret_sauce';

/** Converte o nome do produto no sufixo usado nos atributos data-test dos botões. */
const slug = (nome) => nome.toLowerCase().replace(/ /g, '-');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.usuario = page.getByTestId('username');
    this.senha = page.getByTestId('password');
    this.botaoLogin = page.getByTestId('login-button');
    this.erro = page.getByTestId('error');
    this.fecharErro = page.getByTestId('error-button');
  }

  async abrir() {
    await this.page.goto('/');
  }

  async entrar(usuario, senha = SENHA) {
    if (usuario) await this.usuario.fill(usuario);
    if (senha) await this.senha.fill(senha);
    await this.botaoLogin.click();
  }
}

class InventarioPage {
  constructor(page) {
    this.page = page;
    this.titulo = page.locator('.title');
    this.itens = page.locator('.inventory_item');
    this.precos = page.locator('.inventory_item_price');
    this.badge = page.locator('.shopping_cart_badge');
    this.linkCarrinho = page.locator('.shopping_cart_link');
    this.botaoMenu = page.locator('#react-burger-menu-btn');
    this.logout = page.locator('#logout_sidebar_link');
    this.resetApp = page.locator('#reset_sidebar_link');
  }

  botaoAdicionar(produto) {
    return this.page.getByTestId(`add-to-cart-${slug(produto)}`);
  }

  botaoRemover(produto) {
    return this.page.getByTestId(`remove-${slug(produto)}`);
  }

  async adicionar(...produtos) {
    for (const p of produtos) await this.botaoAdicionar(p).click();
  }

  async remover(...produtos) {
    for (const p of produtos) await this.botaoRemover(p).click();
  }

  async abrirCarrinho() {
    await this.linkCarrinho.click();
    await expect(this.page).toHaveURL(/cart\.html/);
  }

  async sair() {
    await this.botaoMenu.click();
    await this.logout.click();
  }
}

class CarrinhoPage {
  constructor(page) {
    this.page = page;
    this.itens = page.locator('.cart_item');
    this.nomes = page.locator('.inventory_item_name');
    this.quantidades = page.locator('.cart_quantity');
    this.precos = page.locator('.inventory_item_price');
    this.continuarComprando = page.getByTestId('continue-shopping');
    this.checkout = page.getByTestId('checkout');
  }

  item(produto) {
    return this.itens.filter({ hasText: produto });
  }
}

class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.titulo = page.locator('.title');
    this.nome = page.getByTestId('firstName');
    this.sobrenome = page.getByTestId('lastName');
    this.cep = page.getByTestId('postalCode');
    this.continuar = page.getByTestId('continue');
    this.cancelar = page.getByTestId('cancel');
    this.erro = page.getByTestId('error');
    this.subtotal = page.locator('.summary_subtotal_label');
    this.taxa = page.locator('.summary_tax_label');
    this.total = page.locator('.summary_total_label');
    this.finalizar = page.getByTestId('finish');
    this.mensagemFinal = page.locator('.complete-header');
    this.voltarAoInicio = page.getByTestId('back-to-products');
  }

  async preencher({ nome = '', sobrenome = '', cep = '' }) {
    if (nome) await this.nome.fill(nome);
    if (sobrenome) await this.sobrenome.fill(sobrenome);
    if (cep) await this.cep.fill(cep);
    await this.continuar.click();
  }
}

module.exports = { LoginPage, InventarioPage, CarrinhoPage, CheckoutPage, SENHA };
