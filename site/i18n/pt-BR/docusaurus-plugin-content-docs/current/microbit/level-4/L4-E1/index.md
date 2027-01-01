---
template: exercise
title: Desafio de programação em grupo
level: 4
exercise: 1
category: microbit
tags: ['microbit']
description: Escolha o projeto de exemplo que mais lhe interessa e comece já!
---

### Objetivo

Aplique seu conhecimento para construir um projeto criativo.

### Projetos em grupo

Colabore em pequenos times para construir sistemas micro:bit criativos e funcionais. Abaixo estão projetos em grupo selecionados, ricos em sensores ou com vários micro:bits, com links oficiais.

---

#### 1. Jogo de mascote virtual

Crie um mascote virtual que mostre necessidades e emoções. Use botões para alimentá-lo/brincar com ele e mantenha-o feliz.

🔗 [Projeto mascote virtual – projeto MakeCode](https://makecode.microbit.org/projects/digital-pet)

**Habilidades usadas:**

- Variáveis
- Interações com botões
- Ícones de LED e loops

---

#### 2. Temporizador de reação (multijogador)

Compita para testar a velocidade de reação! Use dois micro:bits com rádio para iniciar e parar o temporizador.

🔗 [Jogo de tempo de reação – projeto MakeCode](https://makecode.microbit.org/projects/reaction-time)

**Habilidades usadas:**

- Lógica condicional
- Eventos de tempo
- Comunicação por rádio (multidispositivo)

---

#### 3. Sistema de alarme acionado por movimento

Crie um sistema de alarme anti-furto ou de armário que seja acionado quando o movimento for detectado.

🔗 [Projeto de alarme MakeCode](https://makecode.microbit.org/projects/alarm)

**Habilidades usadas:**

- Sensor acelerômetro
- Feedback de som/LED
- Loops condicionais

---

#### 4. Sistema de transmissão de mensagens (estilo walkie-talkie)

Envie mensagens de texto entre micro:bits usando rádio. Exiba-as na grade de LEDs como um mini pager.

🔗 [Mensagens por rádio (chat de texto) – projeto MakeCode](https://learn.microblocks.fun/en/activities/mb-walkie-talkie-en/index.html)

**Habilidades usadas:**

- `radio.sendString()`
- Escutas de eventos
- Rolagem de texto em LEDs

---

#### 5. Jogo de pedra-papel-tesoura

Agite o seu micro:bit para jogar pedra, papel ou tesoura e competir com amigos!

🔗 [Pedra-papel-tesoura – projeto MakeCode](https://makecode.microbit.org/projects/rock-paper-scissors)
🔗 [Guia do Microbit.org](https://microbit.org/projects/make-it-code-it/rock-paper-scissors/)

**Habilidades usadas:**

- Números aleatórios
- Detecção de gestos de agitação
- Exibição de ícones

### Mini projeto guiado: faça do micro:bit seu adversário

Sigam juntos o [tutorial de pedra-papel-tesoura do MakeCode](https://makecode.microbit.org/projects/rock-paper-scissors): ele mostra cada bloco e inclui um simulador. Uma pessoa agita o micro:bit; as outras escolhem pedra, papel ou tesoura. Joguem várias rodadas e anotem os pontos.

1. Em **Entrada**, escolha **ao agitar**. A agitação é o evento que inicia uma rodada.
2. Em **Variáveis**, crie uma variável chamada `hand`. Dentro de **ao agitar**, defina `hand` como **escolher aleatório de 1 a 3** de **Matemática**. Ela guarda uma única escolha durante toda a rodada.
3. Em **Lógica**, adicione **se / senão se / senão** para verificar `hand`: 1 significa pedra, 2 papel e 3 tesoura.
4. Em **Básico**, coloque **mostrar texto** ou **mostrar ícone** em cada ramificação para o micro:bit revelar sua escolha.

Leiam cada linha em voz alta: “Quando agitado, guarde um número aleatório; se for 1, mostre pedra; caso contrário, verifique a próxima opção.” O bloco **se** toma uma decisão, e cada ramificação contém um resultado diferente.

**Precisa de ajuda?** Comece apenas com **ao agitar** e um resultado fixo. Depois adicione o bloco aleatório e, por fim, as três opções.  
**Pronto para avançar?** Adicione um sinal de início ou uma tabela de pontos, ou mude a exibição para que todos reconheçam os símbolos. Façam um torneio amigável e também deem um ponto pela explicação dos blocos.

### Encontre os blocos

No MakeCode, abra a gaveta indicada em cada etapa: **Entrada** para o evento de agitação, **Variáveis** para guardar a escolha, **Matemática** para a escolha aleatória, **Lógica** para as decisões e **Básico** para a exibição. Adicione um bloco por vez e teste a cada mudança.

### Verificação rápida

- Por que precisamos de três resultados aleatórios?
- Qual bloco verifica o resultado escolhido?
- O que aconteceria se os blocos de exibição ficassem fora das ramificações de decisão?

### Dicas de colaboração em grupo

- Defina papéis: programador, testador, documentador, apresentador
- Planeje usando pseudocódigo ou fluxogramas
- Teste cada componente antes de combinar tudo
- Apresente: mostre o projeto final e explique as contribuições
