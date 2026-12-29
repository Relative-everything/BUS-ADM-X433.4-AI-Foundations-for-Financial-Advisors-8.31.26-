#!/usr/bin/env node
/**
 * test-frame-scroll.mjs: scrolling a scene never slides its lift handle over its controls, in Chromium.
 *
 *   NODE_PATH=$(npm root -g) node scripts/test-frame-scroll.mjs
 *
 * A scene's stage used to be sticky at all times, so a closed frame's stage slid down behind the lift's handle as the
 * page scrolled and the handle covered the slider (the instructor's screenshots, 2026-12-29). For every frame with
 * controls and a lift, at four window sizes and five scroll positions, the controls end above the handle.
 */
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
let n = 0, bad = 0, frames = 0;
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
for (const s of ['0.1', '1', '2', '3', '4', '5']) {
  const file = join(REPO, 'session-' + s, 'index.html'); if (!existsSync(file)) continue;
  for (const [w, h] of [[1366, 800], [1366, 460], [900, 460], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.route(/^https?:/, r => r.abort()); await p.goto('file://' + file); await p.waitForTimeout(700);
    const ids = await p.evaluate(() => [...document.querySelectorAll('.fr[id]')].filter(f => f.offsetParent && f.querySelector('.lift') && [...f.querySelectorAll('.fr-ctl')].some(c => c.getClientRects().length && getComputedStyle(c).visibility !== 'hidden')).map(f => f.id));
    if (w === 1366 && h === 800) frames += ids.length;
    for (const id of ids) for (const dy of [0, 60, 150, 300, 450]) {
      await p.evaluate(([id, dy]) => { const f = document.getElementById(id); scrollTo({ top: f.getBoundingClientRect().top + scrollY - 80 + dy, behavior: 'instant' }); }, [id, dy]);
      await p.waitForTimeout(60);
      const r = await p.evaluate(id => { const f = document.getElementById(id), c = f.querySelector('.fr-ctl').getBoundingClientRect(), l = f.querySelector('.lift').getBoundingClientRect(); return [Math.round(c.bottom), Math.round(l.top)]; }, id);
      n++; if (r[0] > r[1]) { bad++; console.log(`FAIL  session-${s} #${id} at ${w}x${h}, scrolled ${dy}: the controls end at ${r[0]}, the handle starts at ${r[1]}`); }
    }
    await p.close();
  }
}
await b.close();
if (!frames) { console.log('FAIL  no frame with controls and a lift was found'); process.exit(1); }
console.log(`${n - bad} of ${n} checks pass on ${frames} frame(s)`); console.log(bad ? `FAIL  ${bad} problem(s)` : 'PASS  no lift handle covers a scene\'s controls'); process.exit(bad ? 1 : 0);
