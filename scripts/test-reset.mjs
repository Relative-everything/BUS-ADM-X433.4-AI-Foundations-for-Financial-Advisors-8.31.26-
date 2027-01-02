#!/usr/bin/env node
/**
 * test-reset.mjs: every activity and every scene goes back to fresh (LESSON-DESIGN.md section 5; MAINTAINING, "The lesson kit").
 *
 * For each lesson that carries the kit region, on the page as it stands, at the full appendix depth:
 *   panels   each question panel with a [data-task] has one circular-arrow button in its header. The activity is
 *            played and locked, then reset: what it shows and holds must equal what it showed on arrival, its check in the
 *            outline must be open again, and it must play to an earned check a second time. The same after its key is shown.
 *   scenes   each .fr-stage has the same button in its corner. Every control is moved, then reset: the live words,
 *            the controls and the counts must equal what they were on arrival. Scenes that hold no answer earn nothing.
 *   undo     where typed words would be lost, "Undo" appears and brings the words and the answer back.
 *   live     no scene control is disabled on arrival, after a lock or after a key.
 * Runs at 1366 px; `phone` as the argument runs it at 390 px. While fixing one thing, RESET_ONLY=session-2:t-s9r,session-2:gate
 * plays only those; a full run has it unset.
 *   [data-each]  buttons that are all meant to be pressed (a tray); [data-take]  buttons that take an answer back, left alone.
 */
import { createRequire } from 'node:module';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = readdirSync(REPO).filter((d) => /^session-/.test(d) && existsSync(join(REPO, d, 'index.html')) && readFileSync(join(REPO, d, 'index.html'), 'utf8').includes('<!-- KIT:BEGIN')).sort();
const PHONE = process.argv[2] === 'phone', ONLY = process.env.RESET_ONLY;
let n = 0, bad = 0;
const say = (ok, m) => { n++; if (!ok) { bad++; console.log('FAIL  ' + m); } };

/* in the page: what an element shows and holds, line by line */
const tools = () => {
  const own = (x) => [...x.childNodes].filter((c) => c.nodeType === 3).map((c) => c.data.trim()).join('');
  window.__print = (root) => { const o = []; root.querySelectorAll('*').forEach((x) => {
    if (/^(SCRIPT|STYLE|CANVAS|OPTION)$/.test(x.tagName) || x.closest('.rs,.rs-u,.lift')) return;
    const field = /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(x.tagName) || !!x.closest('.fr-stage'); if (!x.getClientRects().length && !field) return; const t = own(x); if (!t && !field) return;
    o.push([x.tagName, x.id, t, x.value || '', x.checked ? 1 : 0, x.disabled ? 1 : 0, x.readOnly ? 1 : 0, x.getAttribute('aria-pressed') || '', x.hasAttribute('data-empty') ? 'empty' : '', String(x.className.baseVal ?? x.className).replace('fr-pin', '').trim()].join('|')); }); return o; };
  window.__diff = (a, b) => { const s = new Set(a), t = new Set(b); return [...b.filter((x) => !s.has(x)).map((x) => '+' + x), ...a.filter((x) => !t.has(x)).map((x) => '-' + x)]; };
  const see = (x) => x.getClientRects().length > 0 && !x.disabled, KEY = /^(show|undo)/i;
  /* one pass over an activity's controls, as a learner who tries everything once */
  window.__play = async (root, words, after) => { root.closest('section').querySelectorAll('.caserank').forEach((x, i) => { if (i < 3 && x.getAttribute('aria-pressed') !== 'true') x.click(); }); const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let k = 0; k < 6; k++) { const nx = root.querySelector('.oneby .nx'); const list = [...root.querySelectorAll('button,input,textarea')].filter((x) => see(x) && !x.closest('.rs,.rs-u,.lift,.oneby' + (after ? '' : ',.q-fb')) && !x.closest('[data-task]:not([data-task="' + root.dataset.task + '"])') && !x.matches('[data-commit],[data-take]') && !KEY.test(x.textContent.trim()));
      const seen = new Set(); for (const x of list) { if (!x.isConnected || x.disabled) continue;
        if (x.matches('textarea,input[type=text]')) { if (x.readOnly || x.value) continue; x.value = words; x.dispatchEvent(new Event('input', { bubbles: true })); continue; }
        if (x.type === 'range') { if (k) continue; x.value = x.max; x.dispatchEvent(new Event('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); continue; }
        if (x.type === 'checkbox') { if (!x.checked) x.click(); continue; }
        const g = x.parentElement; if (!x.matches('.cscard,[data-each]') && g.querySelector('[aria-pressed=true]')) continue; if (seen.has(g) && !x.matches('.cscard,[data-each]')) continue; seen.add(g); if (x.getAttribute('aria-pressed') === 'true' || (k && x.matches('.cscard'))) continue; x.click(); }
      await wait(20); if (nx && nx.getClientRects().length) nx.click(); else if (k > 1 && !nx) break; } };
  window.__sec = (e) => { const s = e.closest('section.slide'), a = [...document.querySelectorAll('#outline a')].find((l) => l.getAttribute('href') === '#' + s.id); return a ? a.children[2].textContent : ''; };
};

async function open(b, pg) {
  const p = await b.newPage({ viewport: PHONE ? { width: 390, height: 844 } : { width: 1366, height: 800 }, reducedMotion: 'reduce' }), errs = []; p.errs = errs; p.setDefaultTimeout(9000);
  p.on('pageerror', (e) => errs.push(e.message)); await p.route(/^https?:/, (r) => r.abort()); await p.goto('file://' + join(REPO, pg, 'index.html')); await p.waitForTimeout(400);
  await p.evaluate(tools); const deep = p.locator('#tierbar [data-level="2"]'); if (await deep.count()) await deep.evaluate((b) => b.click()); await p.waitForTimeout(150); return p;
}
const F = (p, t, fn, a) => p.evaluate(([t, src, a]) => (0, eval)('(' + src + ')')(document.querySelector(t), a), [t, fn.toString(), a]);
/* the state of everything an activity can change: its panel and what it opens, anywhere in its section outside the scene */
const area = (e) => __print(e.closest('section.slide').querySelector('.body'));

const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
for (const pg of pages) {
  let p = await open(b, pg);
  const tasks = await p.evaluate(() => [...document.querySelectorAll('section.slide [data-task]')].map((e) => e.dataset.task)), scenes = await p.evaluate(() => [...document.querySelectorAll('.fr[data-scene]')].map((e) => e.dataset.scene));
  await p.close();
  const queue = [...tasks.map((t) => ['task', t]), ...scenes.map((s) => ['scene', s])].filter((j) => !ONLY || ONLY.split(',').includes(pg + ':' + j[1]));
  await Promise.all([0, 1, 2].map(async (w) => { for (;;) { const job = queue.shift(); if (!job) return; const [kind, id] = job, p = await open(b, pg), at = `${pg} ${kind} ${id}: `;
    try {
      if (kind === 'task') {
        const T = `[data-task="${id}"]`, R = `.rs[data-reset="${id}"]`;
        const count = await p.locator(R).count(); say(count >= 1, at + 'no reset button'); if (!count) { await p.close(); continue; }
        /* an after-class activity waits in a fold; open it as a learner would */
        await F(p, T, (e) => { for (let d = e.closest('details'); d; d = d.parentElement.closest('details')) d.open = true; });
        const btn = p.locator(R).last(), box = await btn.evaluate((e) => { const r = e.getBoundingClientRect(), h = e.closest('.q-h,.fr-stage').getBoundingClientRect(); return { w: r.width, h: r.height, right: h.right - r.right, name: e.getAttribute('aria-label'), text: e.textContent.trim() }; });
        say(box.w >= 40 && box.h >= 40 && box.right < 40 && box.name === 'Reset' && !box.text, at + 'the button is not the 44 px arrow in the corner, named Reset: ' + JSON.stringify(box));
        /* a scene builds its labels the first time it comes into view; show the section's scene first, so the fresh state is taken after that and not before (2026-12-29: the stage no longer stays stuck in view while its task is read) */
        const scn = p.locator(`section:has(${T}) .fr`).first(); if (await scn.count()) { await scn.scrollIntoViewIfNeeded(); await p.waitForTimeout(700); }
        await p.locator(T).scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
        const fresh = await F(p, T, area), o0 = await F(p, T, (e) => __sec(e));
        const cycle = async (key) => {
          await F(p, T, (e) => __play(e, 'typed words here'));
          const lock = p.locator(`${T} [data-commit]:visible`).first(), inT = p.locator(`${T} button:visible`).filter({ hasText: /^Show the key/ }), show = await inT.count() ? inT : p.locator(`section:has(${T}) button:visible`).filter({ hasText: /^Show the key/ }).and(p.locator(':not([data-task] button)'));
          if (key) { if (await show.count() && await show.first().isEnabled()) await show.first().click(); }
          else if (await lock.count()) { if (await lock.isEnabled()) await lock.click(); await F(p, T, (e) => __play(e, 'typed words here', true)); }
          await p.waitForTimeout(150); };
        const back = async (why) => { await btn.click(); await p.waitForTimeout(250); const d = await F(p, T, (e, f) => __diff(f, __print(e.closest('section.slide').querySelector('.body'))), fresh);
          say(d.length === 0, at + why + ', reset leaves ' + d.length + ' difference(s): ' + d.slice(0, 4).join('  ')); say(await F(p, T, (e) => __sec(e)) === o0, at + why + ', reset leaves the outline check'); };
        /* a pick-to-answer panel has to be answered by a real press, before the pass above uses it up */
        const quiz = await p.locator(`${T} [data-commit]`).count() === 0;
        for (const turn of ['first', 'second']) { if (quiz) { const sel = await F(p, T, (e) => { const h = e.matches('[data-commit-in]') ? e : e.querySelector('[data-commit-in]'), q = h.getAttribute('data-commit-in'); if (![...h.querySelectorAll(q)].some((x) => x.getClientRects().length)) h.querySelector('.btn.sel').click(); return q; }); const one = p.locator(T).locator(sel).filter({ visible: true }).first(); if (await one.evaluate((e) => e.matches('input[type=text],textarea'))) { await one.fill('typed words here'); await one.press('Tab'); } else await one.click(); }
          await cycle(false); const got = await F(p, T, (e) => __sec(e)); say(got !== o0, at + `the ${turn} answer earns no check (${got})`);
          say((await F(p, T, area)).join() !== fresh.join(), at + 'playing changed nothing');
          await back(`after the ${turn} answer`); }
        await cycle(true); await back('after the key');
        await F(p, T, (e) => { const x = [...e.querySelectorAll('input[type=text],textarea')].find((x) => x.getClientRects().length && !x.readOnly); if (x) { x.dataset.probe = '1'; x.value = 'keep these words'; x.dispatchEvent(new Event('input', { bubbles: true })); } });
        if (await p.locator(T + ' [data-probe]').count()) { await btn.click(); const u = p.locator('.rs-u'); say(await u.isVisible(), at + 'typed words are lost with no Undo'); if (await u.count()) { await u.click(); await p.waitForTimeout(120); say(await F(p, T, (e) => [...e.querySelectorAll('input,textarea')].some((x) => x.value === 'keep these words')), at + 'Undo does not bring the words back'); } }
        else say(await p.locator('.rs-u').count() === 0 || !(await p.locator('.rs-u').isVisible()), at + 'Undo shown where nothing typed was lost');
      } else {
        const S = `.fr[data-scene="${id}"]`, r = p.locator(S + ' .fr-stage > .rs'); await p.locator(S).scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
        const count = await r.count(); say(count === 1, at + 'no reset button in the corner'); if (!count) { await p.close(); continue; }
        const stage = () => F(p, S + ' .fr-stage', (e) => __print(e)), fresh = await stage(), dis = () => F(p, S + ' .fr-stage', (e) => [...e.querySelectorAll('button,input')].filter((x) => x.disabled).length);
        say(await dis() === 0, at + 'a control is disabled on arrival');
        for (const t of [1, 2]) { await F(p, S + ' .fr-stage', async (e) => { const w = (ms) => new Promise((r) => setTimeout(r, ms));
            for (const x of [...e.querySelectorAll('button:not(.rs),input')]) { if (!x.isConnected) continue; if (x.type === 'range') { x.value = x.max; x.dispatchEvent(new Event('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); } else { x.click(); } await w(25); } });
          await p.waitForTimeout(150); say((await stage()).join() !== fresh.join(), at + 'moving every control changed nothing'); await r.click(); await p.waitForTimeout(400);
          const now = await stage(), d = await p.evaluate(([a, b]) => __diff(a, b), [fresh, now]); say(d.length === 0, at + `reset ${t} leaves ${d.length} difference(s): ` + d.slice(0, 4).join('  ')); }
        /* the question beside it, locked and then shown, never freezes the scene */
        const lock = p.locator(`section:has(${S}) [data-commit]:visible`).first(), show = p.locator(`section:has(${S}) button:visible`).filter({ hasText: /^Show the key/ }).first();
        if (await show.count()) { await show.click(); await p.waitForTimeout(100); say(await dis() === 0, at + 'its key freezes the scene'); await p.reload(); await p.waitForTimeout(300); await p.evaluate(tools); }
        if (await lock.count()) { await F(p, `section:has(${S})`, async (e) => { const t = e.querySelector('[data-task]'); await __play(t, 'typed words here'); }); if (await lock.isEnabled()) await lock.click(); await p.waitForTimeout(100); say(await dis() === 0, at + 'its lock freezes the scene'); }
      }
      say(p.errs.length === 0, at + 'page error: ' + p.errs[0]);
    } catch (e) { say(false, at + String(e).split('\n')[0]); }
    await p.close(); } }));
}
await b.close();
console.log(`${bad ? 'FAIL' : 'PASS'}  ${n - bad} of ${n} reset checks on ${pages.length} lesson(s) at ${PHONE ? 390 : 1366} px`);
process.exit(bad ? 1 : 0);
