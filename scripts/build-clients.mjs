#!/usr/bin/env node
/**
 * build-clients.mjs: place each session's client, from CLIENTS.md, in its lesson.
 *
 *   node scripts/build-clients.mjs           write
 *   node scripts/build-clients.mjs --check   write nothing; exit 1 if a page would change
 *
 * Two regions a page, both between sentinels:
 *  - CLIENT      the side panel (scripts/client-panel.html): the client’s lines, then the page's own terms and sources.
 *                Session 3's panel also carries DOCS: its ten papers and its meeting.
 *  - CLIENTFILE  the client’s lines, in the lesson.
 * Session 0.1 has no client, so its panel holds only its sources. Session 1 uses the lesson kit's own panel. So does
 * Session 2 (KIT below), whose panel has a third tab: its CLIENT region is the client's lines alone.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url)), REPO = join(HERE, '..');
export const PAGES = { '0.1': null, 2: 'Anita\u2019s file', 3: 'Dana\u2019s file', 4: 'Luis\u2019s file', 5: 'Ellen and James\u2019s file' };
const KIT = new Set(['2']);

const curly = (s) => s.replace(/(^|[\s(])"/g, '$1\u201c').replace(/"/g, '\u201d').replace(/'/g, '\u2019');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** One session's section of CLIENTS.md: its lines, and its papers and meeting when it has them. */
export function client(n, md = readFileSync(join(REPO, 'CLIENTS.md'), 'utf8')) {
  const part = (md.split(`## Session ${n}:`)[1] || '').split('\n## ')[0];
  const lines = [...(part.split('exactly:')[1] || '').split('\n**')[0].matchAll(/^- (.+)$/gm)].map((m) => curly(m[1]));
  const corpus = [...part.matchAll(/^- \*\*(D\d+)\*\* (.+)$/gm)].map((m) => ({ id: m[1], t: m[2] }));
  const transcript = [...part.matchAll(/^\d+\. \*\*(.+?):\*\* (.+)$/gm)].map((m) => ({ who: m[1], said: m[2] }));
  return { part, lines, corpus, transcript };
}

function regions(n) {
  const title = PAGES[n], c = title ? client(n) : null;
  if (c && (c.lines.length < 8 || c.lines.length > 10)) throw new Error(`CLIENTS.md, Session ${n}: ${c.lines.length} lines, not 8 to 10`);
  const card = (id) => `<div class="client"${id ? ` id="${id}"` : ''}>\n  <h3>${title}</h3>\n  <ul>\n${c.lines.map((l) => `    <li>${esc(l)}</li>`).join('\n')}\n  </ul>\n</div>`;
  const data = c && c.corpus.length ? `var DOCS=${JSON.stringify({ corpus: c.corpus, transcript: c.transcript })};\n` +
    'function DOC(id){for(var i=0;i<DOCS.corpus.length;i++)if(DOCS.corpus[i].id===id)return DOCS.corpus[i];throw new Error("no paper named "+id)}' : '';
  if (KIT.has(n)) return { CLIENT: card('clientFacts'), CLIENTFILE: card() };
  const panel = readFileSync(join(HERE, 'client-panel.html'), 'utf8').trim()
    .replace('<!--CLIENT-->\n', () => (c ? card('clientFacts') + '\n' : '')).replace('/*DATA*/\n', () => (data ? data + '\n' : ''));
  return { CLIENT: panel, CLIENTFILE: c && card() };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes('--check');
  let bad = 0;
  for (const n of Object.keys(PAGES)) {
    const path = join(REPO, `session-${n}/index.html`), was = readFileSync(path, 'utf8');
    let now = was, gone = [];
    for (const [name, body] of Object.entries(regions(n))) {
      if (!body) continue;
      const re = new RegExp(`(<!-- ${name}:BEGIN[^>]*-->)[\\s\\S]*?(<!-- ${name}:END -->)`);
      if (re.test(now)) now = now.replace(re, (_, a, b) => `${a}\n${body}\n${b}`); else gone.push(name);
    }
    if (gone.length || (check && now !== was)) bad++;
    if (!check && now !== was) writeFileSync(path, now);
    console.log(`${gone.length ? 'FAIL  no ' + gone.join(' or ') + ' region' : now === was ? 'OK    current' : check ? 'STALE' : 'WROTE'}  session-${n}`);
  }
  console.log(bad ? `FAIL  ${bad} page(s)` : 'PASS  every client is in its lesson');
  process.exit(bad ? 1 : 0);
}
