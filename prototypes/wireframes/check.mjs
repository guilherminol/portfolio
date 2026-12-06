#!/usr/bin/env node
// Suíte do catálogo de wireframes — unidade figma-wireframes.
//
// Saída em TAP para o gate glc ler: `# tests N`, `# pass N`, `# fail N`
// e uma linha `not ok N - <nome>` por asserção falha. Sem dependências:
// Node puro, roda em qualquer máquina do dono.
//
// Modos:
//   node prototypes/wireframes/check.mjs          → todas as suítes implementadas até agora
//   node prototypes/wireframes/check.mjs --task1  → asserções da tarefa 1
//   (--task2 e --task3 entram junto com as tarefas 2 e 3)
//
// Contrato das asserções da tarefa 1:
//   (1) index.html existe e todo <a href> dele aponta para arquivo existente
//       dentro de prototypes/wireframes/
//   (2) content.js existe, é script comum (sem "import "/"export " — abre por
//       file://) e expõe window.CONTENT com pares { pt, en } para no mínimo
//       hero.title e header.tagline
//   (3) APPROVALS.md existe

import { existsSync, readFileSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = resolve(fileURLToPath(new URL(".", import.meta.url)));

// Nomes fixos — idênticos no RED e no GREEN (a comparação de nomes do gate
// depende disso). Nenhum nome termina em extensão de módulo (o filtro
// R3-D2 do gate trataria o nome como artefato de carga, não como teste).
const NAMES_TASK1 = {
  index:
    "task1: index.html exists and every <a href> link resolves to a file inside prototypes/wireframes/",
  content:
    "task1: content.js loads as a plain file:// script and exposes bilingual { pt, en } keys (hero.title, header.tagline)",
  approvals: "task1: APPROVALS.md exists",
};

const results = [];
function check(name, pass, detail) {
  results.push({ name, pass, detail: detail ?? "" });
}

function isBilingualPair(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    typeof value.pt === "string" &&
    value.pt.trim() !== "" &&
    typeof value.en === "string" &&
    value.en.trim() !== ""
  );
}

// ---------------------------------------------------------------------------
// Tarefa 1 — fundação: índice, módulo de conteúdo bilíngue e APPROVALS.md
// ---------------------------------------------------------------------------

function runTask1() {
  // (1) index.html + todos os <a href> resolvem dentro da pasta
  {
    const indexPath = join(HERE, "index.html");
    if (!existsSync(indexPath)) {
      check(NAMES_TASK1.index, false, "index.html não existe em prototypes/wireframes/");
    } else {
      const html = readFileSync(indexPath, "utf8");
      const hrefRe = /<a\s[^>]*?\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi;
      const broken = [];
      let total = 0;
      let m;
      while ((m = hrefRe.exec(html)) !== null) {
        const href = (m[1] ?? m[2] ?? m[3] ?? "").trim();
        if (href === "" || href.startsWith("#")) continue;
        total += 1;
        if (/^[a-z][a-z0-9+.-]*:/i.test(href)) {
          broken.push(`"${href}" (esquema externo — <a href> deve apontar para arquivo da pasta)`);
          continue;
        }
        const target = resolve(HERE, href.split("#")[0]);
        if (!target.startsWith(HERE + sep)) {
          broken.push(`"${href}" (fora de prototypes/wireframes/)`);
          continue;
        }
        if (!existsSync(target)) broken.push(`"${href}" (arquivo não existe)`);
      }
      if (broken.length > 0) {
        check(
          NAMES_TASK1.index,
          false,
          `${total} link(s) <a href> no índice; sem resolução dentro da pasta: ${broken.join("; ")}`,
        );
      } else {
        check(NAMES_TASK1.index, true, `${total} link(s) <a href>, todos resolvem dentro da pasta`);
      }
    }
  }

  // (2) content.js — script comum, window.CONTENT bilíngue
  {
    const contentPath = join(HERE, "content.js");
    const problems = [];
    if (!existsSync(contentPath)) {
      problems.push("content.js não existe em prototypes/wireframes/");
    } else {
      const code = readFileSync(contentPath, "utf8");
      if (code.includes("import ") || code.includes("export ")) {
        problems.push('contém "import "/"export " — o módulo precisa ser script comum que abre por file://');
      }
      try {
        const sandbox = { window: {} };
        new Function("window", code)(sandbox.window);
        const content = sandbox.window.CONTENT;
        if (content === undefined) {
          problems.push("window.CONTENT não está definido");
        } else if (content === null || typeof content !== "object" || Array.isArray(content)) {
          problems.push("window.CONTENT não é um objeto");
        } else {
          for (const [section, key] of [
            ["hero", "title"],
            ["header", "tagline"],
          ]) {
            const pair = content[section] ? content[section][key] : undefined;
            if (!isBilingualPair(pair)) {
              problems.push(`window.CONTENT.${section}.${key} não é um par { pt, en } de strings não vazias`);
            }
          }
        }
      } catch (err) {
        problems.push(`não roda como script comum: ${String(err && err.message ? err.message : err)}`);
      }
    }
    check(NAMES_TASK1.content, problems.length === 0, problems.join("; ") || "window.CONTENT.hero.title e window.CONTENT.header.tagline são pares { pt, en }");
  }

  // (3) APPROVALS.md existe
  {
    const approvalsPath = join(HERE, "APPROVALS.md");
    const ok = existsSync(approvalsPath);
    check(NAMES_TASK1.approvals, ok, ok ? "APPROVALS.md existe" : "APPROVALS.md não existe em prototypes/wireframes/");
  }
}

const MODES = { task1: runTask1 };

// ---------------------------------------------------------------------------
// Disparo + saída TAP
// ---------------------------------------------------------------------------

const argv = process.argv.slice(2);
let selected = null;
if (argv.length === 0) {
  selected = Object.keys(MODES); // sem argumento: todas as suítes implementadas
} else if (argv.length === 1 && /^--task\d+$/.test(argv[0])) {
  const id = argv[0].slice(2);
  if (!Object.prototype.hasOwnProperty.call(MODES, id)) {
    console.error(
      `check.mjs: modo ${argv[0]} ainda não existe nesta suíte (modos implementados: ${Object.keys(MODES).join(", ")})`,
    );
    console.error("uso: node prototypes/wireframes/check.mjs [--task1]");
    process.exitCode = 2;
  } else {
    selected = [id];
  }
} else {
  console.error("uso: node prototypes/wireframes/check.mjs [--task1]");
  process.exitCode = 2;
}

if (selected !== null) {
  for (const id of selected) MODES[id]();

  let failed = 0;
  const lines = ["TAP version 13", `1..${results.length}`];
  results.forEach((r, i) => {
    lines.push(`${r.pass ? "ok" : "not ok"} ${i + 1} - ${r.name.replace(/[\r\n]+/g, " ")}`);
    if (!r.pass) {
      failed += 1;
      if (r.detail !== "") lines.push(`  # ${String(r.detail).replace(/[\r\n]+/g, " ")}`);
    }
  });
  lines.push(`# tests ${results.length}`);
  lines.push(`# pass ${results.length - failed}`);
  lines.push(`# fail ${failed}`);
  console.log(lines.join("\n"));
  process.exitCode = failed === 0 ? 0 : 1;
}
