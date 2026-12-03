// Ollama — fonte: https://docs.ollama.com/cli
AgentDocs.register({
  "id": "ollama",
  "title": "Ollama",
  "color": "#343a40",
  "description": "Rodar, baixar e gerenciar modelos de IA localmente.",
  "checked": "2026-12-02",
  "sources": [
    {
      "label": "CLI Reference — Ollama",
      "url": "https://docs.ollama.com/cli"
    }
  ],
  "commands": [
    {"name":"run","syntax":"ollama run <modelo> [prompt]","description":"Roda um modelo, de forma interativa ou com um prompt único. Use \"\"\" para entrada multilinha.","example":"ollama run gemma4"},
    {"name":"run (imagem)","syntax":"ollama run <modelo> \"<prompt> <caminho da imagem>\"","description":"Inclui imagem no prompt para modelos com visão."},
    {"name":"run (embeddings)","syntax":"echo \"<texto>\" | ollama run <modelo-embedding>","description":"Gera embeddings como array JSON.","example":"echo \"Olá\" | ollama run nomic-embed-text"},
    {"name":"launch","syntax":"ollama launch [integração] [--model <nome>] [--config]","description":"Configura e inicia apps externos (OpenCode, Claude Code, Codex, VS Code, Droid) com modelos do Ollama.","example":"ollama launch claude --model qwen3.5"},
    {"name":"pull","syntax":"ollama pull <modelo>","description":"Baixa um modelo."},
    {"name":"ls","syntax":"ollama ls","description":"Lista modelos instalados."},
    {"name":"ps","syntax":"ollama ps","description":"Lista modelos em execução."},
    {"name":"stop","syntax":"ollama stop <modelo>","description":"Para um modelo em execução."},
    {"name":"rm","syntax":"ollama rm <modelo>","description":"Remove um modelo."},
    {"name":"create","syntax":"ollama create -f <Modelfile>","description":"Cria um modelo personalizado a partir de um Modelfile."},
    {"name":"serve","syntax":"ollama serve","description":"Inicia o servidor; --help lista as variáveis de ambiente."},
    {"name":"signin","syntax":"ollama signin","description":"Entra na conta Ollama; signout sai."}
  ]
});
