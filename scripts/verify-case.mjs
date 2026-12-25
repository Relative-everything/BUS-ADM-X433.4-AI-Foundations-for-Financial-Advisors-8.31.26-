#!/usr/bin/env node
/**
 * verify-case.mjs — recompute the SHA-256 of every injected block and fail on
 * drift. Non-zero exit is the point: this is meant to run in CI and to be the
 * check a human runs before pushing.
 *
 * Three independent failures are reported separately, because they have
 * different causes:
 *   1. a lesson has no sentinels                     -> inject-case has never run there
 *   2. the recorded hash does not match the content  -> somebody hand-edited inside
 *   3. the content does not match the current build  -> CASE.md changed, rebuild
 *
 * A FOURTH CHECK, THAT THE VIEWER'S RULES LIVE IN ONE PLACE (DW-043, DW-166, DW-215).
 * Until 2026-12-25 the viewer's layout rules (.case-tabs, .case-tab, .case-panel,
 * .case-spine and the rest) were twelve hand-kept copies, one in each page's own
 * CSS, and this check compared them with each other. They are now emitted by
 * scripts/inject-case.mjs into the CASE span, which checks 1 to 3 guard by hash. So:
 *   4. a .case-* rule in any <style> outside the CASE span -> hard failure. Edit
 *      inject-case.mjs instead.
 * A rule counts when any selector in it names a .case-* class. The reader folds a
 * <style media="..."> attribute into the rule's context and descends into every
 * at-rule and nested block, so none of those is a place to hide a rule.
 * #caseBtn.casefab is not a .case-* rule: its position differs between pages.
 * The span must itself carry .case-* rules; a reader that finds none proves nothing.
 *
 * A FIFTH CHECK, ON THE ARTWORK (DW-191). scripts/case-flowchart.html hand-types
 * dollar figures into SVG <text>; the block is hashed, not read, so a wrong figure
 * drawn into the sheet would ship. Every $-figure in a <text> must equal a value
 * in scripts/case-facts.json, and the sheet must carry at least one.
 */
import { readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LESSONS, buildBlock, OPEN, CLOSE, sha256, facts } from './inject-case.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Drop CSS comments without touching quoted strings. */
function stripComments(css) {
  let out = '', i = 0;
  while (i < css.length) {
    const ch = css[i];
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < css.length && css[j] !== ch) j += css[j] === '\\' ? 2 : 1;
      out += css.slice(i, j + 1); i = j + 1;
    } else if (ch === '/' && css[i + 1] === '*') {
      const e = css.indexOf('*/', i + 2);
      i = e < 0 ? css.length : e + 2;
      out += ' ';
    } else { out += ch; i++; }
  }
  return out;
}

/**
 * Split a comment-free stylesheet into { ctx, sel, body } rules. Every block
 * opens a context: an at-rule prelude (@media, @scope, @layer, anything) or a
 * selector, so a rule nested under either carries the whole chain in ctx and a
 * nested .case-* rule is read wherever it sits. A rule's body is its own
 * declarations only, never a nested block's. Rules are emitted in source order
 * of their opening brace.
 */
function parseRules(css) {
  const rules = [], stack = [];
  let i = 0, buf = '';
  const open = () => stack[stack.length - 1];
  while (i < css.length) {
    const ch = css[i];
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < css.length && css[j] !== ch) j += css[j] === '\\' ? 2 : 1;
      buf += css.slice(i, j + 1); i = j + 1; continue;
    }
    if (ch === ';') {                                /* a declaration, or @import / @charset */
      if (open() && !buf.trim().startsWith('@')) open().decls.push(buf);
      buf = ''; i++; continue;
    }
    if (ch === '{') {
      const prelude = buf.trim(); buf = '';
      const frame = { prelude, decls: [] };
      if (!prelude.startsWith('@')) {
        frame.rule = { ctx: stack.map((f) => f.prelude), sel: prelude, body: '' };
        rules.push(frame.rule);
      }
      stack.push(frame); i++; continue;
    }
    if (ch === '}') {
      const frame = stack.pop();
      if (frame) {
        if (buf.trim()) frame.decls.push(buf);
        if (frame.rule) frame.rule.body = frame.decls.join(';');
      }
      buf = ''; i++; continue;
    }
    buf += ch; i++;
  }
  return rules;
}

const ws = (s) => s.replace(/\s+/g, ' ').trim();
function normSel(s) { return ws(s).replace(/\s*([,>+~])\s*/g, '$1'); }
function normBody(b) {
  return b.split(';').map((d) => {
    const k = d.indexOf(':');
    return k < 0 ? ws(d) : `${ws(d.slice(0, k))}:${ws(d.slice(k + 1))}`;
  }).filter(Boolean).join(';');
}

/** The media attribute of the <style> tag that opens at or before `at`, as an @media context. */
function styleMedia(text, at) {
  const tagStart = text.lastIndexOf('<style', at);
  if (tagStart < 0) return null;
  const tag = text.slice(tagStart, text.indexOf('>', tagStart) + 1);
  const m = tag.match(/\bmedia\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
  const q = m ? (m[1] ?? m[2] ?? m[3]).trim() : '';
  return q && q.toLowerCase() !== 'all' ? `@media ${q}` : null;
}

/** The normalised .case-* rules in one stylesheet body, under an optional outer context. */
function caseRulesIn(css, outer) {
  const out = [];
  for (const r of parseRules(stripComments(css))) {
    if (!/\.case-[\w-]/.test(r.sel)) continue;
    const ctx = [outer, ...r.ctx].filter(Boolean).map(ws).join(' ');
    out.push(`${ctx ? ctx + ' ' : ''}${normSel(r.sel)}{${normBody(r.body)}}`);
  }
  return out;
}

/**
 * caseLayoutRules(text): every .case-* rule in one page, split by whether its
 * <style> element opens inside the CASE span. Returns { inside, outside } or { error }.
 */
export function caseLayoutRules(text) {
  const b = text.indexOf(OPEN), c = text.indexOf(CLOSE, b);
  if (b < 0 || c < 0) return { error: 'no CASE span' };
  const inside = [], outside = [];
  for (const m of text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)) {
    const at = m.index, rules = caseRulesIn(m[1], styleMedia(text, at));
    (at > b && at < c ? inside : outside).push(...rules);
  }
  return { inside, outside };
}

/**
 * flowchartFigures(html, figures): every $-figure typed into an SVG <text> of the
 * flowchart, and whether each equals a value in case-facts.json. Markup inside a
 * <text> (a <tspan>) is dropped before reading. Returns { found, unmatched }.
 */
export function flowchartFigures(html, figures) {
  const values = new Map();
  for (const [k, v] of Object.entries(figures)) if (typeof v === 'number') values.set(v, [...(values.get(v) || []), k]);
  const found = [], unmatched = [];
  for (const t of html.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text\s*>/gi)) {
    const plain = t[1].replace(/<[^>]*>/g, '');
    for (const m of plain.matchAll(/\$(\d{1,3}(?:,\d{3})+|\d+)(?![\d,])/g)) {
      const n = Number(m[1].replace(/,/g, ''));
      const keys = values.get(n);
      found.push({ text: m[0], value: n, keys: keys || [] });
      if (!keys) unmatched.push({ text: m[0], line: html.slice(0, t.index).split('\n').length, context: plain.trim() });
    }
  }
  return { found, unmatched };
}

/* ---------------------------------------------------------------- main -- */
/* Run as a script, not when imported. Both sides are compared as REAL paths:
   Node gives import.meta.url as the real path of the entry module, while
   argv[1] keeps the path as typed, so through a symlinked checkout, home or
   /tmp a plain comparison was false and the whole check printed nothing and
   exited 0. If argv[1] cannot be resolved, the file name decides, so a guard
   that cannot tell errs towards running the check rather than skipping it. */
function invokedDirectly() {
  const arg = process.argv[1];
  if (!arg) return false;                     /* node -e, a REPL: imported, not run */
  const self = fileURLToPath(import.meta.url);
  try { return realpathSync(arg) === realpathSync(self); }
  catch { return basename(arg) === basename(self); }
}

if (invokedDirectly()) {
  const { body: expected } = buildBlock();
  const expectedHash = sha256(expected);
  let fails = 0;
  const texts = {};

  for (const rel of LESSONS) {
    const text = readFileSync(join(REPO, rel), 'utf8');
    texts[rel] = text;
    const a = text.indexOf(OPEN), b = text.indexOf(CLOSE);
    if (a < 0 || b < 0) { console.log(`FAIL  ${rel}  no sentinels`); fails++; continue; }
    const region = text.slice(a + OPEN.length, b);
    const recorded = region.match(/sha256 ([0-9a-f]{64})/);
    if (!recorded) { console.log(`FAIL  ${rel}  no recorded hash after the opening sentinel`); fails++; continue; }
    const content = region.replace(/^\n<!-- generated by[^\n]*-->\n/, '').replace(/\n$/, '');
    const actual = sha256(content);
    if (actual !== recorded[1]) {
      console.log(`FAIL  ${rel}  block was hand-edited`);
      console.log(`        recorded ${recorded[1].slice(0, 16)}  actual ${actual.slice(0, 16)}`);
      fails++;
    } else if (actual !== expectedHash) {
      console.log(`FAIL  ${rel}  block is stale against the current CASE.md build`);
      console.log(`        injected ${actual.slice(0, 16)}  expected ${expectedHash.slice(0, 16)}  (run scripts/build-case.mjs then scripts/inject-case.mjs)`);
      fails++;
    } else {
      console.log(`OK    ${rel}  sha256 ${actual.slice(0, 16)}`);
    }
  }
  console.log(`summary: ${LESSONS.length - fails} of ${LESSONS.length} lessons carry the current CASE.md v${facts.case_version} block`);

  /* 4. the viewer's rules live in the CASE span and nowhere else (DW-215) */
  let layoutFails = 0, inSpan = 0;
  for (const rel of LESSONS) {
    const lay = caseLayoutRules(texts[rel]);
    if (lay.error) { console.log(`FAIL  layout  ${rel}  ${lay.error}`); layoutFails++; continue; }
    if (!lay.inside.length) { console.log(`FAIL  layout  ${rel}  the CASE span carries no .case-* rule`); layoutFails++; }
    if (lay.outside.length) {
      console.log(`FAIL  layout  ${rel}  ${lay.outside.length} .case-* rule(s) outside the CASE span; they belong in scripts/inject-case.mjs`);
      for (const r of lay.outside.slice(0, 4)) console.log(`        ${r}`);
      layoutFails++;
    }
    inSpan = lay.inside.length;
  }
  if (!layoutFails) console.log(`layout: all ${inSpan} .case-* rules sit in the CASE span in all ${LESSONS.length} pages, none outside it`);

  /* 5. the figures drawn into the artwork (DW-191) */
  const sheet = readFileSync(join(REPO, 'scripts/case-flowchart.html'), 'utf8');
  const fig = flowchartFigures(sheet, facts.figures);
  let artFails = 0;
  if (!fig.found.length) {
    console.log('FAIL  artwork  scripts/case-flowchart.html  no $-figure found in any SVG <text>; a reader that finds nothing proves nothing');
    artFails++;
  }
  for (const u of fig.unmatched) {
    console.log(`FAIL  artwork  scripts/case-flowchart.html:${u.line}  ${u.text} is drawn into the sheet and equals no value in scripts/case-facts.json  ("${u.context}")`);
    artFails++;
  }
  if (!artFails) {
    console.log(`artwork: the ${fig.found.length} $-figure(s) drawn in scripts/case-flowchart.html each equal a case-facts.json value  `
      + fig.found.map((f) => `${f.text}=${f.keys[0]}`).join(' '));
  }
  process.exit(fails || layoutFails || artFails ? 1 : 0);
}
