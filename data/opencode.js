// OpenCode — fonte: https://opencode.ai/docs/cli/tui
AgentDocs.register({
  "id": "opencode",
  "title": "OpenCode",
  "color": "#e8590c",
  "description": "Comandos de barra e prefixos do agente de terminal de código aberto. Ctrl+P abre a paleta com todas as ações.",
  "checked": "2026-12-02",
  "sources": [
    {
      "label": "TUI — OpenCode",
      "url": "https://opencode.ai/docs/cli/tui"
    }
  ],
  "commands": [
    {"name":"/models","description":"Escolhe um modelo (Ctrl+X, M)."},
    {"name":"/new","description":"Nova sessão para outra tarefa (Ctrl+X, N)."},
    {"name":"/sessions","description":"Volta a uma sessão existente (Ctrl+X, L)."},
    {"name":"/agents","description":"Escolhe um agente (Ctrl+X, A)."},
    {"name":"/undo","description":"Desfaz a última mensagem e o trabalho seguinte (Ctrl+X, U)."},
    {"name":"/redo","description":"Restaura o trabalho desfeito (Ctrl+X, R)."},
    {"name":"/editor","description":"Edita o prompt no seu VISUAL ou EDITOR (Ctrl+X, E)."},
    {"name":"/highlights","description":"Mostra de novo os destaques da última versão."},
    {"name":"/btw","syntax":"/btw <pergunta>","description":"Pergunta paralela sem entrar na conversa."},
    {"name":"@","syntax":"@<arquivo>[#linhas]","description":"Anexa um arquivo, com linha ou intervalo opcional."},
    {"name":"!","description":"No início de um prompt vazio, entra no modo shell; Esc sai."}
  ]
});
