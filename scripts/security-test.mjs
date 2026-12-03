#!/usr/bin/env node
/**
 * Testes de segurança do AgentDocs (sem dependências).
 * Uso: node scripts/security-test.mjs
 *
 * 1. index.html: CSP restritiva, nenhum script inline nem recurso externo.
 * 2. Templates: dados maliciosos não viram HTML, links javascript: são bloqueados.
 * 3. Dados: nenhum arquivo de data/ contém HTML ou esquemas perigosos.
 * 4. CSS: nenhum recurso carregado de fora.
 * 5. Workflows: permissões declaradas e ações fixadas por hash.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");
const results = [];
const test = (name, ok, detail = "") => results.push({ name, ok: Boolean(ok), detail });

// ---------- 1. index.html ----------
const html = read("index.html");
const csp = html.match(/http-equiv="Content-Security-Policy"\s+content="([^"]+)"/)?.[1] ?? "";
test("index.html tem Content-Security-Policy", csp, "meta CSP ausente");
test("CSP: scripts só do próprio site", /script-src 'self'(;|$)/.test(csp), csp);
test("CSP: sem 'unsafe-inline' nem 'unsafe-eval'", csp && !/unsafe-(inline|eval)/.test(csp), csp);
test("CSP: bloqueia plugins, <base> e formulários", ["object-src 'none'", "base-uri 'none'", "form-action 'none'"].every((d) => csp.includes(d)));
test("index.html define Referrer-Policy", /<meta name="referrer" content="(no-referrer|strict-origin)/.test(html));
const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>/g)].length;
test("index.html sem scripts inline", inlineScripts === 0, `${inlineScripts} script(s) inline`);
const external = [...html.matchAll(/<(?:script|link)[^>]+(?:src|href)="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
test("index.html sem scripts ou estilos externos", external.length === 0, external.join(", "));
test("index.html sem atributos de evento (on*)", !/\son[a-z]+\s*=/i.test(html));

// ---------- 2. Templates contra XSS ----------
const payloads = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '"><svg onload=alert(1)>',
  "' onmouseover='alert(1)",
  "javascript:alert(1)",
];
const evil = {
  id: "xss",
  title: payloads[0],
  color: '#000000" onclick="alert(1)',
  description: payloads[1],
  checked: "2026-01-01",
  sources: [
    { label: payloads[2], url: "javascript:alert(1)" },
    { label: "data", url: "data:text/html,<script>alert(1)</script>" },
    { label: "http", url: "http://example.com" },
  ],
  commands: payloads.map((p) => ({ name: p, syntax: p, description: p, example: p })),
};

const media = { matches: false, addEventListener() {} };
const sandbox = { window: {}, matchMedia: () => media, localStorage: undefined, URL };
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const file of ["assets/js/utils.js", "assets/js/registry.js", "assets/js/search.js", "assets/js/render.js"]) {
  vm.runInContext(read(file), sandbox, { filename: file });
}
const AD = sandbox.AgentDocs;
AD.register(evil);
const doc = AD.findDoc("xss");
const outputs = {
  "página da documentação": AD.renderDoc(doc),
  "página inicial": AD.renderHome(),
  "índice lateral": AD.renderNav(["xss"]),
  "resultados da busca": AD.renderResults(AD.search("alert"), payloads[0]),
};
for (const [where, out] of Object.entries(outputs)) {
  const tags = out.match(/<(script|img|svg|iframe|object|embed)\b/gi) || [];
  test(`XSS: nenhuma tag perigosa na ${where}`, tags.length === 0, tags.join(", "));
  // Remove os valores entre aspas (texto escapado é seguro) e procura atributos on* reais
  const withoutValues = out.replace(/"[^"]*"/g, '""');
  const handlers = withoutValues.match(/<[^>]*\son[a-z]+\s*=/gi) || [];
  test(`XSS: nenhum atributo on* na ${where}`, handlers.length === 0, handlers.join(" | ").slice(0, 120));
  test(`XSS: nenhum style inline na ${where}`, !/\sstyle\s*=/.test(out));
}
const hrefs = [...outputs["página da documentação"].matchAll(/href="([^"]*)"/g)].map((m) => m[1]);
const unsafe = hrefs.filter((h) => !h.startsWith("#") && !h.startsWith("https://"));
test("XSS: links de fonte só com https (javascript:, data: e http viram texto)", unsafe.length === 0, unsafe.join(", "));
test("Links externos com rel=\"noopener noreferrer\"",
  [...outputs["página da documentação"].matchAll(/<a href="https:[^>]*>/g)].every((m) => m[0].includes('rel="noopener noreferrer"')));

// ---------- 3. Dados ----------
// Marcadores como <modelo> ou <skill> são permitidos; tags HTML reais não
const dangerous = [/<\s*\/?\s*(script|img|svg|iframe|object|embed|style|link|a|form|input|video|audio|math)(\s|\/|>)/i, /\son[a-z]+\s*=/i, /javascript:/i, /data:text\/html/i];
const dataProblems = [];
for (const file of readdirSync(join(root, "data")).filter((f) => f.endsWith(".js"))) {
  const registered = [];
  vm.runInNewContext(read(`data/${file}`), { AgentDocs: { register: (d) => registered.push(d) } });
  for (const d of registered) {
    const texts = [d.title, d.description, ...d.sources.flatMap((s) => [s.label, s.url]),
      ...d.commands.flatMap((c) => [c.name, c.description])];
    // Sintaxe e exemplos podem ter <placeholders>; títulos, descrições e fontes não
    texts.forEach((t) => dangerous.forEach((re) => re.test(t) && dataProblems.push(`${file}: "${String(t).slice(0, 40)}"`)));
  }
}
test("Dados sem HTML, javascript: ou data:", dataProblems.length === 0, dataProblems.slice(0, 5).join("; "));

// ---------- 4. CSS ----------
const css = read("assets/css/styles.css");
test("CSS sem recursos externos", !/(@import|url\()\s*["']?https?:/i.test(css));

// ---------- 5. Workflows ----------
for (const file of readdirSync(join(root, ".github/workflows")).filter((f) => /\.ya?ml$/.test(f))) {
  const wf = read(`.github/workflows/${file}`);
  test(`${file}: declara permissions`, /^permissions:/m.test(wf));
  const unpinned = [...wf.matchAll(/uses:\s*([^\s#]+)/g)].map((m) => m[1]).filter((u) => !/@[0-9a-f]{40}$/.test(u));
  test(`${file}: ações fixadas por hash`, unpinned.length === 0, unpinned.join(", "));
}

// ---------- Resultado ----------
const failed = results.filter((r) => !r.ok);
results.forEach((r) => console.log(`${r.ok ? "✓" : "✗"} ${r.name}${!r.ok && r.detail ? ` — ${r.detail}` : ""}`));
console.log(`\n${results.length - failed.length}/${results.length} testes de segurança aprovados.`);
process.exit(failed.length ? 1 : 0);
