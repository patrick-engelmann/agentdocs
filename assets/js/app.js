/**
 * Inicialização: liga a interface aos dados.
 * Seções: elementos → anúncios → menu lateral → rotas → busca → ações → início.
 */
(function (AD) {
  "use strict";

  const { $, media } = AD;

  // ---------- Elementos ----------
  const el = {
    header: $(".topbar"),
    menuBtn: $("#menu-btn"),
    sidebar: $("#sidebar"),
    tree: $("#nav-tree"),
    results: $("#results"),
    input: $("#search-input"),
    content: $("#content"),
    live: $("#live"),
    scrim: $("#scrim"),
    backToTop: $("#back-to-top"),
    count: $("#count"),
  };

  // ---------- Anúncios para leitores de tela ----------
  let announceTimer;
  function announce(text, delay = 60) {
    clearTimeout(announceTimer);
    el.live.textContent = "";
    announceTimer = setTimeout(() => { el.live.textContent = text; }, delay);
  }

  // ---------- Menu lateral (gaveta no celular) ----------
  const isNavOpen = () => document.body.classList.contains("nav-open");

  function syncNav() {
    const open = isNavOpen();
    if (media.isNarrow()) {
      el.sidebar.inert = !open; // menu fechado não é lido nem focado
      el.menuBtn.setAttribute("aria-expanded", String(open));
      el.menuBtn.setAttribute("aria-label", open ? "Fechar índice" : "Abrir índice");
    } else {
      el.sidebar.inert = false;
      el.menuBtn.setAttribute("aria-expanded", "false");
    }
  }

  function openNav(moveFocus) {
    document.body.classList.add("nav-open");
    syncNav();
    if (moveFocus) (el.tree.querySelector("a[aria-current]") || el.tree.querySelector("button"))?.focus();
  }

  function closeNav(returnFocus) {
    const wasOpen = isNavOpen();
    document.body.classList.remove("nav-open");
    syncNav();
    if (returnFocus && wasOpen) el.menuBtn.focus();
  }

  let openGroups = AD.store.get("agentdocs-open", []);
  el.tree.innerHTML = AD.renderNav(openGroups);
  AD.paintDots(el.tree);

  el.tree.addEventListener("click", (event) => {
    const toggle = event.target.closest(".nav-group button");
    if (toggle) {
      const group = toggle.closest(".nav-group");
      group.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(group.classList.contains("open")));
      openGroups = AD.$$(".nav-group.open", el.tree).map((g) => g.dataset.doc);
      AD.store.set("agentdocs-open", openGroups);
    }
    if (event.target.closest("a")) closeNav(false);
  });

  function expandGroup(docId) {
    const group = el.tree.querySelector(`[data-doc="${docId}"]`);
    group.classList.add("open");
    group.querySelector("button").setAttribute("aria-expanded", "true");
  }

  // ---------- Rotas (#inicio, #<doc>, #<doc>-<comando>) ----------
  let firstRoute = true;

  function route() {
    const hash = location.hash.slice(1);
    const doc = AD.findDoc(hash);
    const cmd = AD.findCommand(hash);
    let target;

    AD.$$("a[aria-current]", el.tree).forEach((a) => a.removeAttribute("aria-current"));

    if (doc) {
      document.title = `${doc.title} — AgentDocs`;
      el.content.innerHTML = AD.renderDoc(doc);
      target = el.content.querySelector("h1");
      scrollTo(0, 0);
    } else if (cmd) {
      // Só redesenha se a documentação ainda não estiver na tela
      if (!document.getElementById(cmd.anchor)) {
        document.title = `${cmd.doc.title} — AgentDocs`;
        el.content.innerHTML = AD.renderDoc(cmd.doc);
      }
      expandGroup(cmd.doc.id);
      target = document.getElementById(`h-${cmd.anchor}`);
      target.scrollIntoView();
      target.parentNode.classList.add("flash");
    } else {
      document.title = "AgentDocs — comandos para IA";
      el.content.innerHTML = AD.renderHome();
      target = el.content.querySelector("h1");
      scrollTo(0, 0);
    }

    AD.paintDots(el.content);

    const link = el.tree.querySelector(`a[href="#${CSS.escape(hash)}"]`);
    if (link) {
      link.setAttribute("aria-current", "page");
      link.scrollIntoView({ block: "nearest" });
    }

    // Na primeira carga o foco fica no topo; depois vai para o título
    if (!firstRoute && target) target.focus({ preventScroll: Boolean(cmd) });
    firstRoute = false;
  }

  // ---------- Busca (combobox + listbox) ----------
  let hits = [];
  let selected = -1;
  let resultsTimer;

  function select(index) {
    const options = AD.$$('[role="option"]', el.results);
    options.forEach((o) => o.setAttribute("aria-selected", "false"));
    selected = index;
    if (index < 0 || !options[index]) {
      el.input.removeAttribute("aria-activedescendant");
      return;
    }
    options[index].setAttribute("aria-selected", "true");
    el.input.setAttribute("aria-activedescendant", options[index].id);
    options[index].scrollIntoView({ block: "nearest" });
  }

  function showTree(silent) {
    el.results.hidden = true;
    el.tree.hidden = false;
    el.results.innerHTML = "";
    el.input.setAttribute("aria-expanded", "false");
    el.input.removeAttribute("aria-activedescendant");
    clearTimeout(resultsTimer);
    if (!silent) announce("Busca limpa");
  }

  function runSearch() {
    const query = el.input.value;
    if (!query.trim()) return showTree(false);

    hits = AD.search(query);
    el.results.innerHTML = AD.renderResults(hits, query.trim());
    el.results.hidden = false;
    el.tree.hidden = true;
    el.input.setAttribute("aria-expanded", "true");
    select(-1);
    if (media.isNarrow()) openNav(false);

    // Espera a pessoa parar de digitar antes de anunciar
    clearTimeout(resultsTimer);
    resultsTimer = setTimeout(() => {
      if (!hits.length) return announce("Nenhum resultado.");
      const total = hits.length === AD.search.MAX_RESULTS ? `${hits.length} ou mais` : hits.length;
      const how = media.isTouch() ? "Toque em um resultado para abrir." : "Use as setas para percorrer e Enter para abrir.";
      announce(`${total} resultados. ${how}`);
    }, 500);
  }

  function openResult(anchor) {
    if (!anchor) return;
    el.input.value = "";
    showTree(true);
    closeNav(false);
    location.hash = anchor;
  }

  el.input.addEventListener("input", runSearch);
  el.input.addEventListener("keydown", (event) => {
    const total = hits.length && !el.results.hidden ? hits.length : 0;
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && total) {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      select(selected < 0 ? (step > 0 ? 0 : total - 1) : (selected + step + total) % total);
    } else if (event.key === "Enter" && total) {
      event.preventDefault();
      openResult(hits[Math.max(selected, 0)].anchor);
    } else if (event.key === "Escape") {
      el.input.value = "";
      showTree(false);
      closeNav(false);
    }
  });
  el.results.addEventListener("click", (event) => {
    openResult(event.target.closest("[data-anchor]")?.dataset.anchor);
  });

  // ---------- Ações ----------
  el.content.addEventListener("click", (event) => {
    const button = event.target.closest(".copy-btn");
    if (!button) return;
    Promise.resolve()
      .then(() => navigator.clipboard.writeText(button.dataset.copy))
      .then(
        () => { button.textContent = "Copiado"; announce("Exemplo copiado"); },
        () => { button.textContent = "Selecione e copie"; announce("Não foi possível copiar; selecione o texto do exemplo"); },
      )
      .finally(() => setTimeout(() => { button.textContent = "Copiar"; }, 1500));
  });

  el.menuBtn.addEventListener("click", () => (isNavOpen() ? closeNav(true) : openNav(true)));
  el.scrim.addEventListener("click", () => closeNav(true));

  el.backToTop.addEventListener("click", () => {
    scrollTo({ top: 0, behavior: media.prefersReducedMotion() ? "auto" : "smooth" });
    el.content.querySelector("h1")?.focus({ preventScroll: true });
  });

  // Atalhos: "/" foca a busca; Esc fecha o menu
  document.addEventListener("keydown", (event) => {
    const t = event.target;
    const typing = /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable;
    if (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      el.input.focus();
      el.input.select();
    }
    if (event.key === "Escape" && isNavOpen()) closeNav(true);
  });

  // ---------- Início ----------
  function updateHeaderHeight() {
    document.documentElement.style.setProperty("--header-h", `${el.header.offsetHeight}px`);
    syncNav();
  }

  el.count.textContent = `${AD.commands.length} comandos · ${AD.docs.length} docs`;
  addEventListener("hashchange", route);
  addEventListener("resize", updateHeaderHeight);
  addEventListener("scroll", () => document.body.classList.toggle("scrolled", scrollY > 900), { passive: true });
  media.onTouchChange(() => {
    if (!el.content.querySelector(".stats")) return;
    el.content.innerHTML = AD.renderHome();
    AD.paintDots(el.content);
  });

  updateHeaderHeight();
  route();
})(window.AgentDocs);
