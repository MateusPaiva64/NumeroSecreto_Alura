🎮 Jogo do Número Secreto - Edição Cyber-Voice

Este projeto foi desenvolvido como parte do curso de Lógica de Programação da Alura, servindo como base para a aplicação de conceitos fundamentais de desenvolvimento web. A partir da estrutura original do curso, foram implementadas melhorias visuais e técnicas para criar uma experiência personalizada.

O jogo é uma aplicação interativa onde o usuário deve adivinhar um número gerado aleatoriamente pelo sistema, contando com suporte de voz para acessibilidade e uma interface moderna.

 Tecnologias e Recursos

HTML5: Estruturação semântica.

CSS3: Design responsivo com estética Dark/Cyber (gradientes lineares e efeitos de hover).

JavaScript (ES6+): Lógica de jogo avançada, incluindo recursividade e manipulação de arrays.

ResponsiveVoice JS: Integração de síntese de voz (TTS) para narrar o jogo em tempo real.

 Destaques Técnicos (O que aprendi)

Neste projeto, consolidando o conhecimento adquirido na Alura, apliquei:

Manipulação Dinâmica do DOM: Criação de uma função genérica exibirTextoNaTela(tag, texto) que centraliza a atualização de conteúdo e a narração por voz, mantendo o código DRY (Don't Repeat Yourself).

Lógica de Sorteio com Recursividade: A função gerarNumeroAleatorio() utiliza recursividade para garantir que um número já sorteado não apareça novamente na mesma rodada.

Gestão de Estado de UI: Controle preciso dos atributos de botões (setAttribute / removeAttribute) para gerenciar o fluxo do jogo.

UX & Design Responsivo: Implementação de Media Queries para garantir que a interface se adapte a diferentes tamanhos de tela.

 Como Funciona a Lógica

O sistema sorteia um número entre 1 e 10.

O usuário insere um chute no campo numérico.

O jogo informa se o número secreto é maior ou menor que o chute.

Ao acertar, o jogo exibe a quantidade de tentativas e permite reiniciar a partida.

Acessibilidade: Todas as instruções e feedbacks são narrados em voz alta através da API ResponsiveVoice.

 Personalização Visual

Além do conteúdo base do curso, esta aplicação foi personalizada com:

Um fundo em gradiente roxo profundo (#4B0082 a #0A0112).

Tipografia Google Fonts: Chakra Petch para títulos e Inter para leitura.

Efeitos de interatividade nos botões com scale e transition.

Projeto desenvolvido durante curso na Alura e customizado por Mateus Paiva 