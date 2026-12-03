// GitHub Copilot Chat — fonte: https://docs.github.com/copilot/reference/chat-cheat-sheet
AgentDocs.register({
  "id": "copilot-chat",
  "title": "GitHub Copilot Chat",
  "color": "#0969da",
  "description": "Comandos com /, participantes com @ e variáveis com # do Copilot Chat no VS Code. Os itens disponíveis variam com o ambiente; digite /, @ ou # no chat para ver a lista atual.",
  "checked": "2026-12-02",
  "sources": [
    {
      "label": "Chat cheat sheet — GitHub Docs",
      "url": "https://docs.github.com/copilot/reference/chat-cheat-sheet"
    },
    {
      "label": "AI features cheat sheet — VS Code",
      "url": "https://code.visualstudio.com/docs/copilot/copilot-vscode-features"
    }
  ],
  "commands": [
    {"name":"/explain","description":"Explica como funciona o código do editor ativo."},
    {"name":"/fix","description":"Propõe correção para problemas no código selecionado."},
    {"name":"/fixTestFailure","description":"Encontra e corrige um teste que falha."},
    {"name":"/tests","description":"Gera testes unitários para o código selecionado."},
    {"name":"/new","description":"Cria um projeto novo."},
    {"name":"/plan","syntax":"/plan <tarefa>","description":"Pesquisa a tarefa e propõe um plano antes de implementar."},
    {"name":"/compact","description":"Resume o contexto anterior da conversa."},
    {"name":"/clear","description":"Arquiva o chat atual e começa outro."},
    {"name":"/fork","description":"Copia a conversa com o histórico para tentar outro caminho."},
    {"name":"/automate","description":"Cria uma automação recorrente a partir de uma tarefa ou ideia."},
    {"name":"/help","description":"Referência rápida do Copilot."},
    {"name":"/<skill>","syntax":"/<nome-da-skill>","description":"Roda uma skill instalada pelo nome."},
    {"name":"@github","description":"Usa habilidades do Copilot específicas do GitHub."},
    {"name":"@terminal","description":"Contexto do terminal do VS Code, para criar ou depurar comandos."},
    {"name":"@vscode","description":"Contexto dos comandos e recursos do VS Code."},
    {"name":"@azure","description":"Contexto dos serviços Azure (prévia pública)."},
    {"name":"#file","description":"Inclui o conteúdo do arquivo atual."},
    {"name":"#selection","description":"Inclui o texto selecionado."},
    {"name":"#function","description":"Inclui a função ou método atual."},
    {"name":"#class","description":"Inclui a classe atual."},
    {"name":"#block","description":"Inclui o bloco de código atual."},
    {"name":"#line","description":"Inclui a linha de código atual."},
    {"name":"#comment","description":"Inclui o comentário atual."},
    {"name":"#sym","description":"Inclui o símbolo atual."},
    {"name":"#path","description":"Inclui o caminho do arquivo."},
    {"name":"#project","description":"Inclui o contexto do projeto."}
  ]
});
