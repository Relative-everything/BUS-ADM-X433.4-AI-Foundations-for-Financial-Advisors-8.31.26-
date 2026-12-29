#!/usr/bin/env node
/**
 * test-clients.mjs: the lesson and CLIENTS.md tell the same story, and the arithmetic is right.
 *
 *   node scripts/test-clients.mjs
 *
 * For each session that has a client in CLIENTS.md:
 *  1. the ten lines on the page are the ten lines in CLIENTS.md, word for word;
 *  2. the assets add up to the total, and the bill is recomputed here from facts/FACTS.json, never read from the page;
 *  3. the figures the page computes with, and the ones it prints, are those figures;
 *  4. Sessions 2 to 5: the lines match, and each answer (the tax, the payoff months, the years the money lasts) is
 *     worked out here; Session 3's own search is run on its papers and must give the four results the lesson teaches;
 *  5. no name of the old family is left on any served page.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..'), read = (p) => readFileSync(join(REPO, p), 'utf8');
let bad = 0;
const check = (ok, what, got = '') => { if (!ok) bad++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${what}${ok || !got ? '' : `\n        ${got}`}`); };
const plain = (h) => h.replace(/<[^>]+>/g, '').replace(/&rsquo;/g, '\u2019').replace(/&[lr]dquo;/g, '"').replace(/\s+/g, ' ').trim();
const usd = (n) => '$' + n.toLocaleString('en-US');

const clients = read('CLIENTS.md'), page = read('session-1/index.html');
const facts = Object.fromEntries(JSON.parse(read('facts/FACTS.json')).map((f) => [f.id, f.value]));
const money = (id) => Number(/\$([\d,]+)/.exec(facts[id])[1].replace(/,/g, ''));

/* 1. the ten lines */
const part = clients.split('## Session 1:')[1];
const want = [...part.split('**The bill')[0].matchAll(/^- (.+)$/gm)].map((m) => m[1]);
const host = /<div class="client">([\s\S]*?)<\/div>/.exec(page);
const got = host ? [...host[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => plain(m[1])) : [];
check(want.length === 10 && JSON.stringify(want) === JSON.stringify(got), 'Session 1: the ten lines on the page match CLIENTS.md', want.find((w, i) => w !== got[i]));

/* 2. the sums, from the file and the IRS figures */
const m = (k) => Number(new RegExp(`${k}: \\$(\\d+) million`).exec(part)[1]) * 1e6;
const total = m('Total'), exempt = money('estate-exemption-2027'), rate = parseInt(facts['estate-tax-rate'], 10) / 100, gift = money('gift-exclusion-2027');
check(m('Stocks and bonds') + m('Rental buildings') + m('Home') + m('IRA') === total, 'her assets add up to the total', usd(total));
const tax = Math.round((total - exempt) * rate), old = Math.round((total - 7e6) * rate), all = Math.round(total * rate);
check(tax === 9808000 && old === 13200000 && all === 16000000, `the bill is ${usd(tax)}; the two wrong answers are ${usd(old)} and ${usd(all)}`);
for (const v of [exempt, total - exempt, tax, old, all, gift * 20, gift * 20 * rate]) check(part.includes(usd(v)), `CLIENTS.md states ${usd(v)}`);

/* 3. what the page computes with */
const D = Function(`return ${/var DOYLE=(\{[^}]*\})/.exec(page)[1]}`)();
check(D.total === total && D.exempt === exempt && D.rate === rate && D.gift === gift && D.oldExempt === 7e6, 'the page computes with the same five figures', JSON.stringify(D));
const deck = /var CARDSORT=([\s\S]*?\});\s*<\/script>/.exec(page), cards = deck ? Function(`return ${deck[1]}`)().cards : [];
check(cards.length === 8 && cards.filter((c) => c.b === 1).length === 4, 'the postcard has four public lines and four private ones');
const open = cards.filter((c) => c.b === 1).map((c) => c.t).join(' ');
for (const v of [usd(exempt), facts['estate-tax-rate'], usd(gift), usd(money('standard-deduction-joint-2027'))]) check(open.includes(v), `the postcard's public lines state ${v}`, open);
const years = [...page.matchAll(/\$1[45],\d{3},\d{3}/g)].map((x) => x[0]).filter((x) => x !== usd(exempt));
check(!years.length, 'no other exemption figure is on the page', years.join(', '));

/* 4. Sessions 2 to 5: the ten lines, in the panel and in the client section */
const P = {}, C = {};
for (const n of [2, 3, 4, 5]) {
  P[n] = read(`session-${n}/index.html`); C[n] = clients.split(`## Session ${n}:`)[1].split('\n## Session ')[0];
  const lines = [...C[n].split('exactly:')[1].split('\n**')[0].matchAll(/^- (.+)$/gm)].map((x) => x[1].replace(/'/g, '\u2019'));
  const lists = [...P[n].matchAll(/<div class="client"[^>]*>([\s\S]*?)<\/div>/g)].map((h) => [...h[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((x) => plain(x[1]).replace(/[\u201c\u201d]/g, '"').replace(/'/g, '\u2019')));
  const same = lists.filter((l) => JSON.stringify(l) === JSON.stringify(lines)).length;
  check(lines.length >= 8 && lines.length <= 10 && lists.length === 2 && same === 2, `Session ${n}: the ${lines.length} lines on the page match CLIENTS.md, in both places`, `${lines.length} lines, ${same} of ${lists.length} lists match`);
}
/* a figure is worked out here, then looked for in CLIENTS.md and on the page */
const states = (n, what, ...v) => v.forEach((s) => {
  check(C[n].includes(s), `CLIENTS.md states ${what}: ${s}`);
  check(plain(P[n]).includes(s), `Session ${n} states ${what}: ${s}`);
});

/* Session 2: what fits in the 12% bracket, and its tax. Her pension alone leaves $14,000 of taxable income, which is
   past the 10% bracket, so every dollar converted is taxed at 12% and then at 22%. */
const ded = money('standard-deduction-single-2027'), top12 = money('bracket-12-single-2027'), r22 = parseInt(facts['bracket-22-single-2027'], 10) / 100;
const room = top12 - (30600 - ded), tax2 = (x) => Math.min(x, room) * 0.12 + Math.max(0, x - room) * r22;
states(2, 'what fits in the 12% bracket', usd(room));
states(2, 'the tax on it', usd(Math.round(tax2(room))));
states(2, 'the tax on $80,000', '$' + tax2(80000).toLocaleString('en-US', { minimumFractionDigits: 2 }));

/* Session 2, the prompt builder: it computes with the same five figures, and its table and its slip are these. */
const RO = Function(`return ${/var ROTH=(\{[^}]*\})/.exec(P[2])[1]}`)(), cents = (x) => '$' + x.toLocaleString('en-US', { minimumFractionDigits: x % 1 ? 2 : 0 });
check(RO.pension === 30600 && RO.ded === ded && RO.top10 === money('bracket-10-single-2027') && RO.top12 === top12 && RO.later === r22, 'the builder computes with the pension and the IRS figures', JSON.stringify(RO));
check(30600 - ded > RO.top10, 'her pension alone is past the 10% bracket, so no converted dollar is taxed at 10%');
for (const x of [20000, room, 60000, 80000]) for (const v of [cents(tax2(x)), cents(x * r22 - tax2(x))]) check(C[2].includes(v), `CLIENTS.md states ${v}, for ${usd(x)} converted`);
check(C[2].includes(usd(top12 - 30600)), `CLIENTS.md states the slip, ${usd(top12 - 30600)}`);
check(P[2].includes(usd(80000 - room)), `the report's hidden fault taxes ${usd(80000 - room)} at 22%`);

/* the client is answered in steps: at least two core sections carry a piece, and section 01 does not give the answer away */
const sect = (n, id) => (new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`).exec(P[n]) || [''])[0];
for (const n of [2]) {
  const at = [...P[n].matchAll(/<section[^>]*id="(\w+)"[\s\S]*?<\/section>/g)].map((x) => [x[1], (/data-piece="(\d)"/.exec(x[0]) || [])[1]]).filter((x) => x[1]);
  check(at.length >= 2 && at.every((x, i) => Number(x[1]) === i + 1), `Session ${n}: the answer is built in ${at.length} sections, in order`, JSON.stringify(at));
  const own = plain(sect(n, at[0][0]).replace(/<!-- CLIENTFILE:BEGIN[\s\S]*?CLIENTFILE:END -->/, ''));
  check(!own.includes(usd(room)) && !own.includes(usd(Math.round(tax2(room)))), `Session ${n}: its first section does not give the answer away`);
  check(plain(sect(n, at[at.length - 1][0])).includes(usd(room)), `Session ${n}: its last piece gives the answer`);
}
check(page.includes('about $9.8 million') && page.includes(usd(gift * 20 * rate)), 'Session 1: the closing check answers Frances with the bill and the yearly gifts');

/* Session 3: three payoff orders at $1,120 a month. Interest is monthly; a cleared debt's payment moves on. */
const payoff = (names) => {
  const d = [{ n: 'card', b: 9000, r: 0.26, m: 270 }, { n: 'loan', b: 5000, r: 0.15, m: 200 }, { n: 'car', b: 8000, r: 0.07, m: 250 }];
  const order = names.map((n) => d.find((x) => x.n === n));
  let months = 0, interest = 0;
  while (d.some((x) => x.b > 0.005) && months < 600) {
    months += 1;
    let pot = 1120;
    for (const x of d) { const i = x.b * x.r / 12; x.b += i; interest += i; }
    for (const x of d) { const y = Math.min(x.m, x.b); x.b -= y; pot -= y; }
    for (const x of order) { const y = Math.min(pot, x.b); x.b -= y; pot -= y; }
  }
  return [months, Math.round(interest)];
};
for (const [n, months, interest] of [['card, loan, car', 23, 3331], ['loan, card, car', 24, 3814], ['car, loan, card', 24, 4775]]) {
  const g = payoff(n.split(', '));
  check(g[0] === months && g[1] === interest, `Dana, in the order ${n}: ${g[0]} months and ${usd(g[1])} of interest`, `expected ${months} and ${interest}`);
  states(3, `the interest in the order ${n}`, usd(g[1]));
}

/* the page's own ranker, run on the papers the page carries: the four results the lesson teaches */
const s3 = P[3], cut = (x, y) => s3.slice(s3.indexOf(x), s3.indexOf(y, s3.indexOf(x)));
const ranker = [cut('var DOCS=', '\n'), cut('var CORP=DOCS.corpus;', '/* ================= 4a.'), cut('var PRESET=[', '\n];') + '\n];'].join('\n');
const R = Function(ranker + '\nreturn PRESET.map(function(p){return {p:p,r:rank(p.q)}})')().map(({ p, r }) => ({
  id: r[0].id, next: r[1].id, a: (r[0].s * 100).toFixed(1), b: (r[1].s * 100).toFixed(1), m: ((r[0].s - r[1].s) / r[0].s * 100).toFixed(1), v: p.v, w: p.w,
}));
const says = (x, ...v) => v.every((s) => x.w.includes(s));
check(R[0].id === 'D7' && R[0].next === 'D3' && Number(R[0].m) > 12 && says(R[0], R[0].a, R[0].b, R[0].m), `the old letter ranks first, with a margin that looks safe: ${R[0].a} to ${R[0].b}, ${R[0].m}%`);
check(Number(R[1].m) < 12 && R[1].v === 'ambig' && says(R[1], R[1].a, R[1].b, R[1].m), `the shorter question is too close to call: ${R[1].a} to ${R[1].b}, ${R[1].m}%`);
check(R[2].id === 'D4' && says(R[2], R[2].a, R[2].b), `the car question finds the car loan: ${R[2].a} to ${R[2].b}`);
check(R[3].id === 'D8' && says(R[3], R[3].a) && R[3].b === '0.0', `the savings question finds the savings statement: ${R[3].a}`);

/* Session 4: the three offers are on the page, and none of them is the right one */
states(4, 'an offer', '$5 million', '$6 million', '$9 million');
check(/none is keyed/.test(C[4]), 'Session 4: no exit is marked as the right one');
for (const s of ['Bell Harbor', 'heating and cooling']) check(C[4].includes(s) && P[4].includes(s), `Session 4 uses "${s}", which points to him`);

/* Session 5: how long $900,000 lasts, taken out at the start of each year */
const lasts = (out, real) => { let b = 900000, y = 0; while (b > 0.5 && y < 200) { if (b < out) return y + b / out; b = (b - out) * (1 + real); y += 1; } return y; };
const out = 84000 - 48000, trav = out + 11000;
const yrs = [lasts(out, 0), lasts(out, 0.02), lasts(trav, 0), lasts(trav, 0.02)].map((x) => x.toFixed(1));
check(yrs[0] === '25.0' && Math.round(yrs[1]) === 34 && Math.floor(yrs[2]) === 19 && Math.floor(yrs[3]) === 23, `the Parks: ${yrs.join(', ')} years (no growth, 2%, and the same with travel)`);
check(lasts(out, 0.008) < 28 && lasts(out, 0.01) >= 28, 'reaching 95 takes about 1% a year above inflation', `${lasts(out, 0.008)}, ${lasts(out, 0.01)}`);
states(5, 'the yearly draw', usd(out));
states(5, 'the first-year rate', `${(out / 9000).toFixed(1)}%`, `${(trav / 9000).toFixed(1)}%`);
states(5, 'the years', '25 years', '34 years', '19 years');

/* 5. nobody from the old case, on any page the site serves */
const old_ = /\b(Coles?|COLE\w*|Meg|Dorothy|Dunmore|Naperville|Harlan|Northlake)\b|cases\/case-\d/;
for (const p of ['index.html', ...['0.1', 1, 2, 3, 4, 5].map((n) => `session-${n}/index.html`)]) {
  const left = read(p).split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => old_.test(l));
  check(!left.length, `no trace of the old family on ${p}`, left.slice(0, 6).map(([i, l]) => `${i}: ${old_.exec(l)[0]}`).join(', '));
}

console.log(bad ? `FAIL  ${bad} problem(s)` : 'PASS  every client matches CLIENTS.md'); process.exit(bad ? 1 : 0);
