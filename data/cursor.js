// Cursor CLI — fonte: https://cursor.com/docs/cli/reference/slash-commands
AgentDocs.register({
  "id": "cursor",
  "title": "Cursor CLI",
  "color": "#1f2328",
  "description": "Lista completa dos comandos de barra do agente do Cursor no terminal.",
  "checked": "2026-12-02",
  "sources": [
    {
      "label": "Slash commands — Cursor Docs",
      "url": "https://cursor.com/docs/cli/reference/slash-commands"
    }
  ],
  "commands": [
    {"name":"/model","syntax":"/model [filtro]","description":"Escolhe um modelo, com filtro opcional; Tab edita."},
    {"name":"/run-everything","syntax":"/run-everything [on|off|status]","description":"Liga, desliga ou mostra o Run Everything. Alias: /auto-run."},
    {"name":"/plan","syntax":"/plan [prompt]","description":"Entra no modo Plan, mostra o plano ou envia um prompt nesse modo."},
    {"name":"/ask","description":"Alterna o modo Ask, para perguntas somente leitura."},
    {"name":"/debug","syntax":"/debug [prompt]","description":"Alterna o modo Debug ou envia um prompt nesse modo."},
    {"name":"/goal","syntax":"/goal [objetivo]","description":"Define um objetivo longo que o agente persegue até concluir (em liberação)."},
    {"name":"/logs","description":"Mostra o caminho do log de depuração e o copia."},
    {"name":"/update","description":"Atualiza o Cursor Agent."},
    {"name":"/max-mode","description":"Alterna o Max Mode em planos antigos por requisição."},
    {"name":"/rename","syntax":"/rename <nome>","description":"Renomeia a sessão de chat."},
    {"name":"/clear","description":"Nova sessão de chat. Aliases: /new, /new-chat, /newchat."},
    {"name":"/resume","description":"Navega pelos chats recentes e retoma um."},
    {"name":"/fork","description":"Copia o chat atual para uma nova sessão."},
    {"name":"/summarize","description":"Resume a conversa para reduzir contexto. Alias: /compress."},
    {"name":"/rewind","description":"Volta a uma mensagem anterior."},
    {"name":"/vim","description":"Alterna atalhos do Vim."},
    {"name":"/line-numbers","description":"Alterna números de linha nos blocos de código."},
    {"name":"/show-thinking","description":"Alterna a exibição dos blocos de raciocínio."},
    {"name":"/status-indicators","description":"Alterna indicadores de status no título do terminal."},
    {"name":"/shell","syntax":"/shell [comando]","description":"Entra no modo Shell. Aliases: /sh, /run."},
    {"name":"/about","description":"Versão, sistema e conta, copiados para a área de transferência."},
    {"name":"/setup-terminal","description":"Configura atalhos de nova linha no terminal."},
    {"name":"/help","syntax":"/help [comando]","description":"Ajuda geral ou de um comando."},
    {"name":"/feedback","syntax":"/feedback <mensagem>","description":"Envia feedback à equipe."},
    {"name":"/open","description":"Abre a raiz git do repositório no Cursor. Alias: /cursor."},
    {"name":"/copy-request-id","description":"Copia o ID da última requisição."},
    {"name":"/copy-conversation-id","description":"Copia o ID da conversa atual."},
    {"name":"/logout","description":"Sai da conta Cursor."},
    {"name":"/quit","description":"Sai. Também: /exit."},
    {"name":"/mcp","syntax":"/mcp [list|list-tools] [servidor]","description":"Gerencia servidores MCP ou lista as ferramentas de um."},
    {"name":"/plugin","syntax":"/plugin [subcomando]","description":"Gerencia plugins e marketplaces."},
    {"name":"/config","description":"Configura o CLI de forma interativa."},
    {"name":"/copy","description":"Copia uma mensagem anterior sua."},
    {"name":"/sandbox","description":"Modo sandbox e acesso à rede."},
    {"name":"/bedrock","syntax":"/bedrock [subcomando]","description":"Configura o Bedrock, quando o recurso está ativo."}
  ]
});
