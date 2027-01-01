---
template: exercise
title: Programação avançada
level: 3
exercise: 1
category: microbit
tags: ['microbit']
description: Escolha o projeto de exemplo que mais lhe interessa e comece já!
---

### Entradas e saídas - Trabalhe com entradas e saídas do mundo real.

🔗 [Entrada de botão + saída de ícone](https://makecode.microbit.org/projects/button-icons)
🔗 [Animação de LED – coração piscando](https://makecode.microbit.org/projects/flashing-heart)

---

### Loops - Use loops forever para repetir animações ou ações.

🔗 [Exemplos de loops forever](https://makecode.microbit.org/#editor)

---

### Condições (lógica if-else) - Responda a presses de botão ou valores de sensor com condições.

🔗 [Exemplo de botão pressionado if-else](https://makecode.microbit.org/reference/input/on-button-pressed)

---

### Projetos mais avançados

### 1. **Simulador de dado** - Agite o micro:bit para rolar um dado digital.

🔗 [Simulador de dado – projeto MakeCode](https://makecode.microbit.org/projects/virtual-dice)

### 2. **Termômetro** - Mostre ícones para quente/frio dependendo da temperatura.

🔗 [Temperatura – projeto MakeCode](https://makecode.microbit.org/reference/input/temperature)

### 3. **Contador de passos** - Use o acelerômetro para rastrear movimento e contar passos.

🔗 [Contador de passos – projeto MakeCode](https://makecode.microbit.org/projects/step-counter)

### 4. **Controle baseado em gestos** - Detecte gestos como inclinar, sacudir ou virar para cima/baixo.

🔗 [Exemplo de alarme por inclinação – projeto MakeCode](https://makecode.microbit.org/projects/tilt-alarm)

---

### Dicas para explorar

- Tente combinar loops com condições
- Teste novos blocos no playground MakeCode
- Leia valores de `input.acceleration()`, `input.temperature()` e mais

## Mini projeto guiado: dado acionado por movimento

Crie um dado que mostre um número de 1 a 6 quando você agitar o micro:bit:

🔗 [MakeCode: tutorial do dado com imagens dos blocos e simulador](https://makecode.microbit.org/projects/dice)

1. Em **Entrada**, encontre **ao agitar**. Esse evento inicia o código quando o micro:bit detecta um movimento.
2. Em **Matemática**, encontre **escolher aleatório de 0 a 10** e mude os limites para **1** e **6**. O bloco aleatório escolhe um resultado possível.
3. Em **Básico**, encontre **mostrar número** e coloque o bloco aleatório no espaço do número.
4. Teste no simulador ou agite o micro:bit real. Se o resultado sair de 1 a 6, confira os números do bloco Matemática.

**Precisa de ajuda?** Primeiro faça o evento de agitação mostrar um número fixo. Depois substitua o número por **escolher aleatório**.  
**Pronto para avançar?** Adicione uma animação curta antes do resultado ou anote os pontos e organize um torneio de dados.

### Verificação rápida

- Onde fica o evento de agitação e por que ele é um evento?
- Por que o bloco aleatório usa 1 e 6?
- O que **mostrar número** faz com o valor recebido?
