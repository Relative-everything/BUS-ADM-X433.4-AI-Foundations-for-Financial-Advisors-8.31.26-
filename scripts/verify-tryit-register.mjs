#!/usr/bin/env node
/**
 * verify-tryit-register.mjs: TRY-IT-OUT.md and the pages agree (PEDAGOGY 3.18, MAINTAINING "The lesson kit").
 *
 *   node scripts/verify-tryit-register.mjs
 *
 * It reads the register and the served lessons as text; no browser.
 *  1. every "Try it out" strip on a served page has one Built row with the same name, in that lesson's table;
 *  2. every Built row names a strip that is on the page, in the section the row names, and its Predict and Check
 *     cells are the strip's own two questions, word for word;
 *  3. a row that is not Built names no strip ("none yet");
 *  4. every source is a SOURCES.md key or a PEDAGOGY.md section that exists, or the cell says "none read";
 *  5. "Why this one" is 40 words or fewer, Status is Built, Draft or Proposed, and Last run is "never" or a date;
 *  6. no prompt from a page, and no sentence of one, is copied into the register: the page holds the only copy.
 * It writes nothing.
 */
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = f => readFileSync(join(REPO, f), 'utf8');
const LESSONS = { 'Session 0.1': 'session-0.1', 'Session 1': 'session-1', 'Session 2': 'session-2', 'Session 3': 'session-3', 'Session 4': 'session-4', 'Session 5': 'session-5' };
const COLS = ['Section', 'Strip', 'Tests', 'Predict', 'Check for', 'Why this one', 'Sources', 'Confidence', 'Status', 'Last run'];
let bad = 0, n = 0; const fail = m => { bad++; console.log('FAIL  ' + m); }, ok = (c, m) => { n++; if (!c) fail(m); };
const ents = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ', '&ldquo;': '\u201c', '&rdquo;': '\u201d', '&rsquo;': '\u2019', '&mdash;': '\u2014', '&hellip;': '\u2026', '&ndash;': '\u2013', '&lsquo;': '\u2018' };
const text = h => h.replace(/<[^>]+>/g, ' ').replace(/&#(x?)([0-9a-f]+);/gi, (_, x, d) => String.fromCodePoint(parseInt(d, x ? 16 : 10))).replace(/&[a-z]+;/g, e => ents[e] ?? e).replace(/\s+/g, ' ').trim();
const squash = s => s.replace(/\s+/g, ' ').trim();

/* the strips on the pages */
const strips = {};
for (const [, dir] of Object.entries(LESSONS)) {
  const html = read(dir + '/index.html'), found = {}, re = /<details class="try"[^>]*\bdata-try="([^"]+)"[^>]*>/g;
  const at = []; let m; while ((m = re.exec(html))) at.push([m[1], m.index]);
  at.forEach(([name, i], k) => {
    const chunk = html.slice(i, k + 1 < at.length ? at[k + 1][1] : Math.min(html.length, i + 20000)).split('</section>')[0];
    const sec = [...html.slice(0, i).matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].pop();
    const q = chunk.match(/<p id="tryq-[^"]*">([\s\S]*?)<\/p>/), c = chunk.match(/<b class="try-k">Check<\/b>\s*<p>([\s\S]*?)<\/p>/);
    found[name] = { sec: sec && sec[1], predict: q && text(q[1]), check: c && text(c[1].replace(/<button[\s\S]*?<\/button>/g, '')),
      prompts: [...chunk.matchAll(/<pre class="try-pr"[^>]*>([\s\S]*?)<\/pre>/g)].map(x => text(x[1])) };
  });
  strips[dir] = found;
}

/* the register's rows */
const reg = read('TRY-IT-OUT.md'), sources = read('SOURCES.md'), ped = read('PEDAGOGY.md');
const keys = new Set([...sources.matchAll(/^## (src-[a-z0-9-]+)$/gm)].map(x => x[1]));
const rows = []; let lesson = null, head = false;
for (const line of reg.split('\n')) {
  const h = line.match(/^## (.+)$/);
  if (h) { lesson = Object.keys(LESSONS).find(k => h[1] === k || h[1].startsWith(k + ' ')) || null; head = false; continue; }
  if (!lesson || !line.startsWith('|')) continue;
  const cells = line.split('|').slice(1, -1).map(c => c.trim());
  if (cells[0] === COLS[0]) { ok(cells.join('|') === COLS.join('|'), `${lesson}: the table's columns are not ${COLS.join(', ')}`); head = true; continue; }
  if (/^-+$/.test(cells[0])) continue;
  ok(head && cells.length === COLS.length, `${lesson}: a row has ${cells.length} cells, not ${COLS.length}: ${line.slice(0, 60)}`);
  rows.push({ lesson, dir: LESSONS[lesson], cells, strip: (cells[1].match(/^`([^`]+)`$/) || [])[1] });
}
ok(Object.keys(LESSONS).every(l => rows.some(r => r.lesson === l)), 'a lesson has no rows in TRY-IT-OUT.md');

for (const r of rows) {
  const [sec, strip, , predict, check, why, src, , status, last] = r.cells, me = `${r.lesson} ${sec}: `;
  ok(['Built', 'Draft', 'Proposed'].includes(status), me + `Status is "${status}"`);
  ok(why.split(/\s+/).filter(Boolean).length <= 40, me + `"Why this one" is ${why.split(/\s+/).length} words; the cap is 40`);
  ok(last === 'never' || /^\d{4}-\d{2}-\d{2}, \S/.test(last), me + `Last run is "${last}", not "never" or "YYYY-MM-DD, plan"`);
  if (src !== 'none read') for (const s of src.split(',').map(x => x.trim())) {
    const k = (s.match(/^`([^`]+)`$/) || [])[1];
    if (!k) { ok(false, me + `a source is not in backticks: ${s}`); continue; }
    const p = k.match(/^PEDAGOGY (\d+\.\d+)$/);
    ok(p ? ped.includes(`**${p[1]} `) : keys.has(k), me + `${k} is not a SOURCES.md key or a PEDAGOGY.md section`);
  }
  if (status === 'Built') {
    const st = r.strip && strips[r.dir][r.strip];
    ok(!!st, me + `Built, and the page has no strip named ${strip}`);
    if (st) {
      ok(sec.startsWith('`' + st.sec + '`'), me + `the strip ${strip} is in section ${st.sec} on the page`);
      for (const [what, cell, page] of [['Predict', predict, st.predict], ['Check for', check, st.check]]) ok(!!page && squash(cell) === page, me + `the ${what} cell is not the strip's question word for word`);
    }
  } else ok(strip === 'none yet', me + `not Built, so the Strip cell should say "none yet", not ${strip}`);
}
for (const [dir, found] of Object.entries(strips)) for (const [name, st] of Object.entries(found)) {
  const mine = rows.filter(r => r.dir === dir && r.strip === name && r.cells[8] === 'Built');
  ok(mine.length === 1, `${dir}: the strip "${name}" has ${mine.length} Built rows in TRY-IT-OUT.md; it needs one`);
  for (const pr of st.prompts) for (const part of [pr, ...pr.split(/(?<=[.?!:])\s+/)]) ok(part.length < 20 || !squash(reg).includes(part), `${dir}: the prompt of "${name}", or a sentence of it, is copied into TRY-IT-OUT.md; the page holds the only copy`);
}
const built = rows.filter(r => r.cells[8] === 'Built').length;
console.log(bad ? `FAIL  ${bad} of ${n} register checks` : `PASS  ${n} of ${n} register checks: ${rows.length} rows, ${built} built, ${Object.values(strips).reduce((a, f) => a + Object.keys(f).length, 0)} strips on the pages`);
process.exit(bad ? 1 : 0);
