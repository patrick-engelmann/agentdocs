// goose — fonte: https://goose-docs.ai/docs/guides/goose-cli-commands
AgentDocs.register({
  "id": "goose",
  "title": "goose",
  "color": "#2b8a3e",
  "description": "Comandos de barra da sessão e comandos do terminal do agente de código aberto goose.",
  "checked": "2026-12-02",
  "sources": [
    {
      "label": "CLI Commands — goose",
      "url": "https://goose-docs.ai/docs/guides/goose-cli-commands"
    }
  ],
  "commands": [
    {"name":"/help","description":"Ajuda. Alias: /?."},
    {"name":"/builtin","syntax":"/builtin <nomes>","description":"Adiciona extensões embutidas pelo nome."},
    {"name":"/clear","description":"Limpa o histórico do chat."},
    {"name":"/exit","description":"Encerra a sessão. Alias: /quit."},
    {"name":"/extension","syntax":"/extension <comando>","description":"Adiciona uma extensão stdio."},
    {"name":"/mode","syntax":"/mode <nome>","description":"Modo: auto, approve, chat ou smart_approve."},
    {"name":"/model","syntax":"/model [nome] · --provider <nome>","description":"Mostra ou troca o modelo ou o provedor."},
    {"name":"/prompt","syntax":"/prompt <n> [--info] [chave=valor]","description":"Mostra ou roda um prompt com parâmetros."},
    {"name":"/prompts","syntax":"/prompts [--extension <nome>]","description":"Lista prompts disponíveis."},
    {"name":"/compact","description":"Resume a conversa para reduzir contexto."},
    {"name":"/r","description":"Alterna a saída completa das ferramentas."},
    {"name":"/skills","syntax":"/skills [nomes]","description":"Lista skills ou carrega pelo nome."},
    {"name":"/status","description":"ID da sessão, modelo, provedor, modo e tokens."},
    {"name":"/t","syntax":"/t [light|dark|ansi]","description":"Troca o tema."},
    {"name":"goose session","syntax":"goose session [opções]","description":"Inicia ou retoma uma sessão interativa."},
    {"name":"goose session","syntax":"goose session list","description":"Lista sessões salvas."},
    {"name":"goose session","syntax":"goose session export","description":"Exporta uma sessão em markdown, JSON ou YAML."},
    {"name":"goose run","syntax":"goose run [opções]","description":"Roda instruções, texto ou recipe sem modo interativo."},
    {"name":"goose recipe","syntax":"goose recipe <comando>","description":"Valida, lista, abre ou compartilha recipes."},
    {"name":"goose schedule","syntax":"goose schedule <comando>","description":"Agenda e gerencia jobs de recipes."},
    {"name":"goose configure","description":"Configura provedores e extensões."},
    {"name":"goose local-models","syntax":"goose local-models <comando>","description":"Busca, baixa, lista ou apaga modelos locais. Alias: lm."},
    {"name":"goose mcp","syntax":"goose mcp <nome>","description":"Roda um servidor MCP habilitado."},
    {"name":"goose serve","description":"Servidor ACP por HTTP e WebSocket."},
    {"name":"goose update","syntax":"goose update [--canary]","description":"Atualiza o goose."},
    {"name":"goose info","syntax":"goose info [-v]","description":"Versão, configuração e logs."},
    {"name":"@goose","description":"Pergunta ao goose direto do prompt do shell. Alias: @g."}
  ]
});
