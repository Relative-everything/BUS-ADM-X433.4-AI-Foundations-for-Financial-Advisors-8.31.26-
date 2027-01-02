#!/usr/bin/env node
/**
 * test-marks.mjs: right, wrong and why, on the answer itself (LESSON-DESIGN.md section 5; MAINTAINING, "The lesson kit").
 *
 * Session 1. Every activity that can be answered wrongly is answered wrongly in more than one way, then rightly, then
 * its key is shown; every scene that can be wrong is put in a wrong state and a right one. Each time:
 *   timing    nothing is marked on arrival, nor while the learner is still choosing, nor after a reset;
 *   verdict   a wrong answer shows a wrong mark and the right one; a right answer and a shown key show no wrong mark;
 *   mark      a border, a sign, and a named "i" of at least 40 px whose reason is 3 to 40 words;
 *   reason    opens on the spot by mouse and by keyboard, stays inside the window, one at a time; Escape hands the focus back.
 * The hotel's twenty verdicts are held here as the instructor accepted them on 2026-12-28.
 * Runs at 1366 px; `phone` as the argument runs it at 390 px.
 * `session-N` as an argument names the lesson; session-1 and session-2 have answers here, and any other fails loudly.
 */
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
/* A lesson may be named (`session-1` or `session-2`, with or without `phone`). A lesson with no answers here fails: a
   pass must never mean "not opened". Session 2's answers are in marks-session-2.mjs. */
import { inPage2 } from './marks-session-2.mjs';
const ARGS = process.argv.slice(2), LESSON = ARGS.find((a) => /^session-/.test(a)) || 'session-1', TWO = LESSON === 'session-2';
if (!/^session-[12]$/.test(LESSON)) { console.log(`FAIL  test-marks holds the right and wrong answers for session-1 and session-2 only. ${LESSON} has none here: add its activities and scenes before trusting a pass.`); process.exit(1); }
const URL = 'file://' + join(dirname(fileURLToPath(import.meta.url)), '..', LESSON, 'index.html'), PHONE = ARGS.includes('phone');
const ODD = ARGS.find((a) => a !== 'phone' && !/^session-/.test(a));
if (ODD) { console.log(`FAIL  test-marks does not know "${ODD}". Use a lesson (session-1, session-2) or phone.`); process.exit(1); }
let n = 0, bad = 0; const SEEN = new Set();
const say = (ok, m) => { n++; if (!ok) { bad++; console.log('FAIL  ' + m); } };

const inPage = () => {
  const $$ = (s) => [...document.querySelectorAll(s)], w = (ms) => new Promise((r) => setTimeout(r, ms));
  const set = (s, v) => { const e = $$(s)[0]; e.value = v; ['input', 'change'].forEach((t) => e.dispatchEvent(new Event(t, { bubbles: true }))); };
  const tap = (h, i) => { const l = $$(h + ' button:not(.vd-i)'); l[i % l.length].click(); }, go = (s) => $$(s)[0].click();
  /* pick(v): v is 0, 1, 2 ... for an answer that is wrong somewhere, or 'right'. Values for 'right' come from the page's own words. */
  const row = (keys, h) => (v) => keys.forEach((k, i) => tap(h(i), v === 'right' ? k : v + i));
  window.T = {
    't-s1': { n: 4, pick: () => {}, lock: (v) => [0, 3, 2, 1].forEach((k, i) => $$('#brQuiz .qitem')[i].querySelectorAll('.qbtns button')[v === 'right' ? k : (v + i) % 4].click()) },
    't-case': { n: 6, pick: (v) => { (v === 'right' ? [0, 2, 3] : [0, 1, 4 + v % 4]).forEach((i) => $$('.caserank')[i].click()); set('#caseTax', v === 'right' ? 10 : [0.5, 3, 7, 13, 14, 16][v]); }, lock: () => go('#caseCommit') },
    't-s2': { n: 5, pick: (v) => { tap('#s2p1', v === 'right' ? 1 : v === 1 ? 3 : v); tap('#s2p2', v === 'right' ? 3 : v === 3 ? 1 : v); }, lock: () => go('#s2lock') },
    't-s3': { n: 7, skip: 1, pick: (v) => tap('#wallPick', v === 'right' ? 1 : v), lock: () => go('#wallLock') },
    't-s4': { n: 4, skip: 1, pick: (v) => { tap('#formPick', v === 'right' ? 1 : v); [175e9, 12288, 3000].forEach((a, i) => set('#gs' + i, v === 'right' ? Math.log10(a) : [6, 2.2, 4.6, 3][v] + (i ? 0 : 1))); }, lock: () => { go('#formLock'); go('#guessGo'); } },
    't-s5': { n: 2, pick: row([0, 0, 1, 0, 1, 0, 1, 0], (i) => '#cw' + i), lock: () => go('#cwLock') },
    't-s6': { n: 4, off: 1, pick: (v) => tap('#embPre', v === 'right' ? 0 : v + 1), lock: () => go('#embLock') },
    't-s7': { n: 4, pick: (v) => set('#parenP', v === 'right' ? 15 : [1, 8, 30, 50][v]), lock: () => go('#parenLock') },
    't-s8': { n: 3, pick: row([0, 2, 0, 2, 0, 2, 1], (i) => '#who' + i), lock: () => go('#whoLock') },
    't-s9': { n: 3, pick: (v) => { tap('#kP1', v === 'right' ? 3 : v); tap('#kP2', v === 'right' ? 0 : v + 1); }, lock: () => { go('#kLock'); for (let i = 0; i < 3; i++) go('#kalaiBtn'); } },
    't-s10': { n: 6, miss: 1,   /* here the error can be an omission: a point left unflagged is marked as missed */
      pick: (v) => (v === 'right' ? [4, 6] : [[0, 1, 2, 3, 5, 7][v]]).forEach((i) => $$('#frontCh .fpt')[i].click()), lock: () => go('#frontLock') },
    't-s11': { n: 4, pick: (v) => set('#estP', v === 'right' ? 29.5 : [2, 50, 60, 95][v]), lock: () => go('#estLock') },
    't-s12': { n: 4, pick: () => {}, lock: (v) => [0, 1, 1, 2, 0, 1].forEach((k, i) => $$('#tierQuiz .qitem')[i].querySelectorAll('.qbtns button')[v === 'right' ? k : (v + i) % 4].click()) },
    't-s13': { n: 2, pick: (v) => $$('#csDeck .cscard').forEach((c, i) => { const hide = v === 'right' ? [1, 3, 4, 6].includes(i) : (i + v) % 2 === 0; c.click(); if (!hide) c.click(); }), lock: () => go('#csCheck') },
    't-s14': { n: 5, pick: () => {}, each: 6, lock: (v, i) => { $$('#diagBtns button')[i].click(); $$('#diagMechBtns button')[v === 'right' ? [1, 0, 1, 2, 3, 4][i] : (v + ([1, 0, 1, 2, 3, 4][i] === v)) % 5].click(); } },
    't-s14b': { n: 3, half: 1, pick: (v) => { const r = v === 'right'; tap('#acModel', r ? 1 : [0, 2, 3][v]); tap('#acEffort', r ? 0 : 1 + v % 2); tap('#acProject', r ? 0 : 1 + v % 2); tap('#acSkill', r ? 3 : v); (r ? [0, 1, 2] : [0, 2, 6]).forEach((i) => $$('[data-ci] input')[i].click()); }, lock: () => go('#acLock') },
  };
  const press = (s, i, k = 1) => { for (let j = 0; j < k; j++) $$(s)[i].click(); };
  const doc = (i) => press('.dk-k', i), fork = async (i) => { for (let r = 0; r < 6; r++) { $$('#s2dist .drow')[r ? 0 : i].click(); await w(60); } };
  /* arrive: a state that is not yet an answer, where nothing may be marked. bad and good: [what to do, the kinds of mark it must show] */
  window.S = {
    river: { arrive: () => set('#tpT', 4), bad: [[() => set('#tpT', 0.25), 'no']], good: [[() => { set('#tpT', 0.25); go('#rvDoc'); }, 'ok']] },
    hotel: { arrive: () => press('.ht-i', 0, 1), bad: [], good: [] },
    car: { arrive: () => [0, 1, 4].forEach((i) => press('.cr-b', i)), bad: [[() => { press('#crTag', 0, 2); }, 'ok no no no no']],   /* loaded: one right, two wrong; on the curb: two missed */
      good: [[() => { [1, 4].forEach((i) => press('.cr-b', i)); [2, 3].forEach((i) => press('.cr-b', i)); press('#crTag', 0, 2); }, 'ok ok ok']] },
    canoe: { arrive: () => $$('#s2dist .drow')[1].click(), bad: [0, 2, 3, 4].map((i) => [() => fork(i), 'no']), good: [[() => fork(1), 'ok']] },
    desk: { arrive: () => doc(1), bad: [[() => go('#dkAsk'), 'no'], [() => { doc(0); go('#dkAsk'); }, 'no'], [() => go('#dkAsk'), 'no', 1], [() => { doc(3); go('#dkAsk'); }, 'half', 1], [() => { go('#dkAsk'); doc(3); }, '']], good: [[() => { doc(3); go('#dkAsk'); }, 'ok'], [() => { doc(5); go('#dkAsk'); }, 'ok', 1]] },
    shelf: { arrive: () => {}, bad: [0, 1, 2, 3, 4, 6].map((i) => [() => press('.sf-b', i), 'no']), good: [[async () => { for (const i of [5, 2, 0, 4, 3, 1, 6]) { press('.sf-b', i); await w(30); } }, 'ok ok ok ok ok ok ok']] },
  };
};
const shared = () => {
  window.marks = (root) => [...root.querySelectorAll('.vd-i')].map((i) => { const a = i.previousElementSibling, c = i.closest('.vd-c') || a, d = document.createElement('div'); d.innerHTML = i.dataset.why; const cs = getComputedStyle(c), s = c.querySelector('.vd-s'), r = i.getBoundingClientRect();
    return { k: i.className.match(/vd-(ok|no|half)/)[1], same: c.classList.contains(i.className.match(/vd-(ok|no|half)/)[0]), why: d.textContent, name: i.getAttribute('aria-label'), sign: s ? getComputedStyle(s, '::before').content : '', edge: Math.max(parseFloat(cs.outlineStyle === 'none' ? 0 : cs.outlineWidth), parseFloat(cs.borderTopWidth)), seen: !!i.getClientRects().length, size: Math.min(r.width, r.height) }; });
  window.stray = (root) => root.querySelectorAll('.vd-i,.vd-on,.vd-w,.vd-c,.vd-m,.vd-ok,.vd-no,.vd-half,.vd-s').length;
};
const HOTEL = ['no ok half half no', 'no no no ok no', 'no half ok half no', 'no no no no ok'].map((r) => r.split(' '));
const SIGN = { ok: '✓', no: '✗', half: '≈' };
function check(at, m) {
  for (const x of m) { const w = x.why.trim().split(/\s+/).length, t = at + `"${x.name}" `;
    say(w >= 3 && w <= 40 && !/undefined|NaN|null|\[object/.test(x.why), t + `has a reason of ${w} words: ${x.why.slice(0, 60)}`);
    say(x.same && x.edge >= 3 && x.sign.includes(SIGN[x.k]) && /\. Why\?$/.test(x.name) && !/undefined|<|&lt;/.test(x.name), t + `is missing its border, sign or name (${x.edge}px, ${x.sign})`);
    if (x.seen) say(x.size >= 40, t + `is ${x.size}px`); } }

const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
async function open() { const p = await b.newPage({ viewport: PHONE ? { width: 390, height: 844 } : { width: 1366, height: 800 }, reducedMotion: 'reduce' }); p.errs = []; p.setDefaultTimeout(20000); p.on('pageerror', (e) => p.errs.push(e.message));
  await p.route(/^https?:/, (r) => r.abort()); await p.goto(URL); await p.waitForTimeout(300); await p.evaluate(shared); await p.evaluate(TWO ? inPage2 : inPage); if (TWO) await p.evaluate(() => document.querySelectorAll('section details:not(.try)').forEach((d) => { d.open = true; })); await p.evaluate(() => document.querySelector('#tierbar [data-level="2"]').click()); return p; }
/* the note itself: mouse, keyboard, Escape, a click away */
async function note(p, root, at) {
  const i = p.locator(root + ' .vd-i:visible').first(); if (!await i.count()) { say(false, at + 'no "i" can be seen'); return; }
  await i.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(80);
  const read = () => p.evaluate(() => { const o = document.querySelector('.vd-pop'), r = o.getBoundingClientRect(); return { t: o.textContent, open: document.querySelectorAll('.vd-i[aria-expanded=true]').length, in: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight + 1 }; });
  const why = await i.evaluate((e) => { const d = document.createElement('div'); d.innerHTML = e.dataset.why; return d.textContent; });
  await i.click(); let o = await read(); say(o.t.includes(why) && o.open === 1 && o.in, at + 'a click does not open the reason inside the window: ' + JSON.stringify(o).slice(0, 120));
  await i.click(); o = await read(); say(!o.t && !o.open, at + 'a second click does not close it');
  await i.focus(); await p.keyboard.press('Enter'); o = await read(); say(o.t.includes(why), at + 'Enter does not open the reason');
  await p.keyboard.press('Escape'); o = await read(); say(!o.t && await i.evaluate((e) => document.activeElement === e), at + 'Escape does not close it and hand the focus back');
  await i.click(); await p.evaluate(() => document.querySelector('h1').click()); say(!(await read()).t, at + 'a click away does not close it');
}
const jobs = await (async () => { const p = await open(), j = await p.evaluate(() => [...Object.entries(T).flatMap(([k, t]) => [['task', k, 0], ['task', k, 1]]), ...Object.keys(S).map((k) => ['scene', k, 0])]);
  const have = await p.evaluate(() => [...document.querySelectorAll('section.slide [data-task]')].map((e) => e.dataset.task).filter((t) => !T[t])); say(have.sort().join() === (TWO ? 't-s12,t-s12b,t-s12c,t-s12d' : 't-s14c,t-s15'), 'activities with no check here: ' + have.join()); await p.close(); return j; })();
await Promise.all([0, 1, 2, 3].map(async () => { for (let job; (job = jobs.shift());) { const [kind, id, half] = job, p = await open(), at = `${kind} ${id}: `;
  try {
    if (kind === 'task') {
      /* Session 2 holds several activities in one section, so there each is read on its own */
      const R = TWO ? `[data-task="${id}"]` : `section.slide:has([data-task="${id}"])`, q = (fn, a) => p.evaluate(([id, src, a]) => { const e = document.querySelector(`[data-task="${id}"]`), root = window.NONE ? e : e.closest('section.slide'); return (0, eval)('(' + src + ')')(root, T[id], a); }, [id, fn.toString(), a]);
      const reset = async (w) => { await p.locator(`.rs[data-reset="${id}"]`).last().click(); await p.waitForTimeout(60); say(await q((r) => stray(r)) === 0, at + w + ', reset leaves a mark'); };
      const cnt = await q((r, t) => [t.n, t.skip, t.each || 1, t.miss, t.nokey, t.bare, t.every]), runs = half ? (cnt[4] ? ['right'] : ['right', 'key']) : [...Array(cnt[0]).keys()].filter((v) => v !== cnt[1]);
      say(await q((r) => stray(r)) === 0, at + 'marked on arrival');
      for (const v of runs) {
        if (v === 'key') { await q((r, t) => t.pick(0)); /* a key shown over half-made choices marks none of them */ const s = p.locator(`${R} button:visible`).filter({ hasText: /^Show the key/ }); for (let i = await s.count(); i--;) await s.nth(i).click(); if (id === 't-s14') await p.locator('#diagBtns button').first().click(); }
        else { await q((r, t, v) => t.pick(v), v); if (id !== 't-s13') say(await q((r) => stray(r)) === 0, at + `marked before the lock (${v})`); }
        for (let i = 0; i < (v === 'key' ? 1 : cnt[2]); i++) { if (v !== 'key') await q((r, t, a) => t.lock(a[0], a[1]), [v, i]); await p.waitForTimeout(60);
          const m = await q((r) => marks(r)), k = m.map((x) => x.k); check(at + v + ': ', m); if (v === 'key' && cnt[5]) { say(!m.length, at + 'the key marks something the learner never answered'); continue; }
          if (v === 'right' || v === 'key') say(k.includes('ok') && !k.includes('no') && !k.includes('half'), at + v + ' shows ' + k.join());
          else say((k.includes('no') || k.includes('half')) && (k.includes('ok') || cnt[6] || (cnt[3] && m.some((x) => /Missed/.test(x.name)))), at + `wrong answer ${v} shows ` + k.join()); }
        if (v === runs[0]) await note(p, R, at); await reset(String(v)); }
    } else {
      const R = `.fr[data-scene="${id}"] .fr-stage`, kinds = () => p.evaluate((r) => marks(document.querySelector(r)), R), left = () => p.evaluate((r) => stray(document.querySelector(r)), R), reset = async () => { await p.locator(R + ' > .rs').click(); await p.waitForTimeout(120); say(await left() === 0, at + 'reset leaves a mark'); };
      await p.locator(R).evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(700); say(await left() === 0, at + 'marked on arrival');
      await p.evaluate((id) => S[id].arrive(), id); await p.waitForTimeout(150); say(await left() === 0, at + 'marked before the learner has finished');
      if (id === 'hotel') { await reset();
        /* night to morning with everything on the bed marks nothing; then each thing in each place */
        const day = (v) => p.locator('#htDay').evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
        await day(100); say(await left() === 0, at + 'marked with everything still on the bed'); await day(0);
        for (let q = 0; q < 5; q++) { await p.evaluate((q) => document.querySelectorAll('.ht-i').forEach((e, i) => { for (let k = 0; k < (q ? 1 : i); k++) e.click(); }), q);
          await day(100); await p.waitForTimeout(150); const pl = await p.evaluate(() => [...document.querySelectorAll('.ht-i')].map((e) => ['Tonight', 'Front', 'The note', 'Your st', 'Your po'].findIndex((n) => e.getAttribute('aria-label').split(': ')[1].startsWith(n)))), m = await kinds(); check(at, m);
          say(m.map((x) => x.k).join() === pl.map((c, i) => HOTEL[i][c]).join(), at + `at ${pl} it shows ` + m.map((x) => x.k)); pl.forEach((c, i) => SEEN.add(i + ',' + c)); if (q === 1) await note(p, R, at); await day(0); say(await left() === 0, at + 'still marked at night'); }
        await reset(); }
      else { let first = true; await reset(); for (const g of ['bad', 'good']) for (let i = 0, c = await p.evaluate(([id, g]) => S[id][g].length, [id, g]); i < c; i++) {
          await p.evaluate(async ([id, g, i]) => { const s = S[id]; if (!s[g][i][2] && id !== 'canoe') s.arrive(); await s[g][i][0](); }, [id, g, i]); await p.waitForTimeout(id === 'river' ? 500 : 250);
          const m = await kinds(), want = await p.evaluate(([id, g, i]) => S[id][g][i][1], [id, g, i]); check(at, m); say(m.map((x) => x.k).join(' ') === want, at + `${g} ${i} shows "${m.map((x) => x.k).join(' ')}", not "${want}"`);
          if (first) { await note(p, R, at); first = false; } await reset(); } }
    }
    say(p.errs.length === 0, at + 'page error: ' + p.errs[0]);
  } catch (e) { say(false, at + String(e).split('\n')[0]); }
  await p.close(); } }));
if (TWO) { const p = await open(), m = await p.evaluate(async () => { const out = []; for (const id of NONE) { const e = document.querySelector(`[data-task="${id}"]`); [...e.querySelectorAll('button')].filter((b) => /^Show the key/.test(b.textContent)).forEach((b) => b.click()); await new Promise((r) => setTimeout(r, 60)); if (stray(e)) out.push(id); } return out; });
  say(!m.length, 'an opinion is marked: ' + m);
  /* the report after the assignment, and the two boxes: each is answered inside an activity of another kind */
  await p.evaluate(() => { T['t-sDelb'].pick('right'); T['t-sDelb'].lock(); [0, 2, 3].forEach((i) => document.querySelector(`#rpList [data-r="${i}"]`).click()); document.querySelector('#rpLock').click(); document.querySelector('#bxPick [data-k]:not([data-k="a"])').click(); [0, 2, 3].forEach((i) => document.querySelector(`#tplList [data-t="${i}"]`).click()); document.querySelector('#tplLock').click(); }); await p.waitForTimeout(80);
  const rp = await p.evaluate(() => marks(document.querySelector('#rpList'))), bx = await p.evaluate(() => marks(document.querySelector('#bxPick'))); check('the report: ', rp); check('the two boxes: ', bx);
  const tp = await p.evaluate(() => marks(document.querySelector('#tplList'))); check('the old template: ', tp);
  say(rp.map((x) => x.k).join() === 'no,ok,ok,no' && /Missed/.test(rp[3].name), 'the report shows ' + rp.map((x) => x.k)); say(bx.map((x) => x.k).sort().join() === 'no,ok', 'the two boxes show ' + bx.map((x) => x.k)); await p.close(); }
/* where the browser cannot draw, the hotel still marks its four */
if (!TWO) { const p = await b.newPage(); await p.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return /webgl/.test(k) ? null : g.call(this, k, ...a); }; });
  await p.route(/^https?:/, (r) => r.abort()); await p.goto(URL); await p.waitForTimeout(300); await p.evaluate(shared); await p.evaluate(inPage); await p.locator('#fr-hotel').scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
  const m = await p.evaluate(() => { S.hotel.arrive(); const e = document.querySelector('#htDay'); e.value = 100; e.dispatchEvent(new Event('input', { bubbles: true })); return [document.querySelector('#fr-hotel').classList.contains('no3d'), marks(document.querySelector('#fr-hotel')).map((x) => x.k + (x.seen ? '' : ' unseen')).join()]; });
  say(m[0] && m[1] === 'ok,no,no,no', 'the hotel without 3D shows ' + m); await p.close(); }
await b.close();
if (!TWO) say(SEEN.size === 20, `the hotel pass reached ${SEEN.size} of 20 placements`);
console.log(`${bad ? 'FAIL' : 'PASS'}  ${n - bad} of ${n} right-and-wrong checks on ${LESSON} at ${PHONE ? 390 : 1366} px`);
process.exit(bad ? 1 : 0);
