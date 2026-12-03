/**
 * Funções utilitárias compartilhadas.
 * Todos os módulos usam o namespace global `AgentDocs` (scripts clássicos,
 * para o site funcionar também abrindo o index.html direto do disco).
 */
(function (AD) {
  "use strict";

  AD.$ = (selector, root = document) => root.querySelector(selector);
  AD.$$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /** Escapa texto para inserir com segurança em HTML. */
  AD.esc = (value) =>
    String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /** Converte um nome em âncora de URL: "/add-dir" → "add-dir". */
  AD.slug = (value) =>
    value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "x";

  /** "2026-12-02" → "02/12/2026". */
  AD.formatDate = (iso) => iso.split("-").reverse().join("/");

  /** localStorage com proteção: o site funciona mesmo se ele estiver bloqueado. */
  AD.store = {
    get(key, fallback) {
      try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (_) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* ignorado */ }
    },
  };

  /** Consultas de mídia usadas pela interface. */
  const touchQuery = matchMedia("(hover: none) and (pointer: coarse)");
  AD.media = {
    isNarrow: () => matchMedia("(max-width: 820px)").matches,
    isTouch: () => touchQuery.matches,
    onTouchChange: (fn) => { try { touchQuery.addEventListener("change", fn); } catch (_) { /* navegador antigo */ } },
    prefersReducedMotion: () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
})(window.AgentDocs = window.AgentDocs || {});
