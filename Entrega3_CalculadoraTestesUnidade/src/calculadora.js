/**
 * Calculadora — Entrega 3 da disciplina de Teste de Software (UVV).
 * Código gerado com apoio de IA e revisado pelo aluno.
 *
 * Regras (requisitos RF-01 a RF-05 do relatório):
 *  - operandos precisam ser números finitos (RF-03);
 *  - divisão por zero e 0 elevado a expoente negativo lançam erro (RF-02);
 *  - o resultado é arredondado a no máximo 10 casas decimais e o zero
 *    é sempre devolvido sem sinal (RF-01);
 *  - resultados infinitos ou indefinidos lançam erro (RF-05).
 */
const CASAS_DECIMAIS = 10;

class Calculadora {
  #validar(...valores) {
    for (const v of valores) {
      if (typeof v !== 'number' || !Number.isFinite(v)) {
        throw new TypeError('Os operandos devem ser números finitos');
      }
    }
  }

  #resultado(valor) {
    if (Number.isNaN(valor)) {
      throw new Error('Resultado indefinido');
    }
    if (!Number.isFinite(valor)) {
      throw new Error('Resultado fora do intervalo suportado');
    }
    // Acima de 1e15 não há casas decimais representáveis; toFixed não é necessário.
    const arredondado = Math.abs(valor) >= 1e15 ? valor : Number(valor.toFixed(CASAS_DECIMAIS));
    return arredondado === 0 ? 0 : arredondado; // converte -0 em 0
  }

  somar(a, b) {
    this.#validar(a, b);
    return this.#resultado(a + b);
  }

  subtrair(a, b) {
    this.#validar(a, b);
    return this.#resultado(a - b);
  }

  multiplicar(a, b) {
    this.#validar(a, b);
    return this.#resultado(a * b);
  }

  dividir(a, b) {
    this.#validar(a, b);
    if (b === 0) {
      throw new Error('Divisão por zero não é permitida');
    }
    return this.#resultado(a / b);
  }

  potencia(base, expoente) {
    this.#validar(base, expoente);
    if (base === 0 && expoente < 0) {
      throw new Error('Divisão por zero não é permitida');
    }
    return this.#resultado(base ** expoente);
  }

  raizQuadrada(a) {
    this.#validar(a);
    if (a < 0) {
      throw new Error('Não existe raiz quadrada real de número negativo');
    }
    return this.#resultado(Math.sqrt(a));
  }
}

module.exports = Calculadora;
