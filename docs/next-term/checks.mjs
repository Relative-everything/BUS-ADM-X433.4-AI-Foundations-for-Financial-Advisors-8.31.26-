#!/usr/bin/env node
/**
 * docs/next-term/checks.mjs — the next-term build's own regression set (RUNBOOK A.0.2:
 * Phase 11 writes it). Pins the facts that the 2027-term phases established and that no
 * other validator guards: every
 * lesson holds its client and a READINGS region, the hub lists the five clients
 * and the setup page first, readings.json and the reading cards agree, the FACTS registry
 * is cited by every lesson, and the instructor polls files hold exactly four
 * polls. Run with NODE_PATH=$(npm root -g).
 *
 *   node docs/next-term/checks.mjs        # exit 1 on any failure
 */
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (p) => readFileSync(join(REPO, p), 'utf8');
let fails = 0;
const check = (ok, label, detail = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail && !ok ? '\n        ' + detail : ''}`); if (!ok) fails++; };

/* 1. lessons: the client, the sCase opener, a READINGS region, FACTS chips */
for (let n = 1; n <= 5; n++) {
  const p = `session-${n}/index.html`, t = read(p);
  check(!/cases\/case-/.test(t) && /<div class="client">/.test(t), `${p} holds its client and links no case page`);
  check(/<section[^>]*\sid="sCase"/.test(t), `${p} opens on its client (sCase)`);
  check((t.match(/<!-- READINGS:BEGIN s[0-9]+ -->/g) || []).length === 1, `${p} holds one READINGS region`);
  check(/data-fact="/.test(t), `${p} cites FACTS`);
}
/* 3. hub: setup first, the five clients */
{
  const t = read('index.html');
  const first = t.indexOf('href="session-0.1/index.html"'), s1 = t.indexOf('href="session-1/index.html"');
  check(first >= 0 && first < s1, 'hub lists the setup page before Session 1');
  const who = [...read('CLIENTS.md').matchAll(/^## Session \d: (.+)$/gm)].map((m) => m[1]);
  check(who.length === 5 && who.every((w) => t.includes(`<b>${w}</b>`)) && !/cases\//.test(t), 'hub lists the five clients of CLIENTS.md and no case page', who.join(', '));
}
/* 4. readings: json rows agree with the cards */
{
  const j = JSON.parse(read('docs/next-term/readings.json'));
  for (let n = 2; n <= 5; n++) {
    const rows = j.readings.filter((r) => String(r.session) === String(n));
    const prev = read(`session-${n - 1}/index.html`);
    const m = prev.match(new RegExp(`<!-- READINGS:BEGIN s${n} -->([\\s\\S]*?)<!-- READINGS:END -->`));
    const card = m ? m[1] : '';
    check(rows.every((r) => card.includes(r.url)), `session-${n - 1} reading card lists every readings.json row for session ${n}`);
  }
  { const rows = j.readings.filter((r) => String(r.session) === '1');
    const m = read('session-0.1/index.html').match(/<!-- READINGS:BEGIN s1 -->([\s\S]*?)<!-- READINGS:END -->/);
    check(!!m && rows.every((r) => m[1].includes(r.url)), 'the setup page lists every readings.json row for session 1'); }
  check(j.readings.every((r) => /^https?:\/\//.test(r.url)), 'every reading has a URL');
}
/* 5. polls: exactly four per session file */
for (let n = 1; n <= 5; n++) {
  const p = `instructor-notes/session-${n}-polls.md`;
  if (!existsSync(join(REPO, p))) { check(false, `${p} exists`); continue; }
  const t = read(p);
  const polls = (t.match(/^## +Poll +[1-4]\b/gm) || []).length;
  check(polls === 4, `${p} holds exactly four polls`, `found ${polls} "## Poll N" headings`);
}
/* 6. the setup page is the setup page */
{
  const t = read('session-0.1/index.html');
  check(/Start here/i.test(t), 'session-0.1 is titled as the setup page');
  check(!/LMBOX:BEGIN|LM:BEGIN/.test(t), 'session-0.1 carries no live console');
}
/* 7. Session 5's two vendor calendars */
{ /* Session 5 (P7-S5-18, Pass L): the as-of date and the two vendor calendars are copies of FACTS records; hold them to them */
  const t = read('session-5/index.html'), facts = JSON.parse(read('facts/FACTS.json'));
  const rec = (id) => facts.find((r) => r.id === id) || {};
  const life = rec('claude-model-lifecycle-table-2026-12'), oai = rec('openai-api-deprecations-early-2027');
  const asof = (/var AS_OF='(\d{4}-\d{2}-\d{2})'/.exec(t) || [])[1];
  check(!!asof && asof === life.retrieved, `session-5 AS_OF is the retrieved date of FACTS claude-model-lifecycle-table-2026-12 (${asof})`, `${asof} vs ${life.retrieved}`);
  const rows = {};
  String(life.value || '').replace(/^[^.]*\.\s*/, '').split(/;\s*/).forEach((s) => {
    const q = s.split(/,\s*/); if (q.length < 4) return;
    rows[q[0].trim()] = { state: q[1].trim(), dep: q[2].trim(), last: (/\d{4}-\d{2}-\d{2}/.exec(q.slice(3).join(',')) || [''])[0] };
  });
  const blk = (/var LIFE=\[([\s\S]*?)\];/.exec(t) || [])[1] || '';
  const page = [...blk.matchAll(/\{id:'([^']+)',l:'[^']*',(?:dep:'([^']+)',ret:'([^']+)'|f:'([^']+)')\}/g)];
  const bad = [];
  for (const m of page) {
    const r = rows[m[1]];
    if (!r) { bad.push(`${m[1]}: not in the FACTS table`); continue; }
    if (m[4] && !(r.state === 'Active' && r.last === m[4])) bad.push(`${m[1]}: page floor ${m[4]}, FACTS ${r.state} ${r.last}`);
    if (m[2] && !(r.dep === m[2] && r.last === m[3] && r.state !== 'Active')) bad.push(`${m[1]}: page ${m[2]} to ${m[3]}, FACTS ${r.state} ${r.dep} to ${r.last}`);
  }
  const want = Object.keys(rows).filter((id) => !/mythos/.test(id)), have = page.map((m) => m[1]);
  want.filter((id) => !have.includes(id)).forEach((id) => bad.push(`${id}: in FACTS, missing from LIFE`));
  check(page.length > 0 && bad.length === 0, `session-5 LIFE rows (${page.length}) match FACTS claude-model-lifecycle-table-2026-12, Mythos rows left off`, bad.join('; '));
  const ob = (/var OAI=\[([\s\S]*?)\];/.exec(t) || [])[1] || '';
  const og = [...ob.matchAll(/ids:\[([^\]]*)\],ret:'([^']+)'/g)], obad = [];
  for (const m of og) {
    const seg = (new RegExp('Shutdown ' + m[2] + ':([^]*?)(?=Shutdown \\d|$)').exec(String(oai.value || '')) || [])[1] || '';
    if (!seg) { obad.push(`${m[2]}: no such shutdown date in FACTS`); continue; }
    [...m[1].matchAll(/'([^']+)'/g)].forEach((x) => { if (!seg.includes(x[1])) obad.push(`${x[1]} not listed under ${m[2]}`); });
  }
  check(og.length === 3 && obad.length === 0, `session-5 OAI groups (${og.length}) match FACTS openai-api-deprecations-early-2027`, obad.join('; '));
  check(asof === oai.retrieved, `session-5 AS_OF is the retrieved date of FACTS openai-api-deprecations-early-2027 too (the two pages are read together)`, `${asof} vs ${oai.retrieved}`);
}
console.log(`\nsummary: ${fails} failure(s)`);
process.exit(fails ? 1 : 0);
