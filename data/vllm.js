// vLLM — fonte: https://docs.vllm.ai/en/latest/cli/
AgentDocs.register({
  "id": "vllm",
  "title": "vLLM",
  "color": "#7048e8",
  "description": "Servir LLMs com API compatível com OpenAI e medir desempenho.",
  "checked": "2026-12-02",
  "sources": [
    {
      "label": "vLLM CLI Guide",
      "url": "https://docs.vllm.ai/en/latest/cli/"
    }
  ],
  "commands": [
    {"name":"serve","syntax":"vllm serve <modelo> [--port <n>]","description":"Inicia o servidor de API compatível com OpenAI.","example":"vllm serve meta-llama/Llama-2-7b-hf --port 8100"},
    {"name":"serve --help","syntax":"vllm serve --help=<grupo|flag|palavra>","description":"Explora argumentos por grupo, flag ou palavra-chave.","example":"vllm serve --help=max"},
    {"name":"chat","syntax":"vllm chat [--url <url>] [--quick \"<prompt>\"]","description":"Chat via servidor em execução."},
    {"name":"complete","syntax":"vllm complete [--quick \"<prompt>\"]","description":"Completa texto via servidor em execução."},
    {"name":"bench","syntax":"vllm bench latency|throughput|serve","description":"Benchmarks; requer pip install vllm[bench]."},
    {"name":"run-batch","syntax":"vllm run-batch …","description":"Roda prompts em lote e grava resultados em arquivo."},
    {"name":"collect-env","syntax":"vllm collect-env","description":"Coleta informações do ambiente."}
  ]
});
