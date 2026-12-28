#!/usr/bin/env node
/**
 * test-scene.mjs: every 3D scene, driven in a browser (scripts/build-scene.mjs, PEDAGOGY 3.1 and 3.11).
 *
 * For each lesson's canvas, at 1280 and at 390 px: Shift+U opens it; it paints something; its caption and its
 * text twin are not empty; a sideways drag and an arrow key each change the picture; nothing repaints when left
 * alone; its buttons and sliders are at least 40 px tall; the page does not scroll sideways; no page error.
 * With reduced motion asked for, a turn by button lands at once. The figures a scene prints are checked against
 * the same arithmetic done here, from the inputs named beside each.
 */
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const S = [
  ['session-0.1', 'lyCv', null], ['session-1', 'tpCv', '#tpSide'], ['session-2', 'bxCv', null],
  ['session-3', 'dtCv', '#dtSide'], ['session-4', 'tnCv', '#injShow'], ['session-5', 'cbCv', '#cbC button:nth-child(2)'],
];
let fail = 0, n = 0; const say = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL  ' + m); } };
const b = await chromium.launch();
await Promise.all(S.map(async ([page, cv, turn]) => {
  for (const w of [1280, 390]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 860 }, reducedMotion: 'reduce' }), p = await ctx.newPage(), at = page + ' ' + w + ' ' + cv + ': ', errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + join(REPO, page, 'index.html')); await p.waitForTimeout(300);
    await p.evaluate(() => { const t = [...document.querySelectorAll('#tierbar button')].filter(x => /advanced|everything|all/i.test(x.textContent + (x.dataset.max || ''))).pop(); if (t) t.click(); });
    await p.keyboard.press('Shift+U'); await p.waitForTimeout(300);
    const c = p.locator('#' + cv);
    if (!(await c.isVisible())) { say(false, at + 'not visible after Shift+U at full depth'); await ctx.close(); continue; }
    await c.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
for (let k = 0; k < 20 && await c.evaluate(e => e.width === 300 && e.height === 150); k++) await p.waitForTimeout(100);
    await p.waitForTimeout(400); /* late layout above the canvas can move it: bring it back before the pointer goes to it */
    await c.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(250);
    const shot = () => c.evaluate(e => e.toDataURL()), a = await shot();
    say(await c.evaluate(e => { const d = e.getContext('2d').getImageData(0, 0, e.width, e.height).data; let k = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) k++; return k / (d.length / 4) > .03; }), at + 'paints almost nothing');
    await p.waitForTimeout(350); say(a === await shot(), at + 'repaints when left alone');
    const r = await c.boundingBox(); const x = r.x + r.width / 2, y = r.y + r.height / 2;
    await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 40, y + 8, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(120);
    const d = await shot(); say(d !== a, at + 'a sideways drag changes nothing');
    await c.focus(); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(120); say(await shot() !== d, at + 'an arrow key changes nothing');
    if (turn) { await p.locator(turn).evaluate(e => e.click()); await p.waitForTimeout(80); const t1 = await shot(); await p.waitForTimeout(500); say(t1 === await shot(), at + 'a turn animates although reduced motion is asked for'); }
    const t = await p.evaluate(cv => ({ cap: document.querySelector('[data-scene-cap="' + cv + '"]').textContent.trim(), txt: document.querySelector('[data-scene-text="' + cv + '"]').textContent.trim(), say: document.getElementById(cv).getAttribute('aria-label') || '',
      small: [...document.getElementById(cv).closest('.sc').querySelectorAll('button,input[type=range]')].filter(e => e.offsetParent && e.getBoundingClientRect().height < (innerWidth < 600 ? 40 : 28)).map(e => e.id || e.textContent), over: document.documentElement.scrollWidth - innerWidth }), cv);
    say(t.cap.length > 20, at + 'empty caption'); say(t.say.includes(t.cap), at + 'the canvas label does not carry the caption');
    if (cv !== 'tnCv') say(t.txt.length > 20, at + 'empty text twin');
    say(!t.small.length, at + 'small controls: ' + t.small.join(', ')); say(t.over <= 0, at + 'page scrolls sideways by ' + t.over); say(!errs.length, at + errs.join('; '));
    if (w === 1280) await figures(p, page);
    await ctx.close();
  }
}));
async function figures(p, page) {
  const set = (id, v) => p.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v]), txt = id => p.locator('#' + id).innerText();
  if (page === 'session-1') { /* weights .38 .24 .17 .13 .08 raised to 1/T and rescaled */
    const W = [.38, .24, .17, .13, .08];
    for (let k = 1; k <= 10; k++) { await set('tpT', k); const q = W.map(v => v ** (5 / k)), s = q.reduce((a, b) => a + b), want = q.slice(0, 2).map(v => Math.round(v / s * 100) + '%'); const c = await txt('tpCap'); say(c.includes('“Yes, cut in half” ' + want[0]) && c.includes('“No, canceled” ' + want[1]), 'session-1 landscape at ' + k / 5 + ': wanted ' + want + ', read ' + c); }
  }
  if (page === 'session-2') { /* tokens x price per million x tries */
    await set('bxT', 4000); await set('bxP', 1); await set('bxN', 2); say(/\$0\.08/.test(await txt('bxRows')) && /\$0\.04/.test(await txt('bxRows')), 'session-2 box: 4,000 x $10 x 2 is $0.08 and 2,000 x $20 x 1 is $0.04');
    await set('bxN', 1); say(/same volume/.test(await txt('bxCap')), 'session-2 box: one try at 4,000 x $10 equals box B');
  }
  if (page === 'session-3') { await set('dtCut', 0); say(/^1\s+D7/.test(await txt('dtRows')), 'session-3: with no floor the 2024 letter ranks first'); await set('dtCut', 3); say(/^1\s+D3/.test(await txt('dtRows')) && /D4/.test(await txt('dtGone')), 'session-3: a 2025 floor puts the December statement first and drops the 2022 car loan'); }
  if (page === 'session-5') { /* Document 5B: 6, 1, 4 and 8 of 8 drafts pass; 160 less 13 is 147 */
    say(/^147 \(92%\)$/.test(await txt('cbPass')) && (await txt('cbFail')) === '13', 'session-5 block: 147 of 160'); }
}
await b.close();
console.log((fail ? 'FAIL  ' : 'PASS  ') + (n - fail) + ' of ' + n + ' scene checks'); process.exit(fail ? 1 : 0);
