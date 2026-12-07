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
//   node prototypes/wireframes/check.mjs --task3  → asserções da tarefa 3 (demais dobras + modais neutros)
//   node prototypes/wireframes/check.mjs --task4  → asserções da tarefa 4 (conserto das animações)
//   node prototypes/wireframes/check.mjs --task6  → asserções da tarefa 6 (Dot Field membrana Kokonut)
//   node prototypes/wireframes/check.mjs --task7  → asserções da tarefa 7 (ordem do toggle PT|EN)
//   node prototypes/wireframes/check.mjs --task8  → asserções da tarefa 8 (guarda de movimento reduzido)
//   node prototypes/wireframes/check.mjs --task9  → asserções da tarefa 9 (links de CV/llms.txt como placeholders)
//   node prototypes/wireframes/check.mjs --task10 → asserções da tarefa 10 (magnificação do dock G1A nas 16 páginas)
//   node prototypes/wireframes/check.mjs --task11 → asserções da tarefa 11 (comentário do bento mobile documenta o tilt desktop-only)
//   node prototypes/wireframes/check.mjs --task12 → asserções da tarefa 12 (role correto nos chips do terminal)
//   node prototypes/wireframes/check.mjs --task13 → asserções da tarefa 13 (altura real do gap entre blocos do terminal)
//   node prototypes/wireframes/check.mjs --task14 → asserções da tarefa 14 (índice descreve as animações reais)
//   node prototypes/wireframes/check.mjs --tokens → asserções da fundação de tema (unidade design-tokens-handoff)
//   node prototypes/wireframes/check.mjs --hero-hifi → asserções do hero hi-fi nos dois temas (unidade design-tokens-handoff, tarefa 2)
//   node prototypes/wireframes/check.mjs --spread → asserções do tema espalhado nas 17 páginas restantes (unidade design-tokens-handoff, tarefa 3)
//   node prototypes/wireframes/check.mjs --modal-toggle → asserções do toggle de tema dentro dos diálogos dos modais (unidade design-tokens-handoff, tarefa 5)
//   node prototypes/wireframes/check.mjs --aa-contrast → asserções do contraste AA do --text-3 nos dois temas (unidade design-tokens-handoff, tarefa 6)
//   node prototypes/wireframes/check.mjs --progress-token → asserções da barra de progresso de scroll consumindo var(--progress) (unidade design-tokens-handoff, tarefa 7)
//   node prototypes/wireframes/check.mjs --svg-stroke → asserções do atributo SVG morto do beam (unidade design-tokens-handoff, tarefa 8)
//   node prototypes/wireframes/check.mjs --i18n-aria-toggle → asserções do rótulo acessível bilíngue no toggle de tema (unidade design-tokens-handoff, tarefa 9)
//   (o modo --task5 saiu de cena na tarefa 6 —
//    o brilho por proximidade que ele avaliava foi substituído pela membrana)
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

import { existsSync, readdirSync, readFileSync } from "node:fs";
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

// Contrato das asserções da tarefa 4 (conserto das animações do hero —
// aplicadas às DUAS páginas, hero.desktop.html e hero.mobile.html):
//   (1) o sweep do shimmer usa tom escuro translúcido sobre o botão claro —
//       o gradiente de .shimmer::after não pode usar rgba(255, 255, 255
//   (2) o dock aplica transform: scale no hover (CSS :hover ou handler JS)
//       e expõe rótulo visível (title ou tooltip) — verificável por grep
//   (3) o Dot Field desenha com alpha (piso) ≥ 0.12 e raio ≥ 1.6
//   (4) o handler do toggle PT|EN chama decode( no título e atualiza a URL
//       sem recarregar — history.replaceState, sem location.search =
const NAMES_TASK4 = {
  shimmer:
    "task4: shimmer sweep gradient uses a dark tone (no white rgba) over the light button in both hero pages",
  dock:
    "task4: floating dock applies transform scale on hover and exposes a visible label mechanism in both hero pages",
  dotfield:
    "task4: dot field canvas draws with alpha floor >= 0.12 and radius >= 1.6 in both hero pages",
  toggle:
    "task4: lang toggle re-decodes the title and rewrites ?lang via history.replaceState without page reload in both hero pages",
};

// Contrato das asserções da tarefa 6 (Dot Field com comportamento de
// membrana do demo Kokonut — achado do dono na revalidação; fonte oficial
// MIT: kokonutui.com/r/dot-field.json). Aplicadas às DUAS páginas,
// hero.desktop.html e hero.mobile.html. O port substitui o brilho por
// proximidade da tarefa 5 (modo --task5 removido junto com o código que
// avaliava); 05-red.json fica como história:
//   (1) modelo de molas presente: constantes ANCHOR, COUPLING, DAMPING,
//       integração em passo fixo (STEP) e arrays de deslocamento/velocidade
//       (ox/oy/vx/vy)
//   (2) desenho por FAIXAS DE TAMANHO com globalAlpha por faixa a partir de
//       0.2 — e a oscilação senoidal antiga (sin(d.phase) fora de cena
//   (3) o ponteiro transfere velocidade (POINTER_RADIUS ~72 + ganho) e o
//       clique dispara onda de choque (pointerdown + shocks.push)
//   (4) prefers-reduced-motion respeitado (matchMedia) e máscara radial de
//       desvanecimento nas bordas do canvas (mask-image + radial-gradient)
const NAMES_TASK6 = {
  membrane:
    "task6: dot field uses the spring membrane model — ANCHOR/COUPLING/DAMPING, fixed STEP integration and ox/oy/vx/vy arrays — in both hero pages",
  buckets:
    "task6: dots render through size buckets with per-bucket globalAlpha starting at 0.2 and the old sinusoidal alpha oscillation sin(d.phase is gone in both hero pages",
  pointer:
    "task6: pointer swipe hands velocity to the dots (POINTER_RADIUS ~72 and gain) and pointerdown spawns a shock ring in both hero pages",
  motion:
    "task6: prefers-reduced-motion is respected via matchMedia and the canvas carries a radial-gradient mask edge fade in both hero pages",
};

// Contrato das asserções da tarefa 3 — demais dobras (trajetoria, bento, lab,
// terminal, ia-cv, footer) em desktop e mobile + os 4 modais neutros da Fase 2.
// As mesmas regras do hero valem para as 16 páginas novas:
//   (1) as 16 páginas existem (6 dobras × desktop/mobile + 4 modais)
//   (2) index.html linka as 18 páginas de protótipo (hero 2 + dobras 12 +
//       modais 4) e todo <a href> do índice aponta para arquivo existente
//   (3) toda página nova carrega content.js por script comum, lê o idioma do
//       ?lang com PT como padrão e não tem texto de dobra escrito no corpo —
//       as strings vêm das chaves trajetoria.* / bento.* / lab.* / terminal.* /
//       ia-cv.* / footer.* / modais.* do content.js
//   (4) toda página nova traz os elementos globais — header, dock, barra de
//       progresso de scroll e etiqueta do agente (marcadores id/aria-label)
//   (5) toda página nova declara guarda de prefers-reduced-motion
//       (matchMedia) para as animações dela
const TASK3_PAGES = [
  "trajetoria.desktop.html", "trajetoria.mobile.html",
  "bento.desktop.html", "bento.mobile.html",
  "lab.desktop.html", "lab.mobile.html",
  "terminal.desktop.html", "terminal.mobile.html",
  "ia-cv.desktop.html", "ia-cv.mobile.html",
  "footer.desktop.html", "footer.mobile.html",
  "modal-chat.desktop.html", "modal-chat.mobile.html",
  "modal-cv.desktop.html", "modal-cv.mobile.html",
];

// Seções do content.js que alimentam as páginas novas — o texto delas não
// pode estar escrito direto no HTML.
const TASK3_SECTIONS = ["trajetoria", "bento", "lab", "terminal", "ia-cv", "footer", "modais"];

const NAMES_TASK3 = {
  exists:
    "task3: all 16 new pages exist — 6 dobras x desktop/mobile plus the 4 Fase-2 modal pages",
  index:
    "task3: index.html links all 18 prototype pages (hero 2 + dobras 12 + modais 4) and every <a href> link resolves",
  script:
    "task3: every new page loads content.js via plain <script src>, reads ?lang with PT as default and carries no hard-coded dobra text in the body — strings come from content.js keys",
  globals:
    "task3: every new page carries the global elements — header, floating dock, scroll progress and agent tag markers",
  motion:
    "task3: every new page declares a prefers-reduced-motion guard (matchMedia check) for its animations",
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

const MODES = { task1: runTask1, task2: runTask2, task3: runTask3, task4: runTask4, task6: runTask6, task7: runTask7, task8: runTask8, task9: runTask9, task10: runTask10, task11: runTask11, task12: runTask12, task13: runTask13, task14: runTask14, tokens: runTokens, "hero-hifi": runHeroHifi, spread: runSpread, responsive: runResponsive, "modal-toggle": runModalToggle, "aa-contrast": runAaContrast, "progress-token": runProgressToken, "svg-stroke": runSvgStroke, "i18n-aria-toggle": runI18nAriaToggle };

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
// Tarefa 3 — demais dobras + modais neutros: 16 páginas novas com as mesmas
// regras do hero (script comum, ?lang, zero texto hardcoded, globals e guarda
// de movimento reduzido), índice linkando as 18 páginas de protótipo
// ---------------------------------------------------------------------------

// Coleta recursiva de todos os pares { pt, en } de uma seção — as seções
// novas têm listas aninhadas (marcos, cards, chips, saídas do terminal).
function collectPairsDeep(value, out) {
  if (Array.isArray(value)) {
    for (const item of value) collectPairsDeep(item, out);
    return;
  }
  if (value !== null && typeof value === "object") {
    if (isBilingualPair(value)) {
      out.push(value);
      return;
    }
    for (const child of Object.values(value)) collectPairsDeep(child, out);
  }
}

// Nenhuma string das seções novas pode aparecer escrita no corpo das 16
// páginas: o texto visível vem de window.CONTENT por data-i18n + JS.
function collectTask3HardcodedProblems(content) {
  const problems = [];
  const sectionPairs = [];
  for (const section of TASK3_SECTIONS) {
    const bucket = content ? content[section] : undefined;
    if (!bucket || typeof bucket !== "object" || Array.isArray(bucket)) {
      problems.push(`content.js não expõe a seção ${section}`);
      continue;
    }
    const pairs = [];
    collectPairsDeep(bucket, pairs);
    sectionPairs.push(pairs);
  }
  for (const pageName of TASK3_PAGES) {
    const pagePath = join(HERE, pageName);
    if (!existsSync(pagePath)) {
      problems.push(`${pageName} não existe`);
      continue;
    }
    const visible = visibleMarkup(readFileSync(pagePath, "utf8"));
    for (const pairs of sectionPairs) {
      for (const pair of pairs) {
        for (const lang of ["pt", "en"]) {
          const value = pair[lang].trim();
          if (value.length >= 3 && visible.includes(value)) {
            problems.push(`"${value}" está escrito direto no HTML de ${pageName}`);
          }
        }
      }
    }
  }
  return problems;
}

function runTask3() {
  // (1) as 16 páginas novas existem
  {
    const missing = TASK3_PAGES.filter((name) => !existsSync(join(HERE, name)));
    check(
      NAMES_TASK3.exists,
      missing.length === 0,
      missing.length === 0
        ? "as 12 páginas de dobras e as 4 de modais existem"
        : `não existem: ${missing.join(", ")}`,
    );
  }

  // (2) índice linka as 18 páginas de protótipo e todo <a href> resolve
  {
    const indexPath = join(HERE, "index.html");
    const problems = [];
    if (!existsSync(indexPath)) {
      problems.push("index.html não existe em prototypes/wireframes/");
    } else {
      const html = readFileSync(indexPath, "utf8");
      for (const pageName of [...HERO_PAGES, ...TASK3_PAGES]) {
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
      NAMES_TASK3.index,
      problems.length === 0,
      problems.join("; ") ||
        "index.html linka as 18 páginas de protótipo (hero 2 + dobras 12 + modais 4) e todo <a href> resolve",
    );
  }

  // (3) script comum + ?lang com PT padrão + zero texto de dobra no corpo
  {
    const problems = [];
    for (const pageName of TASK3_PAGES) {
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
    let hardcoded;
    try {
      hardcoded = collectTask3HardcodedProblems(readContent());
    } catch (err) {
      hardcoded = [
        `content.js não roda como script comum: ${String(err && err.message ? err.message : err)}`,
      ];
    }
    problems.push(...hardcoded);
    check(
      NAMES_TASK3.script,
      problems.length === 0,
      problems.join("; ") ||
        "as 16 páginas carregam content.js por script comum, leem ?lang com PT padrão e nenhuma string das seções novas aparece escrita no HTML",
    );
  }

  // (4) elementos globais em toda página nova: header, dock, barra de
  //     progresso e etiqueta do agente
  {
    const problems = [];
    for (const pageName of TASK3_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const markers = [
        { ok: /<header\b/.test(html), why: "sem <header> (G5A)" },
        { ok: /aria-label\s*=\s*["']dock["']/.test(html), why: 'sem nav com aria-label="dock" (G1A)' },
        { ok: /id\s*=\s*["']scroll-progress["']/.test(html), why: 'sem id="scroll-progress" (G2A)' },
        { ok: /id\s*=\s*["']agent-tag["']/.test(html), why: 'sem id="agent-tag" (G3A/G4A)' },
      ];
      for (const marker of markers) {
        if (!marker.ok) problems.push(`${pageName}: ${marker.why}`);
      }
    }
    check(
      NAMES_TASK3.globals,
      problems.length === 0,
      problems.join("; ") ||
        "as 16 páginas trazem header, dock, barra de progresso de scroll e etiqueta do agente",
    );
  }

  // (5) guarda de prefers-reduced-motion via matchMedia em toda página nova
  {
    const problems = [];
    for (const pageName of TASK3_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const js = inlineScripts(readFileSync(pagePath, "utf8"));
      if (!/matchMedia\(\s*["'][^"']*prefers-reduced-motion/.test(js)) {
        problems.push(
          `${pageName}: sem matchMedia de prefers-reduced-motion no script embutido — as animações não têm guarda`,
        );
      }
    }
    check(
      NAMES_TASK3.motion,
      problems.length === 0,
      problems.join("; ") ||
        "as 16 páginas declaram a guarda de prefers-reduced-motion via matchMedia para as animações",
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 4 — conserto das animações do hero (achado do dono na validação):
// shimmer com contraste, dock com magnificação, Dot Field perceptível e
// toggle PT|EN re-decodificando sem recarregar a página
// ---------------------------------------------------------------------------

function runTask4() {
  // (1) sweep do shimmer com contraste: tom escuro sobre o botão claro
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      if (!/@keyframes\s+shimmer-sweep/.test(html)) {
        problems.push(`${pageName} não tem @keyframes shimmer-sweep`);
        continue;
      }
      const style = html.match(/<style\b[^>]*>([\s\S]*?)<\/style>/i);
      const rule = style ? (style[1].match(/\.shimmer::after\s*\{[^}]*\}/) ?? [""])[0] : "";
      if (!rule.includes("linear-gradient")) {
        problems.push(`${pageName}: .shimmer::after não tem gradiente de varredura`);
      } else if (/rgba\(255,\s*255,\s*255/.test(rule)) {
        problems.push(
          `${pageName}: a varredura usa branco rgba(255, 255, 255 — invisível sobre o botão bg-neutral-100`,
        );
      } else if (!/rgba\((0|24|39|63),/.test(rule)) {
        problems.push(
          `${pageName}: a varredura não usa tom escuro translúcido (esperado rgba(0, 0, 0 / rgba(24, 24, 27) sobre o botão claro`,
        );
      }
    }
    check(
      NAMES_TASK4.shimmer,
      problems.length === 0,
      problems.join("; ") ||
        "a varredura do shimmer usa tom escuro translúcido sobre o botão claro nas duas páginas",
    );
  }

  // (2) magnificação do dock: transform: scale no hover + rótulo visível
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const js = inlineScripts(html);
      const cssScale = /\.dock-btn:hover\s*\{[^}]*transform:\s*scale\(/.test(html);
      const jsScale = /\bscale\(/.test(js) && /addEventListener\(\s*["']mousemove["']/.test(js);
      if (!cssScale && !jsScale) {
        problems.push(
          `${pageName}: o dock não aplica transform: scale no hover (regra CSS :hover ou handler JS com scale)`,
        );
      }
      const label =
        /(^|\s)title\s*=\s*["'][^"']+["']/.test(html) ||
        /setAttribute\(\s*["']title["']/.test(js);
      if (!label) {
        problems.push(
          `${pageName}: os botões do dock não expõem rótulo visível (atributo title ou elemento de tooltip)`,
        );
      }
    }
    check(
      NAMES_TASK4.dock,
      problems.length === 0,
      problems.join("; ") ||
        "o dock aplica transform: scale no hover e expõe rótulo visível (title) nas duas páginas",
    );
  }

  // (3) Dot Field perceptível: alpha de piso ≥ 0.12 e raio ≥ 1.6
  //     (mecanismo antigo: var a = base + amp * (...) + raio literal no
  //     ctx.arc; mecanismo da membrana (tarefa 6): globalAlpha por faixa +
  //     maxRadius = spacing * fator)
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const js = inlineScripts(readFileSync(pagePath, "utf8"));
      const alphaOld = js.match(/var\s+a\s*=\s*(\d+(?:\.\d+)?)\s*\+\s*(\d+(?:\.\d+)?)\s*\*\s*\(/);
      const alphaNew = js.match(/globalAlpha\s*=\s*(\d+(?:\.\d+)?)\s*\+/);
      const floor = alphaOld ? parseFloat(alphaOld[1]) : alphaNew ? parseFloat(alphaNew[1]) : null;
      if (floor === null) {
        problems.push(`${pageName}: não achei a expressão de alpha do Dot Field (var a = base + amp * ... ou globalAlpha = base + ...)`);
      } else if (floor < 0.12) {
        problems.push(`${pageName}: o piso de alpha do Dot Field é ${floor} (< 0.12) — pontos imperceptíveis`);
      }
      const radiusOld = js.match(/\.arc\(\s*[^,()]+\s*,\s*[^,()]+\s*,\s*(\d+(?:\.\d+)?)\s*,/);
      const gapNew = js.match(/\bSPACING\s*=\s*(\d+(?:\.\d+)?)/);
      const factorNew = js.match(/maxRadius\s*=\s*\w[\w.]*\s*\*\s*(\d+(?:\.\d+)?)/);
      const radius = radiusOld
        ? parseFloat(radiusOld[1])
        : gapNew && factorNew
          ? parseFloat(gapNew[1]) * parseFloat(factorNew[1])
          : null;
      if (radius === null) {
        problems.push(`${pageName}: não achei o raio do ponto (ctx.arc literal ou maxRadius = spacing * fator)`);
      } else if (radius < 1.6) {
        problems.push(`${pageName}: o raio do ponto é ${radius} (< 1.6)`);
      }
    }
    check(
      NAMES_TASK4.dotfield,
      problems.length === 0,
      problems.join("; ") ||
        "o Dot Field desenha com alpha de piso >= 0.12 e raio >= 1.6 nas duas páginas",
    );
  }

  // (4) toggle PT|EN: re-decodifica o título e atualiza a URL sem recarregar
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const js = inlineScripts(readFileSync(pagePath, "utf8"));
      const handler = js.match(
        /getElementById\(\s*["']lang-toggle["']\s*\)\.addEventListener\(\s*["']click["']\s*,\s*function\s*\([^)]*\)\s*\{([\s\S]*?)\}\);/,
      );
      if (!handler) {
        problems.push(`${pageName}: não achei o handler de click do #lang-toggle`);
        continue;
      }
      const body = handler[1];
      if (!/\bdecode\(/.test(body)) {
        problems.push(`${pageName}: o handler não re-decodifica o título (sem chamada de decode)`);
      }
      if (!/history\.replaceState/.test(body)) {
        problems.push(`${pageName}: o handler não atualiza a URL sem recarregar (sem history.replaceState)`);
      }
      if (/location\.search\s*=/.test(body)) {
        problems.push(`${pageName}: o handler recarrega a página (location.search =)`);
      }
    }
    check(
      NAMES_TASK4.toggle,
      problems.length === 0,
      problems.join("; ") ||
        "o toggle PT|EN chama decode no título e mantém ?lang via history.replaceState, sem reload, nas duas páginas",
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 6 — Dot Field com comportamento de membrana do demo Kokonut (achado
// do dono na revalidação; fonte oficial MIT: kokonutui.com/r/dot-field.json).
// Aplicado às DUAS páginas. O brilho por proximidade da tarefa 5 saiu de
// cena junto com o modo que o avaliava.
// ---------------------------------------------------------------------------

// Extrai o corpo da função startDotField do JS embutido da página — é o
// escopo do Dot Field. O mousemove do dock e da etiqueta do agente não pode
// valer como mecanismo do canvas (por isso o recorte, não a página inteira).
function dotFieldBody(js) {
  const m = js.match(/function\s+startDotField\s*\([^)]*\)\s*\{([\s\S]*?)\n {6}\}/);
  return m ? m[1] : "";
}

function runTask6() {
  // (1) modelo de molas: constantes de mola, passo fixo e arrays de
  //     deslocamento/velocidade dentro do escopo do Dot Field
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const body = dotFieldBody(inlineScripts(readFileSync(pagePath, "utf8")));
      if (body === "") {
        problems.push(`${pageName}: não achei a função startDotField no script embutido`);
        continue;
      }
      const checks = [
        {
          ok: /\bANCHOR\s*=\s*\d/.test(body),
          why: "sem constante ANCHOR — a mola de volta ao repouso não existe",
        },
        {
          ok: /\bCOUPLING\s*=\s*\d/.test(body),
          why: "sem constante COUPLING — os pontos não se acoplam aos 4 vizinhos (a perturbação não viaja como onda)",
        },
        {
          ok: /\bDAMPING\s*=\s*\d/.test(body),
          why: "sem constante DAMPING — o movimento não perde velocidade",
        },
        {
          ok: /\bSTEP\s*=\s*1\s*\/\s*120\b/.test(body),
          why: "sem integração em passo fixo (STEP = 1/120 s)",
        },
        {
          ok: /\box\b/.test(body) && /\boy\b/.test(body) && /\bvx\b/.test(body) && /\bvy\b/.test(body),
          why: "sem arrays de deslocamento/velocidade (ox/oy/vx/vy) — os pontos não se deslocam do repouso",
        },
      ];
      for (const c of checks) {
        if (!c.ok) problems.push(`${pageName}: ${c.why}`);
      }
    }
    check(
      NAMES_TASK6.membrane,
      problems.length === 0,
      problems.join("; ") ||
        "o Dot Field usa o modelo de molas: ANCHOR/COUPLING/DAMPING, passo fixo STEP = 1/120 e arrays ox/oy/vx/vy nas duas páginas",
    );
  }

  // (2) desenho por faixas de tamanho com globalAlpha a partir de 0.2 —
  //     e a oscilação senoidal antiga fora de cena
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const js = inlineScripts(readFileSync(pagePath, "utf8"));
      const body = dotFieldBody(js);
      if (body === "") {
        problems.push(`${pageName}: não achei a função startDotField no script embutido`);
        continue;
      }
      if (!/globalAlpha\s*=\s*0\.2\s*\+/.test(body)) {
        problems.push(`${pageName}: sem globalAlpha por faixa começando em 0.2 — o desenho não é por faixas de tamanho`);
      }
      if (!/\bPath2D\b/.test(body)) {
        problems.push(`${pageName}: sem Path2D — cada faixa de tamanho não é um único fill`);
      }
      if (!/\bBUCKETS\b/.test(body)) {
        problems.push(`${pageName}: sem faixas de tamanho (BUCKETS) no desenho`);
      }
      if (/sin\(d\.phase/.test(js)) {
        problems.push(`${pageName}: a oscilação senoidal antiga (sin(d.phase) ainda existe no script`);
      }
    }
    check(
      NAMES_TASK6.buckets,
      problems.length === 0,
      problems.join("; ") ||
        "os pontos são desenhados por faixas de tamanho (Path2D + BUCKETS) com globalAlpha a partir de 0.2, sem sin(d.phase, nas duas páginas",
    );
  }

  // (3) o ponteiro transfere velocidade (raio ~72 + ganho) e o clique
  //     dispara onda de choque
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const body = dotFieldBody(inlineScripts(readFileSync(pagePath, "utf8")));
      if (body === "") {
        problems.push(`${pageName}: não achei a função startDotField no script embutido`);
        continue;
      }
      const checks = [
        {
          ok: /\bPOINTER_RADIUS\s*=\s*7\d/.test(body),
          why: "sem raio de alcance do swipe (POINTER_RADIUS ~72px)",
        },
        {
          ok: /\bPOINTER_GAIN\s*=\s*\d/.test(body),
          why: "sem ganho de transferência de velocidade do swipe (POINTER_GAIN)",
        },
        {
          ok: /addEventListener\(\s*["']pointerdown["']/.test(body),
          why: "sem listener de pointerdown — o clique não dispara choque",
        },
        {
          ok: /shocks\.push/.test(body),
          why: "o clique não empurra um anel de choque (shocks.push ausente)",
        },
        {
          ok: /\bSHOCK_FORCE\s*=\s*\d/.test(body),
          why: "sem força do anel de choque (SHOCK_FORCE)",
        },
      ];
      for (const c of checks) {
        if (!c.ok) problems.push(`${pageName}: ${c.why}`);
      }
    }
    check(
      NAMES_TASK6.pointer,
      problems.length === 0,
      problems.join("; ") ||
        "o swipe entrega velocidade aos pontos (POINTER_RADIUS ~72 + POINTER_GAIN) e o pointerdown empurra um anel de choque (shocks.push + SHOCK_FORCE) nas duas páginas",
    );
  }

  // (4) prefers-reduced-motion via matchMedia + máscara radial no canvas
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const body = dotFieldBody(inlineScripts(html));
      if (body === "") {
        problems.push(`${pageName}: não achei a função startDotField no script embutido`);
        continue;
      }
      if (!/matchMedia\(\s*["'][^"']*prefers-reduced-motion/.test(body)) {
        problems.push(`${pageName}: sem matchMedia de prefers-reduced-motion no script do Dot Field`);
      }
      if (!/(mask-image|maskImage)\s*:/i.test(html) || !/radial-gradient/.test(html)) {
        problems.push(
          `${pageName}: o canvas não tem máscara radial de desvanecimento nas bordas (mask-image + radial-gradient)`,
        );
      }
    }
    check(
      NAMES_TASK6.motion,
      problems.length === 0,
      problems.join("; ") ||
        "prefers-reduced-motion é respeitado (matchMedia) e o canvas carrega máscara radial de borda (mask-image + radial-gradient) nas duas páginas",
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 7 — conserto do toggle PT|EN (achado F1 da review): em file:// o
// history.replaceState lança SecurityError (origin opaco) e, quando vem antes,
// a exceção mata o handler antes de applyContent — o idioma nunca muda no
// clique. Aplicado às 18 páginas de protótipo:
//   (1) applyContent() (e o re-decode do título, onde existe) é chamado ANTES
//       de qualquer history.replaceState dentro do handler
//   (2) o history.replaceState está protegido por try { ... } catch (e) { ... }
// ---------------------------------------------------------------------------

const ALL_PAGES = [...HERO_PAGES, ...TASK3_PAGES];

const NAMES_TASK7 = {
  order:
    "task7: lang toggle applies content (and title re-decode where present) before touching the URL and wraps history.replaceState in try/catch in all 18 prototype pages",
};

function runTask7() {
  const problems = [];
  for (const pageName of ALL_PAGES) {
    const pagePath = join(HERE, pageName);
    if (!existsSync(pagePath)) {
      problems.push(`${pageName} não existe`);
      continue;
    }
    const js = inlineScripts(readFileSync(pagePath, "utf8"));
    const handler = js.match(
      /getElementById\(\s*["']lang-toggle["']\s*\)\.addEventListener\(\s*["']click["']\s*,\s*function\s*\([^)]*\)\s*\{([\s\S]*?)\}\);/,
    );
    if (!handler) {
      problems.push(`${pageName}: não achei o handler de click do #lang-toggle`);
      continue;
    }
    const body = handler[1];
    const rsIdx = body.indexOf("history.replaceState");
    if (rsIdx === -1) {
      problems.push(`${pageName}: o handler não atualiza a URL (sem history.replaceState)`);
      continue;
    }
    const acIdx = body.indexOf("applyContent()");
    if (acIdx === -1) {
      problems.push(`${pageName}: o handler não reaplica o conteúdo (sem applyContent())`);
      continue;
    }
    if (acIdx > rsIdx) {
      problems.push(
        `${pageName}: applyContent() vem DEPOIS de history.replaceState — em file:// (origin opaco) a exceção mata o handler antes da troca de idioma`,
      );
    }
    const decIdx = body.indexOf("decode(");
    if (decIdx !== -1 && decIdx > rsIdx) {
      problems.push(`${pageName}: o re-decode do título vem DEPOIS de history.replaceState`);
    }
    if (!/try\s*\{[\s\S]*?history\.replaceState[\s\S]*?\}\s*catch\s*\(\s*\w+\s*\)\s*\{/.test(body)) {
      problems.push(
        `${pageName}: history.replaceState não está protegido por try { ... } catch (e) { ... } — em file:// a chamada lança SecurityError`,
      );
    }
  }
  check(
    NAMES_TASK7.order,
    problems.length === 0,
    problems.join("; ") ||
      "nas 18 páginas o toggle aplica o conteúdo (e o re-decode do título, onde existe) antes de tocar na URL e o replaceState é protegido por try/catch",
  );
}

// ---------------------------------------------------------------------------
// Tarefa 8 — conserto F2 da review: TODA animação do hero respeita
// prefers-reduced-motion. Faltavam duas guardas nas DUAS páginas do hero:
//   (1) o sweep do shimmer anima sem parar (shimmer-sweep infinite) e o
//       <style> não tem @media (prefers-reduced-motion: reduce) — o bloco
//       precisa desligar a animação de .shimmer::after com animation: none
//   (2) o decode anima o título sem consultar a guarda — com reduceMotion
//       (o resultado do matchMedia que a página já calcula) o texto final
//       entra direto, sem o loop de scramble em requestAnimationFrame; os
//       dois pontos de chamada (carga inicial + re-decode do toggle) passam
//       a mesma guarda
// ---------------------------------------------------------------------------

const NAMES_TASK8 = {
  shimmer:
    "task8: the page style carries an @media (prefers-reduced-motion: reduce) block that disables the shimmer sweep (animation: none on .shimmer::after) in both hero pages",
  decode:
    "task8: decode consults the reduceMotion matchMedia result and writes the final text directly without the rAF scramble loop when it is set — every call site (initial load and lang toggle) passes the guard in both hero pages",
};

function runTask8() {
  // (1) guarda CSS do shimmer no <style> das duas páginas
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const style = html.match(/<style\b[^>]*>([\s\S]*?)<\/style>/i);
      const css = style ? style[1] : "";
      const media = css.match(
        /@media[^{]*prefers-reduced-motion:\s*reduce[^{]*\{([\s\S]*?)\}\s*\}/,
      );
      if (!media) {
        problems.push(
          `${pageName}: o <style> não tem bloco @media (prefers-reduced-motion: reduce) — a varredura do shimmer anima sem guarda`,
        );
        continue;
      }
      if (!/\.shimmer::after\s*\{[^}]*animation:\s*none/.test(media[1])) {
        problems.push(
          `${pageName}: o bloco @media não desliga a varredura do shimmer (animation: none em .shimmer::after)`,
        );
      }
    }
    check(
      NAMES_TASK8.shimmer,
      problems.length === 0,
      problems.join("; ") ||
        "o <style> das duas páginas traz @media (prefers-reduced-motion: reduce) com animation: none em .shimmer::after",
    );
  }

  // (2) o decode consulta reduceMotion e, quando setado, escreve o texto
  //     final direto — sem loop de scramble em requestAnimationFrame; os
  //     dois pontos de chamada (carga inicial + toggle) passam a guarda
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const js = inlineScripts(readFileSync(pagePath, "utf8"));
      const fn = js.match(
        /function\s+decode\s*\(\s*el\s*,\s*text\s*,\s*reduceMotion\s*\)\s*\{([\s\S]*?)\n {6}\}/,
      );
      if (!fn) {
        problems.push(
          `${pageName}: decode não assina (el, text, reduceMotion) — o caminho do decode não consulta a guarda`,
        );
        continue;
      }
      const guard = fn[1].match(/if\s*\(\s*reduceMotion\s*\)\s*\{([\s\S]*?)\}/);
      if (!guard) {
        problems.push(`${pageName}: decode não tem o ramo if (reduceMotion)`);
      } else {
        if (!/\.textContent\s*=\s*text\b/.test(guard[1])) {
          problems.push(`${pageName}: o ramo if (reduceMotion) não escreve o texto final direto`);
        }
        if (!/\breturn\b/.test(guard[1])) {
          problems.push(`${pageName}: o ramo if (reduceMotion) não encerra antes do scramble (sem return)`);
        }
        if (/requestAnimationFrame/.test(guard[1])) {
          problems.push(`${pageName}: o ramo if (reduceMotion) ainda passa pelo loop de rAF`);
        }
      }
      // A guarda vem do matchMedia que a página calcula no escopo
      // compartilhado — declarado antes da primeira chamada de decode
      // (carga inicial), senão a primeira decodificação sai sem guarda.
      const declIdx = js.search(
        /var\s+reduceMotion\s*=\s*window\.matchMedia\(\s*["'][^"']*prefers-reduced-motion/,
      );
      const firstCallIdx = js.indexOf("decode(document.querySelector");
      if (declIdx === -1) {
        problems.push(
          `${pageName}: sem var reduceMotion = window.matchMedia(...) no escopo compartilhado do script`,
        );
      } else if (firstCallIdx !== -1 && declIdx > firstCallIdx) {
        problems.push(
          `${pageName}: reduceMotion é declarado DEPOIS da primeira chamada de decode — a carga inicial decodifica sem a guarda`,
        );
      }
      const totalCalls = (js.match(/decode\(document\.querySelector/g) || []).length;
      const guardedCalls = (
        js.match(/decode\(document\.querySelector\([^)]*\)[^;]*?,\s*reduceMotion\s*\)/g) || []
      ).length;
      if (totalCalls < 2) {
        problems.push(
          `${pageName}: esperava 2 chamadas de decode (carga inicial + re-decode do toggle), achei ${totalCalls}`,
        );
      } else if (guardedCalls !== totalCalls) {
        problems.push(
          `${pageName}: nem toda chamada de decode passa o reduceMotion (${guardedCalls} de ${totalCalls})`,
        );
      }
    }
    check(
      NAMES_TASK8.decode,
      problems.length === 0,
      problems.join("; ") ||
        "decode assina (el, text, reduceMotion), escreve o texto final direto sem rAF quando a guarda está setada e as duas chamadas (carga inicial + toggle) passam o matchMedia nas duas páginas",
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 9 — conserto F3 da review: os links de CV e llms.txt carregavam href
// absoluto (/public/cv/..., /llms.txt). Nada existe nesses caminhos no repo e,
// sobre file://, a barra inicial resolve para a raiz do disco
// (file:///C:/public/... — o clique dá 404). Decisão do dono: placeholders
// href="#" com comentário HTML do caminho de produção — os PDFs reais entram
// na Fase 3/deploy e prototypes/ não guarda CV. Aplicado às DUAS páginas do
// footer:
//   (1) nenhum <a href> da página começa com "/" (caminho absoluto)
//   (2) as três âncoras (cv-pt, cv-en, llms.txt) usam href="#" com o
//       comentário do caminho de produção junto (produção: /public/cv/...
//       e produção: /llms.txt)
// ---------------------------------------------------------------------------

const FOOTER_PAGES = ["footer.desktop.html", "footer.mobile.html"];

const NAMES_TASK9 = {
  noAbsolute:
    "task9: no <a href> link in footer.desktop.html or footer.mobile.html starts with / (absolute path breaks over file://)",
  placeholders:
    'task9: cv-pt, cv-en and llms.txt anchors use href="#" with the production-path HTML comment right beside them (produção: /public/cv/..., produção: /llms.txt) in both footer pages',
};

// Todas as âncoras <a ...> da página com índice, href e data-i18n extraídos.
function collectAnchors(html) {
  const anchors = [];
  const re = /<a\s[^>]*?>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const tag = m[0];
    anchors.push({
      index: m.index,
      href: ((tag.match(/\bhref\s*=\s*["']([^"']*)["]/) ?? [])[1] ?? "").trim(),
      i18n: (tag.match(/\bdata-i18n\s*=\s*["']([^"']*)["]/) ?? [])[1] ?? "",
    });
  }
  return anchors;
}

function runTask9() {
  // (1) nenhum <a href> começa com "/" — absoluto quebra o clique em file://
  {
    const problems = [];
    for (const pageName of FOOTER_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      for (const a of collectAnchors(html)) {
        if (a.href.startsWith("/")) {
          problems.push(
            `${pageName}: <a href="${a.href}"> usa caminho absoluto — sobre file:// resolve para a raiz do disco (file:///C:${a.href})`,
          );
        }
      }
    }
    check(
      NAMES_TASK9.noAbsolute,
      problems.length === 0,
      problems.join("; ") ||
        'nenhum <a href> dos dois footers começa com / — os placeholders usam href="#"',
    );
  }

  // (2) os três links viram href="#" com comentário do caminho de produção
  //     junto à âncora (janela de 300 chars em volta do <a>)
  {
    const problems = [];
    const placeholders = [
      { key: "footer.cvPt", comment: "produção: /public/cv/cv-pt.pdf" },
      { key: "footer.cvEn", comment: "produção: /public/cv/cv-en.pdf" },
      { key: "footer.llms", comment: "produção: /llms.txt" },
    ];
    for (const pageName of FOOTER_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const anchors = collectAnchors(html);
      for (const p of placeholders) {
        const anchor = anchors.find((a) => a.i18n === p.key);
        if (!anchor) {
          problems.push(`${pageName}: não achei a âncora data-i18n="${p.key}"`);
          continue;
        }
        if (anchor.href !== "#") {
          problems.push(
            `${pageName}: a âncora ${p.key} usa href="${anchor.href}" — o placeholder esperado é href="#"`,
          );
        }
        const start = Math.max(0, anchor.index - 300);
        const end = Math.min(html.length, anchor.index + 300);
        if (!html.slice(start, end).includes(p.comment)) {
          problems.push(
            `${pageName}: sem o comentário <!-- ${p.comment} --> junto à âncora ${p.key}`,
          );
        }
      }
    }
    check(
      NAMES_TASK9.placeholders,
      problems.length === 0,
      problems.join("; ") ||
        'cv-pt, cv-en e llms.txt são href="#" com o comentário <!-- produção: ... --> do caminho real nos dois footers',
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 10 — conserto F4 da review: a escolha G1A (dock flutuante com
// magnificação estilo macOS) só existia nas DUAS páginas do hero — as 16
// páginas da tarefa 3 carregavam dock estático (o hover só trocava a cor de
// fundo). O mecanismo do hero é portado para as 16:
//   (1) regra CSS do hover com escala — .dock-btn com transition de transform
//       e .dock-btn:hover { transform: scale( — nas 16 páginas
//   (2) magnificação por proximidade em JS nas 8 páginas DESKTOP — função
//       startDockMagnification(dock) (mesma assinatura do hero) com listener
//       de mousemove no dock: distância do cursor ao centro do botão via
//       getBoundingClientRect + e.clientX e scale aplicado ao botão; a
//       ativação só roda fora da guarda de movimento reduzido (!reduceMotion)
// ---------------------------------------------------------------------------

// Desktop = sufixo .desktop.html — as mobile de 390px são touch, sem
// mousemove: lá basta o hover do CSS (mesmo padrão do hero.mobile.html)
const TASK10_DESKTOP_PAGES = TASK3_PAGES.filter((name) => name.endsWith(".desktop.html"));

const NAMES_TASK10 = {
  hover:
    "task10: dock hover scale rule (.dock-btn transition + .dock-btn:hover with transform: scale) exists in all 16 pages",
  js:
    "task10: each desktop page magnifies the dock by cursor proximity — startDockMagnification(dock) with mousemove, getBoundingClientRect + clientX and scale applied to .dock-btn, activated only outside the reduced-motion guard",
};

// Corpo da função startDockMagnification do JS embutido da página — o recorte
// evita que outro mousemove da página (etiqueta do agente) vala como dock.
function dockMagnificationBody(js) {
  const m = js.match(/function\s+startDockMagnification\s*\(\s*dock\s*\)\s*\{([\s\S]*?)\n {6}\}/);
  return m ? m[1] : "";
}

function runTask10() {
  // (1) regra CSS do hover com escala nas 16 páginas
  {
    const problems = [];
    for (const pageName of TASK3_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const style = readFileSync(pagePath, "utf8").match(/<style\b[^>]*>([\s\S]*?)<\/style>/i);
      const css = style ? style[1] : "";
      if (!/\.dock-btn\s*\{[^}]*transition:\s*transform/.test(css)) {
        problems.push(`${pageName}: sem .dock-btn { transition: transform ... no <style>`);
      }
      if (!/\.dock-btn:hover\s*\{[^}]*transform:\s*scale\(/.test(css)) {
        problems.push(`${pageName}: sem .dock-btn:hover { transform: scale( — o dock fica estático`);
      }
    }
    check(
      NAMES_TASK10.hover,
      problems.length === 0,
      problems.join("; ") ||
        "as 16 páginas têm .dock-btn com transition de transform e .dock-btn:hover com transform: scale no <style>",
    );
  }

  // (2) magnificação por proximidade em JS nas 8 páginas desktop
  {
    const problems = [];
    for (const pageName of TASK10_DESKTOP_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const js = inlineScripts(readFileSync(pagePath, "utf8"));
      const body = dockMagnificationBody(js);
      if (body === "") {
        problems.push(`${pageName}: sem function startDockMagnification(dock) no script embutido`);
        continue;
      }
      const checks = [
        {
          ok: /addEventListener\(\s*["']mousemove["']/.test(body),
          why: "o dock não tem listener de mousemove",
        },
        {
          ok: /querySelectorAll\(\s*["']\.dock-btn["']\s*\)/.test(body),
          why: 'a magnificação não alcança os botões (sem querySelectorAll(".dock-btn"))',
        },
        {
          ok: /getBoundingClientRect\(\)/.test(body),
          why: "sem getBoundingClientRect — não há distância ao centro do botão",
        },
        {
          ok: /e\.clientX/.test(body),
          why: "sem e.clientX — a escala não segue o cursor",
        },
        {
          ok: /style\.transform\s*=\s*["']scale\(/.test(body),
          why: 'sem style.transform = "scale(" — o botão não cresce',
        },
        {
          ok: /addEventListener\(\s*["']mouseleave["']/.test(body),
          why: "sem mouseleave para devolver a escala ao repouso",
        },
      ];
      for (const c of checks) {
        if (!c.ok) problems.push(`${pageName}: ${c.why}`);
      }
      if (!/if\s*\(\s*!reduceMotion\s*\)\s*startDockMagnification\(/.test(js)) {
        problems.push(
          `${pageName}: a ativação do mousemove não está sob a guarda !reduceMotion`,
        );
      }
    }
    check(
      NAMES_TASK10.js,
      problems.length === 0,
      problems.join("; ") ||
        "as 8 páginas desktop magnificam o dock por proximidade do cursor (startDockMagnification com mousemove + getBoundingClientRect + clientX + scale) sob a guarda !reduceMotion",
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 11 — conserto F5 da review: o comentário de cabeçalho do
// bento.mobile.html promete "B5C tilt", mas o tilt é interação de
// hover/mouse (B5C 3D tilt) e só existe no bento.desktop.html — o toque
// não tem hover, então a página mobile de 390px não tem tilt. Decisão do
// dono: consertar o COMENTÁRIO, documentando o tilt do card destaque como
// desktop-only (a página fica com o glow estático):
//   (1) o comentário não pode prometer tilt no mobile — menção de
//       B5C/tilt sem "desktop" no mesmo comentário é promessa sem
//       qualificação e falha
//   (2) o comentário precisa ligar o B5C ao desktop — "B5C tilt apenas
//       no desktop" (ou equivalente em português contendo "B5C" e
//       "desktop" juntos)
// ---------------------------------------------------------------------------

const NAMES_TASK11 = {
  comment:
    "task11: bento.mobile.html head comment documents the highlight-card B5C tilt as desktop-only and promises no mobile tilt",
};

function runTask11() {
  const pagePath = join(HERE, "bento.mobile.html");
  if (!existsSync(pagePath)) {
    check(NAMES_TASK11.comment, false, "bento.mobile.html não existe em prototypes/wireframes/");
    return;
  }
  const html = readFileSync(pagePath, "utf8");
  const headEnd = html.indexOf("</head>");
  const head = headEnd === -1 ? html : html.slice(0, headEnd);
  const comments = [...head.matchAll(/<!--([\s\S]*?)-->/g)].map((m) => m[1]);
  // O comentário de cabeçalho é o que lista as escolhas da dobra (contém
  // "Dobra"); sem marcador, considera todos os comentários do <head> juntos.
  const comment = comments.find((c) => /Dobra/.test(c)) ?? comments.join("\n");
  const problems = [];
  const mentionsTilt = /tilt/i.test(comment) || /B5C/i.test(comment);
  // (1) menção de tilt/B5C sem qualificação desktop no mesmo comentário —
  //     lê-se como tilt prometido no mobile
  if (mentionsTilt && !/desktop/i.test(comment)) {
    problems.push(
      'o comentário de cabeçalho menciona B5C/tilt sem qualificação — lê-se como tilt prometido no mobile (touch não tem hover; o tilt do card destaque é desktop-only)',
    );
  }
  // (2) o desktop-only documentado: B5C e desktop juntos na mesma frase
  if (!/B5C[\s\S]{0,80}?desktop|desktop[\s\S]{0,80}?B5C/i.test(comment)) {
    problems.push(
      'o comentário de cabeçalho não liga o B5C ao desktop — precisa documentar o tilt como desktop-only (ex.: "B5C tilt apenas no desktop")',
    );
  }
  check(
    NAMES_TASK11.comment,
    problems.length === 0,
    problems.join("; ") ||
      'o comentário de cabeçalho documenta o tilt do card destaque como desktop-only ("B5C tilt apenas no desktop" — touch não tem hover)',
  );
}

// ---------------------------------------------------------------------------
// Tarefa 12 — conserto F6 da review: o container dos chips de comando nas
// páginas do terminal usa role="listbox", mas os filhos gerados pelo script
// são <button> — listbox exige filhos option e leitores de tela leem ARIA
// inválido. O conserto é role="group" (botões já são focáveis e nomeados
// pelo próprio texto). Aplicado às DUAS páginas do terminal:
//   (1) o container #tags usa role="group"
//   (2) nenhum role="listbox" sobra em nenhuma das duas páginas
// ---------------------------------------------------------------------------

const TERMINAL_PAGES = ["terminal.desktop.html", "terminal.mobile.html"];

const NAMES_TASK12 = {
  group: "task12: the chips container #tags uses role=group in both terminal pages",
  noListbox: "task12: no role=listbox remains anywhere in either terminal page",
};

function runTask12() {
  // (1) o container #tags usa role="group"
  {
    const problems = [];
    for (const pageName of TERMINAL_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const tag = html.match(/<div\s+id=["']tags["'][^>]*>/);
      if (!tag) {
        problems.push(`${pageName}: sem <div id="tags"> — o container dos chips não existe`);
      } else if (!/\brole\s*=\s*["']group["']/.test(tag[0])) {
        problems.push(`${pageName}: o container dos chips não usa role="group"`);
      }
    }
    check(
      NAMES_TASK12.group,
      problems.length === 0,
      problems.join("; ") || 'o container #tags usa role="group" nas duas páginas do terminal',
    );
  }

  // (2) nenhum role="listbox" sobra em nenhum lugar do arquivo
  {
    const problems = [];
    for (const pageName of TERMINAL_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      if (/role\s*=\s*["']listbox["']/.test(html)) {
        problems.push(`${pageName}: ainda tem role="listbox" — os filhos do container são <button>, e listbox exige option`);
      }
    }
    check(
      NAMES_TASK12.noListbox,
      problems.length === 0,
      problems.join("; ") || 'nenhum role="listbox" sobra nas duas páginas do terminal',
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 13 — conserto F7 da review: o separador de blocos dentro do
// printBlock faz gap.appendChild(document.createTextNode("")) — nó de texto
// vazio dá zero de altura ao div e a saída do terminal empilha sem respiro
// entre comando e saída. O conserto dá altura real ao gap — classe de altura
// (h-4, via Tailwind CDN) ou textContent = "\n" (o pai é whitespace-pre-wrap).
// Aplicado às DUAS páginas do terminal:
//   (1) o gap do printBlock ganha altura real — classe h-* ou textContent "\n"
//   (2) o padrão createTextNode("") para o gap não existe mais no printBlock
// ---------------------------------------------------------------------------

const NAMES_TASK13 = {
  height:
    "task13: the printBlock gap element gets real height (height class like h-4 or textContent newline) in both terminal pages",
  noEmptyNode:
    "task13: no empty createTextNode pattern for the gap remains inside printBlock in either terminal page",
};

// Corpo da função printBlock do JS embutido da página — o recorte evita que
// outro createTextNode da página (chips, saída) vala como o gap.
function printBlockBody(js) {
  const m = js.match(/function\s+printBlock\s*\([^)]*\)\s*\{([\s\S]*?)\n {6}\}/);
  return m ? m[1] : "";
}

function runTask13() {
  // (1) o gap do printBlock ganha altura real
  {
    const problems = [];
    for (const pageName of TERMINAL_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const body = printBlockBody(inlineScripts(readFileSync(pagePath, "utf8")));
      if (body === "") {
        problems.push(`${pageName}: não achei a função printBlock no script embutido`);
        continue;
      }
      const heightClass = /gap\.className\s*=\s*["'][^"']*\bh-(?:\d|\[[^\]]*\])[^"']*["']/.test(body);
      const newlineText = /gap\.textContent\s*=\s*["']\\n["']/.test(body);
      if (!heightClass && !newlineText) {
        problems.push(
          `${pageName}: o gap do printBlock não tem altura real — nó de texto vazio dá altura zero e a saída empilha sem respiro`,
        );
      }
    }
    check(
      NAMES_TASK13.height,
      problems.length === 0,
      problems.join("; ") ||
        'o gap do printBlock ganha altura real (classe h-* ou textContent "\\n") nas duas páginas do terminal',
    );
  }

  // (2) o padrão createTextNode("") para o gap não existe mais
  {
    const problems = [];
    for (const pageName of TERMINAL_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const body = printBlockBody(inlineScripts(readFileSync(pagePath, "utf8")));
      if (body === "") {
        problems.push(`${pageName}: não achei a função printBlock no script embutido`);
        continue;
      }
      if (/createTextNode\(\s*""\s*\)|createTextNode\(\s*''\s*\)/.test(body)) {
        problems.push(
          `${pageName}: o gap ainda usa createTextNode com nó vazio — altura zero entre comando e saída`,
        );
      }
    }
    check(
      NAMES_TASK13.noEmptyNode,
      problems.length === 0,
      problems.join("; ") ||
        'nenhum createTextNode("") para o gap sobra no printBlock das duas páginas do terminal',
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 14 — conserto F8 da review: o parágrafo de abertura do índice dizia
// "sem animações", mas a entrega TEM animações aprovadas pelo dono (membrana
// Dot Field do hero, shimmer, decode, Number Ticker, reveal do grid de
// atividade, beam tracejado, thinking dots). O texto desatualizado engana
// quem valida. Aplicado ao index.html:
//   (1) o índice não diz mais "sem animações"
//   (2) o índice descreve o estado real — "animações apenas onde o dono
//       aprovou"
// ---------------------------------------------------------------------------

const NAMES_TASK14 = {
  noStale:
    "task14: the index page no longer claims sem animações — the delivery carries owner-approved animations",
  real:
    "task14: the index describes the real animation state — animações apenas onde o dono aprovou",
};

function runTask14() {
  const indexPath = join(HERE, "index.html");
  if (!existsSync(indexPath)) {
    check(NAMES_TASK14.noStale, false, "index.html não existe em prototypes/wireframes/");
    check(NAMES_TASK14.real, false, "index.html não existe em prototypes/wireframes/");
    return;
  }
  const html = readFileSync(indexPath, "utf8");

  // (1) a frase desatualizada saiu do índice
  {
    const problems = [];
    if (/sem\s+animações/i.test(html)) {
      problems.push(
        'index.html ainda diz "sem animações" — a entrega tem animações aprovadas pelo dono (F8)',
      );
    }
    check(
      NAMES_TASK14.noStale,
      problems.length === 0,
      problems.join("; ") || 'nenhum "sem animações" no índice',
    );
  }

  // (2) o estado real descrito: animações só onde o dono aprovou
  {
    const problems = [];
    if (!/animações\s+apenas\s+onde\s+o\s+dono\s+aprovou/i.test(html)) {
      problems.push(
        'index.html não descreve o estado real — esperado "animações apenas onde o dono aprovou"',
      );
    }
    check(
      NAMES_TASK14.real,
      problems.length === 0,
      problems.join("; ") || 'o índice qualifica as animações como "apenas onde o dono aprovou"',
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 1 (unidade design-tokens-handoff) — fundação de tema: o artefato
// tokens.css com os dois temas completos, o mecanismo Tailwind inline
// mapeando as cores semânticas para as variáveis e o botão de tema nas 18
// páginas de conteúdo (o index é catálogo e fica sem o botão). A pele
// semântica (troca das utilities neutras pelas classes bg-bg, text-text-1
// etc.) vem nas tarefas 2-3 — aqui o MECANISMO inteiro precisa estar no
// lugar, e as asserções dos modos anteriores continuam valendo:
//   (1) tokens.css existe, é CSS puro (sem JS) e define os dois temas
//       (:root dark + [data-theme="light"] light) com a cobertura mínima da
//       spec — bg, surface, border, text-1/2/3, accent base/hover/glow,
//       famílias de fonte mono+sans, escala de espaçamento, ring de foco,
//       cor da barra de progresso de scroll, cor de ::selection e cor de
//       placeholder de input — um valor por tema para cada
//   (2) as 19 páginas carregam tokens.css por <link> e o Google Fonts das
//       duas famílias (JetBrains Mono + Inter)
//   (3) as 19 páginas contêm o tailwind.config inline mapeando as cores
//       semânticas (bg, surface, border, text-1/2/3, accent) para var(--...)
//   (4) as 18 páginas de conteúdo têm o botão #theme-toggle no header com
//       handler que alterna o data-theme do <html> sem recarregar — o
//       index.html (catálogo) não tem o botão
// ---------------------------------------------------------------------------

const TOKENS_PAGES = [...HERO_PAGES, ...TASK3_PAGES, "index.html"]; // as 19 páginas

const NAMES_TOKENS = {
  file:
    "tokens: tokens.css exists, is pure CSS (no JS) and defines both themes (:root dark + data-theme light) covering bg, surface, border, text-1/2/3, accent base/hover/glow, font families mono+sans, spacing scale, focus ring, scroll progress, selection and placeholder colors",
  links:
    "tokens: all 19 pages link tokens.css and load both Google Fonts families (JetBrains Mono + Inter)",
  config:
    "tokens: all 19 pages carry an inline tailwind.config mapping the semantic colors (bg, surface, border, text-1/2/3, accent) to var(--...)",
  toggle:
    "tokens: the 18 content pages carry a #theme-toggle button in the header flipping data-theme without reload — index.html (catalog) carries none",
};

// Variáveis que cada um dos dois blocos de tema precisa definir (cobertura
// mínima da spec — o que faltar viraria decisão solta na Fase 2).
const REQUIRED_THEME_VARS = [
  "--bg", "--surface", "--border",
  "--text-1", "--text-2", "--text-3",
  "--accent", "--accent-hover", "--accent-glow",
  "--font-mono", "--font-sans",
  "--focus-ring", "--progress", "--selection-bg", "--placeholder",
];

// Acentos válidos por tema: dark usa o Lima aprovado (#a3e635); light usa a
// família lime escurecida que passa em >= 4.5:1 sobre #fafafa para texto
// pequeno (#65a30d fica ~3:1 e não basta; #4d7c0f e #3f6212 passam).
const DARK_ACCENT = "#a3e635";
const LIGHT_ACCENTS_OK = ["#4d7c0f", "#3f6212"];

// Divide um CSS flat (sem blocos aninhados) em { selector, body } — é o que
// tokens.css precisa ser: variáveis e regras de base, sem media queries.
function cssBlocks(css) {
  const noComments = css.replace(/\/\*[\s\S]*?\*\//g, "");
  return [...noComments.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({
    selector: m[1].trim(),
    body: m[2],
  }));
}

// Nomes de variáveis definidas num bloco (--x: valor).
function varsOf(blockBody) {
  return [...blockBody.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]);
}

function runTokens() {
  // (1) tokens.css: existe, CSS puro, dois temas, cobertura mínima por tema
  {
    const tokensPath = join(HERE, "tokens.css");
    const problems = [];
    if (!existsSync(tokensPath)) {
      problems.push("prototypes/wireframes/tokens.css não existe — o artefato de handoff não foi criado");
    } else {
      const css = readFileSync(tokensPath, "utf8");
      if (/<script/i.test(css) || /\bfunction\b/.test(css) || /\b(?:import|export)\s/.test(css)) {
        problems.push('tokens.css não é CSS puro — contém JS (<script>, function, import/export)');
      }
      const blocks = cssBlocks(css);
      const dark = blocks.find((b) => b.selector === ":root");
      const light = blocks.find((b) => b.selector === '[data-theme="light"]');
      if (!dark) {
        problems.push('tokens.css não tem o bloco :root — o tema dark (padrão) não está definido');
      }
      if (!light) {
        problems.push('tokens.css não tem o bloco [data-theme="light"] — o tema light não está definido');
      }
      for (const [label, block] of [["dark", dark], ["light", light]]) {
        if (!block) continue;
        const defined = varsOf(block.body);
        const missing = REQUIRED_THEME_VARS.filter((v) => !defined.includes(v));
        if (missing.length > 0) {
          problems.push(`tokens.css: o tema ${label} não define: ${missing.join(", ")}`);
        }
        const spaceVars = defined.filter((v) => /^--space-\d+$/.test(v));
        if (spaceVars.length < 4) {
          problems.push(
            `tokens.css: o tema ${label} tem só ${spaceVars.length} variáveis de espaçamento (--space-N) — a escala mínima é 4 passos`,
          );
        }
      }
      if (dark) {
        const accent = (dark.body.match(/--accent\s*:\s*([^;\s]+)/) ?? [])[1] ?? "";
        if (accent.toLowerCase() !== DARK_ACCENT) {
          problems.push(
            `tokens.css: o acento do tema dark é ${accent} — esperado o Lima aprovado ${DARK_ACCENT}`,
          );
        }
      }
      if (light) {
        const accent = (light.body.match(/--accent\s*:\s*([^;\s]+)/) ?? [])[1] ?? "";
        if (!LIGHT_ACCENTS_OK.includes(accent.toLowerCase())) {
          problems.push(
            `tokens.css: o acento do tema light é ${accent} — precisa da família lime escurecida com >= 4.5:1 sobre #fafafa (${LIGHT_ACCENTS_OK.join(" ou ")})`,
          );
        }
      }
    }
    check(
      NAMES_TOKENS.file,
      problems.length === 0,
      problems.join("; ") ||
        "tokens.css existe, é CSS puro e define os dois temas completos (:root dark + [data-theme=\"light\"] light) com a cobertura mínima da spec",
    );
  }

  // (2) as 19 páginas carregam tokens.css + o Google Fonts das duas famílias
  {
    const problems = [];
    for (const pageName of TOKENS_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      if (!/<link\b[^>]*\bhref\s*=\s*["']tokens\.css["']/i.test(html)) {
        problems.push(`${pageName} não carrega tokens.css por <link href="tokens.css">`);
      }
      const fontHrefs = [...html.matchAll(/\bhref\s*=\s*["']([^"']*fonts\.googleapis\.com[^"']*)["']/gi)].map(
        (m) => m[1],
      );
      if (fontHrefs.length === 0) {
        problems.push(`${pageName} não carrega o Google Fonts (link fonts.googleapis.com ausente)`);
      } else {
        const css2 = fontHrefs.find(
          (href) => /family=JetBrains\+Mono|family=JetBrains%20Mono/i.test(href) && /family=Inter/i.test(href),
        );
        if (!css2) {
          problems.push(
            `${pageName} não carrega as duas famílias no mesmo link css2 do Google Fonts (JetBrains Mono + Inter)`,
          );
        }
      }
    }
    check(
      NAMES_TOKENS.links,
      problems.length === 0,
      problems.join("; ") ||
        "as 19 páginas carregam tokens.css por <link> e o Google Fonts com JetBrains Mono + Inter",
    );
  }

  // (3) o tailwind.config inline mapeando as cores semânticas para var(--...)
  {
    const problems = [];
    const semanticColors = ["bg", "surface", "border", "text-1", "text-2", "text-3", "accent"];
    for (const pageName of TOKENS_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      if (!/tailwind\.config\s*=/.test(html)) {
        problems.push(`${pageName} não tem o tailwind.config inline`);
        continue;
      }
      const missing = semanticColors.filter(
        (color) =>
          !new RegExp(`["']?${color.replaceAll("-", "\\-")}["']?\\s*:\\s*["']var\\(--${color.replaceAll("-", "\\-")}\\)["']`).test(html),
      );
      if (missing.length > 0) {
        problems.push(`${pageName}: o tailwind.config não mapeia para var(--...): ${missing.join(", ")}`);
      }
    }
    check(
      NAMES_TOKENS.config,
      problems.length === 0,
      problems.join("; ") ||
        "as 19 páginas trazem o tailwind.config inline mapeando bg, surface, border, text-1/2/3 e accent para var(--...)",
    );
  }

  // (4) o botão de tema nas 18 páginas de conteúdo — index fica sem
  {
    const problems = [];
    const contentPages = TOKENS_PAGES.filter((name) => name !== "index.html");
    for (const pageName of contentPages) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const header = html.match(/<header\b[\s\S]*?<\/header>/i);
      const headerHtml = header ? header[0] : "";
      if (!headerHtml) {
        problems.push(`${pageName} não tem <header> — o botão de tema precisa ficar no header`);
        continue;
      }
      if (!/id\s*=\s*["']theme-toggle["']/.test(headerHtml)) {
        problems.push(`${pageName}: o header não tem o botão id="theme-toggle"`);
      }
      const js = inlineScripts(html);
      const handler = js.match(
        /getElementById\(\s*["']theme-toggle["']\s*\)\.addEventListener\(\s*["']click["']/,
      );
      if (!handler) {
        problems.push(`${pageName}: sem listener de click no #theme-toggle — o botão não alterna nada`);
      }
      if (!/(dataset\.theme|setAttribute\(\s*["']data-theme["']|classList\.(?:add|toggle|remove)\(\s*["']data-theme)/.test(js)) {
        problems.push(`${pageName}: o handler não alterna o data-theme do <html>`);
      }
      if (/location\.reload/.test(js)) {
        problems.push(`${pageName}: o tema não pode recarregar a página (location.reload)`);
      }
    }
    const indexPath = join(HERE, "index.html");
    if (existsSync(indexPath) && /id\s*=\s*["']theme-toggle["']/.test(readFileSync(indexPath, "utf8"))) {
      problems.push("index.html tem o botão de tema — o catálogo fica sem o toggle (spec)");
    }
    check(
      NAMES_TOKENS.toggle,
      problems.length === 0,
      problems.join("; ") ||
        "as 18 páginas de conteúdo têm o #theme-toggle no header alternando o data-theme sem recarregar, e o index.html fica sem o botão",
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 2 (unidade design-tokens-handoff) — hero hi-fi nos dois temas: as
// duas páginas do hero trocam a pele cinza da era wireframe pela skin
// semântica de tokens.css (dark Lima + light lime), sem tocar em estrutura,
// textos ou comportamento (membrana, shimmer, magnificação, PT|EN e as
// guardas de movimento reduzido ficam intocados). Asserções, ADITIVAS — os
// modos e nomes anteriores não mudam:
//   (1) ZERO utilities com "neutral-" nas duas páginas — a era cinza acabou
//   (2) as classes semânticas do mapping da tarefa 1 estão em uso (bg-bg,
//       bg-surface, border-border, text-text-1/2/3, text-accent)
//   (3) o acento consome o token — elementos de acento usam text-accent /
//       bg-accent / border-accent e o estilo da página referencia var(--accent
//   (4) fontes ativas: a página consome as famílias do token — var(--font-mono)
//       / var(--font-sans) no estilo/markup ou classes font-mono / font-sans
// ---------------------------------------------------------------------------

const NAMES_HERO_HIFI = {
  noNeutral:
    "herohifi: zero utilities containing neutral- remain in hero.desktop.html or hero.mobile.html — the gray wireframe era is over",
  semantic:
    "herohifi: the semantic classes from the task-1 mapping (bg-bg, bg-surface, border-border, text-text-1/2/3, text-accent) are in use in both hero pages",
  accent:
    "herohifi: the accent consumes the token — accent elements use text-accent/bg-accent/border-accent and the page style references var(--accent in both hero pages",
  fonts:
    "herohifi: the token font families are active — the page consumes var(--font-mono)/var(--font-sans) or carries font-mono/font-sans classes in both hero pages",
};

// HTML sem os blocos <script> — o markup e o <style> que o navegador de fato
// aplica. O tailwind.config inline (que referencia as vars desde a tarefa 1)
// não vale como consumo: as asserções olham só o que sobra depois do corte.
function markupWithoutScripts(html) {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

function runHeroHifi() {
  const requiredClasses = [
    "bg-bg", "bg-surface", "border-border",
    "text-text-1", "text-text-2", "text-text-3",
    "text-accent",
  ];

  // (1) zero utilities neutral- nas duas páginas
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const hits = html.match(/neutral-[\w./-]+/g) ?? [];
      if (hits.length > 0) {
        problems.push(
          `${pageName} ainda tem ${hits.length} ocorrência(s) de utilities neutral- (${[...new Set(hits)].slice(0, 8).join(", ")}) — a era cinza do wireframe não acabou`,
        );
      }
    }
    check(
      NAMES_HERO_HIFI.noNeutral,
      problems.length === 0,
      problems.join("; ") ||
        "nenhuma utility neutral- sobra nas duas páginas do hero",
    );
  }

  // (2) as classes semânticas do mapping da tarefa 1 em uso
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const markup = markupWithoutScripts(readFileSync(pagePath, "utf8"));
      const missing = requiredClasses.filter(
        (cls) => !new RegExp(`["'\\s:]${cls}(?=[\\s"']|$)`).test(markup),
      );
      if (missing.length > 0) {
        problems.push(`${pageName}: classes semânticas ausentes: ${missing.join(", ")}`);
      }
    }
    check(
      NAMES_HERO_HIFI.semantic,
      problems.length === 0,
      problems.join("; ") ||
        "as duas páginas usam bg-bg, bg-surface, border-border, text-text-1/2/3 e text-accent do mapping da tarefa 1",
    );
  }

  // (3) o acento consome o token: utility de acento no markup + var(--accent
  //     referenciada no estilo/markup da página
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const markup = markupWithoutScripts(readFileSync(pagePath, "utf8"));
      const hasAccentUtility = /["'\s:](?:hover:)?(?:text|bg|border)-accent(?=[\s"']|$)/.test(markup);
      const hasAccentVar = /var\(--accent[-)]/.test(markup);
      if (!hasAccentUtility) {
        problems.push(
          `${pageName}: nenhum elemento de acento usa text-accent/bg-accent/border-accent — o acento não consome o token`,
        );
      }
      if (!hasAccentVar) {
        problems.push(
          `${pageName}: o estilo da página não referencia var(--accent...) — o acento não vem de tokens.css`,
        );
      }
    }
    check(
      NAMES_HERO_HIFI.accent,
      problems.length === 0,
      problems.join("; ") ||
        "o acento consome o token nas duas páginas (utilities text/bg/border-accent + var(--accent...) no estilo)",
    );
  }

  // (4) fontes ativas: as famílias do token em consumo real
  {
    const problems = [];
    for (const pageName of HERO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const markup = markupWithoutScripts(readFileSync(pagePath, "utf8"));
      const mono = /\bfont-mono\b/.test(markup) || /var\(--font-mono\)/.test(markup);
      const sans = /\bfont-sans\b/.test(markup) || /var\(--font-sans\)/.test(markup);
      if (!mono) {
        problems.push(
          `${pageName}: a família mono do token não está ativa — sem var(--font-mono) no estilo e sem classe font-mono no markup`,
        );
      }
      if (!sans) {
        problems.push(
          `${pageName}: a família sans do token não está ativa — sem var(--font-sans) no estilo e sem classe font-sans no markup`,
        );
      }
    }
    check(
      NAMES_HERO_HIFI.fonts,
      problems.length === 0,
      problems.join("; ") ||
        "as duas páginas consomem as famílias do token (var(--font-mono)/var(--font-sans) ou classes font-mono/font-sans)",
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 3 (unidade design-tokens-handoff) — tema espalhado: a skin aprovada
// no hero hi-fi cobre as 17 páginas restantes (16 de conteúdo + o índice),
// tocando só em estilo (estrutura, textos e comportamento intocados).
// Asserções, ADITIVAS — os modos e nomes anteriores não mudam:
//   (1) a varredura de TODA a pasta acha ZERO utilities com "neutral-"
//       (bg/text/border) em QUALQUER arquivo .html — a regra do grep único
//       da spec: a era cinza do wireframe acabou nas 19 páginas
//   (2) o index.html carrega tokens.css e o tailwind.config inline mapeando
//       as cores semânticas, mas NÃO tem #theme-toggle — o catálogo recebe
//       a pele sem o botão de tema (spec: as 18 de conteúdo é que têm)
//   (3) o APPROVALS.md traz a linha do hero hi-fi com a decisão de tema
//       (dark Lima #a3e635 + light lime #4d7c0f) registrada pelo dono
// ---------------------------------------------------------------------------

const NAMES_SPREAD = {
  noNeutral:
    "spread: zero utilities containing neutral- remain in ANY .html file in prototypes/wireframes — the gray wireframe era is over in all 19 pages",
  index:
    "spread: index.html links tokens.css and carries the tailwind.config mapping but carries NO #theme-toggle — the catalog gets the skin without the toggle",
  approvals:
    "spread: APPROVALS.md records the hero hi-fi line with the dual-theme decision (dark Lima #a3e635 + light lime #4d7c0f)",
};

function runSpread() {
  // (1) varredura da pasta inteira: nenhum neutral- em nenhum .html
  {
    const problems = [];
    let scanned = 0;
    for (const entry of readdirSync(HERE)) {
      if (!entry.endsWith(".html")) continue;
      scanned += 1;
      const html = readFileSync(join(HERE, entry), "utf8");
      const hits = html.match(/neutral-[\w./-]+/g) ?? [];
      if (hits.length > 0) {
        problems.push(
          `${entry} ainda tem ${hits.length} ocorrência(s) de utilities neutral- (${[...new Set(hits)].slice(0, 8).join(", ")})`,
        );
      }
    }
    check(
      NAMES_SPREAD.noNeutral,
      scanned > 0 && problems.length === 0,
      problems.join("; ") ||
        `nenhuma utility neutral- sobra em nenhum dos ${scanned} arquivos .html da pasta`,
    );
  }

  // (2) índice: mecanismo do tema presente, botão de tema ausente
  {
    const indexPath = join(HERE, "index.html");
    const problems = [];
    if (!existsSync(indexPath)) {
      problems.push("index.html não existe em prototypes/wireframes/");
    } else {
      const html = readFileSync(indexPath, "utf8");
      if (!/<link\b[^>]*\bhref\s*=\s*["']tokens\.css["']/i.test(html)) {
        problems.push('index.html não carrega tokens.css por <link href="tokens.css">');
      }
      if (!/tailwind\.config\s*=/.test(html)) {
        problems.push("index.html não tem o tailwind.config inline");
      } else {
        const semanticColors = ["bg", "surface", "border", "text-1", "text-2", "text-3", "accent"];
        const missing = semanticColors.filter(
          (color) =>
            !new RegExp(`["']?${color.replaceAll("-", "\\-")}["']?\\s*:\\s*["']var\\(--${color.replaceAll("-", "\\-")}\\)["']`).test(html),
        );
        if (missing.length > 0) {
          problems.push(`index.html: o tailwind.config não mapeia para var(--...): ${missing.join(", ")}`);
        }
      }
      if (/id\s*=\s*["']theme-toggle["']/.test(html)) {
        problems.push("index.html tem o botão de tema — o catálogo fica sem o toggle (spec)");
      }
    }
    check(
      NAMES_SPREAD.index,
      problems.length === 0,
      problems.join("; ") ||
        "o índice carrega tokens.css e o tailwind.config inline e fica sem #theme-toggle",
    );
  }

  // (3) APPROVALS.md registra o hero hi-fi com a decisão de tema
  {
    const approvalsPath = join(HERE, "APPROVALS.md");
    const problems = [];
    if (!existsSync(approvalsPath)) {
      problems.push("APPROVALS.md não existe em prototypes/wireframes/");
    } else {
      const md = readFileSync(approvalsPath, "utf8");
      const line = md
        .split("\n")
        .find((l) => /^\|\s*Hero hi-fi\s*\|/.test(l.trim()));
      if (!line) {
        problems.push("APPROVALS.md não tem a linha da dobra Hero hi-fi");
      } else {
        if (!/#a3e635/.test(line) || !/#4d7c0f/.test(line)) {
          problems.push(
            "a linha do Hero hi-fi não registra a decisão de tema (dark Lima #a3e635 + light lime #4d7c0f)",
          );
        }
        if (!/JetBrains Mono/.test(line) || !/Inter/.test(line)) {
          problems.push("a linha do Hero hi-fi não registra as famílias de fonte (JetBrains Mono + Inter)");
        }
      }
    }
    check(
      NAMES_SPREAD.approvals,
      problems.length === 0,
      problems.join("; ") ||
        "APPROVALS.md traz a linha do hero hi-fi com a decisão dos dois temas e das fontes",
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 4 (unidade design-tokens-handoff) — layout responsivo sem scroll
// lateral (achado do dono na validação: scroll horizontal no PC e no mobile).
// A causa raiz é a moldura de largura fixa — w-[1440px] (12 páginas desktop) e
// w-[390px] (6 páginas mobile) — em 18 das 19 páginas: qualquer viewport mais
// estreita que a moldura transborda para os lados. Asserções, ADITIVAS — os
// modos e nomes anteriores não mudam:
//   (1) ZERO utilities de largura fixa w-[1440px] / w-[390px] nas 19 páginas —
//       as molduras viram max-w-[1440px] w-full (desktop) e
//       max-w-[390px] w-full mx-auto (mobile), fluidas até o teto aprovado
//   (2) o <body> de toda página carrega overflow-x-hidden — transbordo
//       eventual nunca vira scroll lateral
//   (3) cada página desktop traz classes de breakpoint (md:/lg:) nos layouts
//       internos — grids que colapsam e paddings que refluem em telas menores;
//       apertada no conserto F7 da review: todo utility grid-cols-N (N >= 2)
//       SEM prefixo responsivo precisa do par de colapso grid-cols-1
//       md:grid-cols-N no MESMO atributo class — um grid fixo que nunca
//       colapsa falha aqui, nomeando a página e a classe ofensora
//   (4) toda página declara a meta viewport (o dono abre por navegador real,
//       PC e mobile)
// ---------------------------------------------------------------------------

const DESKTOP_PAGES = TOKENS_PAGES.filter((name) => name.endsWith(".desktop.html"));

const NAMES_RESPONSIVE = {
  frames:
    "responsive: zero fixed-width frame utilities (w-[1440px] or w-[390px]) remain in the 19 pages — frames are max-w-[1440px] w-full and max-w-[390px] w-full mx-auto",
  bodyClamp:
    "responsive: every page body carries overflow-x-hidden so stray overflow never becomes lateral scroll",
  breakpoints:
    "responsive: every desktop page carries md:/lg: breakpoint classes in its internal layouts so content reflows at narrower widths",
  viewport:
    "responsive: every page declares the viewport meta tag",
};

// Todo utility grid-cols-N (N >= 2) SEM prefixo responsivo num atributo class
// precisa do par de colapso no MESMO atributo: grid-cols-1 md:grid-cols-N —
// o grid nasce de 1 coluna no mobile e abre N colunas só no breakpoint md.
// (F7) o count de md:/lg: não via um grid fixo: duas classes md:px-* de
// padding bastavam para o guard passar sem nenhum grid colapsando.
function collectGridPairProblems(pageName, html) {
  const problems = [];
  const attrRe = /\bclass\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
  let m;
  while ((m = attrRe.exec(html)) !== null) {
    const classes = (m[1] ?? m[2] ?? "").trim().split(/\s+/).filter(Boolean);
    for (const cls of classes) {
      const hit = cls.match(/^grid-cols-(\d+)$/);
      if (!hit || Number(hit[1]) < 2) continue;
      const n = hit[1];
      if (!classes.includes("grid-cols-1") || !classes.includes(`md:grid-cols-${n}`)) {
        problems.push(
          `${pageName}: "${cls}" sem o par de colapso grid-cols-1 md:grid-cols-${n} no mesmo class — o grid nasce fixo e não colapsa em telas menores`,
        );
      }
    }
  }
  return problems;
}

function runResponsive() {
  // (1) zero largura fixa de moldura; as molduras viram max-w fluido
  {
    const problems = [];
    for (const pageName of TOKENS_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      // O lookbehind exclui max-w-[...] e min-w-[...]: o que se proíbe é a
      // LARGURA fixa (w-[...px] solto), não o teto máximo aprovado.
      const hits = html.match(/(?<![\w-])w-\[\d{3,4}px\]/g) ?? [];
      if (hits.length > 0) {
        problems.push(
          `${pageName} ainda tem ${hits.length} utility de largura fixa (${[...new Set(hits)].join(", ")}) — qualquer viewport mais estreita transborda`,
        );
      }
      const isDesktop = pageName.endsWith(".desktop.html");
      if (pageName === "index.html") continue; // o catálogo não tem moldura
      const frame = html.match(/<div class="relative mx-auto min-h-screen[^"]*"/);
      if (!frame) {
        problems.push(`${pageName}: sem a moldura <div class="relative mx-auto min-h-screen ...">`);
      } else {
        const expected = isDesktop ? "max-w-[1440px]" : "max-w-[390px]";
        if (!frame[0].includes(expected)) {
          problems.push(`${pageName}: a moldura não carrega ${expected} — precisa de teto fluido, não largura fixa`);
        }
        if (!/\bw-full\b/.test(frame[0])) {
          problems.push(`${pageName}: a moldura não carrega w-full — ela precisa crescer fluida até o teto`);
        }
        if (isDesktop && !frame[0].includes("mx-auto")) {
          problems.push(`${pageName}: a moldura desktop não está centrada (sem mx-auto)`);
        }
      }
    }
    check(
      NAMES_RESPONSIVE.frames,
      problems.length === 0,
      problems.join("; ") ||
        "nenhuma utility w-[1440px]/w-[390px] sobra — as 18 molduras são max-w-[1440px] w-full (desktop) e max-w-[390px] w-full mx-auto (mobile)",
    );
  }

  // (2) overflow-x-hidden no body de toda página
  {
    const problems = [];
    for (const pageName of TOKENS_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const body = html.match(/<body[^>]*>/);
      if (!body || !/\boverflow-x-hidden\b/.test(body[0])) {
        problems.push(`${pageName}: o <body> não carrega overflow-x-hidden`);
      }
    }
    check(
      NAMES_RESPONSIVE.bodyClamp,
      problems.length === 0,
      problems.join("; ") ||
        "os <body> das 19 páginas carregam overflow-x-hidden — transbordo eventual nunca vira scroll lateral",
    );
  }

  // (3) breakpoints md:/lg: nos layouts internos das 12 páginas desktop
  {
    const problems = [];
    for (const pageName of DESKTOP_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const breakpoints = html.match(/\b(?:md|lg):[a-z][\w.-]*/g) ?? [];
      if (breakpoints.length < 2) {
        problems.push(
          `${pageName} tem só ${breakpoints.length} classe(s) de breakpoint (md:/lg:) — o layout interno não reflui em larguras menores`,
        );
      }
      // (F7) aperto: todo grid-cols-N (N >= 2) sem prefixo precisa do par de
      // colapso grid-cols-1 md:grid-cols-N no MESMO atributo class
      problems.push(...collectGridPairProblems(pageName, html));
    }
    check(
      NAMES_RESPONSIVE.breakpoints,
      problems.length === 0,
      problems.join("; ") ||
        `as ${DESKTOP_PAGES.length} páginas desktop trazem classes md:/lg: nos layouts internos e todo grid-cols-N (N >= 2) vem com o par de colapso grid-cols-1 md:grid-cols-N no mesmo class (grids que colapsam, paddings que refluem)`,
    );
  }

  // (4) meta viewport em toda página
  {
    const problems = [];
    for (const pageName of TOKENS_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      if (!/<meta\s+name=["']viewport["']/i.test(html)) {
        problems.push(`${pageName}: sem <meta name="viewport">`);
      }
    }
    check(
      NAMES_RESPONSIVE.viewport,
      problems.length === 0,
      problems.join("; ") ||
        "as 19 páginas declaram a meta viewport",
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 5 (unidade design-tokens-handoff) — conserto F1 da review: nas 4
// páginas de modal o #modal-overlay é fixed inset-0 z-[70] e cobre o header
// (sticky z-40) — o botão #theme-toggle do header fica inalcançável e o tema
// light não pode ser ativado ali. O conserto: cada diálogo ganha um toggle
// de tema próprio, ligado pelo atributo data-theme-toggle compartilhado com
// o botão do header (que mantém o id). Asserções, ADITIVAS — os modos e
// nomes anteriores não mudam:
//   (1) cada página de modal traz DOIS elementos com data-theme-toggle —
//       o botão do header (id="theme-toggle" mantido) + um segundo dentro
//       do cabeçalho do #modal-dialog
//   (2) o handler liga os toggles por querySelectorAll("[data-theme-toggle]")
//       com addEventListener de click por botão e alterna o data-theme do
//       <html> sem recarregar — a ligação não fica mais só no getElementById
// ---------------------------------------------------------------------------

const MODAL_PAGES = [
  "modal-chat.desktop.html", "modal-chat.mobile.html",
  "modal-cv.desktop.html", "modal-cv.mobile.html",
];

const NAMES_MODAL_TOGGLE = {
  twoToggles:
    "task5: each modal page carries two data-theme-toggle buttons — the header toggle plus a second one inside the #modal-dialog header",
  binding:
    "task5: the theme handler wires the toggles via querySelectorAll([data-theme-toggle]) with a click listener per button and flips data-theme without reload — binding is no longer getElementById alone",
};

function runModalToggle() {
  // (1) dois toggles por página: header + dentro do cabeçalho do diálogo
  {
    const problems = [];
    for (const pageName of MODAL_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const markup = markupWithoutScripts(readFileSync(pagePath, "utf8"))
        .replace(/<!--[\s\S]*?-->/g, ""); // conta atributos reais, não texto de comentário
      const header = markup.match(/<header\b[\s\S]*?<\/header>/i);
      const headerCount = header ? (header[0].match(/data-theme-toggle/g) ?? []).length : 0;
      if (headerCount !== 1) {
        problems.push(
          `${pageName}: o botão do header não carrega data-theme-toggle (esperado 1 no <header>, achei ${headerCount})`,
        );
      }
      const dialogStart = markup.indexOf('id="modal-dialog"');
      const dialogPart = dialogStart === -1 ? "" : markup.slice(dialogStart);
      const dialogCount = (dialogPart.match(/data-theme-toggle/g) ?? []).length;
      if (dialogCount !== 1) {
        problems.push(
          `${pageName}: o diálogo não tem o próprio toggle de tema (esperado 1 data-theme-toggle dentro do #modal-dialog, achei ${dialogCount})`,
        );
      }
    }
    check(
      NAMES_MODAL_TOGGLE.twoToggles,
      problems.length === 0,
      problems.join("; ") ||
        "as 4 páginas de modal trazem dois data-theme-toggle: o botão do header e um segundo dentro do cabeçalho do diálogo",
    );
  }

  // (2) handler liga por querySelectorAll([data-theme-toggle]) e alterna o
  //     tema sem reload — não fica mais só no getElementById
  {
    const problems = [];
    for (const pageName of MODAL_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const js = inlineScripts(readFileSync(pagePath, "utf8"));
      const selector = js.match(/querySelectorAll\(\s*["']\[data-theme-toggle\]["']\s*\)/);
      if (!selector) {
        problems.push(
          `${pageName}: o handler não liga os toggles por querySelectorAll("[data-theme-toggle]") — a ligação ficou só no getElementById`,
        );
        continue;
      }
      const after = js.slice(selector.index, selector.index + 400);
      if (!/addEventListener\(\s*["']click["']/.test(after)) {
        problems.push(
          `${pageName}: o loop de data-theme-toggle não adiciona listener de click nos botões`,
        );
      }
      if (!/dataset\.theme\s*=\s*\w[\w.]*\.dataset\.theme/.test(js)) {
        problems.push(`${pageName}: o handler não alterna o data-theme do <html>`);
      }
      if (/location\.reload/.test(js)) {
        problems.push(`${pageName}: o tema não pode recarregar a página (location.reload)`);
      }
    }
    check(
      NAMES_MODAL_TOGGLE.binding,
      problems.length === 0,
      problems.join("; ") ||
        "o handler liga os toggles por querySelectorAll([data-theme-toggle]) com click por botão e alterna o data-theme sem recarregar",
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 6 (unidade design-tokens-handoff) — conserto F2 da review: o token
// --text-3 do tema dark (#71717A) dá ~4.06:1 sobre --bg #0A0A0B — abaixo do
// mínimo AA de 4.5:1 da WCAG para texto pequeno (é a cor dos eyebrows em
// text-xs, timestamps e legendas de toda página). tokens.css é o contrato de
// design que a Fase 2 herda, então o valor precisa passar em AA. O valor
// LIGHT (#71717A sobre #fafafa, ~4.67:1) já passa e continua. Asserções,
// ADITIVAS — os modos e nomes anteriores não mudam:
//   (1) o tokens.css define --text-3 no tema dark (:root) com valor
//       #8b8b93 ou mais claro (luminância >= a de #8b8b93) E o contraste
//       calculado desse valor sobre #0A0A0B é >= 4.5:1
//   (2) o --text-3 do tema light (#71717A) sobre #fafafa também calcula
//       >= 4.5:1 (guarda de regressão)
//   (3) a hierarquia visual se mantém: o --text-3 do dark continua MAIS
//       ESCURO que o --text-2 (#A1A1AA) em luminância
// ---------------------------------------------------------------------------

// Cor sRGB a partir de um hex #rgb ou #rrggbb (canais na faixa 0..1).
function hexToRgb(hex) {
  const m = /^#([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(String(hex).trim());
  if (!m) return null;
  const s = m[1];
  const full = s.length === 3 ? [...s].map((c) => c + c).join("") : s;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
}

// Luminância relativa WCAG 2.x de canais sRGB 0..1.
function luminanceOf(rgb) {
  const lin = rgb.map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

// Razão de contraste WCAG 2.x de um par de hexes (null se algum for inválido).
function contrastRatio(hexA, hexB) {
  const rgbA = hexToRgb(hexA);
  const rgbB = hexToRgb(hexB);
  if (!rgbA || !rgbB) return null;
  const la = luminanceOf(rgbA);
  const lb = luminanceOf(rgbB);
  const [light, dark] = la >= lb ? [la, lb] : [lb, la];
  return (light + 0.05) / (dark + 0.05);
}

// Valor de uma variável CSS num corpo de bloco (--x: valor;).
function varOf(blockBody, name) {
  const m = blockBody.match(new RegExp(`${name.replaceAll("-", "\\-")}\\s*:\\s*([^;\\s]+)`));
  return m ? m[1] : null;
}

const NAMES_AA_CONTRAST = {
  darkAA:
    "aa-contrast: tokens.css defines --text-3 for the dark theme (:root) at #8b8b93 or lighter AND that value computes >= 4.5:1 contrast over the dark background #0A0A0B",
  lightAA:
    "aa-contrast: the light-theme --text-3 (#71717A) computes >= 4.5:1 contrast over the light background #fafafa",
  hierarchy:
    "aa-contrast: the dark visual hierarchy holds — dark --text-3 luminance stays BELOW --text-2 (#A1A1AA) luminance",
};

function runAaContrast() {
  const tokensPath = join(HERE, "tokens.css");
  const css = existsSync(tokensPath) ? readFileSync(tokensPath, "utf8") : "";
  const blocks = cssBlocks(css);
  const dark = blocks.find((b) => b.selector === ":root");
  const light = blocks.find((b) => b.selector === '[data-theme="light"]');

  // (1) --text-3 do dark: #8b8b93 ou mais claro e contraste >= 4.5:1 sobre o bg dark
  {
    const problems = [];
    if (!existsSync(tokensPath)) {
      problems.push("prototypes/wireframes/tokens.css não existe");
    } else if (!dark) {
      problems.push('tokens.css não tem o bloco :root — o tema dark (padrão) não está definido');
    } else {
      const text3 = varOf(dark.body, "--text-3");
      const bg = varOf(dark.body, "--bg") ?? "#0A0A0B";
      if (!text3) {
        problems.push("tokens.css: o tema dark não define --text-3");
      } else {
        const rgb3 = hexToRgb(text3);
        const floorRgb = hexToRgb("#8b8b93");
        if (!rgb3 || !floorRgb) {
          problems.push(`tokens.css: o --text-3 do dark é "${text3}" — não é um hex válido`);
        } else {
          const lum = luminanceOf(rgb3);
          const floor = luminanceOf(floorRgb);
          if (lum < floor) {
            problems.push(
              `tokens.css: o --text-3 do dark é ${text3} (luminância ${lum.toFixed(4)} < ${floor.toFixed(4)} de #8b8b93) — escuro demais para texto pequeno sobre fundo dark`,
            );
          }
          const ratio = contrastRatio(text3, bg);
          if (ratio === null) {
            problems.push(
              `tokens.css: contraste de --text-3 (${text3}) sobre --bg (${bg}) não calculável`,
            );
          } else if (ratio < 4.5) {
            problems.push(
              `tokens.css: o --text-3 do dark (${text3}) sobre --bg (${bg}) dá ${ratio.toFixed(2)}:1 — abaixo do mínimo AA de 4.5:1 para texto pequeno`,
            );
          }
        }
      }
    }
    check(
      NAMES_AA_CONTRAST.darkAA,
      problems.length === 0,
      problems.join("; ") ||
        "o --text-3 do dark é #8b8b93 ou mais claro e calcula >= 4.5:1 sobre o fundo dark",
    );
  }

  // (2) guarda de regressão: o --text-3 do light segue >= 4.5:1 sobre o bg light
  {
    const problems = [];
    if (!existsSync(tokensPath)) {
      problems.push("prototypes/wireframes/tokens.css não existe");
    } else if (!light) {
      problems.push('tokens.css não tem o bloco [data-theme="light"] — o tema light não está definido');
    } else {
      const text3 = varOf(light.body, "--text-3");
      const bg = varOf(light.body, "--bg") ?? "#fafafa";
      if (!text3) {
        problems.push("tokens.css: o tema light não define --text-3");
      } else {
        const ratio = contrastRatio(text3, bg);
        if (ratio === null) {
          problems.push(
            `tokens.css: contraste do --text-3 light (${text3}) sobre --bg (${bg}) não calculável`,
          );
        } else if (ratio < 4.5) {
          problems.push(
            `tokens.css: o --text-3 do light (${text3}) sobre --bg (${bg}) dá ${ratio.toFixed(2)}:1 — abaixo do mínimo AA de 4.5:1 (regressão)`,
          );
        }
      }
    }
    check(
      NAMES_AA_CONTRAST.lightAA,
      problems.length === 0,
      problems.join("; ") ||
        "o --text-3 do light calcula >= 4.5:1 sobre o fundo light",
    );
  }

  // (3) hierarquia visual: o --text-3 do dark segue mais escuro que o --text-2
  {
    const problems = [];
    if (!existsSync(tokensPath)) {
      problems.push("prototypes/wireframes/tokens.css não existe");
    } else if (!dark) {
      problems.push('tokens.css não tem o bloco :root — o tema dark (padrão) não está definido');
    } else {
      const text2 = varOf(dark.body, "--text-2");
      const text3 = varOf(dark.body, "--text-3");
      if (!text2 || !text3) {
        problems.push(
          "tokens.css: o tema dark não define --text-2 ou --text-3 — a hierarquia não é verificável",
        );
      } else {
        const rgb2 = hexToRgb(text2);
        const rgb3 = hexToRgb(text3);
        if (!rgb2 || !rgb3) {
          problems.push(
            `tokens.css: luminância de --text-2 (${text2}) ou --text-3 (${text3}) não calculável`,
          );
        } else {
          const l2 = luminanceOf(rgb2);
          const l3 = luminanceOf(rgb3);
          if (l3 >= l2) {
            problems.push(
              `tokens.css: o --text-3 do dark (${text3}, luminância ${l3.toFixed(4)}) não é mais escuro que o --text-2 (${text2}, luminância ${l2.toFixed(4)}) — a hierarquia de 3 níveis se quebra`,
            );
          }
        }
      }
    }
    check(
      NAMES_AA_CONTRAST.hierarchy,
      problems.length === 0,
      problems.join("; ") ||
        "o --text-3 do dark segue mais escuro que o --text-2 em luminância",
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 7 (unidade design-tokens-handoff, achado F3 da review) — a barra de
// progresso de scroll consome var(--progress). A causa raiz: a barra usava
// bg-accent — accent e progress coincidem hoje por acidente; se o acento
// mudar, a barra mudaria junto sem ninguém pedir. O contrato do handoff tem
// o token --progress com zero consumidores. Asserções, ADITIVAS — os modos e
// nomes anteriores não mudam:
//   (1) em toda página com #scroll-progress, o elemento consome var(--progress)
//       (classe bg-[var(--progress)] ou style inline) e NENHUMA página usa
//       bg-accent na barra
//   (2) tokens.css, no bloco de comentários do --space-*, declara que a escala
//       de espaçamento é contrato de produção (Fase 2) não consumida pelas
//       utilities dos protótipos
// ---------------------------------------------------------------------------

const NAMES_PROGRESS_TOKEN = {
  consumes:
    "progress-token: every page's #scroll-progress element consumes var(--progress) (class bg-[var(--progress)] or inline style) and no scroll-progress element uses bg-accent",
  contract:
    "progress-token: tokens.css --space-* comment block states the spacing scale is a production contract (Fase 2) the prototype utilities do not consume",
};

function runProgressToken() {
  // (1) a barra consome var(--progress) — e bg-accent saiu da barra
  {
    const problems = [];
    let bars = 0;
    for (const pageName of TOKENS_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const tags = html.match(/<div\s+id="scroll-progress"[^>]*>/g) ?? [];
      for (const tag of tags) {
        bars += 1;
        if (!tag.includes("var(--progress)")) {
          problems.push(
            `${pageName}: #scroll-progress não consome var(--progress) — a barra pinta fora do contrato do handoff`,
          );
        }
        if (/\bbg-accent\b/.test(tag)) {
          problems.push(
            `${pageName}: #scroll-progress usa bg-accent — accent e progress coincidem por acidente; a barra deve seguir o token --progress`,
          );
        }
      }
    }
    if (bars === 0) {
      problems.push("nenhuma página declara #scroll-progress — a barra global sumiu");
    }
    check(
      NAMES_PROGRESS_TOKEN.consumes,
      problems.length === 0,
      problems.join("; ") ||
        `as ${bars} barras de progresso consomem var(--progress) e nenhuma usa bg-accent`,
    );
  }

  // (2) o comentário do --space-* declara o contrato de produção
  {
    const tokensPath = join(HERE, "tokens.css");
    const problems = [];
    if (!existsSync(tokensPath)) {
      problems.push("prototypes/wireframes/tokens.css não existe");
    } else {
      const css = readFileSync(tokensPath, "utf8");
      const note =
        "escala de espaçamento: contrato de produção (Fase 2) — os protótipos não a consomem via utilities";
      const noteIdx = css.indexOf(note);
      const spaceIdx = css.indexOf("--space-1:");
      if (spaceIdx < 0) {
        problems.push("tokens.css não define --space-1 — a escala de espaçamento sumiu");
      } else if (noteIdx < 0 || noteIdx > spaceIdx || spaceIdx - noteIdx > 800) {
        problems.push(
          'tokens.css: o bloco de comentários do --space-* não declara "escala de espaçamento: contrato de produção (Fase 2) — os protótipos não a consomem via utilities"',
        );
      }
    }
    check(
      NAMES_PROGRESS_TOKEN.contract,
      problems.length === 0,
      problems.join("; ") ||
        "o comentário do --space-* declara a escala como contrato de produção (Fase 2) não consumida pelas utilities dos protótipos",
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 8 (unidade design-tokens-handoff, achado F4 da review) — o <line> do
// beam carregava stroke="var(--beam-stroke)" como ATRIBUTO de apresentação
// SVG. Atributos de apresentação não resolvem custom properties (var()); o
// beam só funciona porque a regra CSS .beam-line { stroke: var(--beam-stroke) }
// aplica o mesmo valor. O atributo é código morto que ensina o padrão errado
// para a Fase 2. Asserções, ADITIVAS — os modos e nomes anteriores não mudam:
//   (1) ZERO ocorrência do padrão stroke="var( em nenhuma das duas páginas do
//       bento — o atributo morto saiu
//   (2) o mecanismo que funciona segue no lugar — a regra .beam-line com
//       stroke: e var(--beam-stroke) no <style> das duas páginas
// ---------------------------------------------------------------------------

const BENTO_PAGES = ["bento.desktop.html", "bento.mobile.html"];

const NAMES_SVG_STROKE = {
  noDeadAttr:
    'svgstroke: no stroke="var( presentation attribute remains in bento.desktop.html or bento.mobile.html — svg presentation attributes do not resolve var() and the dead attribute teaches the wrong pattern to Fase 2',
  cssRule:
    "svgstroke: the .beam-line CSS rule consuming var(--beam-stroke) (stroke: with the token) still exists in both bento pages — the working theme-aware mechanism is untouched",
};

function runSvgStroke() {
  // (1) o atributo morto stroke="var( saiu das duas páginas
  {
    const problems = [];
    for (const pageName of BENTO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const hits = html.match(/stroke\s*=\s*["']var\(/gi) ?? [];
      if (hits.length > 0) {
        problems.push(
          `${pageName} ainda tem ${hits.length} atributo de apresentação stroke="var(..." — atributos SVG não resolvem var(); o traço vem só da regra CSS .beam-line`,
        );
      }
    }
    check(
      NAMES_SVG_STROKE.noDeadAttr,
      problems.length === 0,
      problems.join("; ") ||
        'nenhum atributo stroke="var(..." sobra nas duas páginas do bento — o traço do beam vem só da regra CSS .beam-line',
    );
  }

  // (2) o mecanismo que funciona segue no lugar: a regra .beam-line consome o token
  {
    const problems = [];
    for (const pageName of BENTO_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const style = html.match(/<style\b[^>]*>([\s\S]*?)<\/style>/i);
      const css = style ? style[1] : "";
      const rule = css.match(/\.beam-line\s*\{[^}]*\}/);
      if (!rule) {
        problems.push(`${pageName}: sem a regra .beam-line no <style> — o beam perde o traço`);
      } else if (!/stroke\s*:\s*var\(--beam-stroke\)/.test(rule[0])) {
        problems.push(
          `${pageName}: a regra .beam-line não consome var(--beam-stroke) — o traço não troca com o tema`,
        );
      }
    }
    check(
      NAMES_SVG_STROKE.cssRule,
      problems.length === 0,
      problems.join("; ") ||
        "a regra .beam-line com stroke: var(--beam-stroke) segue no <style> das duas páginas — o mecanismo que funciona fica intocado",
    );
  }
}

// ---------------------------------------------------------------------------
// Tarefa 9 (unidade design-tokens-handoff, achado F6 da review) — o botão
// #theme-toggle das 18 páginas de conteúdo carregava aria-label hardcoded em
// português ("Alternar tema (dark/light)") enquanto as páginas são bilíngues
// via content.js — em ?lang=en o leitor de tela anuncia um rótulo em
// português. O mecanismo traduzido já existe: applyContent() popula
// aria-label + title de todo [data-i18n-aria] (os botões do dock já usam),
// então o conserto é só markup + conteúdo, sem mudança de JS. O segundo
// toggle DENTRO do diálogo dos modais (data-theme-toggle sem id) fica como
// está. Asserções, ADITIVAS — os modos e nomes anteriores não mudam:
//   (1) content.js expõe globals.themeToggle como par { pt, en }
//   (2) o #theme-toggle de toda página de conteúdo carrega
//       data-i18n-aria="globals.themeToggle" e nenhum
//       aria-label="Alternar tema hardcoded sobra no botão
// ---------------------------------------------------------------------------

const NAMES_I18N_ARIA_TOGGLE = {
  content:
    'i18ntoggle: content.js exposes CONTENT.globals.themeToggle as a bilingual { pt, en } pair ("Alternar tema (dark/light)" / "Toggle theme (dark/light)")',
  button:
    'i18ntoggle: every content page #theme-toggle carries data-i18n-aria="globals.themeToggle" and no hardcoded aria-label="Alternar tema remains on the button (applyContent fills aria-label + title from the pair)',
};

function runI18nAriaToggle() {
  // (1) o par globals.themeToggle existe no content.js
  {
    const problems = [];
    let content = null;
    try {
      content = readContent();
    } catch (err) {
      problems.push(
        `content.js não roda como script comum: ${String(err && err.message ? err.message : err)}`,
      );
    }
    if (!content || !content.globals || typeof content.globals !== "object" || Array.isArray(content.globals)) {
      problems.push("content.js não expõe a seção globals");
    } else if (!isBilingualPair(content.globals.themeToggle)) {
      problems.push(
        "content.js não expõe globals.themeToggle como par { pt, en } de strings não vazias",
      );
    }
    check(
      NAMES_I18N_ARIA_TOGGLE.content,
      problems.length === 0,
      problems.join("; ") ||
        'globals.themeToggle é par { pt, en }: "Alternar tema (dark/light)" / "Toggle theme (dark/light)"',
    );
  }

  // (2) o botão traduzido nas 18 páginas de conteúdo — e o rótulo hardcoded
  //     saiu do #theme-toggle (o toggle do diálogo dos modais fica como está)
  {
    const problems = [];
    for (const pageName of ALL_PAGES) {
      const pagePath = join(HERE, pageName);
      if (!existsSync(pagePath)) {
        problems.push(`${pageName} não existe`);
        continue;
      }
      const html = readFileSync(pagePath, "utf8");
      const tag = html.match(/<button\b[^>]*?\bid\s*=\s*["']theme-toggle["'][^>]*>/);
      if (!tag) {
        problems.push(`${pageName}: sem <button id="theme-toggle"> — o botão de tema sumiu do header`);
        continue;
      }
      if (!/\bdata-i18n-aria\s*=\s*["']globals\.themeToggle["']/.test(tag[0])) {
        problems.push(
          `${pageName}: o #theme-toggle não carrega data-i18n-aria="globals.themeToggle" — o rótulo do leitor de tela não traduz com o idioma`,
        );
      }
      if (/aria-label\s*=\s*["']Alternar tema/.test(tag[0])) {
        problems.push(
          `${pageName}: o #theme-toggle ainda tem aria-label="Alternar tema..." hardcoded — em EN o leitor de tela anuncia português`,
        );
      }
    }
    check(
      NAMES_I18N_ARIA_TOGGLE.button,
      problems.length === 0,
      problems.join("; ") ||
        'o #theme-toggle das 18 páginas carrega data-i18n-aria="globals.themeToggle" e nenhum aria-label="Alternar tema..." hardcoded sobra no botão',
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
} else if (argv.length === 1 && (/^--task\d+$/.test(argv[0]) || argv[0] === "--tokens" || argv[0] === "--hero-hifi" || argv[0] === "--spread" || argv[0] === "--responsive" || argv[0] === "--modal-toggle" || argv[0] === "--aa-contrast" || argv[0] === "--progress-token" || argv[0] === "--svg-stroke" || argv[0] === "--i18n-aria-toggle")) {
  const id = argv[0].slice(2);
  if (!Object.prototype.hasOwnProperty.call(MODES, id)) {
    console.error(
      `check.mjs: modo ${argv[0]} ainda não existe nesta suíte (modos implementados: ${Object.keys(MODES).join(", ")})`,
    );
    console.error("uso: node prototypes/wireframes/check.mjs [--task1|--task2|--task3|--task4|--task6|--task7|--task8|--task9|--task10|--task11|--task12|--task13|--task14|--tokens|--hero-hifi|--spread|--responsive|--modal-toggle|--aa-contrast|--progress-token|--svg-stroke|--i18n-aria-toggle]");
    process.exitCode = 2;
  } else {
    selected = [id];
  }
} else {
  console.error("uso: node prototypes/wireframes/check.mjs [--task1|--task2|--task3|--task4|--task6|--task7|--task8|--task9|--task10|--task11|--task12|--task13|--task14|--tokens|--hero-hifi|--spread|--responsive|--modal-toggle|--aa-contrast|--progress-token|--svg-stroke|--i18n-aria-toggle]");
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
