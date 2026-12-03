// MCP — protocolo — fonte: https://modelcontextprotocol.io/specification/latest
AgentDocs.register({
  "id": "mcp",
  "title": "MCP — protocolo",
  "color": "#0b7285",
  "description": "Métodos JSON-RPC 2.0 do Model Context Protocol, padrão aberto que liga aplicações de IA a ferramentas, recursos e prompts. Revisão atual: 2026-07-28 (núcleo sem estado; cada requisição leva versão e capacidades em _meta).",
  "checked": "2026-12-02",
  "sources": [
    {
      "label": "Especificação MCP",
      "url": "https://modelcontextprotocol.io/specification/latest"
    },
    {
      "label": "Anúncio 2026-07-28",
      "url": "https://blog.modelcontextprotocol.io/posts/2026-07-28/"
    }
  ],
  "commands": [
    {"name":"server/discover","syntax":"{\"method\":\"server/discover\"}","description":"Obrigatório desde 2026-07-28: o servidor anuncia versões suportadas, capacidades e identidade."},
    {"name":"tools/list","syntax":"{\"method\":\"tools/list\"}","description":"Lista ferramentas com nome, descrição e inputSchema.","example":"{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/list\"}"},
    {"name":"tools/call","syntax":"{\"method\":\"tools/call\",\"params\":{name, arguments}}","description":"Chama uma ferramenta; retorna content[] e isError.","example":"{\"jsonrpc\":\"2.0\",\"id\":3,\"method\":\"tools/call\",\"params\":{\"name\":\"search\",\"arguments\":{\"q\":\"mcp\"}}}"},
    {"name":"resources/list","syntax":"{\"method\":\"resources/list\"}","description":"Lista recursos endereçados por URI."},
    {"name":"resources/read","syntax":"{\"method\":\"resources/read\",\"params\":{uri}}","description":"Lê o conteúdo de um recurso."},
    {"name":"prompts/list","syntax":"{\"method\":\"prompts/list\"}","description":"Lista modelos de prompt do servidor."},
    {"name":"prompts/get","syntax":"{\"method\":\"prompts/get\",\"params\":{name, arguments}}","description":"Obtém um prompt preenchido."},
    {"name":"list_changed","syntax":"notifications/tools/list_changed","description":"Avisa que a lista de ferramentas mudou."},
    {"name":"sampling","syntax":"sampling/createMessage","description":"O servidor pede ao cliente uma geração com o modelo do cliente."},
    {"name":"ping","syntax":"{\"method\":\"ping\"}","description":"Verifica se o outro lado responde."},
    {"name":"initialize","syntax":"{\"method\":\"initialize\",\"params\":{protocolVersion, capabilities, clientInfo}}","description":"Handshake com sessão usado nas revisões até 2025-11-25."},
    {"name":"HTTP","syntax":"POST /mcp + MCP-Protocol-Version","description":"No Streamable HTTP, o cabeçalho MCP-Protocol-Version deve coincidir com a versão da requisição.","example":"MCP-Protocol-Version: 2026-07-28\nMcp-Method: tools/call"}
  ]
});
