#!/usr/bin/env node
/**
 * test-source-links.mjs: every confidence tag opens the source it names (source-links.js), in Chromium.
 *
 *   NODE_PATH=$(npm root -g) node scripts/test-source-links.mjs [session-N ...]     all six lessons, 1366, 1024 and 390 px
 *
 * In each lesson, first as it loads and again with every key shown and every fold open (tags drawn late):
 *   every tag that names a source is a link, and clicking it opens the side panel, lights that source alone and brings it
 *   into view; a tag with no source is a sample in the legend at the foot or in the panel, and nothing else.
 * Then by hand, on tags a reader can see: a mouse click or a tap, Enter from the keyboard, the way back to the tag (which
 * closes the panel where it lies over the lesson, under 1280 px), the panel's own Close and Escape, a tag among the terms, the
 * place to tap, which must not reach a neighbour, a tag inside a button, which must not press it, and a tag after a reset and in
 * Class view where the lesson has them.
 */
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const ALL = ['session-0.1', 'session-1', 'session-2', 'session-3', 'session-4', 'session-5'];
const args = process.argv.slice(2), LESSONS = args.length ? args : ALL;
if (LESSONS.some(l => !ALL.includes(l))) { console.error('FAIL  no such lesson: ' + LESSONS.join(' ')); process.exit(1); }
let n = 0, bad = 0; const seen = [];
const ok = (c, m, got) => { n++; if (!c) { bad++; console.log('FAIL  ' + m + (got === undefined ? '' : '   got: ' + JSON.stringify(got))); } };
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

/* runs in the page: click every tag and read what opened */
const sweep = () => {
  const inList = t => !!t.closest('li[id^="src-"]'), tags = [...document.querySelectorAll('.conf')].filter(t => !inList(t));
  const out = { tags: tags.length, wrong: [], bare: [] };
  for (const t of tags) {
    const key = t.getAttribute('data-src');
    if (!key) { if (!/Confidence labels/.test(t.parentElement.textContent) || !t.closest('footer,#caseModal')) out.bare.push(t.parentElement.textContent.trim().slice(0, 80)); continue; }
    if (!t.hasAttribute('data-go')) { out.wrong.push(key + ': not a link'); continue; }
    if (!t.closest('button,a,summary,label') && (t.getAttribute('role') !== 'link' || t.tabIndex !== 0 || !/Source: \S/.test(t.getAttribute('aria-label') || ''))) out.wrong.push(key + ': no keyboard way in, or no name');
    t.click();
    const lit = [...document.querySelectorAll('li.src-on')], r = lit[0] && lit[0].getBoundingClientRect();
    if (lit.length !== 1 || lit[0].id !== key) out.wrong.push(key + ': opened ' + lit.map(l => l.id));
    else if (!r.height || r.bottom < 0 || r.top > innerHeight) out.wrong.push(key + ': its source is out of view');
    else if (lit[0].querySelectorAll('.src-back').length !== 1) out.wrong.push(key + ': no single way back');
  }
  return out;
};

const one = async (lesson, width) => {
  const phone = width < 500, docked = width >= 1280, at = lesson + ' ' + width + ' ';
  const ctx = await b.newContext({ viewport: { width, height: phone ? 844 : 768 }, hasTouch: phone, reducedMotion: 'reduce' });
  const p = await ctx.newPage(); p.on('pageerror', e => ok(false, at + 'page error', e.message));
  await p.route(/^https?:/, r => r.abort());
  const load = async () => { await p.goto('file://' + join(REPO, lesson, 'index.html')); await p.waitForTimeout(500); };
  await load();
  /* by hand first, on a fresh page */
  const lit = () => p.evaluate(() => { const l = document.querySelector('li.src-on'), r = l && l.getBoundingClientRect(); return l ? { id: l.id, open: document.getElementById('caseModal').classList.contains('open'), on: document.elementFromPoint(r.left + r.width / 2, Math.max(r.top + 4, 60)) && l.contains(document.elementFromPoint(r.left + r.width / 2, Math.max(r.top + 4, 60))) } : null; });
  await p.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
  const t = p.locator('.conf[data-go][role=link]:visible').first(), key = await t.getAttribute('data-src');
  await t.scrollIntoViewIfNeeded(); if (phone) await t.tap(); else await t.click();
  let g = await lit(); ok(g && g.id === key && g.open && g.on, at + 'a ' + (phone ? 'tap' : 'click') + ' opens the source, uncovered', [key, g]);
  const back = async how => { await p.locator('.src-back').click();
    const s = await p.evaluate(() => { const a = document.activeElement, r = a.getBoundingClientRect(); return { key: a.getAttribute('data-src'), covered: !a.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)), inView: r.bottom > 0 && r.top < innerHeight, open: document.getElementById('caseModal').classList.contains('open'), lit: document.querySelectorAll('.src-on,.src-back').length }; });
    ok(s.key === key && s.inView && s.open === docked && !s.covered && !s.lit, at + 'the way back, after ' + how, s); };
  await back('a press');
  await t.focus(); await p.keyboard.press('Enter'); g = await lit(); ok(g && g.id === key && g.open, at + 'Enter opens the source', [key, g]);
  await back('Enter');
  /* the panel's own ways out: the lesson stays where it is, and nothing stays lit */
  for (const how of ['Close', 'Escape']) {
    await t.click(); await p.evaluate(() => scrollBy({ top: 900, behavior: 'instant' })); await p.waitForTimeout(80);
    const y = await p.evaluate(() => scrollY);
    if (how === 'Close') await p.locator('#caseClose').click(); else { await p.locator('li.src-on').focus(); await p.keyboard.press('Escape'); }
    await p.waitForTimeout(80);
    const z = await p.evaluate(() => ({ y: scrollY, open: document.getElementById('caseModal').classList.contains('open'), lit: document.querySelectorAll('.src-on,.src-back').length }));
    ok(!z.open && !z.lit && Math.abs(z.y - y) < 3, at + how + ' leaves the lesson where it was', [y, z]);
  }
  /* a tag in the panel's own Terms tab comes back to that tab */
  const term = await p.evaluate(() => { const m = document.getElementById('caseModal'), c = m.querySelector('[data-case-terms] .conf[data-go]'); if (!c) return null;
    if (!m.classList.contains('open')) document.getElementById('caseBtn').click(); m.querySelector('[role=tab][aria-controls="' + c.closest('[role=tabpanel]').id + '"]').click(); c.click();
    const there = document.querySelector('li.src-on').offsetHeight > 0; document.querySelector('.src-back').click();
    return { there, back: c.offsetHeight > 0 && document.activeElement === c, open: m.classList.contains('open') }; });
  if (term) ok(term.there && term.back && term.open, at + 'a tag among the terms opens its source and comes back to the terms', term);
  /* no tag's place to tap reaches another tag, or a link beside it */
  await p.evaluate(() => { const m = document.getElementById('caseModal'); if (m.classList.contains('open')) document.getElementById('caseClose').click(); });
  const over = await p.evaluate(() => { const out = [], at = (x, y) => { const e = document.elementFromPoint(x, y); return e && e.closest('.conf[data-go]'); };
    for (const c of document.querySelectorAll('section .conf[data-go],section a[href]')) { if (!c.offsetWidth) continue; c.scrollIntoView({ block: 'center', behavior: 'instant' });
      for (const q of c.getClientRects()) for (const [x, y] of [[q.left + 2, q.top + 2], [q.right - 2, q.top + 2], [q.left + 2, q.bottom - 2], [q.right - 2, q.bottom - 2]]) { const h = at(x, y); if (h && h !== c && !c.contains(h)) out.push((c.dataset.src || c.textContent.slice(0, 30)) + ' < ' + h.dataset.src); } }
    return out; });
  ok(!over.length, at + 'a tag answers for the text beside it', over.slice(0, 5));
  const inBtn = await p.evaluate(() => { const c = document.querySelector('button .conf[data-go]'); if (!c) return null; const f = c.closest('button'), was = f.outerHTML; c.click(); return f.outerHTML === was && document.querySelector('li.src-on').id === c.getAttribute('data-src'); });
  if (inBtn !== null) ok(inBtn, at + 'a tag inside a button opens its source and does not press the button');
  /* Class view, and an activity put back to its start */
  if (await p.locator('.cv-b').count()) {
    await load(); const cv = await p.evaluate(async () => { const c = document.querySelector('.lift .conf[data-go]'), r = {}; document.querySelector('.cv-b').click(); c.click(); r.cls = document.querySelector('li.src-on').id === c.dataset.src && document.querySelector('li.src-on').offsetHeight > 0; document.querySelector('.cv-b').click();
      document.querySelectorAll('.q-h .rs').forEach(b => b.click()); await new Promise(z => setTimeout(z, 100)); r.dull = [...document.querySelectorAll('.conf[data-src]:not([data-go])')].filter(t => !t.closest('li[id^="src-"]')).length; return r; });
    ok(cv.cls, at + 'a tag opens its source in Class view'); ok(cv.dull === 0, at + 'after every activity is reset, every tag is still a link', cv.dull);
  }
  /* every tag, as the page loads and with everything shown */
  await load(); const a = await p.evaluate(sweep);
  await load(); await p.keyboard.press('Shift+U'); await p.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; })); await p.waitForTimeout(400);
  const c = await p.evaluate(sweep);
  for (const [r, when] of [[a, 'as it loads'], [c, 'with everything shown']]) { ok(r.tags > 0 && !r.wrong.length, at + when + ': a tag does not open its source', r.wrong.slice(0, 8)); ok(!r.bare.length, at + when + ': a tag names no source', r.bare); }
  seen.push(at + a.tags + ' tags as it loads, ' + c.tags + ' with everything shown');
  await ctx.close();
};
/* three pages at a time */
const jobs = LESSONS.flatMap(l => [[l, 1366], [l, 1024], [l, 390]]);
await Promise.all([0, 1, 2].map(async () => { for (let j; (j = jobs.shift());) await one(...j); }));
await b.close();
console.log(seen.sort().join('\n'));
console.log(bad ? `\nFAIL  ${bad} of ${n} source-link checks` : `\nPASS  ${n} of ${n} source-link checks`);
process.exit(bad ? 1 : 0);
