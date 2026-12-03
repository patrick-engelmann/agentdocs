#!/usr/bin/env node
/**
 * Valida os arquivos de data/ antes de publicar.
 * Uso: node scripts/validate.mjs
 *
 * Verifica: campos obrigatórios, ids únicos, cores, datas, links https,
 * e se todo arquivo de data/ está ligado no index.html (e vice-versa).
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(root, "data");
const errors = [];
const docs = [];

const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const isText = (v) => typeof v === "string" && v.trim().length > 0;

// Carrega cada arquivo de dados com um AgentDocs.register falso
for (const file of readdirSync(dataDir).filter((f) => f.endsWith(".js")).sort()) {
  const code = readFileSync(join(dataDir, file), "utf8");
  const registered = [];
  try {
    vm.runInNewContext(code, { AgentDocs: { register: (doc) => registered.push(doc) } });
  } catch (e) {
    fail(file, `erro de sintaxe: ${e.message}`);
    continue;
  }
  if (registered.length !== 1) fail(file, `deve registrar exatamente 1 documentação (registrou ${registered.length})`);
  registered.forEach((doc) => docs.push({ file, doc }));
}

const ids = new Set();
for (const { file, doc } of docs) {
  for (const key of ["id", "title", "color", "description", "checked"]) {
    if (!isText(doc[key])) fail(file, `campo "${key}" ausente ou vazio`);
  }
  if (doc.id && `${doc.id}.js` !== file) fail(file, `o nome do arquivo deve ser "${doc.id}.js"`);
  if (doc.id && !/^[a-z0-9-]+$/.test(doc.id)) fail(file, `id "${doc.id}" deve ter só letras minúsculas, números e hífens`);
  if (ids.has(doc.id)) fail(file, `id "${doc.id}" repetido`);
  ids.add(doc.id);
  if (doc.color && !/^#[0-9a-f]{6}$/i.test(doc.color)) fail(file, `cor "${doc.color}" deve estar no formato #rrggbb`);
  if (doc.checked && !/^\d{4}-\d{2}-\d{2}$/.test(doc.checked)) fail(file, `data "${doc.checked}" deve estar no formato AAAA-MM-DD`);

  if (!Array.isArray(doc.sources) || !doc.sources.length) fail(file, "precisa de ao menos uma fonte oficial em \"sources\"");
  (doc.sources || []).forEach((s, i) => {
    if (!isText(s.label)) fail(file, `sources[${i}] sem "label"`);
    if (!/^https:\/\//.test(s.url || "")) fail(file, `sources[${i}] precisa de um link https`);
  });

  if (!Array.isArray(doc.commands) || !doc.commands.length) fail(file, "precisa de ao menos um comando");
  (doc.commands || []).forEach((c, i) => {
    const where = `${file} → comando ${i + 1} (${c.name ?? "sem nome"})`;
    if (!isText(c.name)) fail(where, 'campo "name" ausente');
    if (!isText(c.description)) fail(where, 'campo "description" ausente');
    for (const key of ["syntax", "example"]) {
      if (key in c && !isText(c[key])) fail(where, `campo "${key}" vazio; remova-o ou preencha`);
    }
    const extra = Object.keys(c).filter((k) => !["name", "syntax", "description", "example"].includes(k));
    if (extra.length) fail(where, `campos desconhecidos: ${extra.join(", ")}`);
  });
}

// Confere se index.html carrega exatamente os arquivos de data/
const html = readFileSync(join(root, "index.html"), "utf8");
const linked = [...html.matchAll(/<script src="data\/([^"]+)"><\/script>/g)].map((m) => m[1]);
const files = docs.map((d) => d.file);
files.filter((f) => !linked.includes(f)).forEach((f) => fail("index.html", `falta <script src="data/${f}">`));
linked.filter((f) => !files.includes(f)).forEach((f) => fail("index.html", `data/${f} não existe`));

const total = docs.reduce((sum, { doc }) => sum + (doc.commands?.length || 0), 0);
if (errors.length) {
  console.error(`✗ ${errors.length} problema(s) encontrado(s):\n`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}
console.log(`✓ ${docs.length} documentações e ${total} comandos válidos.`);
