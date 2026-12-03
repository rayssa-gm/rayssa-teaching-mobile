# M1 — Scanner de Barreiras

Inspeção técnica da versão inicial da Aula 05 e comparação com as capturas no Chromium. [Evidências antes/depois](../../../../evidencias/README.md)

| # | Barreira observada | Evidência | Quem pode ser prejudicado | Prioridade |
| --- | --- | --- | --- | --- |
| 1 | Cartão sem papel e nome explícitos | O Pressable recebia apenas onPress e estilo. | Quem usa leitor de tela | Alta |
| 2 | Cartão sem feedback durante o toque | O estilo mudava apenas quando a memória já estava selecionada. | Quem precisa de retorno imediato ao toque | Alta |
| 3 | Área acionável sem altura mínima explícita | O cartão tinha padding e conteúdo, mas nenhuma altura mínima. | Quem usa o cartão com diferentes tamanhos de texto | Média |
| 4 | Ano ausente no detalhe | O painel mostrava título e resumo. O ano, quando disponível, aparecia apenas na legenda. | Quem consulta os detalhes do registro | Média |

As primeiras correções foram explicitar o papel e o nome da ação e adicionar feedback durante o toque. A opção Fechar detalhes foi acrescentada após a identificação de uma possível dificuldade no cenário simulado. O funcionamento foi confirmado na Web e no Android com TalkBack. Em 02/12/2026, a equipe confirmou o teste cego real: a outra dupla abriu e fechou os detalhes sem ajuda em até 60 segundos, sem identificar novas barreiras. A melhoria já estava implementada. Consulte [TESTE_CRUZADO.md](TESTE_CRUZADO.md).
