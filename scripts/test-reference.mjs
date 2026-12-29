#!/usr/bin/env node
/**
 * test-reference.mjs: what makes a rebuilt lesson fit to copy (docs/design/meridian/REFERENCE.md).
 *
 *   node scripts/test-reference.mjs              Session 1
 *   node scripts/test-reference.mjs session-2    another lesson, once it is rebuilt to the reference
 *
 * 1. Labels. In every scene, at seven window widths, with the lift shut and open, no words in the stage cover other
 *    words, and none is cut off by its edge. The words are measured as drawn, line by line. A word painted on a canvas
 *    is not seen here: look at the screenshots.
 * 2. First screen. At 1366 x 768 the first scene's own control is on the screen before anything is scrolled.
 * 3. Closing lines (Session 1). Each scene that can end in more than one way says what this learner did. The lines
 *    expected here come from the lesson's keys (LESSON-DESIGN section 9), not from the scene's code.
 *
 * 4. The starter (Session 1 run only). docs/design/meridian/section-starter.html is put into a copy of Session 1 in a
 *    temporary folder and played: the scene draws and answers the hand, the lift opens, a wrong pick and the key are
 *    marked, the reset puts everything back, and the Try it out strip opens. Nothing in the repository is written.
 *
 * Run it with no other browser open (DW-377).
 */
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..'), S = process.argv[2] || 'session-1', URL_ = 'file://' + join(REPO, S, 'index.html');
const WIDTHS = [390, 720, 860, 1024, 1140, 1200, 1366];
let n = 0, bad = 0; const say = (ok, m) => { n++; if (!ok) { bad++; console.log('FAIL  ' + m); } };
const GL = ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'];
const open = async (b, w, h, o = {}) => { const c = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce', ...o }), p = await c.newPage();
  p.on('pageerror', e => say(false, w + ' px, page error: ' + e.message)); await p.route(/^https?:/, r => r.abort()); await p.goto(URL_); await p.waitForTimeout(500); return p; };
const see = async (p, id) => { await p.evaluate(i => { const e = document.querySelector(`.fr[data-scene="${i}"]`); scrollTo({ top: e.getBoundingClientRect().top + scrollY - 60, behavior: 'instant' }); }, id);
  await p.waitForFunction(i => { const e = document.querySelector(`.fr[data-scene="${i}"]`); return !e.dataset.engine || e.classList.contains('lit'); }, id); await p.waitForTimeout(250); };

/* every pair of words in the stage that share more than 3 px both ways, and every one past the stage's edge */
const clash = id => { const st = document.querySelector(`.fr[data-scene="${id}"] .fr-stage`), B = st.getBoundingClientRect(), out = [], R = [];
  const seen = e => { for (let x = e; x !== st.parentNode; x = x.parentElement) { const c = getComputedStyle(x); if (c.visibility === 'hidden' || c.display === 'none' || +c.opacity < .2) return false; } return true; };
  const walk = document.createTreeWalker(st, NodeFilter.SHOW_TEXT); let t;
  const owner = e => e.closest('button,.fr-t,.fr-say,.fr-pin,.fr-ctl label,.dk-a,.pc,.sampler') || e;
  const boxes = new Map();
  while ((t = walk.nextNode())) { if (!t.textContent.trim()) continue; const o = owner(t.parentElement); if (!seen(t.parentElement) || o.closest('[aria-hidden=true]:not(.fr-pin):not(.ct-l)')) continue;
    const g = document.createRange(); g.selectNodeContents(t); if (!boxes.has(o)) boxes.set(o, []); boxes.get(o).push(...[...g.getClientRects()].filter(r => r.width > 1)); }
  boxes.forEach((r, o) => R.push({ o, w: o.textContent.trim().replace(/\s+/g, ' ').slice(0, 22), r: o.tagName === 'BUTTON' || o.classList.contains('ht-p') ? [o.getBoundingClientRect()] : r }));
  st.querySelectorAll('.rs').forEach(o => { if (seen(o)) R.push({ o, w: 'the reset arrow', r: [o.getBoundingClientRect()] }); });
  const hit = (a, b) => a.r.some(p => b.r.some(q => Math.min(p.right, q.right) - Math.max(p.left, q.left) > 3 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 3));
  R.forEach((a, i) => { if (a.r.some(q => q.left < B.left - 2 || q.right > B.right + 2 || q.top < B.top - 2 || q.bottom > B.bottom + 2)) out.push(a.w + ' [cut off]');
    R.slice(i + 1).forEach(b => { if (!a.o.contains(b.o) && !b.o.contains(a.o) && hit(a, b)) out.push(a.w + ' x ' + b.w); }); });
  return [...new Set(out)]; };

const b = await chromium.launch({ args: GL });
const width = async w => { const p = await open(b, w, w < 500 ? 844 : Math.max(700, Math.round(w * .5625)), w < 500 ? { isMobile: true, hasTouch: true } : {}), ids = await p.$$eval('.fr', e => e.map(x => x.dataset.scene));
  say(ids.length > 0, S + ' has no scene');
  for (const id of ids) { await see(p, id); let c = await p.evaluate(clash, id); say(!c.length, `${w} px, ${id}: ${c.length} covered: ${c.slice(0, 4).join('; ')}`);
    await p.click(`.fr[data-scene="${id}"] .lift-h`); await p.waitForTimeout(250); c = await p.evaluate(clash, id); say(!c.length, `${w} px, ${id}, lift open: ${c.length} covered: ${c.slice(0, 4).join('; ')}`);
    await p.click(`.fr[data-scene="${id}"] .lift-h`); await p.waitForTimeout(100); }
  await p.context().close(); };
const first = async () => { const p = await open(b, 1366, 768); const r = await p.evaluate(() => { const e = document.querySelector('.fr .fr-ctl'), q = e.getBoundingClientRect(); return [Math.round(q.top), Math.round(q.bottom), innerHeight, scrollY]; });
  say(r[3] === 0 && r[0] > 0 && r[1] <= r[2], `1366 x 768: the first scene's control ends at ${r[1]} px on a ${r[2]} px screen`); await p.context().close(); };
const closing = async () => { const p = await open(b, 1366, 800);
  const live = id => p.$eval(`.fr[data-scene="${id}"]`, e => e.querySelector('.fr-t').textContent + ' | ' + e.querySelector('.fr-say').textContent);
  const set = async (s, v) => { await p.$eval(s, (e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, v); await p.waitForTimeout(200); };
  const tap = async (s, i = 0) => { await p.$$eval(s, (e, i) => e[i].click(), i); await p.waitForTimeout(150); };
  let t; await see(p, 'river');
  await set('#tpT', 10); await tap('#rvDoc'); t = await live('river'); say(!/turn it hot/.test(t) && /cold/.test(t), 'river, already hot when the page is added: it should not ask for heat: ' + t);
  await set('#tpT', .25); t = await live('river'); say(/Hot or cold/.test(t), 'river, tried hot and cold with the page in: it should name the finding: ' + t);
  /* the form names her sister: the true sentence is forks 2, 3, 2, 2, 2, 2 of the ranked lists; the likeliest is always the first */
  await see(p, 'canoe');
  for (const [path, want, not] of [[[0, 0, 0, 0, 0, 0], /false/, /true sentence/i], [[1, 2, 1, 1, 1, 1], /true sentence/i, /false/], [[2, 0, 0, 0, 0, 0], /nothing on the river checked/, /it is false|true sentence/i]]) {
    for (const k of path) await tap('#s2dist .drow', k); t = await live('canoe'); say(want.test(t) && !not.test(t), 'canoe, path ' + path.join('') + ': ' + t); await tap('#fr-canoe .rs'); }
  await see(p, 'shelf'); await tap('.sf-b', 5); t = await live('shelf'); say(/Desk lamp/.test(t.split('|')[1]), 'shelf: the comment names the object just chosen: ' + t);
  /* the discussion opens one step at a time, and the bill leads its result (golden reference, 2026-12-29) */
  const shown = s => p.$eval(s, e => !!e.getClientRects().length);
  await tap('#vote1 .vopt'); await tap('#toDefence'); say(await shown('#defencePanel') && !await shown('#compPanel') && !await shown('#vote2Panel'), 'discussion: the lock opens the defenses and nothing after them');
  await tap('#toComp'); say(await shown('#compPanel') && !await shown('#vote2Panel'), 'discussion: the complication opens before the second vote'); await tap('#toVote2'); say(await shown('#vote2Panel'), 'discussion: then the second vote');
  await p.context().close(); };
const starter = async () => {
  const st = readFileSync(join(REPO, 'docs/design/meridian/section-starter.html'), 'utf8'), part = (a, b) => st.slice(st.indexOf(a) + a.length, b ? st.indexOf(b) : undefined);
  const css = part('<!-- STARTER:CSS -->', '<!-- STARTER:MARKUP -->'), html = part('<!-- STARTER:MARKUP -->', '<!-- STARTER:SCRIPT -->'), js = part('<!-- STARTER:SCRIPT -->').replace(/<\/?script>/g, '');
  let t = readFileSync(join(REPO, 'session-1/index.html'), 'utf8'); const put = (mark, add) => { const i = t.indexOf(mark); say(i > 0, 'starter: Session 1 has no ' + mark); t = t.slice(0, i) + add + t.slice(i); };
  put('<!-- KIT:BEGIN', css); put('<section class="slide" id="s15"', html); put('/* ===== THE SCENES', js);
  const dir = mkdtempSync(join(tmpdir(), 'starter-')); mkdirSync(join(dir, 'session-1')); writeFileSync(join(dir, 'session-1/index.html'), t);
  const c = await b.newContext({ viewport: { width: 1366, height: 800 }, reducedMotion: 'reduce' }), p = await c.newPage(); p.on('pageerror', e => say(false, 'starter, page error: ' + e.message));
  await p.route(/^https?:/, r => r.abort()); await p.goto('file://' + join(dir, 'session-1/index.html')); await p.waitForTimeout(500);
  await see(p, 'new'); const live = () => p.$eval('#fr-new .fr-say', e => e.textContent), ink = () => p.$eval('#fr-new .fr-cv', cv => { const d = cv.getContext('2d').getImageData(cv.width * .7, cv.height * .3, 1, 1).data; return d[0] + d[1]; });
  const before = await ink(); await p.$eval('#newDial', e => { e.value = 90; e.dispatchEvent(new Event('input', { bubbles: true })); }); await p.waitForTimeout(200);
  say(/GOAL/.test(await live()) && await ink() !== before, 'starter: the slider changes the picture and the live line'); say(!(await p.evaluate(clash, 'new')).length, 'starter: nothing covered in its stage');
  await p.click('#fr-new .lift-h'); await p.waitForTimeout(150); say(await p.$eval('#lc-new', e => e.offsetHeight > 40), 'starter: the lift opens'); await p.click('#fr-new .lift-h');
  await p.click('#fr-new .rs'); say(await p.$eval('#newDial', e => e.value) === '20', 'starter: the scene resets');
  await p.click('#newLock'); say(/Nothing picked yet/.test(await p.$eval('#newMsg', e => e.textContent)), 'starter: an empty lock is declined in words');
  await p.click('#newPick button >> nth=0'); await p.click('#newLock'); const m = await p.evaluate(() => [document.querySelectorAll('#newPick .vd-on.vd-no').length, document.querySelectorAll('#newPick .vd-on.vd-ok').length, document.querySelector('[data-gate=gnew]').classList.contains('done')]);
  say(m[0] === 1 && m[1] === 1 && m[2], 'starter: a wrong pick and the key are marked, and the lock earns the tick: ' + m);
  await p.click('[data-task="t-new"] .rs'); const r = await p.evaluate(() => [document.querySelectorAll('#newPick .vd-no,#newPick .vd-ok').length, document.querySelector('[data-gate=gnew]').classList.contains('done'), document.getElementById('newLock').disabled]);
  say(r[0] === 0 && !r[1] && !r[2], 'starter: the reset clears the marks and the tick: ' + r);
  await p.click('#try-new > summary'); say(await p.$eval('#try-new', e => e.open && !!e.querySelector('.try-h .rs')), 'starter: the strip opens and has its reset');
  await c.close(); };
/* no served page may carry the starter's placeholder words */
for (const l of ['session-0.1', 'session-1', 'session-2', 'session-3', 'session-4', 'session-5']) { const h = readFileSync(join(REPO, l, 'index.html'), 'utf8'), m = h.match(/THE FAMILIAR THING|THE AI IDEA|REPLACE WITH A CAPTURED RUN|id="sNEW"|fr-new\b|THE PROMPT, IN PLAIN QUOTES|ANSWER ONE/); say(!m, l + ' still carries starter text: ' + (m && m[0])); }
const jobs = [...WIDTHS.map(w => () => width(w)), first, ...(S === 'session-1' ? [closing, starter] : [])];
await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await jobs.shift()(); }));
await b.close();
console.log(bad ? `FAIL  ${bad} of ${n}` : `PASS  ${n} of ${n}: ${S} holds the reference at ${WIDTHS.length} widths`);
process.exit(bad ? 1 : 0);
