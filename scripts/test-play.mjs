#!/usr/bin/env node
/**
 * test-play.mjs: the twelve hand-worked pictures, driven in a browser (PEDAGOGY 3.1, 3.7 and 3.11).
 *
 * Each picture is a [data-play] block with a caption in words, [data-play-cap]. For each, by mouse at 1280 px and
 * by keyboard alone at 390 px: nothing in it moves while it is left alone; the outcome is not on the page before
 * the reader commits; the outcome is in the caption or panel after, and matches the answer written here from the
 * lesson's key; controls are at least 40 px tall on a phone; the page does not scroll sideways; no page error.
 * Then with reduced motion the whole outcome lands at once, and Shift+U on a fresh page shows it unanswered.
 *
 * A picture on a page that is not in P, or in P and not on its page, fails: add a row when you add a picture.
 */
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..'), PRINT = process.argv.includes('--print');
/* page, picture, moves [selector, index] or [range selector, key, times], the outcome as the lesson's key has it:
   0.1  the key opens four of six drawers; a deleted chat leaves its memory copy, four copies in all
   1    1% to 100% sure, a guess always scores more than silence; eight facts sorted against the key
   2    tool work is steps 3 and 7, prepared steps 1 and 5, yours 2, 4 and 6; the first citation is sound
   3    17 of 100 at best and 33 at worst; filters 1, 2 and 3 leave faults 5 and 6, and four filters stop all seven
   4    record 1 has three empty slots, record 6 a source nobody can find; clauses 3 and 5 hold
   5    step 2 names the retired model; 100 minutes without AI, 119 with it */
const all = (sel, n) => [...Array(n)].map((_, i) => [sel, i]);
const P = [
  ['session-0.1', 'cn', [['.drw input', 0], ['#cnLock']], /about four of the six|Four of the six open/],
  ['session-0.1', 'mm', [...[0, 2, 4, 6, 8, 10, 12, 14].map(i => ['[data-v]', i]), ['#mmCheck']], /Four copies are left/],
  ['session-1', 'sc', [['#scP button', 2], ['#scLock']], /scores 0\.\d\d on average, silence 0\.00\. Guess/],
  ['session-1', 'cs', [...[0, 1, 2, 3, 4, 5, 6, 7].flatMap(i => [['[data-c="' + i + '"]'], ['#csTo0']]), ['#csCheck']], /4 of 8 match the key|Key shown/],
  ['session-2', 'tr', [...[0, 3, 6, 9, 12, 15, 18].map(i => ['[data-b]', i]), ['#sortKey']], /runs steps 3 and 7, waits at 1 and 5, and never touches 2, 4 or 6/],
  ['session-2', 'sv', [['[data-k]', 4]], /falls clean through|Three of the four exist/],
  ['session-3', 'wall', [['#grSl', 'ArrowRight', 3], ['#grLock']], /17 answers unsupported at best.*33 at worst/s],
  ['session-3', 'pipe', [...all('#siRules button', 3), ['#siLock']], /2 of the seven reached the file|no three filters stop all seven\. Four do: 1, 2, 3 and 4/],
  ['session-4', 'rec', [['[data-k]', 1]], /never starts: three slots empty|Not found/],
  ['session-4', 'pol', [...all('.stmt button, button.stmt', 6), ['#polStamp']], /Two hold: clauses 3 and 5\. Four come loose/],
  ['session-5', 'gear', [['[data-cs]', 2], ['[data-cw]', 1], ['#c5Commit']], /Step 2 stops/],
  ['session-5', 'race', [['#s5Guess', 'ArrowLeft', 12], ['#s5Lock']], /100 minutes without AI, 119 with it/],
];
let fail = 0, n = 0; const say = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL  ' + m); } };
const b = await chromium.launch();
async function open(page, id, w, rm) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: rm ? 'reduce' : 'no-preference' }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.setDefaultTimeout(20000);
  await p.goto('file://' + join(REPO, page, 'index.html')); await p.waitForTimeout(300);
  const host = p.locator('[data-play="' + id + '"]'), cap = () => p.locator('[data-play-cap="' + id + '"]').innerText(), html = () => host.evaluate(e => e.innerHTML);
  const seen = () => host.evaluate(e => (e.closest('.panel') || e).innerText);
  return { id, ctx, p, errs, host, cap, html, seen };
}
async function move(h, [sel, i, times], keys) {
  const t = h.p.locator('.panel, [data-play]').filter({ has: h.p.locator('[data-play-cap="' + h.id + '"]') }).locator(sel).nth(typeof i === 'number' ? i : 0);
  if (typeof i === 'string') { await t.focus(); for (let k = 0; k < times; k++) await h.p.keyboard.press(i); return; }
  if (!keys) return t.click({ force: sel.endsWith('input') });
  await t.focus(); await h.p.keyboard.press((await t.getAttribute('type')) === 'checkbox' ? 'Space' : 'Enter');
}
await Promise.all(P.map(async ([page, id, moves, want]) => {
  for (const w of [1280, 390]) {
    const at = page + ' ' + id + ' ' + w + ': ', h = await open(page, id, w, false);
    try {
      await h.host.scrollIntoViewIfNeeded(); const a = await h.html(); await h.p.waitForTimeout(500);
      say(a === await h.html() && !(await h.host.evaluate(e => e.getAnimations({ subtree: true }).some(x => x.playState === 'running'))), at + 'moves when left alone');
      for (const m of moves.slice(0, -1)) await move(h, m, w === 390);
      const c0 = await h.cap(), s0 = await h.seen(); say(PRINT || !want.test(s0), at + 'the outcome shows before the commit');
      await move(h, moves.at(-1), w === 390); await h.p.waitForTimeout(4200);
      const c1 = await h.cap(), s1 = await h.seen(); say(c1.length > 15 && c1 !== c0, at + 'the caption did not change: ' + c1); say(want.test(s1), at + 'wanted ' + want + ', read: ' + c1);
      if (PRINT && w === 1280) console.log(page, id, '\n  before:', c0, '\n  after: ', c1);
      const t = await h.host.evaluate(e => ({ small: [...e.querySelectorAll('button,input[type=range],input[type=number],summary')].filter(x => x.offsetParent && x.getBoundingClientRect().height < (innerWidth < 600 ? 39.5 : 28)).map(x => x.id || x.className || x.textContent.slice(0, 20)), over: document.documentElement.scrollWidth - innerWidth }));
      say(!t.small.length, at + 'small controls: ' + t.small.join(', ')); say(t.over <= 0, at + 'page scrolls sideways by ' + t.over); say(!h.errs.length, at + h.errs.join('; '));
    } catch (e) { say(false, at + e.message.split('\n')[0]); }
    await h.ctx.close();
  }
  const at = page + ' ' + id + ' ';
  const r = await open(page, id, 390, true);
  try { for (const m of moves) await move(r, m, true); await r.p.waitForTimeout(120); const x = await r.html(), s = await r.seen(); await r.p.waitForTimeout(900); say(want.test(s) && x === await r.html(), at + 'reduced motion: the outcome does not land at once'); } catch (e) { say(false, at + 'reduced: ' + e.message.split('\n')[0]); }
  await r.ctx.close();
  const u = await open(page, id, 390, false);
  await u.p.keyboard.press('Shift+U'); await u.p.waitForTimeout(500);
  say(want.test(await u.seen()) && !u.errs.length, at + 'Shift+U does not show the outcome: ' + (await u.cap()) + u.errs.join('; ')); if (PRINT) console.log('  ' + id + ' Shift+U:', await u.cap());
  say(!(await u.p.evaluate(() => document.documentElement.scrollWidth - innerWidth > 0)), at + 'Shift+U: page scrolls sideways');
  await u.ctx.close();
}));
for (const page of new Set(P.map(r => r[0]))) {
  const p = await b.newPage(); await p.goto('file://' + join(REPO, page, 'index.html'));
  const on = (await p.$$eval('[data-play]', e => e.map(x => x.dataset.play))).sort().join(), here = P.filter(r => r[0] === page).map(r => r[1]).sort().join();
  say(on === here, page + ': pictures on the page [' + on + '], in this test [' + here + ']'); await p.close();
}
await b.close();
console.log((fail ? 'FAIL  ' : 'PASS  ') + (n - fail) + ' of ' + n + ' picture checks'); process.exit(fail ? 1 : 0);
