#!/usr/bin/env node
/**
 * verify-scenes.mjs: no picture leaves a lesson, and no lesson fills back up with words, without the instructor
 * saying so (LESSON-DESIGN.md §8, PEDAGOGY 3.17).
 *
 *   node scripts/verify-scenes.mjs
 *
 * It opens each lesson at 1366 x 800 with folds and lifts closed and compares it with scripts/scenes-baseline.json:
 *  1. every scene listed there is still on the page, drawn, and either in view or inside a closed fold whose opener
 *     is in view (pushed down is allowed; gone, or hidden with no way in, is not). One under "after" waits for the
 *     learner's answer, so it must open on Shift+U instead;
 *  2. a scene on the page that is not in the list fails too, so a new one gets protected the day it is added;
 *  3. a .fr frame carries its six parts of the analogy contract, one lift, and a control outside the lift;
 *  4. the words in view are at or under the lesson's cap.
 * There is no flag that rewrites the baseline. It is edited by hand, on the instructor's word, with a DECISIONS entry.
 */
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..'), base = JSON.parse(readFileSync(join(REPO, 'scripts/scenes-baseline.json'), 'utf8')).lessons;
let bad = 0; const fail = m => { bad++; console.log('FAIL  ' + m); };
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
await Promise.all(Object.entries(base).map(async ([page, want]) => {
  const p = await b.newPage({ viewport: { width: 1366, height: 800 }, reducedMotion: 'reduce' });
  await p.route(/^https?:/, r => r.abort()); await p.goto('file://' + join(REPO, page, 'index.html')); await p.waitForTimeout(500);
  const r = await p.evaluate(() => {
    const six = ['familiar', 'idea', 'map', 'steer', 'breaks', 'work'];
    const seen = e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return !!e.getClientRects().length && s.visibility !== 'hidden' && s.opacity !== '0' && r.width > 40 && r.height > 20; };
    /* the way in: the nearest closed opener around it, itself in view (openers can nest). A page's own depth setting is a way in too. */
    const reach = e => { if (seen(e)) return 'in view';
      for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) {
        if (a.matches('details:not([open])')) { const s = a.querySelector('summary'); return s && (seen(s) || reach(s) !== '') ? 'behind an opener' : ''; }
        if (a.matches('.lift-c')) { const h = a.parentElement.querySelector('.lift-h'); return h && seen(h) ? 'behind an opener' : ''; }
        if (a.matches('[data-tier]') && getComputedStyle(a).display === 'none' && document.querySelector('#tierbar')) return 'behind an opener'; }
      return ''; };
    const o = {};
    document.querySelectorAll('.fr[data-scene]').forEach(e => { const t = e.querySelector('.fr-stage');
      o['frame:' + e.dataset.scene] = { at: reach(t || e), gaps: six.filter(k => !(e.dataset[k] || '').trim()), lift: e.querySelectorAll('.lift-h').length, ctl: [...e.querySelectorAll('.fr-stage button,.fr-stage input')].some(x => x.getClientRects().length) }; });
    document.querySelectorAll('canvas.scene3d').forEach(e => { o['scene:' + e.id] = { at: reach(e) }; });
    document.querySelectorAll('[data-play]').forEach(e => { o['picture:' + e.dataset.play] = { at: reach(e) }; });
    return { o, words: document.body.innerText.split(/\s+/).filter(Boolean).length };
  });
  if ((want.after || []).length) { await p.keyboard.press('Shift+U'); await p.waitForTimeout(400);
    for (const k of want.after) { const s = r.o[k], id = k.split(':')[1]; if (!s) fail(`${page}: ${k} is gone. Only the instructor removes a scene (LESSON-DESIGN §8)`); else if (!(await p.locator('#' + id).isVisible())) fail(`${page}: ${k} does not open after the answer`); } }
  for (const k of want.scenes) { const s = r.o[k]; if (!s) fail(`${page}: ${k} is gone. Only the instructor removes a scene (LESSON-DESIGN §8)`); else if (!s.at) fail(`${page}: ${k} is hidden with no opener in view`); }
  for (const [k, s] of Object.entries(r.o)) {
    if (![...want.scenes, ...(want.after || [])].includes(k)) fail(`${page}: ${k} is on the page and not in scenes-baseline.json`);
    if (s.gaps) { if (s.gaps.length) fail(`${page}: ${k} has no data-${s.gaps.join(', data-')}`); if (s.lift !== 1) fail(`${page}: ${k} has ${s.lift} lifts, one is the rule`); if (!s.ctl) fail(`${page}: ${k} has no control in view: everything to do is inside the lift`); } }
  if (r.words > want.words) fail(`${page}: ${r.words} words in view, cap ${want.words}. Cut, or move words into a lift; the cap rises only on the instructor's word`);
  console.log(`${page.padEnd(12)} ${want.scenes.length + (want.after || []).length} scenes, ${Object.values(r.o).filter(s => s.at === 'in view').length} in view; ${r.words} words of ${want.words}`);
  await p.close();
}));
await b.close(); console.log(bad ? `FAIL  ${bad} problem(s)` : 'PASS  every scene is in place'); process.exit(bad ? 1 : 0);
