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
 *  4. no name or figure of the Cole family is left on the page, apart from the console fence it shares with Session 4.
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

/* 4. nobody from the old case */
const lines = page.replace(/<!-- LMBOX:BEGIN[\s\S]*?<!-- LMBOX:END[^>]*-->/, '').split('\n');
const old_ = /\b(Coles?|COLE\w*|Meg|David|Dorothy|Ruth|Dunmore|Naperville|Harlan|Northlake)\b|cases\/case-1/;
const left = lines.map((l, i) => [i + 1, l]).filter(([, l]) => old_.test(l));
check(!left.length, 'no trace of the Coles on Session 1', left.slice(0, 6).map(([i, l]) => `${i}: ${old_.exec(l)[0]}`).join(', '));

console.log(bad ? `FAIL  ${bad} problem(s)` : 'PASS  every client matches CLIENTS.md'); process.exit(bad ? 1 : 0);
