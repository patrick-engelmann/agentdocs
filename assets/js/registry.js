/**
 * Registro das documentações.
 * Cada arquivo em data/ chama AgentDocs.register({...}).
 * A ordem dos <script> no index.html define a ordem no site.
 */
(function (AD) {
  "use strict";

  const docs = [];
  const commands = [];
  const usedAnchors = new Set();

  AD.docs = docs;
  AD.commands = commands;

  /** Registra uma documentação e prepara seus comandos. */
  AD.register = function (doc) {
    doc.commands.forEach((cmd) => {
      // Âncora única: "codex-model"; repetidos viram "codex-model-2"
      const base = `${doc.id}-${AD.slug(cmd.name)}`;
      let anchor = base;
      for (let n = 2; usedAnchors.has(anchor); n++) anchor = `${base}-${n}`;
      usedAnchors.add(anchor);

      cmd.anchor = anchor;
      cmd.doc = doc;
      cmd.syntax = cmd.syntax || cmd.name;
      commands.push(cmd);
    });
    docs.push(doc);
  };

  AD.findDoc = (id) => docs.find((d) => d.id === id);
  AD.findCommand = (anchor) => commands.find((c) => c.anchor === anchor);

  /** Data da verificação mais recente entre todas as documentações. */
  AD.lastChecked = () => docs.map((d) => d.checked).sort().pop();
})(window.AgentDocs);
