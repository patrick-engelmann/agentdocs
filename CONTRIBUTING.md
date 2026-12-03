# Como contribuir

Obrigado por ajudar a manter o AgentDocs atualizado! Toda informação do site precisa vir da **documentação oficial** de cada ferramenta.

## Corrigir ou adicionar um comando

1. Abra o arquivo da documentação em `data/`, por exemplo `data/ollama.js`.
2. Edite ou acrescente a linha do comando no array `commands`:

   ```js
   {"name":"pull","syntax":"ollama pull <modelo>","description":"Baixa um modelo.","example":"ollama pull gemma4"}
   ```

   | Campo | Obrigatório | Uso |
   |---|---|---|
   | `name` | sim | Nome curto, mostrado no índice e no título. |
   | `syntax` | não | Sintaxe completa. Omita se for igual ao `name`. |
   | `description` | sim | Uma ou duas frases em português, neutras, sem primeira pessoa. |
   | `example` | não | Exemplo pronto para copiar. |

3. Atualize o campo `checked` da documentação com a data da verificação (`AAAA-MM-DD`).
4. Rode a validação e os testes de segurança: `node scripts/validate.mjs` e `node scripts/security-test.mjs`.

## Adicionar uma nova documentação

1. Crie `data/<id>.js`. O `id` vira o link do site (`#<id>`) e deve ter só letras minúsculas, números e hífens:

   ```js
   // Nome da ferramenta — fonte: https://link-da-documentacao-oficial
   AgentDocs.register({
     "id": "minha-ferramenta",
     "title": "Minha Ferramenta",
     "color": "#2f4cdd",
     "description": "O que a ferramenta faz, em uma frase.",
     "checked": "2026-12-02",
     "sources": [
       { "label": "Nome da página oficial", "url": "https://..." }
     ],
     "commands": [
       {"name":"/help","description":"Mostra a ajuda."}
     ]
   });
   ```

2. Adicione `<script src="data/minha-ferramenta.js"></script>` no `index.html`, no bloco de dados, na posição em que ela deve aparecer.
3. Rode `node scripts/validate.mjs` e `node scripts/security-test.mjs`.

## Regras do conteúdo

- Só entram comandos que a documentação oficial lista como disponíveis. Comandos removidos saem.
- Aliases ficam na descrição do comando principal, por exemplo "Alias: /quit.".
- Textos em português, neutros e curtos.
- Nada de HTML nos dados: o site mostra tudo como texto, e os testes recusam tags e links que não sejam `https`.
- Na interface, textos de instrução devem considerar computador e celular (tocar em vez de "apertar Enter").

## Padrão de commits

O projeto segue o [Conventional Commits](https://www.conventionalcommits.org/pt-br/): `tipo(escopo opcional): descrição no imperativo`.

| Tipo | Quando usar | Exemplo |
|---|---|---|
| `feat` | Nova funcionalidade ou nova documentação | `feat(data): adiciona documentação do Crush` |
| `fix` | Correção de erro ou de comando | `fix(data): corrige sintaxe do /model no Codex` |
| `docs` | README, CONTRIBUTING e outros textos | `docs: explica como rodar a validação` |
| `style` | Visual e CSS, sem mudar comportamento | `style: aumenta contraste do índice` |
| `refactor` | Reorganização de código sem mudar o resultado | `refactor(js): separa a busca em módulo próprio` |
| `ci` | Automação do GitHub Actions | `ci: roda validação em pull requests` |
| `chore` | Configuração e manutenção | `chore: atualiza .editorconfig` |

Para atualizar comandos depois de conferir a documentação oficial, use `fix(data)` (correção) ou `feat(data)` (comandos novos), com o id da documentação no corpo do commit.

## Antes de abrir o pull request

- [ ] `node scripts/validate.mjs` e `node scripts/security-test.mjs` passam sem erros.
- [ ] O site abre no navegador sem erros no console.
- [ ] A descrição do PR diz o que mudou e traz o link da fonte oficial.
