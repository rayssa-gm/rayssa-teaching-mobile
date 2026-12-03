# Teste cruzado — Memórias Quilombolas

## Cenário de teste cego

Outra dupla deve usar a interface durante 60 segundos, sem explicações, abrir uma memória e fechar seus detalhes.

## Barreira e correção

Na simulação, identificou-se que uma pessoa lendo os detalhes poderia procurar uma opção de fechamento no próprio painel, em vez de voltar ao cartão selecionado. Foi acrescentado o botão **Fechar detalhes** em `app/index.tsx`.

## Verificações realizadas

- Web: Rayssa abriu uma memória e confirmou o fechamento pelo botão.
- Android com TalkBack: Rayssa ouviu o conteúdo do cartão, abriu a memória com dois toques, fechou pelo cartão selecionado e também pelo botão Fechar detalhes.

## Confirmação por pares

O registro anterior mencionava uma dupla, mas também identificava o cenário como simulação. Não há confirmação inequívoca de que outra dupla executou o teste cego de 60 segundos antes e depois da correção. A simulação e os testes funcionais não substituem essa etapa.

A assistência de ChatGPT na simulação, implementação e documentação está registrada em [LOG_IA.md](LOG_IA.md).
