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
//   node prototypes/wireframes/check.mjs --task2  → asserções da tarefa 2
//   (--task3 entra junto com a tarefa 3)
//
// Contrato das asserções da tarefa 1:
//   (1) index.html existe e todo <a href> dele aponta para arquivo existente
//       dentro de prototypes/wireframes/
//   (2) content.js existe, é script comum (sem "import "/"export " — abre por
//       file://) e expõe window.CONTENT com pares { pt, en } para no mínimo
//       hero.title e header.tagline
//   (3) APPROVALS.md existe
//
// Contrato das asserções da tarefa 2:
//   (1) hero.desktop.html e hero.mobile.html existem
//   (2) cada página carrega content.js por <script src> comum (sem ES modules)
//       e lê o idioma do parâmetro ?lang com PT como padrão
//   (3) nenhuma página tem texto de dobra escrito no corpo — as strings do hero
//       vêm das chaves hero.* e header.* do content.js
//   (4) index.html linka as duas páginas do hero e todo <a href> do índice
//       continua resolvendo para arquivo existente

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

const NAMES_TASK2 = {
  exists: "task2: hero.desktop.html and hero.mobile.html exist",
  script:
    "task2: hero pages load content.js via plain <script src> (no ES modules) and read the language from ?lang with PT as default",
  text:
    "task2: hero pages carry no hard-coded hero or header text in the body — strings come from content.js keys",
  links:
    "task2: index.html links to both hero pages and every <a href> link resolves to an existing file",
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

// Varre todo <a href> do HTML e devolve os links que não resolvem para um
// arquivo existente dentro de prototypes/wireframes/ (compartilhado pelas
// asserções da tarefa 1 e da tarefa 2).
function collectBrokenLinks(html) {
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
  return { broken, total };
}

// Executa content.js num sandbox e devolve window.CONTENT (script comum,
// sem ES modules — igual ao que o navegador faz por file://).
function readContent() {
  const code = readFileSync(join(HERE, "content.js"), "utf8");
  const sandbox = { window: {} };
  new Function("window", code)(sandbox.window);
  return sandbox.window.CONTENT;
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
      const { broken, total } = collectBrokenLinks(html);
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

const MODES = { task1: runTask1, task2: runTask2 };

// ---------------------------------------------------------------------------
// Tarefa 2 — lote hero: páginas desktop/mobile, script comum + ?lang,
// zero texto de dobra hardcoded e índice linkando as duas páginas
// ---------------------------------------------------------------------------

const HERO_PAGES = ["hero.desktop.html", "hero.mobile.html"];

// Remove blocos de script/style e comentários e devolve as entidades HTML
// decodificadas — é o texto que o navegador de fato mostraria.
function visibleMarkup(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&amp;/g, "&");
}

// Junta o código dos <script> sem atributo src (o JS embutido da página).
function inlineScripts(html) {
  const out = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    if (/\bsrc\s*=/i.test(m[1] ?? "")) continue;
    out.push(m[2] ?? "");
  }
  return out.join("\n");
}

// Nenhuma string de hero.* / header.* pode aparecer escrita no corpo da
// página: o texto visível vem de window.CONTENT por data-i18n + JS.
function collectHardcodedProblems(content) {
  const problems = [];
  for (const pageName of HERO_PAGES) {
    const pagePath = join(HERE, pageName);
    if (!existsSync(pagePath)) {
      problems.push(`${pageName} não existe`);
      continue;
    }
    const visible = visibleMarkup(readFileSync(pagePath, "utf8"));
    for (const section of ["hero", "header"]) {
      const bucket = content ? content[section] : undefined;
      if (!bucket || typeof bucket !== "object" || Array.isArray(bucket)) {
        problems.push(`content.js não expõe a seção ${section}`);
        continue;
      }
      for (const [key, pair] of Object.entries(bucket)) {
        if (!isBilingualPair(pair)) continue;
        for (const lang of ["pt", "en"]) {
          const value = pair[lang].trim();
          if (value.length >= 3 && visible.includes(value)) {
            problems.push(`"${value}" (${section}.${key}, ${lang}) está escrito direto no HTML de ${pageName}`);
          }
        }
      }
    }
  }
  return problems;
}

function runTask2() {
  // (1) as duas páginas do hero existem
  {
    const missing = HERO_PAGES.filter((name) => !existsSync(join(HERE, name)));
    check(
      NAMES_TASK2.exists,
      missing.length === 0,
      missing.length === 0
        ? "hero.desktop.html e hero.mobile.html existem"
        : `não existe: ${missing.join(", ")}`,
    );
  }

  // (2) content.js por <script src> comum e idioma por ?lang com padrão PT
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      if (/<script\b[^>]*type\s*=\s*["']module["']/i.test(html)) {
        problems.push(`${pageName} usa <script type="module"> — os protótipos abrem por file:// com script comum`);
      }
      if (!/<script\b[^>]*\bsrc\s*=\s*["']content\.js["']/i.test(html)) {
        problems.push(`${pageName} não carrega content.js por <script src="content.js">`);
      }
      const js = inlineScripts(html);
      if (!/\b(URLSearchParams|location\.search|searchParams)\b/.test(js)) {
        problems.push(`${pageName} não lê o parâmetro ?lang da URL no script embutido`);
      }
      if (!/(["'])pt\1/.test(js)) {
        problems.push(`${pageName} não tem PT como idioma padrão no script embutido`);
      }
    }
    check(
      NAMES_TASK2.script,
      problems.length === 0,
      problems.join("; ") ||
        "as duas páginas carregam content.js por <script src> comum e leem ?lang com PT padrão",
    );
  }

  // (3) zero texto de dobra escrito no corpo — strings vêm de hero.* / header.*
  {
    let problems;
    try {
      problems = collectHardcodedProblems(readContent());
    } catch (err) {
      problems = [
        `content.js não roda como script comum: ${String(err && err.message ? err.message : err)}`,
      ];
    }
    check(
      NAMES_TASK2.text,
      problems.length === 0,
      problems.join("; ") ||
        "nenhuma string de hero.* ou header.* aparece escrita no HTML das duas páginas",
    );
  }

  // (4) índice linka as duas páginas e todo <a href> continua resolvendo
  {
    const indexPath = join(HERE, "index.html");
    const problems = [];
    if (!existsSync(indexPath)) {
      problems.push("index.html não existe em prototypes/wireframes/");
    } else {
      const html = readFileSync(indexPath, "utf8");
      for (const pageName of HERO_PAGES) {
        const hrefRe = new RegExp(
          `<a\\s[^>]*?\\bhref\\s*=\\s*["']${pageName.replaceAll(".", "\\.")}["']`,
          "i",
        );
        if (!hrefRe.test(html)) {
          problems.push(`index.html não tem <a href="${pageName}">`);
        }
      }
      const { broken } = collectBrokenLinks(html);
      if (broken.length > 0) {
        problems.push(`links do índice sem resolução dentro da pasta: ${broken.join("; ")}`);
      }
    }
    check(
      NAMES_TASK2.links,
      problems.length === 0,
      problems.join("; ") ||
        "index.html linka hero.desktop.html e hero.mobile.html e todo <a href> resolve",
    );
  }
}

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
    console.error("uso: node prototypes/wireframes/check.mjs [--task1|--task2]");
    process.exitCode = 2;
  } else {
    selected = [id];
  }
} else {
  console.error("uso: node prototypes/wireframes/check.mjs [--task1|--task2]");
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
