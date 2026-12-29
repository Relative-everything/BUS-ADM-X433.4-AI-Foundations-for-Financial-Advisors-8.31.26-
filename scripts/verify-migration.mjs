#!/usr/bin/env node
/**
 * verify-migration.mjs: the structure checks every served page must pass.
 *
 * Checks 9, 10, 12, 14b, 16, 17 and 18 of the 2026 migration battery. The checks that compared pages with the
 * course's old family case (1 to 8, 11, 20) left with that case on 2026-12-28; scripts/test-clients.mjs now holds
 * the clients to CLIENTS.md and keeps the old family off the site. The browser checks (13, 14, 15) are in
 * scripts/verify-browser.mjs; the style fence is scripts/verify-style.mjs.
 *
 * Every failure prints the failing input. A check that reports rather than
 * enforces says so.
 */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const LESSONS = ['index.html', 'session-0.1/index.html', 'session-1/index.html',
                 'session-2/index.html', 'session-3/index.html', 'session-4/index.html',
                 'session-5/index.html'];

let pass = 0, fail = 0;
const report = [];
function check(id, name, ok, detail = '') {
  (ok ? pass++ : fail++);
  report.push(`${ok ? 'PASS' : 'FAIL'}  ${id.padEnd(4)} ${name}${detail ? '\n        ' + detail.split('\n').join('\n        ') : ''}`);
  return ok;
}
function info(id, name, detail) { report.push(`----  ${id.padEnd(4)} ${name}\n        ` + detail.split('\n').join('\n        ')); }

/* ---- 9  interaction count ------------------------------------------------- */
{
  const rows = [], bad = [];
  for (const l of LESSONS) {
    const t = readFileSync(join(REPO, l), 'utf8');
    const tasks = new Set([...t.matchAll(/data-task="([^"]+)"/g)].map((m) => m[1]));
    const secs = [...t.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)];
    const empty = secs.filter((s) => !/data-task=/.test(s[1])).length;
    rows.push(`${l.padEnd(24)} distinct interactions ${String(tasks.size).padStart(3)}   sections ${String(secs.length).padStart(3)}   sections with no interaction ${empty}`);
    if (l !== 'index.html' && tasks.size < 13) bad.push(`${l}: ${tasks.size} interactions, floor is 13`);
  }
  check('9', 'Interaction floor of 13 per lesson (hub exempt, no padding applied)',
        bad.length === 0, bad.length ? bad.join('\n') : rows.join('\n'));
}

/* ---- 10  no gating -------------------------------------------------------- */
{
  const bad = [];
  for (const l of LESSONS) {
    const t = readFileSync(join(REPO, l), 'utf8');
    for (const rx of [/class="[^"]*\block\b[^"]*"/g, /localStorage|sessionStorage|indexedDB|document\.cookie/g]) {
      rx.lastIndex = 0; let m;
      while ((m = rx.exec(t))) bad.push(`${l}:${t.slice(0, m.index).split('\n').length}  ${m[0]}`);
    }
  }
  check('10', 'No section gating and no browser storage (pedagogy R9, R10)', bad.length === 0, bad.join('\n'));
}

/* ---- 12  charts ----------------------------------------------------------- */
{
  const bad = [];
  for (const l of LESSONS) {
    const t = readFileSync(join(REPO, l), 'utf8');
    for (const rx of [/>\s*NaN\s*</g, />\s*undefined\s*</g, /"\s*NaN\s*"/g, /d="[^"]*NaN[^"]*"/g,
                      /(?:x|y|cx|cy|width|height)="\s*(?:NaN|undefined|)"/g]) {
      rx.lastIndex = 0; let m;
      while ((m = rx.exec(t))) bad.push(`${l}:${t.slice(0, m.index).split('\n').length}  ${m[0]}`);
    }
  }
  check('12', 'No NaN, undefined or empty axis values in static chart markup', bad.length === 0, bad.join('\n'));
}

/* ---- 14b  SVG hygiene ----------------------------------------------------- */
{
  const bad = [];
  for (const p of LESSONS) {
    const t = readFileSync(join(REPO, p), 'utf8');
    for (const m of t.matchAll(/(fill|stroke|stop-color|stroke-width|font-size)="var\(/g))
      bad.push(`${p}: var() in an SVG presentation attribute: ${m[0]}`);
    const open = (t.match(/<svg\b/g) || []).length, close = (t.match(/<\/svg>/g) || []).length;
    if (open !== close) bad.push(`${p}: ${open} <svg> against ${close} </svg>`);
  }
  /* var() in an SVG presentation attribute is pre-existing in sessions 0.1 and 1,
     at exactly the counts origin/main carries. This migration touched no chart
     (constraint 7 preserves chart implementations), so the check fails on a
     REGRESSION against that recorded baseline and reports the standing count
     either way. verify-browser.mjs measures whether it actually renders. */
  const VAR_BASELINE = { 'index.html': 0, 'session-0.1/index.html': 8, 'session-1/index.html': 6,
                         'session-2/index.html': 0, 'session-3/index.html': 0, 'session-4/index.html': 0 };
  const varsBy = {};
  for (const b of bad) { const f = b.split(':')[0]; if (/var\(/.test(b)) varsBy[f] = (varsBy[f] || 0) + 1; }
  const regress = Object.entries(varsBy).filter(([f, n]) => n > (VAR_BASELINE[f] ?? 0));
  const unbalanced = bad.filter((b) => /<svg> against/.test(b));
  check('14b', 'SVG hygiene: tags balanced, no var() REGRESSION against the pre-migration baseline',
        regress.length === 0 && unbalanced.length === 0,
        [...regress.map(([f, n]) => `${f}: ${n} var() attrs, baseline ${VAR_BASELINE[f] ?? 0}`), ...unbalanced].join('\n') ||
        Object.entries(varsBy).map(([f, n]) => `${f}: ${n} var() attrs (baseline ${VAR_BASELINE[f] ?? 0}, pre-existing, none introduced)`).join('\n'));
}

/* ---- 16  minute arithmetic ------------------------------------------------ */
{
  const rows = [], bad = [];
  for (const l of LESSONS) {
    const t = readFileSync(join(REPO, l), 'utf8');
    const tbl = t.match(/<table class="tbudget"[\s\S]*?<\/table>/);
    if (!tbl) { rows.push(`${l.padEnd(24)} no time-budget table`); continue; }
    const seg = [...tbl[0].matchAll(/<tr(?![^>]*class="[^"]*(?:nosum|alloc)[^"]*")[^>]*>[\s\S]*?<td[^>]*class="[^"]*n[^"]*"[^>]*>\s*(\d+)\s*</g)].map((m) => Number(m[1]));
    const alloc = tbl[0].match(/<tr[^>]*class="[^"]*alloc[^"]*"[^>]*>[\s\S]*?(\d+)\s*<\/td>/);
    const sum = seg.reduce((a, b) => a + b, 0);
    const stated = alloc ? Number(alloc[1]) : null;
    rows.push(`${l.padEnd(24)} ${seg.join(' + ')} = ${sum}${stated !== null ? `   stated alloc ${stated}` : ''}`);
    if (stated !== null && sum !== stated) bad.push(`${l}: segments sum to ${sum}, alloc row states ${stated}`);
  }
  check('16', 'Time-budget arithmetic: segment rows sum to the alloc row', bad.length === 0,
        bad.length ? bad.join('\n') + '\n' + rows.join('\n') : rows.join('\n'));
}

/* ---- 17  prose density (REPORT ONLY) -------------------------------------- */
{
  const rows = [];
  for (const l of LESSONS) {
    if (l === 'index.html') continue;
    let t = readFileSync(join(REPO, l), 'utf8');
    t = t.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '')
         .replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ');
    const words = (t.match(/\b[A-Za-z][A-Za-z'-]*\b/g) || []).length;
    /* Denominator is the ALLOCATED minutes from the time-budget alloc row, not the
       sum of every .mins badge, which double-counts the appendix. */
    const raw = readFileSync(join(REPO, l), 'utf8');
    const tb = raw.match(/<table class="tbudget"[\s\S]*?<\/table>/);
    const ar = tb && tb[0].match(/<tr[^>]*class="[^"]*alloc[^"]*"[^>]*>[\s\S]*?(\d+)\s*<\/td>/);
    const alloc = ar ? Number(ar[1]) : 120;   /* session 0.1 is the 0.x format: 120 */
    rows.push(`${l.padEnd(24)} ${String(words).padStart(6)} words / ${String(alloc).padStart(3)} allocated min = ${(words / alloc).toFixed(1)} wpm`);
  }
  info('17', 'Prose density (REPORT ONLY, band unratified, build-checklist Part C)', rows.join('\n'));
}

/* ---- 18  confidence labels ------------------------------------------------ */
{
  const bad = [], rows = [];
  for (const l of LESSONS) {
    const t = readFileSync(join(REPO, l), 'utf8');
    const chips = [...t.matchAll(/<span class="conf[^"]*"([^>]*)>/g)];
    const keyed = chips.filter((c) => /data-src="([^"]+)"/.test(c[1]));
    const ids = new Set([...t.matchAll(/id="(src-[^"]+)"/g)].map((m) => m[1]));
    const unresolved = keyed.map((c) => c[1].match(/data-src="([^"]+)"/)[1]).filter((k) => !ids.has(k));
    rows.push(`${l.padEnd(24)} chips ${String(chips.length).padStart(3)}   keyed ${String(keyed.length).padStart(3)}   unkeyed ${chips.length - keyed.length}   dangling keys ${unresolved.length}`);
    if (unresolved.length) bad.push(`${l}: data-src keys with no footer entry: ${[...new Set(unresolved)].join(', ')}`);
  }
  check('18', 'Confidence chips resolve to a footer source entry (pedagogy R2)',
        bad.length === 0, bad.length ? bad.join('\n') + '\n' + rows.join('\n') : rows.join('\n'));
}


console.log(report.join('\n'));
console.log(`\nsummary: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
