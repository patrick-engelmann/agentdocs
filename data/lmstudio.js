// LM Studio (lms) — fonte: https://lmstudio.ai/docs/cli
AgentDocs.register({
  "id": "lmstudio",
  "title": "LM Studio (lms)",
  "color": "#4263eb",
  "description": "CLI do LM Studio para baixar, carregar e servir modelos locais.",
  "checked": "2026-12-02",
  "sources": [
    {
      "label": "lms — LM Studio",
      "url": "https://lmstudio.ai/docs/cli"
    }
  ],
  "commands": [
    {"name":"lms chat","description":"Chat interativo com um modelo no terminal."},
    {"name":"lms get","description":"Busca e baixa modelos."},
    {"name":"lms load","syntax":"lms load [--gpu] [--context-length] [--identifier]","description":"Carrega um modelo na memória; --gpu aceita max, auto ou 0.0 a 1.0."},
    {"name":"lms unload","syntax":"lms unload [--all]","description":"Descarrega modelos da memória."},
    {"name":"lms ls","description":"Lista modelos no disco."},
    {"name":"lms ps","description":"Lista modelos carregados."},
    {"name":"lms import","description":"Importa um arquivo de modelo."},
    {"name":"lms server","syntax":"lms server start|stop","description":"Servidor local."},
    {"name":"lms log","description":"Registra mensagens de entrada e saída."},
    {"name":"lms runtime","description":"Gerencia o runtime de inferência."},
    {"name":"lms daemon","syntax":"lms daemon up","description":"Daemon sem interface (llmster)."},
    {"name":"lms link","syntax":"lms link enable","description":"LM Link para usar modelos de outros dispositivos."},
    {"name":"lms clone","description":"Baixa um artefato do LM Studio Hub (beta)."},
    {"name":"lms push","description":"Envia um artefato ao Hub (beta)."},
    {"name":"lms dev","description":"Servidor de desenvolvimento de plugin (beta)."},
    {"name":"lms login","description":"Autentica no LM Studio (beta)."}
  ]
});
