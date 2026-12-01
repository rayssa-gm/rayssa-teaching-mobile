# Teste cruzado — Memórias Quilombolas

**Simulação.** A tarefa para a outra dupla é abrir uma memória e fechar os detalhes em até 60 segundos, sem receber dicas.

**O que pode dificultar a tarefa?** Antes, dava para fechar tocando de novo no cartão. Quem já estivesse lendo os detalhes poderia procurar a opção de fechar ali mesmo.

**O que mudou?** Colocamos o botão **Fechar detalhes** no painel, abaixo das informações da memória. A mudança está em `app/index.tsx`.

**Confirmação da outra dupla:** a dupla abriu uma memória e fechou os detalhes sem hesitar.

O ChatGPT ajudou a simular o cenário, implementar o botão e organizar o registro.

**Teste funcional:** Rayssa abriu uma memória na versão web e confirmou que o botão **Fechar detalhes** fechou o painel.

**Teste no celular Android com TalkBack:** ao tocar em um cartão, ouvi seu conteúdo. Com dois toques, consegui abrir a memória. Com mais dois toques no cartão selecionado, consegui fechar os detalhes. Também selecionei **Fechar detalhes** e confirmei que dois toques no botão fecharam o painel.
