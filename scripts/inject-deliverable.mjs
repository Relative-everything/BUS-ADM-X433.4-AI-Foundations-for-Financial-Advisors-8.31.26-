#!/usr/bin/env node
/**
 * inject-deliverable.mjs — the finished deliverable of a case page, inside the
 * lesson's case opener (docs/changes/2026-11-29-declutter, phase 3; PEDAGOGY 5.6).
 *
 * A session is taught from the lesson. Its opener `#sCase` carries the same
 * commitment as the case page, and behind its reveal the finished deliverable.
 * That deliverable is written ONCE, on the case page (`cases/case-N.html`,
 * section `#deliverable`), and this script copies it into the lesson between
 *
 *   <!-- DELIVERABLE:BEGIN case-N -->  ...  <!-- DELIVERABLE:END -->
 *
 * so the two cannot disagree. Never edit between the sentinels: edit the case
 * page and run this script.
 *
 *   node scripts/inject-deliverable.mjs            write
 *   node scripts/inject-deliverable.mjs --check    exit 1 if a lesson would change
 *
 * What is copied: each `<article class="doc">` (the captured documents, with
 * their synthetic and AI-assisted label, model and capture date), the legend
 * for the advisor's flags, and the `<details class="cf-det">` check log. What
 * is not: the section's prose, its print button and its source line, which
 * belong to the case page. Each document sits in a closed row, so the opener
 * stays one screen until a row is opened.
 *
 * The rules a document needs that are not in the shared sheet (the paper
 * colours, `.doc`, `.cf-flag` and each case's own table rules) are read from
 * the case page's own style block and emitted with the copy, scoped to it.
 * A case page that shows the model's draft beside the filed document
 * (`cf-model`) contributes the filed document only.
 */
import { readFileSync, writeFileSync, realpathSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
/* Session 1 was the pilot (D-149); Sessions 2 to 5 followed on 2026-11-29 (D-151).
   Session 1 left with its case page on 2026-12-28: its client is in CLIENTS.md. */
export const PAIRS = [2, 3, 4, 5].map((n) => ({ n, lesson: `session-${n}/index.html`, casePage: `cases/case-${n}.html` }));
const END = '<!-- DELIVERABLE:END -->';
const begin = (n) => `<!-- DELIVERABLE:BEGIN case-${n} -->`;
const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex');
const text = (html) => html.replace(/<[^>]+>/g, '').replace(/&middot;/g, '·').replace(/&rsquo;/g, '’').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

function section(page, rel) {
  const a = page.search(/<section[^>]*\sid="deliverable"/);
  if (a < 0) throw new Error(`${rel}: no section#deliverable`);
  const b = page.indexOf('\n</section>', a);
  if (b < 0) throw new Error(`${rel}: section#deliverable is not closed at column 0`);
  return page.slice(a, b);
}

/** The top-level rules of a style sheet, as [selector, declarations]. At-rules are skipped. */
function rules(css) {
  const out = [];
  let i = 0, depth = 0, start = 0, sel = '';
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (; i < css.length; i++) {
    const c = css[i];
    if (c === '{') { if (depth === 0) { sel = css.slice(start, i).trim(); start = i + 1; } depth++; }
    else if (c === '}') { depth--; if (depth === 0) { if (sel && sel[0] !== '@') out.push([sel, css.slice(start, i).replace(/\s+/g, ' ').trim()]); start = i + 1; } }
  }
  return out;
}

/**
 * The rules the copy needs that the shared sheet does not carry. A case page keeps
 * them in its own style block. A rule is taken when every class its selector names
 * is a class the copied markup uses, and it is emitted under `.dlv`, so nothing it
 * says reaches the rest of the lesson. `:root` (the paper colours) becomes `.dlv`.
 */
function scopedCss(own, markup, rel) {
  const used = new Set([...markup.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)).filter(Boolean));
  const out = [];
  let vars = false;
  for (const [selList, decl] of rules(own)) {
    if (selList === ':root') { out.push(`.dlv{${decl}}`); vars = /--paper:/.test(decl) || vars; continue; }
    const keep = selList.split(',').map((s) => s.trim()).filter((s) => {
      const classes = [...s.matchAll(/\.([A-Za-z_][\w-]*)/g)].map((m) => m[1]);
      return classes.length > 0 && classes.every((c) => used.has(c)) && !/^#|\s#/.test(s);
    });
    if (keep.length) out.push(`${keep.map((s) => '.dlv ' + s).join(',')}{${decl}}`);
  }
  if (!vars) throw new Error(`${rel}: its own style block no longer defines --paper on :root`);
  return out;
}

export function blockFor({ n, casePage }) {
  const page = readFileSync(join(REPO, casePage), 'utf8');
  const sec = section(page, casePage);
  /* A case page may show the model's draft beside the filed document (class cf-model).
     The lesson takes the filed one; the draft stays on the case page. */
  const docs = [...sec.matchAll(/\n  <article class="doc[ "][\s\S]*?\n  <\/article>/g)].map((m) => m[0].slice(1))
    .filter((d) => !/^\s*<article class="[^"]*\bcf-model\b/.test(d));
  if (!docs.length) throw new Error(`${casePage}: no <article class="doc"> in #deliverable`);
  const log = sec.match(/\n  <details class="cf-det[^"]*"[^>]*>[\s\S]*?\n  <\/details>/);
  if (!log) throw new Error(`${casePage}: no check log (details.cf-det) in #deliverable`);
  const legend = sec.match(/\n  <p class="cf-legend[^"]*">[\s\S]*?<\/p>/);

  const own = page.slice(page.indexOf('/* STYLE:END */'), page.indexOf('<!-- CASE:BEGIN')).replace(/<\/?style[^>]*>/g, '');
  const copied = docs.join('\n') + log[0] + (legend ? legend[0] : '');
  const css = [
    ...scopedCss(own, copied, casePage),
    '.dlv{margin:22px 0 0}',
    '.dlv .cf-det{margin:12px 0}',
    '.dlv .cf-det .doc{margin:6px 0 4px}',
  ];

  const L = [];
  L.push('<style>');
  L.push(...css);
  L.push('</style>');
  L.push('<div class="dlv">');
  L.push('  <span class="plab">The finished deliverable</span>');
  if (legend) L.push(legend[0].slice(1).replace(' noprint', ''));
  for (const d of docs) {
    const h = d.match(/<div class="doc-h">([\s\S]*?)<\/div>/);
    if (!h) throw new Error(`${casePage}: a document has no .doc-h heading`);
    const label = [...h[1].matchAll(/<span>([\s\S]*?)<\/span>/g)].map((m) => text(m[1])).join(': ');
    L.push('  <details class="cf-det">');
    L.push(`    <summary>${label.replace(/&/g, '&amp;')}</summary>`);
    L.push(d.split('\n').map((l) => (l.trim() ? '  ' + l : l)).join('\n'));
    L.push('  </details>');
  }
  L.push(log[0].slice(1).replace(/<details class="cf-det[^"]*"[^>]*>/, '<details class="cf-det">'));
  L.push(`  <p class="dim" style="font-size:var(--fs-small)">How it was built, and the check: <a href="../${casePage}">the Case ${n} page</a>.</p>`);
  L.push('</div>');
  /* A link inside the copy to a place on the case page (Case 3 links each row to
     its transcript turn) would point at nothing in the lesson, so it is sent to
     the case page. The target is not checked here: Case 3 builds its turns, and
     their ids, in the browser. */
  const body = L.join('\n').replace(/href="#([^"]+)"/g, (m, id) => `href="../${casePage}#${id}"`);
  return `${begin(n)}\n<!-- generated by scripts/inject-deliverable.mjs from ${casePage} #deliverable · sha256 ${sha(body)} · do not edit between the sentinels -->\n${body}\n${END}`;
}

const invokedAsMain = (() => {
  try { return realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1]); } catch { return false; }
})();
if (invokedAsMain) {
  const check = process.argv.includes('--check');
  let stale = 0, bad = 0;
  for (const pair of PAIRS) {
    const path = join(REPO, pair.lesson);
    const t = readFileSync(path, 'utf8');
    const a = t.indexOf(begin(pair.n)), b = t.indexOf(END);
    if (a < 0 || b < a) { console.log(`FAIL  no sentinels  ${pair.lesson}`); bad++; continue; }
    if (t.indexOf(begin(pair.n), a + 1) >= 0) { console.log(`FAIL  two regions  ${pair.lesson}`); bad++; continue; }
    const sc = t.search(/<section[^>]*\sid="sCase"/), scEnd = t.indexOf('\n</section>', sc);
    if (!(a > sc && b < scEnd)) { console.log(`FAIL  the region is outside #sCase  ${pair.lesson}`); bad++; continue; }
    const block = blockFor(pair);
    /* An id the copy brings must not already be in the lesson. */
    const outside = t.slice(0, a) + t.slice(b);
    const clash = [...block.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).filter((id) => outside.includes(`id="${id}"`));
    if (clash.length) { console.log(`FAIL  ${pair.lesson} already has id(s) the deliverable carries: ${clash.join(', ')}`); bad++; continue; }
    const next = t.slice(0, a) + block + t.slice(b + END.length);
    if (next === t) { console.log(`OK    current  ${pair.lesson}  <- ${pair.casePage}`); continue; }
    stale++;
    if (check) console.log(`STALE          ${pair.lesson}  <- ${pair.casePage}`);
    else { writeFileSync(path, next); console.log(`WROTE          ${pair.lesson}  <- ${pair.casePage}`); }
  }
  console.log(`summary: ${PAIRS.length - stale - bad} current, ${stale} ${check ? 'stale' : 'rewritten'}, ${bad} failed`);
  process.exit(bad || (check && stale) ? 1 : 0);
}
