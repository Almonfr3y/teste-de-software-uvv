/**
 * Testes de unidade da Calculadora — Entrega 3 (Teste de Software, UVV).
 * Organização: Requisito (describe) → Cenário (describe) → Caso de teste (test).
 * IDs no formato CT-U-NNN para não colidir com os casos de sistema (CT-NNN).
 */
const Calculadora = require('../src/calculadora');

let calc;
beforeEach(() => {
  calc = new Calculadora();
});

describe('RF-01 — Operações aritméticas básicas', () => {
  describe('CEN-01.01 — Soma', () => {
    test('CT-U-001 somar dois inteiros positivos', () => {
      expect(calc.somar(2, 3)).toBe(5);
    });
    test('CT-U-002 somar um positivo e um negativo', () => {
      expect(calc.somar(10, -4)).toBe(6);
    });
    test('CT-U-003 somar com zero (elemento neutro)', () => {
      expect(calc.somar(7, 0)).toBe(7);
    });
    test('CT-U-004 somar decimais (0.1 + 0.2 = 0.3)', () => {
      expect(calc.somar(0.1, 0.2)).toBe(0.3);
    });
  });

  describe('CEN-01.02 — Subtração', () => {
    test('CT-U-005 subtrair resultando em positivo', () => {
      expect(calc.subtrair(10, 4)).toBe(6);
    });
    test('CT-U-006 subtrair resultando em negativo', () => {
      expect(calc.subtrair(4, 10)).toBe(-6);
    });
    test('CT-U-007 subtrair decimais (0.3 - 0.1 = 0.2)', () => {
      expect(calc.subtrair(0.3, 0.1)).toBe(0.2);
    });
  });

  describe('CEN-01.03 — Multiplicação', () => {
    test('CT-U-008 multiplicar dois inteiros', () => {
      expect(calc.multiplicar(6, 7)).toBe(42);
    });
    test('CT-U-009 multiplicar por número negativo', () => {
      expect(calc.multiplicar(-3, 5)).toBe(-15);
    });
    test('CT-U-010 multiplicar negativo por zero resulta em 0 (sem sinal)', () => {
      expect(calc.multiplicar(-5, 0)).toBe(0);
    });
    test('CT-U-011 multiplicar decimais (1.1 × 3 = 3.3)', () => {
      expect(calc.multiplicar(1.1, 3)).toBe(3.3);
    });
  });

  describe('CEN-01.04 — Divisão', () => {
    test('CT-U-012 dividir com resultado exato', () => {
      expect(calc.dividir(10, 2)).toBe(5);
    });
    test('CT-U-013 dividir com resultado decimal', () => {
      expect(calc.dividir(7, 2)).toBe(3.5);
    });
    test('CT-U-014 dividir com dízima é arredondado a 10 casas', () => {
      expect(calc.dividir(1, 3)).toBe(0.3333333333);
    });
    test('CT-U-015 dividir zero por um número resulta em 0', () => {
      expect(calc.dividir(0, 5)).toBe(0);
    });
  });
});

describe('RF-02 — Divisão por zero', () => {
  describe('CEN-02.01 — Divisor igual a zero', () => {
    test('CT-U-016 dividir número positivo por zero lança erro', () => {
      expect(() => calc.dividir(10, 0)).toThrow('Divisão por zero não é permitida');
    });
    test('CT-U-017 dividir zero por zero lança erro', () => {
      expect(() => calc.dividir(0, 0)).toThrow('Divisão por zero não é permitida');
    });
    test('CT-U-018 dividir por zero negativo (-0) lança erro', () => {
      expect(() => calc.dividir(10, -0)).toThrow('Divisão por zero não é permitida');
    });
  });

  describe('CEN-02.02 — Divisor próximo de zero (valor-limite)', () => {
    test('CT-U-019 dividir por 0.0001 não lança erro', () => {
      expect(calc.dividir(1, 0.0001)).toBe(10000);
    });
  });
});

describe('RF-03 — Validação dos operandos', () => {
  describe('CEN-03.01 — Tipos inválidos', () => {
    test.each([
      ['CT-U-020', 'texto numérico', '2'],
      ['CT-U-021', 'null', null],
      ['CT-U-022', 'undefined', undefined],
      ['CT-U-023', 'booleano', true],
      ['CT-U-024', 'array', [1]],
    ])('%s rejeitar operando do tipo %s', (_id, _desc, valor) => {
      expect(() => calc.somar(valor, 1)).toThrow(TypeError);
      expect(() => calc.somar(valor, 1)).toThrow('Os operandos devem ser números finitos');
    });
  });

  describe('CEN-03.02 — Números não finitos', () => {
    test.each([
      ['CT-U-025', 'NaN', NaN],
      ['CT-U-026', 'Infinity', Infinity],
      ['CT-U-027', '-Infinity', -Infinity],
    ])('%s rejeitar operando %s', (_id, _desc, valor) => {
      expect(() => calc.multiplicar(valor, 2)).toThrow(TypeError);
    });
  });

  describe('CEN-03.03 — Validação em todas as operações', () => {
    test('CT-U-028 todas as operações rejeitam texto', () => {
      expect(() => calc.subtrair('5', 1)).toThrow(TypeError);
      expect(() => calc.dividir(5, '1')).toThrow(TypeError);
      expect(() => calc.potencia('2', 2)).toThrow(TypeError);
      expect(() => calc.raizQuadrada('9')).toThrow(TypeError);
    });
  });
});

describe('RF-04 — Operações avançadas', () => {
  describe('CEN-04.01 — Potência', () => {
    test('CT-U-029 potência com expoente positivo', () => {
      expect(calc.potencia(2, 10)).toBe(1024);
    });
    test('CT-U-030 potência com expoente zero', () => {
      expect(calc.potencia(5, 0)).toBe(1);
    });
    test('CT-U-031 potência com expoente negativo', () => {
      expect(calc.potencia(2, -2)).toBe(0.25);
    });
    test('CT-U-032 potência com expoente fracionário (raiz)', () => {
      expect(calc.potencia(27, 1 / 3)).toBe(3);
    });
    test('CT-U-033 zero elevado a expoente negativo lança erro', () => {
      expect(() => calc.potencia(0, -1)).toThrow('Divisão por zero não é permitida');
    });
  });

  describe('CEN-04.02 — Raiz quadrada', () => {
    test('CT-U-034 raiz de quadrado perfeito', () => {
      expect(calc.raizQuadrada(81)).toBe(9);
    });
    test('CT-U-035 raiz de zero', () => {
      expect(calc.raizQuadrada(0)).toBe(0);
    });
    test('CT-U-036 raiz não exata arredondada a 10 casas', () => {
      expect(calc.raizQuadrada(2)).toBe(1.4142135624);
    });
    test('CT-U-037 raiz de número negativo lança erro', () => {
      expect(() => calc.raizQuadrada(-4)).toThrow('Não existe raiz quadrada real de número negativo');
    });
  });
});

describe('RF-05 — Resultado finito', () => {
  describe('CEN-05.01 — Estouro de capacidade (overflow)', () => {
    test('CT-U-038 multiplicação que excede o maior número lança erro', () => {
      expect(() => calc.multiplicar(1e308, 10)).toThrow('Resultado fora do intervalo suportado');
    });
    test('CT-U-039 soma que excede o maior número lança erro', () => {
      expect(() => calc.somar(Number.MAX_VALUE, Number.MAX_VALUE)).toThrow('Resultado fora do intervalo suportado');
    });
    test('CT-U-040 potência que excede o maior número lança erro', () => {
      expect(() => calc.potencia(10, 400)).toThrow('Resultado fora do intervalo suportado');
    });
  });

  describe('CEN-05.02 — Resultado indefinido', () => {
    test('CT-U-041 raiz cúbica de negativo via potência lança erro', () => {
      expect(() => calc.potencia(-8, 1 / 3)).toThrow('Resultado indefinido');
    });
  });

  describe('CEN-05.03 — Números grandes dentro do limite', () => {
    test('CT-U-042 multiplicação com resultado grande e finito é preservada', () => {
      expect(calc.multiplicar(1e20, 10)).toBe(1e21);
    });
  });
});
