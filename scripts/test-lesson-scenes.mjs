#!/usr/bin/env node
/**
 * test-lesson-scenes.mjs: every .fr frame, played (LESSON-DESIGN.md §4 to §6; MAINTAINING, "The lesson frames").
 *
 * For each frame at 1366 x 800, at 390 px with touch, and by keyboard with reduced motion: it paints; the learner's
 * move changes the picture and the live line; the outcome is the one written here, from the lesson's key and not
 * from the scene's code; the lift opens, its words are readable, and it closes; stage controls are 40 px tall on a
 * phone; nothing scrolls sideways; no page error. Without WebGL the controls and the live line still work.
 *
 * Expected figures. River: weights .38 .24 .17 .13 .08 raised to 1/T, T a fifth of the slider; a source adds 7 to the
 * true answer's log weight. Exam: 100 students spread evenly from 0% to 100% sure answer only above w/(1+w), so
 * at cost 1 half are silent and 37.5 right, 12.5 wrong are expected; blanks are exact, the others within 4.
 */
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
import { makeT2, DRAG2 } from './lesson-scenes-session-2.mjs';
/* A lesson may be named (`session-2`, with or without a mode). Session 1's frames and figures are below and Session 2's
   in lesson-scenes-session-2.mjs; any other lesson fails here until its own are added: a pass must never mean "not opened". */
const ARGS = process.argv.slice(2), LESSON = ARGS.find((a) => /^session-/.test(a)) || 'session-1';
if (!['session-1', 'session-2'].includes(LESSON)) { console.log(`FAIL  test-lesson-scenes holds the frames and expected figures for session-1 and session-2 only. ${LESSON} has none here: add its frames to scripts/test-lesson-scenes.mjs before trusting a pass.`); process.exit(1); }
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..'), URL_ = 'file://' + join(REPO, LESSON, 'index.html');
let n = 0, bad = 0; const say = (ok, m) => { n++; if (!ok) { bad++; console.log('FAIL  ' + m); } };
const GL = ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'];
const T1 = {
  river: async (h, at) => { await h.set('#tpT', 5); const c = await h.text('#tpCap'); say(/38%/.test(c) && /24%/.test(c), at + 'at 1.0 the lift should read 38% and 24%: ' + c);
    await h.set('#tpT', .25); say(/wrong|false|agree|“No/i.test(await h.live()), at + 'cold and no source: the hundred agree on the false answer: ' + await h.live());
    await h.tap('#rvDoc'); await h.p.waitForTimeout(h.still ? 60 : 1500); await h.set('#tpT', 5); const q = [.38, .24 * Math.exp(7), .17, .13, .08], s = q.reduce((a, b) => a + b); const r = Math.round(q[1] / s * 100) + '%'; for (let k = 0; k < 40 && !(await h.text('#tpCap')).includes(r); k++) { await h.p.waitForTimeout(150); await h.set('#tpT', 5); } say((await h.text('#tpCap')).includes(r), at + 'with the source the true answer should carry ' + Math.round(q[1] / s * 100) + '%'); },
  hotel: async (h, at) => { await h.set('#htDay', 100); say(/Nothing came with you/.test(await h.live()), at + 'untouched, nothing survives the night'); await h.set('#htDay', 0);
    for (const [i, k] of [[0, 1], [1, 3], [2, 2], [3, 4]]) for (let j = 0; j < k; j++) await h.key('.ht-i', i);
    await h.set('#htDay', 100); say(/no client is/.test(await h.live()), at + 'the four best places should win: ' + await h.live());
    await h.set('#htDay', 0); await h.key('.ht-i', 3); await h.key('.ht-i', 3); await h.set('#htDay', 100); say(/has a client/.test(await h.live()), at + 'a client name at the front desk is caught'); },
  car: async (h, at) => { for (const f of [1, 3, 6]) await h.key('#caseFacts [data-f]', f); say(/^3$/.test(await h.text('#caseRanked')), at + 'three boxes loaded');
    await h.key('#caseFacts [data-f]', 0); say(/^3$/.test(await h.text('#caseRanked')), at + 'a fourth box does not fit'); const hand = /mouse|phone/.test(at), w = () => h.p.waitForTimeout(h.still ? 60 : 900);
    /* by hand, a press on a loaded box's label shuts the trunk and a press on the car itself opens it; by keyboard the sign does both */
    if (hand) await h.tap('#caseFacts [data-f]', 3); else await h.key('#crTag'); await w(); say(/No sign of the five/.test(await h.live()) && /^3$/.test(await h.text('#caseRanked')), at + 'shut, five boxes are out of sight: ' + await h.live());
    if (hand) { const r = await h.p.locator('#crTag').boundingBox(), x = r.x + r.width / 2, y = r.y + r.height + 14; say(await h.p.evaluate(([x, y]) => document.elementFromPoint(x, y).className === 'fr-cv', [x, y]), at + 'the car is covered where it is pressed'); if (/phone/.test(at)) await h.p.touchscreen.tap(x, y); else await h.p.mouse.click(x, y); } else await h.key('#crTag'); await w();
    say(/One of three sets the bill/.test(await h.live()) && await h.p.locator('#caseFacts .vd-no .vd-s[data-t="Missed"]').count() === 2, at + 'opened, one of three sets the bill and two are marked as missed: ' + await h.live());
    await h.key('#caseFacts [data-f]', 1); await h.key('#crTag'); say(/still has room/.test(await h.live()) && await h.p.locator('#caseFacts .vd-on').count() === 0, at + 'with two boxes in it stays open and unmarked');
    if (/mouse/.test(at)) { /* the drag that brings the third box in is not also a press on the trunk */ await h.p.waitForTimeout(700); const c = await h.p.locator('#caseFacts [data-f="4"]').boundingBox(), t = await h.p.locator('#crTag').boundingBox();
      await h.p.mouse.move(c.x + 60, c.y + 20); await h.p.mouse.down(); await h.p.mouse.move(t.x + 40, t.y - 60, { steps: 8 }); await h.p.mouse.up(); await w(); say(/^3$/.test(await h.text('#caseRanked')) && /Three in/.test(await h.live()), at + 'dragging the third box in leaves the trunk open: ' + await h.live());
      await h.key('#crTag'); await w(); await h.key('#crTag'); await w(); await h.key('#caseFacts [data-f]', 0); say(/trunk is full/.test(await h.live()), at + 'a box that does not fit is answered: ' + await h.live()); } },
  canoe: async (h, at) => { await h.tap('#s2p1 button', 1); await h.tap('#s2p2 button', 3); await h.tap('#s2lock'); say(/38%/.test(await h.text('#s2fb')), at + 'the key gives her children 38%');
    for (let k = 0; k < 6; k++) { await h.key('#cnDrift'); await h.p.waitForTimeout(h.still ? 60 : 1500); } say(/^6$/.test(await h.text('#s2count')), at + 'six forks taken'); say(await h.p.locator('#s2paths').isVisible(), at + 'the three paths open'); },
  exam: async (h, at) => { const board = async () => (await h.p.locator('#exW').getAttribute('aria-valuetext')).match(/(\d+) right, (\d+) wrong, (\d+) blank/).slice(1).map(Number);
    await h.set('#exW', 0); let t = await board(); say(t[2] === 0 && Math.abs(t[1] - 50) <= 4, at + 'free guesses: nobody blank, about 50 wrong: ' + t);
    await h.set('#exW', 1); t = await board(); say(t[2] === 50 && Math.abs(t[0] - 37.5) <= 4 && Math.abs(t[1] - 12.5) <= 4 && t[0] + t[1] + t[2] === 100, at + 'cost 1: 50 blank, about 38 and 12: ' + t);
    await h.set('#exW', 4); t = await board(); say(t[1] < 10 && /changed the scoring/.test(await h.live()), at + 'cost 4 reaches the goal: ' + t); },
  postcard: async (h, at) => { await h.set('#pcTurn', 180); say(/^8$/.test(await h.text('#pcN')) && /All of it shows/.test(await h.live()), at + 'untouched, all eight lines show'); await h.set('#pcTurn', 0);
    await h.key('.cscard', 1); await h.key('.cscard', 3); await h.set('#pcTurn', 180); say(/^6$/.test(await h.text('#pcN')), at + 'two inked, six show'); await h.set('#pcTurn', 0); },
  desk: async (h, at) => { const ask = async (...i) => { for (const k of i) await h.key('.dk-k', k); await h.key('#dkAsk'); return h.text('#dkA'); };
    say(/Nora and Paul/.test(await ask()), at + 'an empty desk guesses the children'); say(/do not have/.test(await ask(5)), at + 'the standing instruction asks for the form'); say(/^“Joan, her sister\. Source/.test(await ask(3)), at + 'the form names her sister, with its source');
    say(/Joan.*The will names Nora and Paul/.test(await ask(1)), at + 'form and will show the conflict'); say(!/Source/.test(await ask(0)) && /Joan/.test(await h.text('#dkA')), at + 'a fourth paper pushes the oldest out: ' + await h.text('#dkA')); },
  curtain: async (h, at) => { await h.set('#ctLine', 3); say(/3 of 7/.test(await h.live()), at + 'three shown'); await h.set('#ctLine', 7); say(/everyone/.test(await h.live()), at + 'all shown'); },
  shelf: async (h, at) => { await h.key('.sf-b', 0); say(/Not that one/.test(await h.live()), at + 'a wrong object is sent back'); for (const i of [5, 2, 0, 4, 3, 1, 6]) await h.key('.sf-b', i); say(/already knew/.test(await h.live()) && await h.p.locator('.sf-b.done').count() === 7, at + 'seven matched'); },
};
/* one real drag each, where the scene is meant to be moved by hand: from, to, and what must change */
const T = LESSON === 'session-2' ? makeT2(say) : T1;
const DRAG = LESSON === 'session-2' ? DRAG2 : { hotel: ['.ht-i >> nth=0', -.02, .5], car: ['#caseFacts [data-f="1"]', -.35, -.1], postcard: null };
async function run(b, mode) {
  const phone = mode === 'phone', still = mode === 'keys' || mode === 'flat', ids = Object.keys(T);
  await Promise.all([ids.slice(0, 3), ids.slice(3, 6), ids.slice(6)].map(async part => {
    const c = await b.newContext(phone ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1366, height: 800 }, reducedMotion: still ? 'reduce' : 'no-preference' }), p = await c.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); await p.route(/^https?:/, r => r.abort()); await p.goto(URL_); await p.waitForTimeout(500);
    for (const id of part) {
      const f = p.locator('.fr[data-scene="' + id + '"]'), at = `${mode} ${id}: `;
      const h = { p, still, id, text: s => p.locator(s).evaluate(e => e.textContent.trim()), live: () => f.evaluate(e => e.querySelector('.fr-t').textContent + ' ' + e.querySelector('.fr-say').textContent),
        set: async (s, v) => { await p.locator(s).evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, v); await p.waitForTimeout(60); },
        tap: async (s, i = 0) => { const e = p.locator(s).nth(i); if (phone) await e.tap(); else await e.click(); await p.waitForTimeout(60); },
        key: async (s, i = 0) => { const e = p.locator(s).nth(i); await e.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(60); } };
      const pix = () => f.locator('canvas.fr-cv').evaluate(e => { const d = e.getContext('2d').getImageData(0, 0, e.width, e.height).data; let x = 0; const seen = new Set(); for (let i = 0; i < d.length; i += 4 * 211) { const v = d[i] * 65536 + d[i + 1] * 256 + d[i + 2]; x = (x * 31 + v) >>> 0; seen.add(v); } return { x, c: seen.size }; });
      await f.evaluate(e => window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 50)); await p.waitForTimeout(mode === 'flat' ? 200 : 900);
      if (mode !== 'flat') say((await pix()).c > 12, at + 'the canvas is close to blank'); else if (await f.getAttribute('data-engine')) say(await f.locator('.fr-flat').isVisible(), at + 'no plain line where WebGL is missing');
      if (mode === 'mouse' && DRAG[id]) { const [s, dx, dy] = DRAG[id], a = await p.locator(s).boundingBox(), fr = await f.locator('.fr-stage').boundingBox(), l = await h.live() + await p.locator(s).getAttribute('aria-label') + await p.locator(s).getAttribute('aria-pressed');
        await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(a.x + a.width / 2 + dx * fr.width, a.y + a.height / 2 + dy * fr.height, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(700);
        say(l !== await h.live() + await p.locator(s).getAttribute('aria-label') + await p.locator(s).getAttribute('aria-pressed'), at + 'dragging it changes nothing');
        if (LESSON !== 'session-1') await f.locator('.rs').first().click(); else if (id === 'car') await h.key('#caseFacts [data-f]', 1); else for (let k = 0; k < 5 && !/Tonight/.test(await p.locator(s).getAttribute('aria-label')); k++) await h.key('.ht-i', 0); await p.waitForTimeout(600); }
      const before = mode === 'flat' ? null : await pix(), w0 = await h.live();
      try { await T[id](h, at); } catch (e) { say(false, at + String(e).split('\n')[0]); }
      if (before && !['postcard', 'shelf'].includes(id)) { /* the card and the shelf's labels are page elements, checked by their words */ await p.waitForTimeout(still ? 80 : 700); say((await pix()).x !== before.x, at + 'the picture did not change'); } say(id === 'postcard' || w0 !== await h.live(), at + 'the live line did not change');
      if (phone) { const small = await f.evaluate(e => [...e.querySelectorAll('.fr-stage button,.fr-stage input,.lift-h')].filter(x => { const r = x.getBoundingClientRect(), s = getComputedStyle(x); return r.width && s.visibility !== 'hidden' && s.pointerEvents !== 'none' && r.height < 39.5; }).map(x => (x.id || x.className) + ' ' + Math.round(x.getBoundingClientRect().height))); say(!small.length, at + 'under 40 px: ' + small.join(', ')); }
      const lh = f.locator('.lift-h'); await lh.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(still ? 80 : 900);
      say(await lh.getAttribute('aria-expanded') === 'true' && await f.locator('.lift-in').isVisible(), at + 'the lift does not open'); say((await f.locator('.lift-in').innerText()).split(/\s+/).length > 20 && await f.locator('.brk, .sf-big').count() > 0, at + 'the lift is empty, or never says where the likeness stops');
      say(await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth) <= 0, at + 'the page scrolls sideways');
      await lh.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(still ? 80 : 900); say(await f.locator('.lift-in').isHidden(), at + 'the lift does not close');
    }
    say(!errs.length, mode + ' ' + part + ': ' + errs.join('; ')); await c.close();
  }));
}
const ALL = ['mouse', 'phone', 'keys', 'flat'], only = ARGS.find((a) => !/^session-/.test(a));
if (only && !ALL.includes(only)) { console.log(`FAIL  test-lesson-scenes does not know "${only}". Use a lesson (session-1, session-2) or one of: ${ALL.join(', ')}.`); process.exit(1); }
const modes = only ? [only] : ALL;
await Promise.all(modes.map(async m => { const b = await chromium.launch({ args: m === 'flat' ? ['--disable-gpu', '--disable-3d-apis'] : GL }); await run(b, m); await b.close(); }));
console.log((bad ? 'FAIL  ' : 'PASS  ') + (n - bad) + ' of ' + n + ' frame checks on ' + LESSON); process.exit(bad ? 1 : 0);
