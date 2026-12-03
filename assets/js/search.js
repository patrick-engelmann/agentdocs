/**
 * Busca: dá uma nota a cada comando e devolve os melhores resultados.
 */
(function (AD) {
  "use strict";

  const MAX_RESULTS = 60;

  /** Nome exato > começa com > contém > todas as palavras em qualquer campo. */
  function score(cmd, term) {
    const name = cmd.name.toLowerCase();
    if (name === term) return 100;
    if (name.startsWith(term)) return 80;
    if (name.includes(term)) return 60;
    const haystack = `${name} ${cmd.syntax} ${cmd.description} ${cmd.doc.title}`.toLowerCase();
    return term.split(/\s+/).every((word) => haystack.includes(word)) ? 30 : 0;
  }

  AD.search = function (query) {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return AD.commands
      .map((cmd) => [score(cmd, term), cmd])
      .filter(([points]) => points > 0)
      .sort((a, b) => b[0] - a[0])
      .slice(0, MAX_RESULTS)
      .map(([, cmd]) => cmd);
  };

  AD.search.MAX_RESULTS = MAX_RESULTS;
})(window.AgentDocs);
