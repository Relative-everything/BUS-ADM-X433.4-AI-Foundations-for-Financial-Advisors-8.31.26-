#!/usr/bin/env node
/**
 * verify-facts.mjs — the volatile-fact validator (next-term-2027 run, Phase 1).
 *
 * facts/FACTS.json is the single source of truth for volatile facts: model
 * names, prices, plan features, leaderboard figures, regulation dates. This
 * script fails when a served page or an instructor note disagrees with it in
 * one of four ways:
 *
 *   (a) a RETIRED VALUE appears. Each record carries retired_values, strings
 *       that must not appear anywhere a reader sees. A hit is a defect wherever
 *       it sits in the file (prose, a JS string, an attribute, a comment): the
 *       next maintainer reads source too.
 *   (b) a HIGH-volatility record is PAST ITS RE-VERIFY WINDOW relative to the
 *       --as-of date (default: today). The window is a property of the record's
 *       reverify_before field: "each-session" is 14 days (the week-before ritual
 *       re-verifies every record before every session, and sessions are 14 days
 *       apart); "term-start" is 180 days. Medium- and low-volatility records are
 *       reported when stale and never fail the run.
 *       (b) IS HARD ONLY IN THE RITUAL (DW-187). With --as-of or --session on the
 *       command line, a stale high-volatility record fails the run: that is the
 *       week-before check, and the session is the date it is measured against.
 *       Without either, it is ADVISE and exits 0: between terms every 14-day
 *       record is past its window by design, and a check that is red on main
 *       for months is a check nobody reads. (a) and (c) are hard always.
 *   (c) a page cites a FACTS id that does not exist. A chip cites a record with
 *       data-fact="<id>" on any element (lessons, case pages, the hub); an
 *       instructor note cites one as FACTS:<id>. A dangling id is a chip
 *       pointing at nothing, the same defect class verify-sources.mjs catches
 *       for data-src.
 *   (d) an element carrying data-fact-date="<id>" must show that record's
 *       retrieved date, written as YYYY-MM-DD, "7 December 2026" or
 *       "December 7, 2026". A page that prints when a fact was read marks the
 *       date this way, so the printed date and the record cannot drift apart.
 *       The id must exist, as in (c). Any tag (h2, a custom element), either
 *       case, either quote or none, spaces around "=": all are read, and a
 *       data-fact-date the check cannot read is a failure, never a silent pass.
 *
 * Scope: index.html, session-* /index.html, cases/*.html (when present),
 * instructor-notes/*.md and *.htm. CHANGELOG.md, changelog/, audit/ and docs/
 * are the record of what was retired and are never scanned.
 *
 *   node scripts/verify-facts.mjs                    # exit 1 on any (a), (c) or (d); (b)-high is ADVISE
 *   node scripts/verify-facts.mjs --report           # list everything, exit 0
 *   node scripts/verify-facts.mjs --as-of 2027-01-25 # the week-before ritual: (b)-high is a hard FAIL
 *   node scripts/verify-facts.mjs --session 4        # session-4, cases/case-4, its notes; (b)-high hard
 *
 * Node built-ins only. Every hit prints file:line: context.
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const REPORT = argv.includes('--report');
const asOfArg = (() => { const i = argv.indexOf('--as-of'); return i >= 0 ? argv[i + 1] : null; })();
const sessionArg = (() => { const i = argv.indexOf('--session'); return i >= 0 ? argv[i + 1] : null; })();
/* the week-before ritual names a date or a session; only then is (b) hard */
const RITUAL = asOfArg !== null || sessionArg !== null;

const WINDOW_DAYS = { 'each-session': 14, 'term-start': 180 };

const factsPath = join(REPO, 'facts', 'FACTS.json');
if (!existsSync(factsPath)) { console.error('FAIL  facts/FACTS.json is missing'); process.exit(1); }
const FACTS = JSON.parse(readFileSync(factsPath, 'utf8'));
if (!Array.isArray(FACTS)) { console.error('FAIL  facts/FACTS.json must be an array of records'); process.exit(1); }

/* ---- record shape ---------------------------------------------------------- */
const REQUIRED = ['id', 'statement', 'value', 'applies_to', 'source_url', 'source_title', 'retrieved',
                  'confidence', 'volatility', 'reverify_before', 'retired_values'];
const shapeProblems = [];
const ids = new Set();
for (const r of FACTS) {
  for (const k of REQUIRED) if (!(k in r)) shapeProblems.push(`${r.id || '(no id)'}: missing field ${k}`);
  if (ids.has(r.id)) shapeProblems.push(`${r.id}: duplicate id`);
  ids.add(r.id);
  if (!/^[a-z0-9][a-z0-9-]*$/.test(r.id || '')) shapeProblems.push(`${r.id}: id must be kebab-case`);
  if (!['H', 'M', 'L', 'GAP'].includes(r.confidence)) shapeProblems.push(`${r.id}: confidence must be H, M, L or GAP`);
  if (!['high', 'medium', 'low'].includes(r.volatility)) shapeProblems.push(`${r.id}: volatility must be high, medium or low`);
  if (!(r.reverify_before in WINDOW_DAYS)) shapeProblems.push(`${r.id}: reverify_before must be each-session or term-start`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.retrieved || '')) shapeProblems.push(`${r.id}: retrieved must be YYYY-MM-DD`);
  if (!Array.isArray(r.retired_values)) shapeProblems.push(`${r.id}: retired_values must be an array`);
  if (!Array.isArray(r.applies_to)) shapeProblems.push(`${r.id}: applies_to must be an array`);
}

/* ---- scope ------------------------------------------------------------------ */
function listFiles() {
  const out = ['index.html'];
  for (const d of readdirSync(REPO)) {
    if (/^session-[\d.]+$/.test(d) && existsSync(join(REPO, d, 'index.html'))) out.push(`${d}/index.html`);
  }
  if (existsSync(join(REPO, 'cases'))) {
    for (const f of readdirSync(join(REPO, 'cases'))) if (/\.html$/.test(f)) out.push(`cases/${f}`);
  }
  if (existsSync(join(REPO, 'instructor-notes'))) {
    for (const f of readdirSync(join(REPO, 'instructor-notes'))) if (/\.(md|htm)$/.test(f)) out.push(`instructor-notes/${f}`);
  }
  return out.filter((f) => statSync(join(REPO, f)).isFile());
}
let FILES = listFiles();
if (sessionArg) {
  const n = sessionArg.replace(/^session-/, '');
  FILES = FILES.filter((f) => f === `session-${n}/index.html` || f === `cases/case-${n}.html` ||
                              new RegExp(`^instructor-notes/session-${n.replace('.', '\\.')}(\\b|[-.])`).test(f));
}

/* ---- the four checks --------------------------------------------------------- */
const asOf = asOfArg ? new Date(asOfArg + 'T00:00:00Z') : new Date();
if (Number.isNaN(asOf.getTime())) { console.error(`FAIL  --as-of ${asOfArg} is not a date`); process.exit(1); }
const dayMs = 86400000;
const lineOf = (t, i) => t.slice(0, i).split('\n').length;
const ctx = (t, i, len) => t.slice(Math.max(0, i - 50), i + len + 50).replace(/\s+/g, ' ').trim();
/* The content of the element whose start tag <tag ...> ends at `from`: up to the
   close tag that matches it, counting nested start and close tags of the same
   name (either case). null when no close tag matches. */
function elementText(t, tag, from) {
  const rx = new RegExp(`<(/?)${tag}(?=[\\s/>])[^>]*>`, 'gi');
  rx.lastIndex = from;
  let depth = 1, x;
  while ((x = rx.exec(t))) {
    if (!x[1]) depth++;
    else if (--depth === 0) return t.slice(from, x.index);
  }
  return null;
}

const retiredHits = [];   // (a)
const danglingIds = [];   // (c)
const staleHigh = [];     // (b) fails
const staleOther = [];    // (b) reported
const citedIds = new Set();
const dateMismatch = [];  // (d)
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
                'September', 'October', 'November', 'December'];
const dateForms = (iso) => { const [y, m, d] = iso.split('-').map(Number);
  return [iso, `${d} ${MONTHS[m - 1]} ${y}`, `${MONTHS[m - 1]} ${d}, ${y}`]; };

for (const rel of FILES) {
  const t = readFileSync(join(REPO, rel), 'utf8');
  for (const r of FACTS) {
    for (const rv of r.retired_values || []) {
      if (!rv) continue;
      const rx = new RegExp(rv.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+'), 'gi');
      let m;
      while ((m = rx.exec(t))) retiredHits.push(`${rel}:${lineOf(t, m.index)}  [${r.id}] "${m[0]}"  ...${ctx(t, m.index, m[0].length)}...`);
    }
  }
  const cite = /\.html?$/.test(rel) ? /data-fact="([^"]+)"/g : /\bFACTS:([a-z0-9][a-z0-9-]*)/g;
  let m;
  while ((m = cite.exec(t))) {
    for (const id of m[1].split(/\s+/)) {
      citedIds.add(id);
      if (!ids.has(id)) danglingIds.push(`${rel}:${lineOf(t, m.index)}  cites FACTS id "${id}", which does not exist`);
    }
  }
  if (/\.html?$/.test(rel)) {
    /* (d) reads the element in any form HTML allows: a tag name in either case,
       with digits or hyphens (h2, a custom element); the attribute name in either
       case; the value in double quotes, single quotes or none; spaces around "=".
       The element's text runs to the close tag that matches it, nested tags of
       the same name counted, so a child element cannot cut the date short. */
    const fd = /<([a-z][a-z0-9-]*)(?=[\s/>])[^>]*?(?<![\w-])(data-fact-date)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))[^>]*>/dgi;
    const read = new Set();
    while ((m = fd.exec(t))) {
      read.add(m.indices[2][0]);
      const id = (m[3] ?? m[4] ?? m[5]).trim();
      const inner = elementText(t, m[1], fd.lastIndex);
      const r = FACTS.find((x) => x.id === id);
      citedIds.add(id);
      if (!r) { danglingIds.push(`${rel}:${lineOf(t, m.index)}  data-fact-date names FACTS id "${id}", which does not exist`); continue; }
      if (inner === null) { dateMismatch.push(`${rel}:${lineOf(t, m.index)}  [${id}] <${m[1]}> carrying data-fact-date has no close tag, so no date to compare`); continue; }
      const shown = inner.replace(/<[^>]+>/g, '').replace(/&nbsp;|&#160;|&#[xX]0*[aA]0;/g, ' ').replace(/\s+/g, ' ').trim();
      if (!dateForms(r.retrieved).includes(shown)) dateMismatch.push(`${rel}:${lineOf(t, m.index)}  [${id}] page shows "${shown}", record retrieved ${r.retrieved}`);
    }
    /* The count guard: every data-fact-date in the file must be one of the
       elements read above. One this check cannot read (no value, a start tag
       it cannot parse, the name outside a tag) fails here, never passes. */
    const named = [...t.matchAll(/(?<![\w-])data-fact-date(?![\w-])/gi)];
    if (named.length !== read.size) {
      for (const x of named) if (!read.has(x.index)) dateMismatch.push(`${rel}:${lineOf(t, x.index)}  data-fact-date that check (d) cannot read (${named.length} in the file, ${read.size} read)  ...${ctx(t, x.index, 14)}...`);
    }
  }
}

for (const r of FACTS) {
  const retrieved = new Date(r.retrieved + 'T00:00:00Z');
  const age = Math.floor((asOf - retrieved) / dayMs);
  const window = WINDOW_DAYS[r.reverify_before] ?? 14;
  if (age > window) {
    const line = `${r.id}  retrieved ${r.retrieved}, ${age} days before ${asOf.toISOString().slice(0, 10)}, window ${window} (${r.reverify_before}, volatility ${r.volatility})`;
    (r.volatility === 'high' ? staleHigh : staleOther).push(line);
  }
}

/* ---- output ------------------------------------------------------------------- */
const say = (ok, label, lines, advise = false) => {
  console.log(`${ok ? 'OK  ' : advise ? 'ADVISE' : 'FAIL'}  ${label}${lines.length ? `  (${lines.length})` : ''}`);
  for (const l of lines.slice(0, REPORT ? lines.length : 40)) console.log('        ' + l);
  if (!REPORT && lines.length > 40) console.log(`        ... ${lines.length - 40} more (run with --report for all)`);
};
console.log(`facts/FACTS.json  ${FACTS.length} record(s)   scope ${FILES.length} file(s)${sessionArg ? ` (session ${sessionArg})` : ''}   as-of ${asOf.toISOString().slice(0, 10)}`);
say(shapeProblems.length === 0, 'record shape', shapeProblems);
say(retiredHits.length === 0, '(a) retired values absent from served pages and instructor notes', retiredHits);
say(staleHigh.length === 0, `(b) high-volatility records inside their re-verify window${RITUAL ? '' : ' (advisory between rituals; hard with --as-of or --session)'}`, staleHigh, !RITUAL);
if (staleOther.length) { console.log(`info  (b) medium/low-volatility records past their window, reported only  (${staleOther.length})`); for (const l of staleOther) console.log('        ' + l); }
say(danglingIds.length === 0, '(c) every cited FACTS id exists', danglingIds);
say(dateMismatch.length === 0, '(d) every data-fact-date equals its record\'s retrieved date', dateMismatch);
const uncited = FACTS.filter((r) => !citedIds.has(r.id)).map((r) => r.id);
if (REPORT) { console.log(`info  records never cited by a scanned file  (${uncited.length})`); for (const l of uncited) console.log('        ' + l); }

const fails = shapeProblems.length + retiredHits.length + (RITUAL ? staleHigh.length : 0) + danglingIds.length + dateMismatch.length;
console.log(`\nsummary: ${fails === 0 ? 'clean' : fails + ' failure line(s)'}${REPORT ? ' (--report: exit 0)' : ''}`
  + `${!RITUAL && staleHigh.length ? `; ${staleHigh.length} high-volatility record(s) past their window, advisory until --as-of or --session names the ritual` : ''}`);
process.exit(REPORT ? 0 : (fails ? 1 : 0));
