# Política de segurança

## Como relatar uma vulnerabilidade

Não abra um issue público para falhas de segurança.

Use o relato privado do GitHub: na aba **Security** do repositório, clique em **Report a vulnerability**. Descreva:

- o que acontece e onde (arquivo, página ou link do site);
- como reproduzir, passo a passo;
- o impacto que você imagina.

O relato será respondido assim que possível. Quando a correção for publicada, você recebe os créditos, se quiser.

## Escopo

- O código do site (`index.html`, `assets/`, `data/`).
- Os workflows em `.github/workflows/`.
- A atualização automática semanal dos dados.

Ficam fora: falhas nas ferramentas documentadas (Claude Code, Codex, Gemini CLI etc.), que devem ser relatadas aos responsáveis por cada uma.

## Medidas adotadas

- **Política de segurança de conteúdo (CSP):** o site só carrega scripts, estilos e fontes de si mesmo.
- **Nenhum recurso externo:** as fontes são hospedadas no próprio repositório.
- **Texto sempre escapado:** dados nunca viram HTML; links de fonte só são aceitos com `https`.
- **Sem envio de referência:** links externos não informam de qual página a pessoa veio.
- **Testes automáticos** (`scripts/security-test.mjs`) e **CodeQL** rodam a cada envio.
- **Ações do GitHub** com permissão mínima e fixadas por hash; o **Dependabot** as mantém atualizadas.
