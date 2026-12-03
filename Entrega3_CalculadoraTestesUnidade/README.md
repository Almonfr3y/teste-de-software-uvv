# Entrega 3 — Calculadora com testes de unidade automatizados

Disciplina de Teste de Software · Engenharia de Software, 3º período · UVV
Aluno: Miguel Astori Almonfrey · Professora: Gabriela Martins de Jesus

O sistema (classe `Calculadora`) e os testes foram criados com apoio de IA, conforme a opção "IA" da atividade.

## Requisitos testados

| Requisito | Descrição |
| --- | --- |
| RF-01 | Somar, subtrair, multiplicar e dividir, com resultado arredondado a no máximo 10 casas decimais e zero sempre sem sinal. |
| RF-02 | Divisão por zero lança o erro "Divisão por zero não é permitida". |
| RF-03 | Operandos que não sejam números finitos lançam `TypeError` com a mensagem "Os operandos devem ser números finitos". |
| RF-04 | Potência e raiz quadrada; raiz de negativo lança "Não existe raiz quadrada real de número negativo". |
| RF-05 | Resultado infinito lança "Resultado fora do intervalo suportado"; resultado indefinido (NaN) lança "Resultado indefinido". |

## Estrutura

```
src/calculadora.js                      código da calculadora (versão final)
tests/calculadora.test.js               42 testes de unidade (Jest)
evidencias/calculadora_versao_inicial.js primeira versão gerada pela IA
evidencias/execucao_versao_inicial.txt   execução na primeira versão (19 falhas)
evidencias/execucao_versao_final.txt     execução na versão final (42 aprovados, 100% de cobertura)
```

Os testes seguem a estrutura Requisito → Cenário → Caso de teste: cada `describe` externo é um requisito (RF-NN), cada `describe` interno é um cenário (CEN-NN.NN) e cada `test` é um caso (CT-U-NNN).

## Como executar

Requer Node.js 18 ou superior.

```bash
npm install
npm test                 # executa os 42 testes
npm run test:coverage    # executa e mostra a cobertura de código
```
