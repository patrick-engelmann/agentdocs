/**
 * Templates: geram o HTML do índice, da página inicial e das páginas de documentação.
 * Todo texto vindo dos dados passa por AD.esc().
 */
(function (AD) {
  "use strict";

  const { esc } = AD;

  /** Só aceita links https; qualquer outro esquema (javascript:, data:…) vira texto. */
  const safeUrl = (url) => {
    try {
      const parsed = new URL(url);
      return parsed.protocol === "https:" ? parsed.href : null;
    } catch (_) {
      return null;
    }
  };
  const externalLink = (url, label) => {
    const href = safeUrl(url);
    return href
      ? `<a href="${esc(href)}" rel="noopener noreferrer">${esc(label)}</a>`
      : esc(label);
  };

  /** Só aceita cores #rrggbb; a cor é aplicada por AD.paintDots (sem style inline, por causa da CSP). */
  const safeColor = (color) => (/^#[0-9a-f]{6}$/i.test(color) ? color : "#888888");
  const dot = (color) => `<span class="dot" data-color="${safeColor(color)}" aria-hidden="true"></span>`;

  /** Pinta os marcadores de cor depois que o HTML entra na página. */
  AD.paintDots = (root) => {
    AD.$$(".dot[data-color]", root).forEach((el) => { el.style.backgroundColor = el.dataset.color; });
  };

  const footer = () => `
    <footer class="footer">
      <p>© 2026 Patrick Engelmann. AgentDocs é software livre, licenciado sob a
        <a href="https://www.gnu.org/licenses/gpl-3.0.html" rel="noopener noreferrer">GPL-3.0</a>.</p>
      <p>Nomes de produtos e marcas citados pertencem aos seus respectivos donos.
        Conteúdo baseado na documentação oficial de cada ferramenta.</p>
    </footer>`;

  /** Índice lateral: um grupo que abre e fecha por documentação. */
  AD.renderNav = (openIds) =>
    AD.docs.map((doc) => {
      const open = openIds.includes(doc.id);
      return `
      <div class="nav-group${open ? " open" : ""}" data-doc="${doc.id}">
        <h2><button aria-expanded="${open}" aria-controls="list-${doc.id}">
          <span class="arrow" aria-hidden="true">▶</span>${dot(doc.color)}${esc(doc.title)}
          <span class="count-badge"><span class="sr-only">, </span>${doc.commands.length}<span class="sr-only"> itens</span></span>
        </button></h2>
        <ul id="list-${doc.id}">
          <li><a href="#${doc.id}" class="overview">Visão geral</a></li>
          ${doc.commands.map((c) => `<li><a href="#${c.anchor}">${esc(c.name)}</a></li>`).join("")}
        </ul>
      </div>`;
    }).join("");

  /** Ficha de um comando. */
  const commandCard = (cmd) => `
    <article class="command" id="${cmd.anchor}" aria-labelledby="h-${cmd.anchor}">
      <h2 id="h-${cmd.anchor}" tabindex="-1"><code>${esc(cmd.name)}</code></h2>
      ${cmd.syntax !== cmd.name ? `<p class="sr-only">Sintaxe:</p><div class="syntax">${esc(cmd.syntax)}</div>` : ""}
      <p>${esc(cmd.description)}</p>
      ${cmd.example ? `
        <p class="example-label" id="ex-${cmd.anchor}">Exemplo</p>
        <div class="example">
          <pre aria-labelledby="ex-${cmd.anchor}"><code>${esc(cmd.example)}</code></pre>
          <button class="copy-btn" data-copy="${esc(cmd.example)}" aria-label="Copiar exemplo de ${esc(cmd.name)}">Copiar</button>
        </div>` : ""}
    </article>`;

  /** Página inicial. */
  AD.renderHome = () => {
    const howTo = AD.media.isTouch()
      ? "Toque no campo de busca no topo, escreva o nome de um comando e toque no resultado para abri-lo. O botão de menu, no canto superior esquerdo, abre o índice completo."
      : "Use o campo de busca no topo; as setas para cima e para baixo percorrem os resultados e Enter abre o escolhido.";
    return `
      <h1 tabindex="-1">Documentação viva de comandos para IA</h1>
      <p class="lead">Comandos, ferramentas e flags de agentes e ferramentas de IA, reunidos numa busca só
        e conferidos na documentação oficial de cada projeto. ${howTo}</p>
      <ul class="stats" aria-label="Resumo">
        <li><b>${AD.commands.length}</b><span>comandos</span></li>
        <li><b>${AD.docs.length}</b><span>documentações</span></li>
        <li><b>${AD.formatDate(AD.lastChecked())}</b><span>última verificação</span></li>
      </ul>
      <h2 class="sr-only">Documentações</h2>
      <ul class="doc-cards">
        ${AD.docs.map((doc) => `
          <li><a href="#${doc.id}">
            <h3>${dot(doc.color)}${esc(doc.title)}</h3>
            <p>${esc(doc.description)} <span aria-hidden="true">·</span> ${doc.commands.length} itens</p>
          </a></li>`).join("")}
      </ul>
      <p class="tip">Cada seção traz o link da documentação oficial e a data da última verificação.</p>
      ${footer()}`;
  };

  /** Página de uma documentação. */
  AD.renderDoc = (doc) => `
    <nav class="breadcrumb" aria-label="Trilha">
      <a href="#inicio">Início</a> <span aria-hidden="true">/</span>
      ${dot(doc.color)}<span aria-current="page">${esc(doc.title)}</span>
    </nav>
    <h1 tabindex="-1">${esc(doc.title)}</h1>
    <p class="lead">${esc(doc.description)}</p>
    <p class="source">Fonte oficial:
      ${doc.sources.map((s) => externalLink(s.url, s.label)).join(" · ")}
      — verificado em ${AD.formatDate(doc.checked)}.<span class="sr-only"> ${doc.commands.length} itens, cada um com título de nível 2.</span>
    </p>
    ${doc.commands.map(commandCard).join("")}
    ${footer()}`;

  /** Itens da lista de resultados da busca. */
  AD.renderResults = (hits, query) =>
    hits.length
      ? hits.map((c, i) => `<li role="option" id="opt-${i}" aria-selected="false" data-anchor="${c.anchor}">${esc(c.name)}<small> — ${esc(c.doc.title)}</small></li>`).join("")
      : `<li class="empty" role="option" aria-disabled="true" id="opt-none">Nada encontrado para “${esc(query)}”.</li>`;
})(window.AgentDocs);
