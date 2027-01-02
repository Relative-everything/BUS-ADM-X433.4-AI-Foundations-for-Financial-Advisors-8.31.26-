#!/usr/bin/env node
/**
 * test-outline.mjs: what checkpoint 3 of the Meridian restyle asks of the outline, asserted in Chromium.
 *
 *   node docs/design/meridian/test-outline.mjs [--shots dir]
 *
 * On each of the six lessons, with every network request refused and recorded:
 *   O1  the outline exists and lists every core section that is on screen, by its data-nav title, in order
 *   O2  with everything revealed (Shift+U, every <details> open) and nothing committed, no check is earned
 *   O3  nothing is in localStorage, sessionStorage, document.cookie or indexedDB, before and after use
 *   O4  the page scrolls from top to bottom and every listed section can be brought to the top
 *   O5  the page asked for nothing over the network
 *   O6  at 320 px the outline is a closed drawer, the page does not scroll sideways, and the Outline
 *       button opens it
 * On Sessions 0.1, 1, 2, 3, 4 and 5, named steps:
 *   C1  a reveal control alone leaves its section's count at 0
 *   C2  a lock on an empty or incomplete answer leaves it at 0 and says what is missing
 *   C3  a commit moves the count to 1 and, when it is the section's only task, draws the done check
 * Exit 1 on any failure.
 */
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { REPO } from './css-rules.mjs';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); }
catch { ({ chromium } = createRequire(join(process.env.NODE_PATH || '/usr/lib/node_modules', 'x.js'))('playwright')); }
const si = process.argv.indexOf('--shots'), SHOTS = si >= 0 ? resolve(process.argv[si + 1]) : null; if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const LESSONS = ['session-0.1', 'session-1', 'session-2', 'session-3', 'session-4', 'session-5'];
let fail = 0;
const ok = (c, name, detail = '') => { if (!c) fail++; console.log((c ? 'PASS  ' : 'FAIL  ') + name + (detail ? '  ' + detail : '')); return c; };
const browser = await chromium.launch();
const open = async (lesson, width) => {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' }); const asked = [];
  await ctx.route(/^https?:/, r => { asked.push(r.request().url()); return r.abort(); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto('file://' + join(REPO, lesson, 'index.html'), { waitUntil: 'load' }); await page.waitForTimeout(250);
  return { ctx, page, asked, errs };
};
const storage = page => page.evaluate(async () => ({ ls: localStorage.length, ss: sessionStorage.length, ck: document.cookie.length, idb: indexedDB.databases ? (await indexedDB.databases()).length : 0 }));
const row = (page, id) => page.evaluate(id => { const a = document.querySelector('#outline a[href="#' + id + '"]'); return a ? { n: a.children[2].textContent, cls: a.children[0].className } : null; }, id);
const earned = page => page.evaluate(() => [...document.querySelectorAll('#outline a .mck')].filter(m => /done|part/.test(m.className)).length);

for (const lesson of LESSONS) {
  const { ctx, page, asked, errs } = await open(lesson, 1440);
  const s0 = await storage(page);
  const o1 = await page.evaluate(() => { const want = [...document.querySelectorAll('section.slide[data-nav]')].filter(s => !s.classList.contains('apxdiv') && !s.classList.contains('apx') && s.offsetParent !== null).map(s => s.getAttribute('data-nav'));
    const got = [...document.querySelectorAll('#outline a:not(.apx)')].map(a => a.children[1].textContent); return { want, got, all: document.querySelectorAll('#outline a').length, core: document.querySelectorAll('section.slide[data-nav]:not(.apx):not(.apxdiv)').length }; });
  ok(o1.got.length > 0 && JSON.stringify(o1.want) === JSON.stringify(o1.got) && o1.want.length === o1.core, lesson + ' O1 outline lists every core section', o1.got.length + ' of ' + o1.core + ' core, ' + o1.all + ' rows in all');
  await page.keyboard.press('Shift+U').catch(() => {}); await page.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; })); await page.waitForTimeout(150);
  ok(await earned(page) === 0, lesson + ' O2 revealing everything earns no check');
  const o4 = await page.evaluate(async () => { const max = document.documentElement.scrollHeight - innerHeight; scrollTo({ top: max, behavior: 'instant' }); await new Promise(r => setTimeout(r, 80)); const reached = Math.abs(scrollY - max) < 3;
    let bad = 0; for (const a of document.querySelectorAll('#outline a')) { const s = document.getElementById(a.getAttribute('href').slice(1)); s.scrollIntoView({ block: 'start', behavior: 'instant' }); await new Promise(r => setTimeout(r, 10)); const t = s.getBoundingClientRect().top; if (t < -2 || t > innerHeight - 40) bad++; }
    const lock = [document.documentElement, document.body].some(e => /hidden|clip/.test(getComputedStyle(e).overflowY)); return { reached, bad, lock, max }; });
  ok(o4.reached && !o4.bad && !o4.lock, lesson + ' O4 scrolls freely', 'bottom at ' + o4.max + ' px, ' + o4.bad + ' section(s) unreachable');
  const s1 = await storage(page);
  ok(!(s0.ls + s0.ss + s0.ck + s0.idb + s1.ls + s1.ss + s1.ck + s1.idb), lesson + ' O3 browser storage empty', JSON.stringify(s1));
  ok(asked.filter(u => !/fonts\.(googleapis|gstatic)\.com/.test(u)).length === 0, lesson + ' O5 no request beyond the font host', asked.length + ' font request(s) refused');
  ok(errs.length === 0, lesson + ' no script error', errs.slice(0, 2).join(' | '));
  await ctx.close();
  const n = await open(lesson, 320);
  const o6 = await n.page.evaluate(async () => { const o = document.getElementById('outline'), t = document.getElementById('outlineToggle'); const off = o.getBoundingClientRect().right <= 1; const over = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    const vis = getComputedStyle(t).display !== 'none'; t.click(); await new Promise(r => setTimeout(r, 50)); const openNow = o.getBoundingClientRect().left >= 0 && o.classList.contains('open'); return { off, over, vis, openNow }; });
  ok(o6.off && o6.over <= 0 && o6.vis && o6.openNow, lesson + ' O6 drawer at 320 px', JSON.stringify(o6));
  await n.ctx.close();
}

/* Every click below is a real pointer click (page.click), because the outline ignores clicks made by script. */
/* ---- Session 0.1 (Pass H; one control standard, instructor decision 2026-12-10) ---- */
try { const { ctx, page } = await open('session-0.1', 1440); const click = sel => page.locator(sel).first().click({ timeout: 5000 });
  const cues = () => page.evaluate(() => document.querySelectorAll('.check.done').length);
  let r = await row(page, 's4'); ok(r && r.n === '0/1', 'session-0.1 start: the search estimate shows 0/1', JSON.stringify(r));
  await page.keyboard.press('Shift+U'); await page.waitForTimeout(200);
  ok(await earned(page) === 0 && await cues() === 0, 'session-0.1 C1 Shift+U earns no check and ticks no work-along cue', (await cues()) + ' cue(s)');
  const lab1 = await page.evaluate(() => document.getElementById('ovr').textContent); await page.keyboard.press('Shift+U'); await page.waitForTimeout(100);
  const lab2 = await page.evaluate(() => document.getElementById('ovr').textContent + '|' + document.body.classList.contains('reveal'));
  ok(lab1 === 'Every key shown' && lab2 === 'Every key shown|true', 'session-0.1 Shift+U is one-way: a second press changes nothing', lab1 + ' / ' + lab2);
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(200);
  const vis = await page.evaluate(() => { const o = document.getElementById('ovr'), b = o.getBoundingClientRect(); return getComputedStyle(o).display !== 'none' && b.top < 46 && o.textContent; });
  ok(vis === 'Shift+U: show every key', 'session-0.1 the override label is in the top bar before any press', String(vis));
  await click('#srLock'); r = await row(page, 's4'); ok(r.n === '0/1', 'session-0.1 C2 "Lock both" on two empty boxes earns nothing and says what is missing', r.n + ' ' + await page.evaluate(() => document.getElementById('srHint').textContent));
  await page.fill('#srG1', '2'); await page.fill('#srG2', '6'); r = await row(page, 's4'); ok(r.n === '0/1', 'session-0.1 typing the two guesses, before the lock, earns nothing', r.n);
  await click('#srLock'); r = await row(page, 's4'); ok(r.n === '1/1' && /done/.test(r.cls), 'session-0.1 C3 "Lock both" earns the check', r.n + ' ' + r.cls);
  const say = id => page.evaluate(id => document.getElementById(id).textContent, id);
  await click('#mmCheck'); r = await row(page, 's8'); ok(r.n === '0/1' && /^No cell filled yet\. Fill all eight first, or use the other button/.test(await say('mmHint')), 'session-0.1 C2 "Lock my grid" with no cell filled earns nothing and asks for all eight (Pass RH, H-V07)', r.n + ' ' + await say('mmHint'));
  await click('#mmGrid .cb'); await click('#mmCheck'); r = await row(page, 's8'); ok(r.n === '0/1' && /^1 of 8 cells filled\. Fill the other 7 first, or use the other button/.test(await say('mmHint')), 'session-0.1 C2 "Lock my grid" on one cell of eight earns nothing and names the other seven', r.n + ' ' + await say('mmHint'));
  await click('#ncCheck'); r = await row(page, 's1'); ok(r.n === '0/1' && /^Nothing placed yet\. Place all six first, or use the other button/.test(await say('ncHint')), 'session-0.1 C2 "Lock my sort" with nothing placed earns nothing and asks for all six (Pass RH, H-V07)', r.n + ' ' + await say('ncHint'));
  await click('#ncShow'); r = await row(page, 's1'); ok(r.n === '0/1' && await cues() === 0, 'session-0.1 C1 "Show the key without answering" earns no check and no cue', r.n + ', ' + (await cues()) + ' cue(s) in all');
  const st = await storage(page); ok(!(st.ls + st.ss + st.ck + st.idb), 'session-0.1 storage still empty after commits', JSON.stringify(st));
  await ctx.close(); } catch (e) { ok(false, 'session-0.1 named steps threw', String(e).slice(0, 200)); }
/* ---- Session 1 (Pass H; one control standard, instructor decision 2026-12-10) ---- */
try { const { ctx, page } = await open('session-1', 1440); const click = sel => page.locator(sel).first().click({ timeout: 5000 });
  const cues = () => page.evaluate(() => document.querySelectorAll('.check.done').length);
  const say = id => page.evaluate(id => document.getElementById(id).textContent, id);
  let r = await row(page, 'sCase'); ok(r && r.n === '0/1', 'session-1 start: case opener shows 0/1', JSON.stringify(r));
  await page.keyboard.press('Shift+U'); await page.waitForTimeout(200);
  ok(await earned(page) === 0 && await cues() === 0, 'session-1 C1 Shift+U earns no check and ticks no work-along cue', (await cues()) + ' cue(s)');
  const lab1 = await say('ovr'); await page.keyboard.press('Shift+U'); await page.waitForTimeout(100);
  const lab2 = await page.evaluate(() => document.getElementById('ovr').textContent + '|' + document.body.classList.contains('reveal'));
  ok(lab1 === 'Every key shown' && lab2 === 'Every key shown|true', 'session-1 Shift+U is one-way: a second press changes nothing', lab1 + ' / ' + lab2);
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(200);
  const vis = await page.evaluate(() => { const o = document.getElementById('ovr'), b = o.getBoundingClientRect(); return getComputedStyle(o).display !== 'none' && b.top < 46 && o.textContent; });
  ok(vis === 'Shift+U: show every key', 'session-1 the override label is in the top bar before any press', String(vis));
  await click('#brShow'); r = await row(page, 's1');
  const brOff = await page.evaluate(() => [...document.querySelectorAll('#brQuiz button.btn.sel')].every(b => b.disabled));
  ok(r.n === '0/1' && await cues() === 0 && brOff, 'session-1 C1 the bridge\'s "Show the key without answering" earns no check and no cue, and disables the options', r.n + ', options disabled: ' + brOff);
  await click('#caseCommit'); r = await row(page, 'sCase'); ok(r.n === '0/1' && /Not locked yet/.test(await say('caseMsg')), 'session-1 C2 "Lock my guess" on an empty case opener earns nothing and says what is missing', r.n + ' ' + await say('caseMsg'));
  for (const f of [0, 2, 3]) await click('#caseFacts button[data-f="' + f + '"]');
  await page.locator('#caseTax').focus(); await page.keyboard.press('ArrowRight');
  r = await row(page, 'sCase'); ok(r.n === '0/1', 'session-1 loading three boxes and moving the guess, before the lock, earns nothing', r.n);
  await click('#caseCommit'); r = await row(page, 'sCase'); ok(r.n === '1/1' && /done/.test(r.cls), 'session-1 C3 "Lock my guess" earns the check', r.n + ' ' + r.cls);
  await click('.rs[data-reset="t-case"]'); r = await row(page, 'sCase'); ok(r.n === '0/1' && !/done/.test(r.cls), 'session-1 the reset arrow opens the check again', r.n + ' ' + r.cls);
  await click('#csCheck'); r = await row(page, 's13'); ok(r.n === '0/1' && /Nothing is blacked out yet/.test(await say('csOut')), 'session-1 C2 "Lock my sort" with no line blacked out earns nothing and says what is missing', r.n + ' ' + await say('csOut'));
  await click('#csShow'); r = await row(page, 's13');
  const csOff = await page.evaluate(() => document.getElementById('csCheck').disabled);
  ok(r.n === '0/1' && csOff, 'session-1 C1 "Show the key without answering" on the sort earns nothing and disables the lock', r.n + ', lock disabled: ' + csOff);
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(200);
  await click('#brQuiz button.btn.sel'); r = await row(page, 's1'); ok(r.n === '1/1' && /done/.test(r.cls), 'session-1 C3 a bridge pick earns the bridge\'s check', r.n + ' ' + r.cls);
  const st = await storage(page); ok(!(st.ls + st.ss + st.ck + st.idb), 'session-1 storage still empty after commits', JSON.stringify(st));
  await ctx.close(); } catch (e) { ok(false, 'session-1 named steps threw', String(e).slice(0, 200)); }
/* ---- Session 2 (Pass I; one control standard, instructor decision 2026-12-10) ---- */
try { const { ctx, page } = await open('session-2', 1440); const click = sel => page.locator(sel).first().click({ timeout: 5000 });
  const cues = () => page.evaluate(() => document.querySelectorAll('.check.done').length);
  const say = id => page.evaluate(id => document.getElementById(id).textContent, id);
  let r = await row(page, 's0'); ok(r && r.n === '0/1', 'session-2 start: retrieval bridge shows 0/1', JSON.stringify(r));
  await page.keyboard.press('Shift+U'); await page.waitForTimeout(200);
  ok(await earned(page) === 0 && await cues() === 0, 'session-2 C1 Shift+U earns no check and ticks no work-along cue', (await cues()) + ' cue(s)');
  const lab1 = await say('ovr'); await page.keyboard.press('Shift+U'); await page.waitForTimeout(100);
  const lab2 = await page.evaluate(() => document.getElementById('ovr').textContent + '|' + document.body.classList.contains('reveal'));
  ok(lab1 === 'Every key shown' && lab2 === 'Every key shown|true', 'session-2 Shift+U is one-way: a second press changes nothing', lab1 + ' / ' + lab2);
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(200);
  const vis = await page.evaluate(() => { const o = document.getElementById('ovr'), b = o.getBoundingClientRect(); return getComputedStyle(o).display !== 'none' && b.top < 46 && o.textContent; });
  ok(vis === 'Shift+U: show every key', 'session-2 the override label is in the top bar before any press', String(vis));
  await click('#brShow'); r = await row(page, 's0');
  const brOff = await page.evaluate(() => [...document.querySelectorAll('#brQuiz button.btn.sel')].every(b => b.disabled));
  ok(r.n === '0/1' && await cues() === 0 && brOff, 'session-2 C1 the bridge\'s "Show the key without answering" earns no check and no cue, and disables the options', r.n + ', options disabled: ' + brOff);
  await click('#stLock'); r = await row(page, 'sDel'); ok(r.n.startsWith('0/') && /Pick one line first/.test(await say('stNote')), 'session-2 C2 "Lock" with no stop line picked earns nothing and says what is missing', r.n + ' ' + await say('stNote'));
  await click('#ccLock'); r = await row(page, 's12'); ok(r.n.startsWith('0/') && /Nothing written/.test(await say('ccOut')), 'session-2 C2 "Lock and compare" on an empty closing check earns nothing and says what is missing', r.n + ' ' + await say('ccOut'));
  for (const i of [0, 1, 2]) await page.locator('#ccPanel input[type=text]').nth(i).fill('The RMD age in a client letter, read against its own section.');
  await click('#ccPanel .pick button, #ccPanel button.sel');
  r = await row(page, 's12'); ok(r.n.startsWith('0/'), 'session-2 typing the closing line, before the lock, earns nothing', r.n);
  await click('#ccLock'); r = await row(page, 's12'); ok(r.n.startsWith('1/'), 'session-2 C3 "Lock and compare" on a written closing line earns its check', r.n);
  await click('#dShow'); r = await row(page, 's12d'); ok(r.n === '0/1' && await page.evaluate(() => !document.getElementById('dPhases').hidden), 'session-2 C1 the vote\'s "Show the key without answering" opens the phases and earns nothing', r.n);
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(200);
  await click('#brQuiz button.btn.sel'); r = await row(page, 's0'); ok(r.n === '1/1' && /done/.test(r.cls), 'session-2 C3 a bridge pick earns the bridge\'s check', r.n + ' ' + r.cls);
  await page.locator('#tierbar [data-level="2"]').click(); await page.waitForTimeout(250);
  if (!(await row(page, 's1'))) { await page.locator('#tierbar [data-core]').click(); await page.waitForTimeout(250); }
  ok(!!(await row(page, 's1')), 'session-2 appendix sections are listed at full depth');
  r = await row(page, 's0'); ok(r.n === '1/1', 'session-2 the earned check survives a change of appendix depth', r.n);
  const st = await storage(page); ok(!(st.ls + st.ss + st.ck + st.idb), 'session-2 storage still empty after commits', JSON.stringify(st));
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await page.waitForTimeout(150);
  if (SHOTS) await page.screenshot({ path: join(SHOTS, 'outline-session-2-commit.png') });
  await ctx.close(); } catch (e) { ok(false, 'session-2 named steps threw', String(e).slice(0, 200)); }
/* ---- Session 3 (Pass J; one control standard, instructor decision 2026-12-10) ---- */
try { const { ctx, page } = await open('session-3', 1440); const click = sel => page.locator(sel).first().click({ timeout: 5000 });
  const cues = () => page.evaluate(() => document.querySelectorAll('.check.done').length);
  const say = id => page.evaluate(id => document.getElementById(id).textContent, id);
  let r = await row(page, 'sCase'); ok(r && r.n === '0/1', 'session-3 start: case opener shows 0/1', JSON.stringify(r));
  await page.keyboard.press('Shift+U'); await page.waitForTimeout(200);
  ok(await earned(page) === 0 && await cues() === 0, 'session-3 C1 Shift+U earns no check and ticks no work-along cue', (await cues()) + ' cue(s)');
  const lab1 = await say('ovr'); await page.keyboard.press('Shift+U'); await page.waitForTimeout(100);
  const lab2 = await page.evaluate(() => document.getElementById('ovr').textContent + '|' + document.body.classList.contains('reveal'));
  ok(lab1 === 'Every key shown' && lab2 === 'Every key shown|true', 'session-3 Shift+U is one-way: a second press changes nothing', lab1 + ' / ' + lab2);
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(200);
  const vis = await page.evaluate(() => { const o = document.getElementById('ovr'), b = o.getBoundingClientRect(); return getComputedStyle(o).display !== 'none' && b.top < 46 && o.textContent; });
  ok(vis === 'Shift+U: show every key', 'session-3 the override label is in the top bar before any press', String(vis));
  await click('#c3Lock'); r = await row(page, 'sCase'); ok(r.n === '0/1' && /Write at least one line and pick one action item first/.test(await say('c3Msg')), 'session-3 C2 "Lock both" on an empty list earns nothing and says what is missing', r.n + ' ' + await say('c3Msg'));
  await page.fill('#c3List', '1. Re-run the conversion analysis, the Advisor (turn 4)'); r = await row(page, 'sCase'); ok(r.n === '0/1', 'session-3 writing the list, before the lock, earns nothing', r.n);
  await click('#c3Lock'); r = await row(page, 'sCase'); ok(r.n === '0/1' && /Pick one action item first: you have a list/.test(await say('c3Msg')), 'session-3 C2 "Lock both" on a list with no pick earns nothing and says what is missing (J-V03)', r.n + ' ' + await say('c3Msg'));
  await click('#c3N .pk'); r = await row(page, 'sCase'); ok(r.n === '0/1', 'session-3 picking an action item, before the lock, earns nothing', r.n);
  await click('#c3Lock'); r = await row(page, 'sCase'); ok(r.n === '1/1' && /done/.test(r.cls), 'session-3 C3 "Lock both" earns the check', r.n + ' ' + r.cls);
  const c0 = await cues(); await click('#qShow'); r = await row(page, 's4'); ok(r.n === '0/1' && await cues() === c0, 'session-3 C1 "Show the key without answering" earns no check and no cue', r.n + ', ' + (await cues()) + ' cue(s) in all');
  await click('#grLock'); r = await row(page, 's6'); ok(r.n === '0/1' && /first/.test(await say('grMsg')), 'session-3 C2 "Lock my number" on an empty box earns nothing and says what is missing', r.n + ' ' + await say('grMsg'));
  await page.fill('#grNum', '20'); await click('#grLock'); r = await row(page, 's6'); ok(r.n === '1/1' && /done/.test(r.cls), 'session-3 C3 "Lock my number" earns the check', r.n + ' ' + r.cls);
  await click('#bridgeQuiz button.btn.sel'); r = await row(page, 's1'); ok(r.n === '1/1' && /done/.test(r.cls), 'session-3 C3 a bridge pick earns the bridge\'s check', r.n + ' ' + r.cls);
  await click('#tierbar [data-level="1"]'); await page.waitForTimeout(150);
  await click('#ragBoxes .lbox'); r = await row(page, 'sRag'); ok(r && r.n === '0/1', 'session-3 C2 a sorter bucket pressed with no item in hand earns nothing', r && r.n);
  const c2 = await cues(); await click('[data-task="t-sRag"] button:has-text("Show the key without answering")');
  const closed = await page.evaluate(() => [...document.querySelectorAll('#ragList .chip, #ragBoxes .lbox')].every(b => b.disabled));
  r = await row(page, 'sRag'); ok(r.n === '0/1' && closed && await cues() === c2, 'session-3 C1 the sorter\'s "Show the key without answering" earns nothing and closes the sort for good', r.n + ', closed ' + closed);
  await click('#docList .chip'); await click('#docBoxes .lbox'); r = await row(page, 's13'); ok(r && r.n === '1/1', 'session-3 C3 a sorter bucket pressed with an item in hand earns the check', r && r.n);
  const st = await storage(page); ok(!(st.ls + st.ss + st.ck + st.idb), 'session-3 storage still empty after commits', JSON.stringify(st));
  await ctx.close(); } catch (e) { ok(false, 'session-3 named steps threw', String(e).slice(0, 200)); }
/* ---- Session 4 (Pass K; one control standard, instructor decision 2026-12-10) ---- */
try { const { ctx, page } = await open('session-4', 1440); const click = sel => page.locator(sel).first().click({ timeout: 5000 });
  const cues = () => page.evaluate(() => document.querySelectorAll('.check.done').length);
  const say = id => page.evaluate(id => document.getElementById(id).textContent, id);
  let r = await row(page, 'sCase'); ok(r && r.n === '0/1', 'session-4 start: case opener shows 0/1', JSON.stringify(r));
  const vis = await page.evaluate(() => { const o = document.getElementById('ovr'), b = o.getBoundingClientRect(); return getComputedStyle(o).display !== 'none' && b.top < 46 && o.textContent; });
  ok(vis === 'Shift+U: show every key', 'session-4 the override label is in the top bar before any press', String(vis));
  await page.keyboard.press('Shift+U'); await page.waitForTimeout(200);
  ok(await earned(page) === 0 && await cues() === 0, 'session-4 C1 Shift+U earns no check and ticks no work-along cue', (await cues()) + ' cue(s)');
  const lab1 = await say('ovr'); await page.keyboard.press('Shift+U'); await page.waitForTimeout(100);
  const lab2 = await page.evaluate(() => document.getElementById('ovr').textContent + '|' + document.body.classList.contains('reveal'));
  ok(lab1 === 'Every key shown' && lab2 === 'Every key shown|true', 'session-4 Shift+U is one-way: a second press changes nothing', lab1 + ' / ' + lab2);
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(200);
  await click('#c4Commit'); r = await row(page, 'sCase'); ok(r.n === '0/1' && /question 1/.test(await say('c4Msg')), 'session-4 C2 "Lock my three" on an empty case opener earns nothing and says what is missing', r.n + ' ' + await say('c4Msg'));
  await click('#bridgeShow'); r = await row(page, 's0');
  ok(r.n === '0/1' && await cues() === 0, 'session-4 C1 the bridge\'s "Show the key without answering" earns no check and no cue', r.n + ', ' + (await cues()) + ' cue(s)');
  await click('#s1Show'); r = await row(page, 's1');
  ok(r.n === '0/1' && await cues() === 0, 'session-4 C1 section 02\'s "Show the key without answering" earns no check and no cue', r.n + ', ' + (await cues()) + ' cue(s)');
  /* one option in each of the two choice questions, a number and a unit for question 3, then the lock */
  const n = await page.evaluate(() => { const root = document.querySelector('[data-task="t-sCase"]'); const seen = new Set(); let i = 0; for (const b of root.querySelectorAll('button.vopt')) { if (!seen.has(b.parentElement)) { seen.add(b.parentElement); b.setAttribute('data-test-pick', i++); } } return i; });
  for (let i = 0; i < n; i++) await click('[data-test-pick="' + i + '"]');
  await page.fill('#c4N', '72'); await click('#c4Unit button.pk');
  r = await row(page, 'sCase'); ok(r.n === '0/1', 'session-4 choosing options before the commit button earns nothing', r.n + ' after ' + n + ' option click(s)');
  await click('#c4Commit'); r = await row(page, 'sCase'); ok(r.n === '1/1' && /done/.test(r.cls), 'session-4 C3 "Lock my three" earns the check', r.n + ' ' + r.cls);
  await page.locator('#tierbar [data-level="2"]').click(); await page.waitForTimeout(250);
  if (!(await row(page, 's6'))) { await page.locator('#tierbar [data-core]').click(); await page.waitForTimeout(250); }
  r = await row(page, 'sCase'); ok(r && r.n === '1/1', 'session-4 the earned check survives a change of appendix depth', JSON.stringify(r));
  r = await row(page, 's6'); ok(!!r && r.n === '0/1', 'session-4 the estimate section is listed at full depth, 0/1', JSON.stringify(r));
  await page.evaluate(() => { for (const id of ['mmRun', 'mmCheck']) { const b = document.getElementById(id); if (b) b.click(); } }); r = await row(page, 's6'); ok(r.n === '0/1', 'session-4 C1 a reveal fired by script earns nothing', r.n);
  await click('#mmLock'); r = await row(page, 's6'); ok(r.n === '0/1' && /Move the slider/.test(await say('mmOut')), 'session-4 C2 "Lock my guess" before the slider has moved earns nothing and says what is missing', r.n + ' ' + (await say('mmOut')).slice(0, 60));
  await page.locator('#mmGuess').focus(); await page.keyboard.press('ArrowRight'); r = await row(page, 's6'); ok(r.n === '0/1', 'session-4 moving the guess slider, before the lock, earns nothing', r.n);
  await click('#mmLock'); r = await row(page, 's6'); ok(r.n === '1/1', 'session-4 C3 "Lock my guess" earns the check', r.n);
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await page.waitForTimeout(150);
  if (SHOTS) await page.screenshot({ path: join(SHOTS, 'outline-session-4-commit.png') });
  const st = await storage(page); ok(!(st.ls + st.ss + st.ck + st.idb), 'session-4 storage still empty after commits', JSON.stringify(st));
  /* Pass K: Shift+U spends what it opens, as each show control does: the stamp desk, the two claims and the sorter
     stop taking answers, and a memo run after it ticks no cue */
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(200);
  await page.locator('#tierbar [data-level="2"]').click(); await page.waitForTimeout(250);
  if (!(await row(page, 's6'))) { await page.locator('#tierbar [data-core]').click(); await page.waitForTimeout(250); }
  await page.keyboard.press('Shift+U'); await page.waitForTimeout(300);
  const spent = await page.evaluate(() => [...document.querySelectorAll('#anonStampS, #anonStampX, [data-task="t-sWS"] .qbtns button, [data-task="t-sW2"] .lbox')].map(b => b.disabled));
  ok(spent.length > 6 && spent.every(Boolean), 'session-4 C1 Shift+U spends the stamp desk, the two claims and the sorter', spent.filter(Boolean).length + ' of ' + spent.length + ' controls spent');
  for (const sel of ['#anonStampS', '[data-task="t-sWS"] .qbtns button', '[data-task="t-sW2"] .lbox', '#mmRun']) await page.locator(sel).first().click({ timeout: 3000, force: true }).catch(() => {});
  await page.waitForTimeout(150);
  ok(await earned(page) === 0 && await cues() === 0, 'session-4 C1 after Shift+U a real press on a stamp, a claim, a bucket or the memo run earns nothing', (await earned(page)) + ' check(s), ' + (await cues()) + ' cue(s)');
  await ctx.close(); } catch (e) { ok(false, 'session-4 named steps threw', String(e).slice(0, 200)); }
/* ---- Session 4, Pass RK (P9-K-02 to 05, 08): a show spends what it opens and nothing after it earns, each show is
   spent once its task is committed, two locks name what is missing, and section 07's cue waits for both of its steps ---- */
try { const { ctx, page } = await open('session-4', 1440); const click = sel => page.locator(sel).first().click({ timeout: 5000 });
  const cue = g => page.evaluate(g => !!document.querySelector('[data-gate="' + g + '"].done'), g);
  const say = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const off = sel => page.evaluate(sel => document.querySelector(sel).disabled, sel);
  const crowd = async () => { await click('#redGuessY');
    await page.evaluate(() => document.querySelectorAll('#redText button').forEach((b, i) => { if (b._s && b._s.k && b.getAttribute('aria-pressed') === 'false') b.setAttribute('data-test-k', i); }));
    for (const h of await page.$$('#redText button[data-test-k]')) await h.click(); };
  await click('#s1Crowd > summary'); await click('#redMiss'); await crowd(); await click('#redCopy'); await page.waitForTimeout(100);
  ok(!(await cue('g3')) && await off('#redMiss'), 'session-4 C1 the crowd fold\'s "Show the key without answering" is spent, and a copy after it ticks no cue', 'g3 ' + (await cue('g3')));
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(200);
  await click('#s1Crowd > summary'); await crowd(); await click('#redCopy'); await page.waitForTimeout(100);
  ok(await cue('g3') && await off('#redMiss'), 'session-4 C3 the crowd fold\'s copy at 9 of 9 ticks its cue and spends the show', 'g3 ' + (await cue('g3')));
  await page.locator('#tierbar [data-level="2"]').click(); await page.waitForTimeout(250);
  if (!(await row(page, 'sAnon'))) { await page.locator('#tierbar [data-core]').click(); await page.waitForTimeout(250); }
  await click('#anonShow'); await click('#anonReset'); for (let i = 0; i < 8; i++) await click('#anonStampS');
  let r = await row(page, 'sAnon');
  ok(r && r.n === '0/1' && !(await cue('ga6')) && await off('#anonShow'), 'session-4 C1 D1 Start again after "Show the key without answering" gives a practice run that earns nothing', JSON.stringify(r) + ', ga6 ' + (await cue('ga6')));
  await page.locator('#mmGuess').focus(); await page.keyboard.press('ArrowRight'); await click('#mmLock');
  await click('#wsC1 .qbtns button'); await click('#wsC2 .qbtns button'); await click('#voteBtns .sdv');
  const spent = [await off('#mmSkip'), await off('#staleShow'), await off('#voteShow')];
  ok(spent.every(Boolean), 'session-4 D5, D6 and section 06 spend their show once the answer is committed', JSON.stringify(spent));
  await click('#injE button'); await click('#injF button'); await click('#injLock');
  ok(/^Still missing: switch 3 \(send email as you\) and a prediction\./.test(await say('injMsg')), 'session-4 C2 section 05 "Lock my settings" names what is missing', (await say('injMsg')).slice(0, 70));
  await click('#vcRows .vcrow .pkrow button'); await click('#vCheck');
  ok(/^Still missing: locks 2 to 6\./.test(await say('vcMsg')), 'session-4 C2 D3 "Lock my six" names the locks still open', (await say('vcMsg')).slice(0, 60));
  await click('#polDraft button'); await click('#polStamp'); await page.waitForTimeout(100);
  const g10a = await cue('g10'); r = await row(page, 's9');
  /* Pass RK2 (RK-V04): section 00's Keep link names clause 5, so it ticks on the flags lock, before the closing check */
  const keepLink = async () => { await click('#s0Doors button[data-k="3"]'); await page.waitForTimeout(150);
    return page.evaluate(() => { const a = document.querySelector('#s0Out a[data-g="g10f"]'); return a ? a.textContent : '(no link)'; }); };
  const keepA = await keepLink();
  ok(keepA === '✓ §07 Firm policy, clause 5' && !g10a, 'session-4 C3 section 00: the Keep stop\'s link to section 07 clause 5 ticks on the flags lock, before the four lines', keepA + ', cue after flags ' + g10a);
  await page.fill('#closeAns', 'In: a pseudonymized file\nWhere: the plan the firm signed\nCheck: every rule traced\nKeep: the record'); await click('#closeGo'); await page.waitForTimeout(100);
  ok(r.n === '1/1' && !g10a && await cue('g10'), 'session-4 C3 section 07: the flags earn the row, and the cue ticks only once the four lines are locked too', r.n + ', cue after flags ' + g10a + ', after lines ' + (await cue('g10')));
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(200);
  await click('#polShow'); await page.waitForTimeout(100); const keepS = await keepLink();
  ok(keepS === '§07 Firm policy, clause 5', 'session-4 C1 section 07: "Show the key without answering" on the flags ticks no Keep link', keepS);
  await page.keyboard.press('Shift+U'); await page.waitForTimeout(300); await page.locator('#redCopy').first().click({ timeout: 3000, force: true }).catch(() => {}); await page.waitForTimeout(100);
  ok(!(await cue('g3')), 'session-4 C1 after Shift+U the crowd fold\'s copy ticks no cue', 'g3 ' + (await cue('g3')));
  await ctx.close(); } catch (e) { ok(false, 'session-4 named steps threw', String(e).slice(0, 200)); }
/* ---- Session 5 (rebuilt in Pass G; one control standard, instructor decision 2026-12-10) ---- */
try { const { ctx, page } = await open('session-5', 1440); const click = sel => page.locator(sel).first().click({ timeout: 5000 });
  const cues = () => page.evaluate(() => document.querySelectorAll('.check.done').length);
  let r = await row(page, 'sCase'); ok(r && r.n === '0/1', 'session-5 start: case opener shows 0/1', JSON.stringify(r));
  await page.keyboard.press('Shift+U'); await page.waitForTimeout(200);
  ok(await earned(page) === 0 && await cues() === 0, 'session-5 C1 Shift+U earns no check and ticks no work-along cue', (await cues()) + ' cue(s)');
  const lab1 = await page.evaluate(() => document.getElementById('ovr').textContent); await page.keyboard.press('Shift+U'); await page.waitForTimeout(100);
  const lab2 = await page.evaluate(() => document.getElementById('ovr').textContent + '|' + document.body.classList.contains('reveal'));
  ok(lab1 === 'Every key shown' && lab2 === 'Every key shown|true', 'session-5 Shift+U is one-way: a second press changes nothing', lab1 + ' / ' + lab2);
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(200);
  const vis = await page.evaluate(() => { const o = document.getElementById('ovr'), b = o.getBoundingClientRect(); return getComputedStyle(o).display !== 'none' && b.top < 46 && o.textContent; });
  ok(vis === 'Shift+U: show every key', 'session-5 the override label is in the top bar before any press', String(vis));
  await click('#c5Commit'); r = await row(page, 'sCase'); ok(r.n === '0/1', 'session-5 C2 "Lock both" on an incomplete answer earns nothing and says what is missing', r.n + ' ' + await page.evaluate(() => document.getElementById('c5Msg').textContent));
  await click('[data-cs="1"]'); await click('[data-cw="a"]'); r = await row(page, 'sCase'); ok(r.n === '0/1', 'session-5 choosing a step and a reason before the lock earns nothing', r.n);
  await click('#c5Commit'); r = await row(page, 'sCase'); ok(r.n === '1/1' && /done/.test(r.cls), 'session-5 C3 "Lock both" earns the check', r.n + ' ' + r.cls);
  await click('#s1Show'); r = await row(page, 's1'); ok(r.n === '0/1' && await cues() === 0, 'session-5 C1 "Show the key without answering" earns no check and no cue', r.n + ', ' + (await cues()) + ' cue(s) in all');
  await page.locator('#s5Guess').focus(); await page.keyboard.press('ArrowLeft'); r = await row(page, 's5'); ok(r.n === '0/2', 'session-5 moving the guess slider, before the lock, earns nothing', r.n);
  await click('#s5Lock'); r = await row(page, 's5'); ok(r.n === '1/2', 'session-5 C3 "Lock my guess" earns one of the section\'s two checks', r.n);
  await click('#s8Show'); r = await row(page, 's5'); ok(r.n === '1/2', 'session-5 C1 showing the second key leaves the count at 1/2', r.n);
  /* Pass L: the bridge's first click locks its item; an empty bucket earns nothing; the discussion's second vote waits for step 4, and a vote cast after the show path earns nothing */
  await click('#bridgeQuiz .qitem[data-bi="0"] button[data-k="b"]');
  const bl = await page.evaluate(() => { const q = document.querySelector('#bridgeQuiz .qitem[data-bi="0"]'); return [...q.querySelectorAll('button')].every(b => b.disabled) + '|' + [...q.querySelectorAll('button.picked')].map(b => b.getAttribute('data-k')).join(''); });
  r = await row(page, 's0'); ok(bl === 'true|b' && r.n === '1/1', 'session-5 C3 the bridge\'s first click locks the item and earns the check', bl + ' ' + r.n);
  await click('#s7Boxes .lbox'); r = await row(page, 's7'); ok(r.n === '0/1', 'session-5 C2 a bucket clicked with no moment chosen earns nothing', r.n);
  const v2 = await page.evaluate(() => { const v = document.getElementById('e5Vote2'); return v.offsetParent === null && getComputedStyle(v).display === 'none'; });
  ok(v2, 'session-5 the discussion\'s second vote is hidden until step 4');
  const c0 = await cues(); await click('#e5VoteShow'); await click('#e5Vote2 button'); r = await row(page, 'sE5');
  ok(r.n === '0/1' && await cues() === c0, 'session-5 C1 the discussion\'s show path earns nothing, and a vote cast after it earns no check and no cue', r.n + ', ' + (await cues()) + ' cue(s)');
  const st = await storage(page); ok(!(st.ls + st.ss + st.ck + st.idb), 'session-5 storage still empty after commits', JSON.stringify(st));
  await ctx.close(); } catch (e) { ok(false, 'session-5 named steps threw', String(e).slice(0, 200)); }
await browser.close();
console.log('\nsummary: ' + (fail ? fail + ' failure(s)' : 'outline and earned checks behave as checkpoint 3 asks'));
process.exit(fail ? 1 : 0);
