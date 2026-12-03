# Evidências das atividades de Mobile

Verificação em 01/12/2026 com Node 24, Expo Web e Chromium em viewport de 390 × 844 CSS px. Os registros de cadastro usados nos testes são fictícios e temporários.

## Aula 04

Dependências atualizadas para Expo 57.0.34 e React Native 0.86.3. Os dois miniprojetos passaram nas 21 verificações do Expo Doctor, no build Web e nos testes de interação no Chromium.

- EDA, commit [`ed5b4994`](https://github.com/rayssa-gm/rayssa-teaching-mobile/commit/ed5b4994). [Todos os indicadores](aula04-eda-todos.png) e [somente atenção](aula04-eda-filtrado.png). O filtro reduziu a contagem de 3 para 2 e a remoção do filtro restaurou os 3.
- Memórias, commit [`190db28f`](https://github.com/rayssa-gm/rayssa-teaching-mobile/commit/190db28f). [Cartão selecionado](aula04-memorias-selecao.png). O toque abriu os detalhes com o ano e um novo acionamento desfez a seleção.

## Aula 05

| Trilha | Antes | Depois | Auditoria |
| --- | --- | --- | --- |
| EDA | [Captura](aula05-eda-antes.png) | [Captura](aula05-eda-depois.png) | [Registro](../lessons/3/aula05-eda/docs/AUDITORIA_INTERFACE.md) |
| Memórias | [Captura](aula05-memorias-antes.png) | [Captura](aula05-memorias-depois.png) | [Registro](../lessons/3/aula05-memorias/docs/AUDITORIA_INTERFACE.md) |

As duas trilhas passaram em `npm run typecheck`, `npm test`, `npm run conferir` (5/5) e `npm run contraste` (quatro pares medidos entre 6,47:1 e 17,85:1). No Chromium, o controle principal de cada trilha respondeu ao Enter e teve altura renderizada de pelo menos 48 pixels CSS.

## Aula 06

Nas duas trilhas, título e descrição curtos mostraram mensagens de correção. Um registro válido abriu seu detalhe, duas tentativas consecutivas geraram um único item e **Voltar** levou à lista. Abrir diretamente um ID inexistente mostrou uma mensagem e permitiu voltar à lista. [Cadastro EDA](aula06-eda-cadastro.png) · [Cadastro Memórias](aula06-memorias-cadastro.png)

## Aula 07

O [relatório do avaliador](aula07-relatorio-do-avaliador.pdf) registra 20 critérios aprovados e 10,0/10,0 na nota formativa das funções. O código do laboratório também passou em `npm run typecheck` e foi exportado com Expo Web.

Nos aplicativos integrados, verifiquei a combinação de busca com período em EDA e com categoria em Memórias, a preservação da busca após abrir um detalhe e voltar, o retorno da lista ao limpar os filtros, o carregamento, o vazio da base, o vazio do recorte, o erro simulado e a recuperação. Em Memórias, o cadastro também apareceu no painel de exploração. [Painel EDA](aula07-eda-painel.png) · [Painel Memórias](aula07-memorias-painel.png)

## Entrega da equipe

Em 02/12/2026, Rayssa confirmou que a orientação do professor era escolher apenas uma trilha e entregar pelo GitHub. A equipe escolheu **Memórias Quilombolas**. EDA é material complementar, sem exigência de teste cruzado ou ticket individual para esta entrega.

As fichas estão disponíveis no repositório: [Aula 06](aula06-ficha-da-equipe.pdf) e [Aula 07](aula07-ficha-da-equipe.pdf). Conforme a orientação relatada, não é necessário envio separado pelo canal da turma. O relatório automático do laboratório está na seção Aula 07.

Uso de IA: ChatGPT/Codex auxiliou a implementação, a execução dos testes no Chromium e o registro das evidências. A revisão pessoal e a reflexão da equipe ficam para a ficha.

**Complemento da Aula 05 — Memórias Quilombolas:** Após a simulação inicial e a implementação do botão Fechar detalhes, a equipe confirmou em 02/12/2026 o teste cego real por outra dupla: abertura e fechamento dos detalhes sem ajuda em até 60 segundos, nenhuma barreira observada e avaliação positiva da interface. O teste real validou a versão já corrigida. No Android com TalkBack, conferiu a leitura do cartão e o fechamento pelo cartão selecionado e pelo botão **Fechar detalhes**. Veja o [registro do teste](../lessons/3/aula05-memorias/docs/TESTE_CRUZADO.md).
