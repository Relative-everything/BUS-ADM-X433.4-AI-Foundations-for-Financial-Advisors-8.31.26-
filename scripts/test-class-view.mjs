#!/usr/bin/env node
/**
 * test-class-view.mjs: no words on a rebuilt lesson are the color of what they stand on, in class view or out of it.
 *
 * Class view turns every task panel dark. A light box inside a dark panel needs its own ink, or its words vanish; on
 * 2027-01-02 that had hidden the four rules of Session 2's first task. Every run of text in the lesson, with the whole
 * appendix on and every fold open, before any answer and with every key shown, must stand at 1.7 to 1 or more. This is
 * a floor for "can it be seen at all", not a reading standard: dimmed text and disabled choices sit above it.
 *
 *   NODE_PATH=$(npm root -g) node scripts/test-class-view.mjs [session-1|session-2]
 */
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..'), ALL = ['session-1', 'session-2'], one = process.argv[2];
if (one && !ALL.includes(one)) { console.log(`FAIL  test-class-view does not know "${one}". Use one of: ${ALL.join(', ')}.`); process.exit(1); }
let n = 0, bad = 0;
const look = () => {
  const rgb = (c) => { const m = c.match(/[\d.]+/g).map(Number), k = /^color\(srgb/.test(c) ? 255 : 1; return [m[0] * k, m[1] * k, m[2] * k, m[3] ?? 1]; };
  const lum = (c) => { const f = c.map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  const over = (c, b) => b.map((v, i) => v * (1 - c[3]) + c[i] * c[3]); let seen = 0; const out = [];
  for (const e of document.querySelectorAll('section.slide *')) {
    if (e.closest('.fr, svg, canvas, .vd-i')) continue;
    const t = [...e.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent.trim()).filter(Boolean).join(' '); if (!t || !e.getClientRects().length || getComputedStyle(e).visibility === 'hidden') continue;
    const bg = []; let pic = false; for (let x = e; x; x = x.parentElement) { const q = getComputedStyle(x), c = rgb(q.backgroundColor); if (q.backgroundImage !== 'none') { pic = true; break; } if (c[3]) bg.push(c); if (c[3] === 1) break; }
    if (pic) continue; seen++; const B = bg.reverse().reduce((b, c) => over(c, b), [255, 255, 255]), a = lum(over(rgb(getComputedStyle(e).color), B)), b = lum(B), r = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    if (r < 1.7) out.push(`${e.closest('section').id} "${t.slice(0, 50)}" ${r.toFixed(1)} to 1`);
  }
  return { seen, out };
};
const b = await chromium.launch();
await Promise.all((one ? [one] : ALL).flatMap((lesson) => [true, false].map(async (cv) => {
  const p = await b.newPage({ viewport: { width: 1366, height: 800 }, reducedMotion: 'reduce' }); await p.route(/^https?:/, (r) => r.abort());
  await p.goto('file://' + join(REPO, lesson, 'index.html')); await p.waitForTimeout(600); await p.locator('#tierbar button').nth(2).click(); if (cv) await p.locator('.cv-b').click();
  await p.evaluate(() => document.querySelectorAll('section details').forEach((d) => { d.open = true; })); await p.waitForTimeout(400);
  for (const when of ['before any answer', 'every key shown']) { const { seen, out } = await p.evaluate(look); n += seen; bad += out.length; if (seen < 200) { bad++; console.log(`FAIL  ${lesson}: only ${seen} runs of text found`); }
    for (const o of out) console.log(`FAIL  ${lesson}${cv ? ' class view' : ''}, ${when}: ${o}`); await p.keyboard.press('Shift+U'); await p.waitForTimeout(600); }
  await p.close();
})));
await b.close(); console.log(`${bad ? 'FAIL' : 'PASS'}  ${n - bad} of ${n} runs of text can be seen`); process.exit(bad ? 1 : 0);
