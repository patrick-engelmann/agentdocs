# AgentDocs

**Documentação viva de comandos para agentes e ferramentas de IA**, em português.

O AgentDocs reúne em um só lugar, com busca instantânea, os comandos que você digita em agentes de programação com IA (como `/compact`, `/model` e `/review`) e nas ferramentas que rodam modelos de IA (como `ollama run` e `vllm serve`). É inspirado no [DevDocs](https://devdocs.io).

Os comandos são baseados na documentação oficial de cada projeto, com o link da fonte em cada seção. O site mostra o total de comandos e a data da última verificação de cada ferramenta.

**Acesse:** https://patrick-engelmann.github.io/agentdocs/

## Recursos

- **Busca instantânea** por nome, sintaxe ou descrição, em todas as documentações ao mesmo tempo.
- **Índice lateral** com grupos que abrem e fecham. O site lembra quais grupos você deixou abertos.
- **Ficha de cada comando** com sintaxe, descrição e, quando útil, um exemplo com botão de copiar.
- **Fonte oficial** em cada seção, com o link da documentação e a data da verificação.
- **Atualização semanal:** toda segunda-feira os comandos são conferidos de novo nas fontes oficiais, e as mudanças chegam por um pull request revisado antes de entrar no site.
- **Link direto** para cada seção e cada comando (por exemplo `#cc-slash-compact`).
- **Celular:** layout próprio, menu em gaveta e botão de voltar ao topo. Em telas de toque, as instruções falam em tocar, não em teclas.
- **Acessibilidade:**
  - Link para pular direto ao conteúdo, regiões e títulos bem marcados e busca com anúncio do número de resultados.
  - O foco vai para o título ao trocar de página.
  - Funciona só com teclado e com leitores de tela.
- **Tema claro e escuro**, seguindo o sistema.
- **Segurança e privacidade:** nenhum recurso de fora (fontes hospedadas no próprio site), política de segurança de conteúdo (CSP), links externos sem envio de referência e testes de segurança automáticos. Veja o [SECURITY.md](SECURITY.md).

## Documentações incluídas

| Documentação | Fonte oficial |
|---|---|
| Claude Code — comandos de barra | [Commands — Claude Code Docs](https://code.claude.com/docs/en/commands) |
| Claude Code — CLI | [CLI reference — Claude Code Docs](https://code.claude.com/docs/en/cli-reference) |
| OpenAI Codex CLI | [Developer commands — Codex](https://learn.chatgpt.com/docs/developer-commands.md?surface=cli) |
| Gemini CLI | [CLI commands — Gemini CLI](https://geminicli.com/docs/reference/commands) |
| Aider | [In-chat commands — aider](https://aider.chat/docs/usage/commands.html) |
| GitHub Copilot CLI | [Command-line commands — GitHub Docs](https://docs.github.com/en/copilot/reference/cli-command-reference) |
| GitHub Copilot Chat | [Chat cheat sheet — GitHub Docs](https://docs.github.com/copilot/reference/chat-cheat-sheet) |
| Cursor CLI | [Slash commands — Cursor Docs](https://cursor.com/docs/cli/reference/slash-commands) |
| OpenCode | [TUI — OpenCode](https://opencode.ai/docs/cli/tui) |
| Qwen Code | [Commands — Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/features/commands) |
| Kiro CLI | [Slash commands — Kiro](https://kiro.dev/docs/reference/slash-commands/) |
| Kilo CLI | [CLI — Kilo](https://kilo.ai/docs/cli) |
| goose | [CLI Commands — goose](https://goose-docs.ai/docs/guides/goose-cli-commands) |
| LM Studio (lms) | [lms — LM Studio](https://lmstudio.ai/docs/cli) |
| llama.cpp | [llama.cpp — GitHub](https://github.com/ggml-org/llama.cpp) |
| MCP — protocolo | [Especificação MCP](https://modelcontextprotocol.io/specification/latest) |
| Ollama | [CLI Reference — Ollama](https://docs.ollama.com/cli) |
| Hugging Face CLI (hf) | [CLI guide — huggingface_hub](https://huggingface.co/docs/huggingface_hub/en/guides/cli) |
| vLLM | [vLLM CLI Guide](https://docs.vllm.ai/en/latest/cli/) |
| llm (Simon Willison) | [LLM documentation](https://llm.datasette.io/en/stable/) |

## Como usar

O site é estático, sem dependências nem etapa de build.

- **Localmente:** baixe o repositório e abra o `index.html` no navegador. Funciona até sem servidor.
- **Online:** https://patrick-engelmann.github.io/agentdocs/ (publicado pelo GitHub Pages a partir da branch `main`).

### Atalhos

| No computador | No celular |
|---|---|
| `/` foca a busca | Toque no campo de busca no topo |
| `↑` `↓` percorrem os resultados | Toque no resultado para abrir |
| `Enter` abre o resultado | O botão de menu abre o índice |
| `Esc` limpa a busca ou fecha o menu | O botão ↑ volta ao topo |

## Estrutura do projeto

```
agentdocs/
├── index.html                 # estrutura da página e ordem dos scripts
├── assets/
│   ├── css/
│   │   └── styles.css         # todo o visual: temas, layout e responsivo
│   ├── js/
│   │   ├── utils.js           # funções auxiliares ($, esc, slug, datas, mídia)
│   │   ├── registry.js        # AgentDocs.register() e índice de comandos
│   │   ├── search.js          # pontuação e ranking da busca
│   │   ├── render.js          # templates de HTML (índice, início, páginas)
│   │   └── app.js             # eventos, rotas, menu, busca e acessibilidade
│   ├── fonts/                 # fonte Inter hospedada no site (licença OFL junto)
│   └── icons/
│       └── favicon.svg
├── data/                      # um arquivo por documentação
│   ├── cc-slash.js            # Claude Code — comandos de barra
│   ├── codex.js
│   ├── gemini.js
│   └── …
├── scripts/
│   ├── validate.mjs           # valida os dados (node scripts/validate.mjs)
│   └── security-test.mjs      # testes de segurança (node scripts/security-test.mjs)
├── .github/
│   ├── dependabot.yml         # mantém as ações do GitHub atualizadas
│   └── workflows/
│       ├── validate.yml       # validação e testes de segurança a cada envio
│       └── codeql.yml         # análise de segurança do código (CodeQL)
├── CONTRIBUTING.md
├── SECURITY.md                # como relatar uma vulnerabilidade
├── LICENSE
└── README.md
```

### Como o código funciona

1. `utils.js` e `registry.js` criam o objeto global `AgentDocs`.
2. Cada arquivo de `data/` chama `AgentDocs.register({...})` com uma documentação.
3. `search.js` e `render.js` adicionam a busca e os templates.
4. `app.js` liga tudo: desenha o índice, responde às rotas (`#inicio`, `#ollama`, `#ollama-pull`), à busca e aos botões.

Os scripts são clássicos (não módulos ES) para o site funcionar também abrindo o `index.html` direto do disco.

### Formato dos dados

```js
AgentDocs.register({
  "id": "ollama",                    // link da seção: #ollama
  "title": "Ollama",
  "color": "#343a40",                // cor do marcador
  "description": "Rodar, baixar e gerenciar modelos de IA localmente.",
  "checked": "2026-12-02",           // data da última verificação
  "sources": [{ "label": "CLI Reference — Ollama", "url": "https://docs.ollama.com/cli" }],
  "commands": [
    {"name":"pull","syntax":"ollama pull <modelo>","description":"Baixa um modelo."}
  ]
});
```

## Como contribuir

Veja o [CONTRIBUTING.md](CONTRIBUTING.md). Em resumo: confira na documentação oficial, edite o arquivo em `data/`, atualize o `checked` e rode `node scripts/validate.mjs` e `node scripts/security-test.mjs`.

Comandos que a documentação oficial marca como removidos ficam de fora. Skills, plugins e servidores MCP instalados pelo usuário podem criar outros comandos, que variam de pessoa para pessoa e não entram na lista.

## Licença

© 2026 Patrick Engelmann.

Este projeto é software livre, distribuído sob a [GNU General Public License v3.0](LICENSE). Você pode usar, estudar, modificar e redistribuir o código. Quem distribuir uma versão modificada deve mantê-la sob a mesma licença e com o código-fonte disponível.

## Aviso

Nomes de produtos e marcas citados pertencem aos seus respectivos donos. O conteúdo é baseado na documentação oficial de cada ferramenta, que pode mudar a qualquer momento; consulte sempre a fonte oficial antes de depender de um detalhe.
