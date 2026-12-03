// Claude Code — CLI — fonte: https://code.claude.com/docs/en/cli-reference
AgentDocs.register({
  "id": "cc-cli",
  "title": "Claude Code — CLI",
  "color": "#a63c06",
  "description": "Comandos e flags do terminal para iniciar sessões, automação headless e gestão.",
  "checked": "2026-12-02",
  "sources": [
    {
      "label": "CLI reference — Claude Code Docs",
      "url": "https://code.claude.com/docs/en/cli-reference"
    }
  ],
  "commands": [
    {"name":"claude","syntax":"claude [\"consulta\"]","description":"Inicia a sessão interativa, opcionalmente com prompt inicial.","example":"claude \"explique este projeto\""},
    {"name":"-p / --print","syntax":"claude -p \"consulta\"","description":"Responde sem modo interativo e sai (Agent SDK). Aceita entrada por pipe.","example":"cat logs.txt | claude -p \"explique\""},
    {"name":"-c / --continue","syntax":"claude -c","description":"Carrega a conversa mais recente do diretório atual."},
    {"name":"-r / --resume","syntax":"claude -r \"<sessão>\" \"consulta\"","description":"Retoma sessão por ID ou nome.","example":"claude -r \"auth-refactor\" \"Termine este PR\""},
    {"name":"--model","syntax":"claude --model <alias|nome>","description":"Define o modelo com alias (sonnet, opus, haiku, fable) ou nome completo."},
    {"name":"--effort","syntax":"claude --effort <nível>","description":"Nível de esforço: low, medium, high, xhigh, max ou ultracode."},
    {"name":"--permission-mode","syntax":"claude --permission-mode <modo>","description":"default, acceptEdits, plan, auto, dontAsk ou bypassPermissions."},
    {"name":"--allowedTools","syntax":"claude --allowedTools \"<regras>\"","description":"Ferramentas que executam sem pedir permissão.","example":"claude --allowedTools \"Bash(git log *)\" \"Read\""},
    {"name":"--disallowedTools","syntax":"claude --disallowedTools \"<regras>\"","description":"Regras de negação; nome solto remove a ferramenta do contexto."},
    {"name":"--output-format","syntax":"claude -p … --output-format text|json|stream-json","description":"Formato da saída no modo print."},
    {"name":"--json-schema","syntax":"claude -p … --json-schema '<schema>'","description":"Saída JSON validada contra um schema (modo print)."},
    {"name":"--max-turns","syntax":"claude -p … --max-turns <n>","description":"Limita os turnos agênticos (modo print)."},
    {"name":"--append-system-prompt","syntax":"claude --append-system-prompt \"<texto>\"","description":"Acrescenta texto ao system prompt padrão."},
    {"name":"--system-prompt","syntax":"claude --system-prompt \"<texto>\"","description":"Substitui todo o system prompt."},
    {"name":"--mcp-config","syntax":"claude --mcp-config <arquivo.json>","description":"Carrega servidores MCP de arquivos ou strings JSON."},
    {"name":"--agents","syntax":"claude --agents '<json>'","description":"Define subagentes dinamicamente via JSON."},
    {"name":"--add-dir","syntax":"claude --add-dir <dir>","description":"Diretórios extras para leitura e edição."},
    {"name":"--bg","syntax":"claude --bg \"<prompt>\"","description":"Inicia como agente em segundo plano e retorna na hora.","example":"claude --bg \"investigue o teste instável\""},
    {"name":"--dangerously-skip-permissions","syntax":"claude --dangerously-skip-permissions","description":"Pula pedidos de permissão (equivale a bypassPermissions)."},
    {"name":"claude mcp","syntax":"claude mcp add|login|logout …","description":"Configura servidores MCP."},
    {"name":"claude agents","description":"Abre a visão de agentes para acompanhar sessões em paralelo."},
    {"name":"claude plugin","syntax":"claude plugin install <plugin>","description":"Gerencia plugins.","example":"claude plugin install code-review@claude-plugins-official"},
    {"name":"claude doctor","description":"Diagnóstico de instalação e configurações sem abrir sessão."},
    {"name":"claude update","description":"Atualiza para a versão mais recente."}
  ]
});
