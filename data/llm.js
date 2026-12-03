// llm (Simon Willison) — fonte: https://llm.datasette.io/en/stable/
AgentDocs.register({
  "id": "llm",
  "title": "llm (Simon Willison)",
  "color": "#c2255c",
  "description": "CLI e biblioteca Python para rodar prompts em muitos modelos, com histórico em SQLite e plugins.",
  "checked": "2026-12-02",
  "sources": [
    {
      "label": "LLM documentation",
      "url": "https://llm.datasette.io/en/stable/"
    }
  ],
  "commands": [
    {"name":"prompt","syntax":"llm \"<prompt>\" [-m <modelo>]","description":"Executa um prompt no modelo padrão ou escolhido.","example":"llm -m gpt-5.5 \"diferença entre TCP e UDP\""},
    {"name":"-c","syntax":"llm -c \"<prompt>\"","description":"Continua a conversa anterior."},
    {"name":"chat","syntax":"llm chat -m <modelo>","description":"Chat interativo."},
    {"name":"keys set","syntax":"llm keys set <provedor>","description":"Salva uma chave de API.","example":"llm keys set gemini"},
    {"name":"install","syntax":"llm install <plugin>","description":"Instala plugins de modelos ou ferramentas.","example":"llm install llm-ollama"},
    {"name":"logs","syntax":"llm logs [-c] [-u] [--json]","description":"Mostra o histórico; -u inclui uso de tokens."},
    {"name":"pipe","syntax":"cat <arquivo> | llm -s \"<system>\"","description":"Envia texto por pipe com system prompt.","example":"cat README.md | llm -s \"resuma em 3 tópicos\""}
  ]
});
