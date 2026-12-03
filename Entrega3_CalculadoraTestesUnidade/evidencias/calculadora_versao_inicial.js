class Calculadora {
  #validar(...valores) {
    for (const v of valores) {
      if (typeof v !== 'number') {
        throw new TypeError('Os operandos devem ser números');
      }
    }
  }

  somar(a, b) {
    this.#validar(a, b);
    return a + b;
  }

  subtrair(a, b) {
    this.#validar(a, b);
    return a - b;
  }

  multiplicar(a, b) {
    this.#validar(a, b);
    return a * b;
  }

  dividir(a, b) {
    this.#validar(a, b);
    if (b === 0) {
      throw new Error('Divisão por zero não é permitida');
    }
    return a / b;
  }

  potencia(base, expoente) {
    this.#validar(base, expoente);
    return base ** expoente;
  }

  raizQuadrada(a) {
    this.#validar(a);
    if (a < 0) {
      throw new Error('Não existe raiz quadrada real de número negativo');
    }
    return Math.sqrt(a);
  }
}

module.exports = Calculadora;
