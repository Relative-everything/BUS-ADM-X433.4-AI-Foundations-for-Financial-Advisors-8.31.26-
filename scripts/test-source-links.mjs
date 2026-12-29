#!/usr/bin/env node
/**
 * test-source-links.mjs: every confidence tag opens the source it names (source-links.js), in Chromium.
 *
 *   NODE_PATH=$(npm root -g) node scripts/test-source-links.mjs [session-N ...]     all six lessons, 1366 and 390 px
 *
 * In each lesson, first as it loads and again with every key shown and every fold open (tags drawn late):
 *   every tag that names a source is a link, and clicking it opens the side panel, lights that source alone and brings it
 *   into view; a tag with no source is a sample in the legend at the foot or in the panel, and nothing else.
 * Then by hand, on tags a reader can see: a mouse click or a tap, Enter from the keyboard, the way back to the tag (which
 * closes the panel on a phone and leaves it open on a desktop), and a tag inside a button, which must not press the button.
 */
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const ALL = ['session-0.1', 'session-1', 'session-2', 'session-3', 'session-4', 'session-5'];
const args = process.argv.slice(2), LESSONS = args.length ? args : ALL;
if (LESSONS.some(l => !ALL.includes(l))) { console.error('FAIL  no such lesson: ' + LESSONS.join(' ')); process.exit(1); }
let n = 0, bad = 0; const seen = [];
const ok = (c, m, got) => { n++; if (!c) { bad++; console.log('FAIL  ' + m + (got === undefined ? '' : '   got: ' + JSON.stringify(got))); } };
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

/* runs in the page: click every tag and read what opened */
const sweep = () => {
  const inList = t => !!t.closest('li[id^="src-"]'), tags = [...document.querySelectorAll('.conf')].filter(t => !inList(t));
  const out = { tags: tags.length, wrong: [], bare: [] };
  for (const t of tags) {
    const key = t.getAttribute('data-src');
    if (!key) { if (!/Confidence labels/.test(t.parentElement.textContent) || !t.closest('footer,#caseModal')) out.bare.push(t.parentElement.textContent.trim().slice(0, 80)); continue; }
    if (!t.hasAttribute('data-go')) { out.wrong.push(key + ': not a link'); continue; }
    if (!t.closest('button,a,summary,label') && (t.getAttribute('role') !== 'link' || t.tabIndex !== 0 || !/Source: \S/.test(t.getAttribute('aria-label') || ''))) out.wrong.push(key + ': no keyboard way in, or no name');
    t.click();
    const lit = [...document.querySelectorAll('li.src-on')], r = lit[0] && lit[0].getBoundingClientRect();
    if (lit.length !== 1 || lit[0].id !== key) out.wrong.push(key + ': opened ' + lit.map(l => l.id));
    else if (!r.height || r.bottom < 0 || r.top > innerHeight) out.wrong.push(key + ': its source is out of view');
    else if (lit[0].querySelectorAll('.src-back').length !== 1) out.wrong.push(key + ': no single way back');
  }
  return out;
};

const one = async (lesson, phone) => {
  const at = lesson + (phone ? ' 390 ' : ' 1366 ');
  const ctx = await b.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1366, height: 768 }, hasTouch: phone, reducedMotion: 'reduce' });
  const p = await ctx.newPage(); p.on('pageerror', e => ok(false, at + 'page error', e.message));
  await p.route(/^https?:/, r => r.abort());
  const load = async () => { await p.goto('file://' + join(REPO, lesson, 'index.html')); await p.waitForTimeout(500); };
  await load();
  /* by hand first, on a fresh page */
  const lit = () => p.evaluate(() => { const l = document.querySelector('li.src-on'), r = l && l.getBoundingClientRect(); return l ? { id: l.id, open: document.getElementById('caseModal').classList.contains('open'), on: document.elementFromPoint(r.left + r.width / 2, Math.max(r.top + 4, 60)) && l.contains(document.elementFromPoint(r.left + r.width / 2, Math.max(r.top + 4, 60))) } : null; });
  await p.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
  const t = p.locator('.conf[data-go][role=link]:visible').first(), key = await t.getAttribute('data-src');
  await t.scrollIntoViewIfNeeded(); if (phone) await t.tap(); else await t.click();
  let g = await lit(); ok(g && g.id === key && g.open && g.on, at + 'a ' + (phone ? 'tap' : 'click') + ' opens the source, uncovered', [key, g]);
  const back = async how => { await p.locator('.src-back').click();
    const s = await p.evaluate(() => { const a = document.activeElement, r = a.getBoundingClientRect(); return { key: a.getAttribute('data-src'), inView: r.bottom > 0 && r.top < innerHeight, open: document.getElementById('caseModal').classList.contains('open'), lit: document.querySelectorAll('.src-on,.src-back').length }; });
    ok(s.key === key && s.inView && s.open === !phone && !s.lit, at + 'the way back, after ' + how, s); };
  await back('a press');
  await t.focus(); await p.keyboard.press('Enter'); g = await lit(); ok(g && g.id === key && g.open, at + 'Enter opens the source', [key, g]);
  await back('Enter');
  const inBtn = await p.evaluate(() => { const c = document.querySelector('button .conf[data-go]'); if (!c) return null; const f = c.closest('button'), was = f.outerHTML; c.click(); return f.outerHTML === was && document.querySelector('li.src-on').id === c.getAttribute('data-src'); });
  if (inBtn !== null) ok(inBtn, at + 'a tag inside a button opens its source and does not press the button');
  /* every tag, as the page loads and with everything shown */
  await load(); const a = await p.evaluate(sweep);
  await load(); await p.keyboard.press('Shift+U'); await p.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; })); await p.waitForTimeout(400);
  const c = await p.evaluate(sweep);
  for (const [r, when] of [[a, 'as it loads'], [c, 'with everything shown']]) { ok(r.tags > 0 && !r.wrong.length, at + when + ': a tag does not open its source', r.wrong.slice(0, 8)); ok(!r.bare.length, at + when + ': a tag names no source', r.bare); }
  seen.push(at + a.tags + ' tags as it loads, ' + c.tags + ' with everything shown');
  await ctx.close();
};
/* three pages at a time */
const jobs = LESSONS.flatMap(l => [[l, false], [l, true]]);
await Promise.all([0, 1, 2].map(async () => { for (let j; (j = jobs.shift());) await one(...j); }));
await b.close();
console.log(seen.sort().join('\n'));
console.log(bad ? `\nFAIL  ${bad} of ${n} source-link checks` : `\nPASS  ${n} of ${n} source-link checks`);
process.exit(bad ? 1 : 0);
