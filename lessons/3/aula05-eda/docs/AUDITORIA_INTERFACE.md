# M1 — Scanner de Barreiras

Inspeção técnica da versão inicial da Aula 05 e comparação com as capturas no Chromium. [Evidências antes/depois](../../../../evidencias/README.md)

| # | Barreira observada | Evidência | Quem pode ser prejudicado | Prioridade |
| --- | --- | --- | --- | --- |
| 1 | Filtro sem papel e nome explícitos | O Pressable tinha onPress e estilo, sem propriedades de acessibilidade. | Quem usa leitor de tela | Alta |
| 2 | Filtro sem feedback durante o toque | O estilo mudava apenas conforme o filtro ativo. | Quem precisa perceber se o toque foi registrado | Alta |
| 3 | Área acionável sem altura mínima | O botão tinha padding, mas nenhuma altura mínima declarada. | Quem tem dificuldade de precisão no toque | Alta |
| 4 | Controles em linha sem quebra | Botão e contagem dividiam a mesma linha mesmo com pouco espaço. | Quem usa tela estreita ou fonte ampliada | Média |

As primeiras correções foram explicitar o papel e o nome da ação e adicionar feedback durante o toque. O teste com outra dupla permanece pendente.
