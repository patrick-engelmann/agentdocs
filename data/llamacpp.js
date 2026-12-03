// llama.cpp — fonte: https://github.com/ggml-org/llama.cpp
AgentDocs.register({
  "id": "llamacpp",
  "title": "llama.cpp",
  "color": "#5c3d2e",
  "description": "Rodar e servir modelos GGUF localmente.",
  "checked": "2026-12-02",
  "sources": [
    {
      "label": "llama.cpp — GitHub",
      "url": "https://github.com/ggml-org/llama.cpp"
    }
  ],
  "commands": [
    {"name":"llama cli","syntax":"llama cli -hf <repo>","description":"Baixa e roda um modelo do Hugging Face no terminal."},
    {"name":"llama serve","syntax":"llama serve -hf <repo>","description":"Servidor de API compatível com OpenAI."},
    {"name":"llama-cli","syntax":"llama-cli -m <modelo.gguf>","description":"Forma de versões anteriores: roda um arquivo GGUF local."},
    {"name":"llama-server","syntax":"llama-server -m <modelo.gguf>","description":"Forma de versões anteriores: servidor HTTP com interface web."}
  ]
});
