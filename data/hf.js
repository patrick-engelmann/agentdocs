// Hugging Face CLI (hf) — fonte: https://huggingface.co/docs/huggingface_hub/en/guides/cli
AgentDocs.register({
  "id": "hf",
  "title": "Hugging Face CLI (hf)",
  "color": "#e8a200",
  "description": "CLI hf do huggingface_hub, no padrão hf <recurso> <ação>. Substitui o antigo huggingface-cli.",
  "checked": "2026-12-02",
  "sources": [
    {
      "label": "CLI guide — huggingface_hub",
      "url": "https://huggingface.co/docs/huggingface_hub/en/guides/cli"
    }
  ],
  "commands": [
    {"name":"install","syntax":"curl -LsSf https://hf.co/cli/install.sh | bash","description":"Instalador independente (macOS e Linux). Também: pip install -U huggingface_hub."},
    {"name":"auth login","syntax":"hf auth login","description":"Autentica e salva o token. hf auth whoami mostra a conta."},
    {"name":"download","syntax":"hf download <repo_id> [arquivos] [--local-dir <dir>]","description":"Baixa arquivos do Hub.","example":"hf download adept/fuyu-8b --local-dir ."},
    {"name":"upload","syntax":"hf upload <repo_id> [caminho]","description":"Envia arquivo ou pasta ao Hub."},
    {"name":"cache","syntax":"hf cache …","description":"Gerencia o diretório de cache local."},
    {"name":"jobs","syntax":"hf jobs run|ps|logs|inspect|cancel","description":"Roda e acompanha jobs na infraestrutura do Hub."},
    {"name":"endpoints","syntax":"hf endpoints …","description":"Gerencia Inference Endpoints."},
    {"name":"skills","syntax":"hf skills add [--claude]","description":"Instala a skill do hf para agentes (Codex, Cursor, Claude Code…)."},
    {"name":"-q","syntax":"hf <comando> -q","description":"Imprime só IDs, um por linha, para encadear comandos.","example":"hf collections ls --owner nvidia -q"}
  ]
});
