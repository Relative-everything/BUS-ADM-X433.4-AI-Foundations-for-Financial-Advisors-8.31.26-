#!/usr/bin/env node
/**
 * test-picker.mjs: the version picker and the appendix panel (docs/design/meridian/assets/picker.js), in Chromium.
 *
 *   NODE_PATH=$(npm root -g) node scripts/test-picker.mjs           desktop, 1366 px, then phone, 390 px
 *   SHOTS=<folder> NODE_PATH=$(npm root -g) node scripts/test-picker.mjs     the same, with screenshots
 *
 * Every button, switch, link and "Take out" of each lesson that carries the picker, by mouse and by keyboard. The
 * minutes in WANT are added up by hand from the sections' own figures (docs/changes/2026-12-28-version-picker/plan.md),
 * never read from the page under test. A lesson joins WANT in the change that gives it the lesson kit.
 */
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..'), SHOTS = process.env.SHOTS;
const WANT = { 'session-1': { core: 71, standard: 104, advanced: 113, tiers: { foundational: 4, standard: 4, advanced: 2 } },
  'session-2': { core: 80, standard: 132, advanced: 139, tiers: { foundational: 2, standard: 7, advanced: 1 } } };
let n = 0, bad = 0;
const ok = (c, m, got) => { n++; if (!c) { bad++; console.log('FAIL  ' + m + (got === undefined ? '' : '   got: ' + JSON.stringify(got))); } };
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

async function play(lesson, want, phone) {
  const at = lesson + (phone ? ' 390' : ' 1366');
  const p = await b.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1366, height: 768 }, reducedMotion: 'reduce' });
  p.on('pageerror', e => ok(false, at + ' page error', e.message));
  const url = 'file://' + join(REPO, lesson, 'index.html');
  await p.route(/^https?:/, r => (SHOTS && /fonts\.g/.test(r.request().url()) ? r.continue() : r.abort()));
  const fresh = async h => { await p.goto('about:blank'); await p.goto(url + (h || '')); await p.waitForTimeout(500); };
  const wait = (t = 120) => p.waitForTimeout(t);
  const state = () => p.evaluate(() => {
    const vis = e => !!e && !!e.getClientRects().length, t = s => document.querySelector(s).textContent;
    return { shown: [...document.querySelectorAll('section.slide.apx')].filter(vis).map(s => s.id),
      sw: [...document.querySelectorAll('.sw')].filter(k => k.getAttribute('aria-checked') === 'true').map(k => k.closest('.ap-r').querySelector('a').getAttribute('href').slice(1)),
      rows: [...document.querySelectorAll('#outline a.apx')].map(a => a.getAttribute('href').slice(1)),
      pressed: [...document.querySelectorAll('#tierbar button')].filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.textContent),
      count: t('#apxBtn b'), phone: document.querySelector('#apxBtn .ph').innerText.replace(/\s+/g, ' ').trim(), sum: t('.ap-f span'), total: t('.ap-f b'),
      open: vis(document.getElementById('apxPanel')), side: document.documentElement.scrollWidth - innerWidth };
  });
  const top = id => p.evaluate(i => Math.round(document.getElementById(i).getBoundingClientRect().top), id);
  const same = (x, y) => x.slice().sort().join() === y.slice().sort().join();
  const agree = async (m, ids, total) => { let s = await state();
    for (let i = 0; i < 20 && !same(s.rows, ids); i++) { await wait(50); s = await state(); }   /* outline.js lists the sections a moment later */
    ok(same(s.shown, ids), at + ' ' + m + ': the sections in the lesson', s.shown); ok(same(s.sw, ids), at + ' ' + m + ': the switches', s.sw); ok(same(s.rows, ids), at + ' ' + m + ': the outline', s.rows);
    ok(s.total === total + ' min' && s.sum === want.core + ' core + ' + (total - want.core) + ' appendix', at + ' ' + m + ': the minutes', [s.sum, s.total]);
    ok(s.count === ids.length + ' of ' + all.length, at + ' ' + m + ': the count in the bar', s.count); ok(s.side <= 0, at + ' ' + m + ': nothing wider than the screen', s.side); return s; };
  const shot = k => SHOTS ? p.screenshot({ path: join(SHOTS, lesson + (phone ? '-phone-' : '-desktop-') + k + '.png') }) : null;

  await fresh();
  const secs = await p.evaluate(() => [...document.querySelectorAll('section.slide.apx')].map(s => ({ id: s.id, tier: s.dataset.tier, after: s.dataset.insertAfter, mins: +s.querySelector('.mins').textContent.match(/\d+/)[0] })));
  const all = secs.map(s => s.id), std = secs.filter(s => s.tier !== 'advanced').map(s => s.id);
  for (const [t, k] of Object.entries(want.tiers)) ok(secs.filter(s => s.tier === t).length === k, at + ' has ' + k + ' ' + t + ' sections', secs.filter(s => s.tier === t).length);
  const group = phone ? '#apSeg' : '#tierbar', set = i => p.locator(group + ' button').nth(i).click();
  const panel = async y => { if ((await state()).open !== y) { await p.locator(y ? '#apxBtn' : '.ap-x').click(); await wait(); } };

  /* 1. it opens on Core, in the bar, in view, and stays there when the page scrolls */
  let s = await agree('on arrival', [], want.core); ok(phone ? s.phone === 'Core ' + want.core + ' min' : /^Core/.test(s.pressed[0]) && s.pressed.length === 1, at + ' says Core', [s.pressed, s.phone]); await shot('1-core');
  await p.evaluate(() => scrollTo({ top: 9000, behavior: 'instant' })); await wait();
  ok(await p.evaluate(sel => { const r = document.querySelector(sel).getBoundingClientRect(); return r.width > 40 && r.top >= 0 && r.bottom < 60 && r.left >= 0 && r.right <= innerWidth; }, phone ? '#apxBtn' : '#tierbar'), at + ' the control stays on the screen far down the page');
  ok(await p.evaluate(() => { const r = [...document.querySelectorAll('#topbar>*')].filter(e => e.getClientRects().length).map(e => e.getBoundingClientRect()).filter(x => x.width).sort((x, y) => x.left - y.left); return r.every((x, i) => !i || x.left >= r[i - 1].right - 1) && r[r.length - 1].right <= innerWidth; }), at + ' nothing in the bar overlaps');
  /* 2. the versions, each keeping the reader's place */
  if (phone) await panel(true);
  const fits = () => p.evaluate(() => { const r = [...document.querySelectorAll('#topbar>*')].filter(e => e.getClientRects().length).map(e => e.getBoundingClientRect()).filter(x => x.width).sort((x, y) => x.left - y.left); return r.every((x, i) => !i || x.left >= r[i - 1].right - 1) && r[0].left >= 0 && r[r.length - 1].right <= innerWidth; });
  const anchor = () => p.evaluate(() => { const a = [...document.querySelectorAll('section.slide:not(.apx):not(.apxdiv)')].filter(x => x.getBoundingClientRect().top <= 140).pop(); return [a.id, a.getBoundingClientRect().top]; });
  for (const [i, ids, total, name] of [[1, std, want.standard, 'Standard'], [2, all, want.advanced, 'Advanced'], [0, [], want.core, 'Core']]) {
    const [id, y] = await anchor(); await set(i); await wait(200); s = await agree(name, ids, total);
    if (phone) { await p.setViewportSize({ width: 360, height: 780 }); await wait(60); ok(await fits(), at + ' ' + name + ' fits the bar at 360 px'); await p.setViewportSize({ width: 390, height: 844 }); } ok(await fits(), at + ' ' + name + ' fits the bar');
    if (!phone) ok(Math.abs(await top(id) - y) < 3, at + ' ' + name + ' keeps the place', [y, await top(id)]); ok(s.pressed.length === 1 && s.pressed[0].startsWith(name) && (!phone || s.phone === name + ' ' + total + ' min'), at + ' ' + name + ' is the one pressed', [s.pressed, s.phone]); }
  /* 3. one switch at a time */
  await panel(true); await shot('2-panel');
  for (const x of secs) { const k = p.locator('.ap-r:has(a[href="#' + x.id + '"]) .sw'); const [id, y] = await anchor(); await k.click(); await wait(100); s = await agree('switch ' + x.id + ' on', [x.id], want.core + x.mins);
    ok(!s.pressed.length && (!phone || s.phone === want.core + x.mins + ' min'), at + ' with only ' + x.id + ' no version is pressed', [s.pressed, s.phone]); ok(Math.abs(await top(id) - y) < 3, at + ' switch ' + x.id + ' keeps the place', [y, await top(id)]); await k.click(); await wait(); }
  await agree('every switch off again', [], want.core);
  /* 4. a title adds the section and goes to it */
  for (const x of secs) { await panel(true); await p.locator('.ap-r a[href="#' + x.id + '"]').click(); await wait(200); const y = await top(x.id); ok(y > -5 && y < 80 && !(await state()).open, at + ' the title of ' + x.id + ' closes the panel and goes to it', y); ok(await p.evaluate(i => document.activeElement.closest('section.slide') === document.getElementById(i), x.id), at + ' and takes the focus to ' + x.id); }
  await agree('every title pressed', all, want.advanced); if (SHOTS) { await p.evaluate(i => document.getElementById(i).scrollIntoView({ behavior: 'instant' }), secs[1].id); await wait(200); await shot('3-section'); }
  /* 4b. when the section being read leaves by the picker or its switch, the reader lands on the section it followed */
  const landed = x => p.evaluate(a => { const q = document.getElementById(a).getBoundingClientRect(); return q.bottom > 60 && q.top < innerHeight; }, x.after);
  for (const x of secs) for (const how of ['Core', 'its switch']) {
    if (phone) await panel(true); await set(2); await wait(80); await p.evaluate(i => { const e = document.getElementById(i); scrollTo({ top: e.getBoundingClientRect().top + scrollY + 200, behavior: 'instant' }); }, x.id); await wait(60);
    if (how === 'Core') await set(0); else { await panel(true); await p.locator('.ap-r:has(a[href="#' + x.id + '"]) .sw').click(); }
    await wait(120); ok(await landed(x), at + ' reading ' + x.id + ', then ' + how + ': lands on ' + x.after); await panel(false); }
  if (phone) await panel(true); await set(2); await panel(false); await wait();
  /* 5. Take out goes back to the section it followed */
  for (const x of secs) { await p.locator('#' + x.id + ' .ap-b button').click(); await wait(80); const r = await p.evaluate(a => { const e = document.getElementById(a), q = e.getBoundingClientRect(); return [q.bottom > 0 && q.top < innerHeight, e.contains(document.activeElement)]; }, x.after); ok(r[0] && r[1], at + ' Take out on ' + x.id + ' returns to ' + x.after, r); }
  await agree('every section taken out', [], want.core);
  /* 6. links in the lesson, a link from another page, the same link twice */
  const links = await p.evaluate(() => { const ids = [...document.querySelectorAll('section.slide.apx')].map(x => x.id); return [...document.querySelectorAll('.wrap a[href^="#"], main a[href^="#"], section a[href^="#"]')].map((a, i) => [i, a.getAttribute('href').slice(1), a.closest('#apxPanel')]).filter(l => ids.includes(l[1]) && !l[2]).map(l => l[1]); });
  for (const id of new Set(links)) { await p.evaluate(i => [...document.querySelectorAll('section a[href="#' + i + '"]')].find(a => !a.closest('#apxPanel')).click(), id); await wait(150); const y = await top(id); ok(y > -5 && y < 80, at + ' a link in the lesson opens ' + id, y); }
  ok(links.length > 0, at + ' has links in the lesson to its appendix', links.length);
  for (const x of secs) { await fresh('#' + x.id); const y = await top(x.id); ok(y > -5 && y < 90, at + ' an address ending #' + x.id + ' opens it', y); await agree('address #' + x.id, [x.id], want.core + x.mins); }
  /* 7. the other ways in, Escape, focus, and the panel beside it */
  await fresh();
  await p.locator('.ap-end .btn').scrollIntoViewIfNeeded(); await shot('4-end'); await p.locator('.ap-end .btn').click(); await wait(); ok((await state()).open && await p.evaluate(() => document.activeElement.className === 'ap-x'), at + ' "Open the appendix" opens the panel and moves the focus into it');
  await p.keyboard.press('Escape'); await wait(); ok(!(await state()).open && await p.evaluate(() => !!document.activeElement.closest('.ap-end')), at + ' Escape closes it and gives the focus back');
  if (phone) { await p.locator('#outlineToggle').click(); await wait(250); } await p.locator('#outline .ol-a').click(); await wait(); ok((await state()).open, at + ' the outline\'s Appendix row opens the panel');
  const other = () => p.evaluate(() => document.getElementById('caseModal').classList.contains('open'));
  await p.locator('#caseBtn').click(); await wait(); ok(await other() && !(await state()).open, at + ' Terms and sources takes the place of the appendix');
  await p.locator('#apxBtn').click(); await wait(); ok(!(await other()) && (await state()).open, at + ' the appendix takes the place of Terms and sources');
  if (!phone) { /* Terms and sources stands beside the lesson, so the scenes fit the room it leaves */
    for (const k of ['#caseBtn']) { await p.locator(k).click(); await wait(250); const r = await p.evaluate(() => { const f = document.querySelector('.fr').getBoundingClientRect(), o = document.getElementById('outline').getBoundingClientRect(), q = document.getElementById('caseModal').getBoundingClientRect(); return [f.left >= o.right - 1 && f.width > 800, f.right <= q.left + 1]; }); ok(r[0] && r[1], at + ' the opening scene fits beside the panel of ' + k, r); } }
  /* 8. keyboard only */
  await fresh(); await p.focus(phone ? '#apxBtn' : '#tierbar button:nth-child(2)'); await p.keyboard.press('Enter'); await wait(150);
  if (phone) ok((await state()).open, at + ' Enter opens the panel'); else await agree('Enter on Standard', std, want.standard);
  await panel(true); if (!phone) await set(0); await p.focus('.sw'); await p.keyboard.press('Space'); await wait(); await agree('Space on the first switch', [all[0]], want.core + secs[0].mins);
  /* 9. an answer survives a section leaving and coming back; nothing is stored */
  await p.locator('.ap-r a').first().click(); await wait();
  const pick = p.locator('#' + all[0] + ' .q button.btn:visible').first(); await pick.click(); const lit = () => p.evaluate(i => document.getElementById(i).querySelector('.q-r').innerHTML, all[0]); const was = await lit();
  await p.locator('#' + all[0] + ' .ap-b button').click(); await panel(true); await p.locator('.sw').first().click(); await wait(); ok(await lit() === was, at + ' an answer is still there when its section comes back');
  ok(await p.evaluate(() => { try { return localStorage.length + sessionStorage.length + document.cookie.length === 0; } catch (e) { return true; } }), at + ' stores nothing');
  /* 10. class view keeps the control */
  await panel(false); await p.locator('.cv-b').click(); await wait(250); ok(await p.evaluate(sel => document.querySelector(sel).getClientRects().length > 0 && document.documentElement.scrollWidth <= innerWidth, phone ? '#apxBtn' : '#tierbar'), at + ' class view keeps the control'); await shot('5-class');
  /* 11. the bar holds at every width, in both views, with the longest version name on */
  if (!phone) for (const cv of [true, false]) { if (!cv) await p.locator('.cv-b').click();
    for (const w of [1920, 1440, 1366, 1280, 1201, 1200, 1101, 1100, 1050, 1027, 1010, 1000, 860, 768, 701, 700, 481, 480, 390, 385, 360]) { await p.setViewportSize({ width: w, height: 800 }); await wait(40);
      if (w === 1920) await p.evaluate(() => document.querySelector('#tierbar [data-level="2"]').click()); ok(await fits(), at + ' the bar fits ' + w + ' px' + (cv ? ' in class view' : '')); } }
  /* 12. the order: by drag, by key, across a heading, called off, and put back. The lesson and the outline follow */
  await p.setViewportSize(phone ? { width: 390, height: 844 } : { width: 1366, height: 768 }); await fresh(); if (phone) await panel(true); await set(2); await panel(true);
  const dom = () => p.evaluate(() => [...document.querySelectorAll('section.slide')].map(x => x.id).join()), d0 = await dom();
  const list = () => p.evaluate(() => [...document.querySelectorAll('.ap-r a')].map(x => x.getAttribute('href').slice(1))), row = id => p.locator('.ap-r:has(a[href="#' + id + '"])');
  const follows = async m => { const want = await list(); let got, out; for (let i = 0; i < 20; i++) { got = (await dom()).split(',').filter(x => all.includes(x)); out = (await state()).rows; if (out.join() === want.join()) break; await wait(50); }
    ok(got.join() === want.join(), at + ' ' + m + ': the lesson follows the list', got);
    const seen = await p.evaluate(() => [...document.querySelectorAll('section.slide.apx')].filter(x => x.getClientRects().length).map(x => [x.id, x.getBoundingClientRect().top]).sort((x, y) => x[1] - y[1]).map(x => x[0])); ok(seen.join() === want.join(), at + ' ' + m + ': the sections stand in that order down the page, with no reload', seen); ok(out.join() === want.join(), at + ' ' + m + ': the outline follows the list', out); };
  const drag = async (id, to, below, drop = true) => { await row(id).scrollIntoViewIfNeeded(); const g = await row(id).locator('.ap-g').boundingBox(); await p.mouse.move(g.x + 12, g.y + 20); await p.mouse.down();
    for (let i = 0; i < 60; i++) { const r = await row(id).boundingBox(), t = await to.boundingBox(), l = await p.locator('.ap-l').boundingBox(); let y = t.y + t.height / 2 + (below ? 14 : -14) - r.height / 2 + 30; y = Math.max(l.y + 8, Math.min(l.y + l.height - 8, y)); p.lastY = y; await p.mouse.move(g.x + 12, y); await wait(20); if (await p.evaluate(([a, b, c]) => { const x = document.querySelector('.ap-r:has(a[href="#' + a + '"])'); return !!x.classList.contains('drag') && (c ? x.previousElementSibling : x.nextElementSibling) === b; }, [id, await to.elementHandle(), below])) break; }
    const held = await p.evaluate(a => { const x = document.querySelector('.ap-r:has(a[href="#' + a + '"]) .ap-g').getBoundingClientRect(); return x.top; }, id); ok(p.lastY === undefined || Math.abs(held + 20 - p.lastY) < 3, at + ' the row stays under the pointer', [held + 20, p.lastY]);
    if (drop) { await p.mouse.up(); await wait(150); } };
  ok(await p.locator('.ap-u').isDisabled(), at + ' there is nothing to reset at first');
  await drag(all[0], row(all[2]), true); let o = await list(); ok(o.slice(0, 3).join() === [all[1], all[2], all[0]].join(), at + ' a row dragged down lands under the third', o); await follows('one dragged down');
  if (SHOTS) await shot('6-order');
  await drag(all[0], row(all[1]), false); o = await list(); ok(o.join() === all.join() && await dom() === d0 && await p.locator('.ap-u').isDisabled(), at + ' dragged back by hand, the order is the first one', o);
  const lastH = p.locator('.ap-l h3').last(), lone = secs.filter(x => x.after === secs[secs.length - 1].after);
  await drag(all[1], lastH, true); await follows('one dragged under another heading'); ok(await p.evaluate(([a, c]) => document.getElementById(c).nextElementSibling.id === a, [all[1], lone[0].after]), at + ' it now follows ' + lone[0].after);
  /* reading it there, the outline marks it, and Take out goes to the core section it now follows */
  await panel(false); await p.evaluate(i => document.getElementById(i).scrollIntoView({ behavior: 'instant' }), all[1]); await wait(150); ok(await p.evaluate(i => { const a = [...document.querySelectorAll('#outline [aria-current]')]; return a.length === 1 && a[0].getAttribute('href') === '#' + i; }, all[1]), at + ' the outline marks the moved section');
  const coreMins = await p.evaluate(i => { let n = 0; for (const x of document.querySelectorAll('section.slide')) { if (x.id === i) return n; if (!x.classList.contains('apx')) n += +x.querySelector('.mins').textContent.match(/\d+/)[0]; } }, all[1]); ok((await p.locator('#olMin').textContent()).startsWith(coreMins + ' of '), at + ' the minutes in the outline count to the moved section', coreMins);
  await p.locator('#' + all[1] + ' .ap-b button').click(); await wait(); ok(await p.evaluate(i => document.activeElement.closest('section.slide').id === i, lone[0].after), at + ' Take out goes to the section it now follows'); await panel(true); await row(all[1]).locator('.sw').click(); await wait();
  await p.locator('.ap-u').click(); await wait(); ok(await dom() === d0 && (await list()).join() === all.join(), at + ' Reset order puts all back'); await follows('reset'); await agree('reset keeps what was added', all, want.advanced);
  /* the only row of a group leaves it empty, and it can come back */
  const only = secs.find(x => secs.filter(y => y.after === x.after).length === 1);
  await row(only.id).locator('.ap-g').focus(); await p.keyboard.press('ArrowUp'); await wait(); ok(await p.evaluate(() => [...document.querySelectorAll('.ap-l h3')].some(h => /Drag a section here/.test(getComputedStyle(h, '::after').content))), at + ' an empty group says it can take one'); await follows('one moved by key');
  ok(await p.evaluate(() => document.activeElement.classList.contains('ap-g')) && /^[AB]\d+ is now number \d+ of/.test(await p.locator('.ap-say').textContent()), at + ' the key keeps the focus and says the place'); await p.keyboard.press('ArrowDown'); await wait(); ok(await dom() === d0, at + ' and the other key brings it back');
  await row(all[0]).locator('.ap-g').focus(); await p.keyboard.press('ArrowUp'); await wait(); ok(await dom() === d0, at + ' the first row cannot go above its heading');
  await drag(all[0], row(all[1]), true, false); await p.keyboard.press('Escape'); await wait(); await p.mouse.up(); await wait(); ok(await dom() === d0 && (await list()).join() === all.join() && (await state()).open, at + ' Escape calls a drag off and leaves the panel open');
  ok(await p.evaluate(() => document.activeElement.classList.contains('ap-g')), at + ' and keeps the focus on the handle');
  /* a press that never moves, even where the list would scroll; a second finger; a pointer the browser takes back */
  await p.evaluate(() => { const l = document.querySelector('.ap-l'), g = document.querySelectorAll('.ap-g')[5]; l.scrollTop = 0; l.scrollTop = g.getBoundingClientRect().top + 60 - l.getBoundingClientRect().bottom; });
  { const g = await p.locator('.ap-g').nth(5).boundingBox(); await p.mouse.move(g.x + 12, g.y + 22); await p.mouse.down(); await wait(400); await p.mouse.up(); await wait(); ok(await dom() === d0 && (await list()).join() === all.join(), at + ' a press that does not move changes nothing'); }
  const touch = (type, id, y) => p.evaluate(([t, i, v]) => { const g = document.querySelector('.ap-g'), r = g.getBoundingClientRect(); if (t === 'pointerdown') { g.setPointerCapture = () => {}; window.__y = r.top + 20; } g.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: i, pointerType: 'touch', button: 0, clientX: r.left + 12, clientY: window.__y + v })); }, [type, id, y]);
  await p.evaluate(() => { document.querySelector('.ap-l').scrollTop = 0; window.__g = document.querySelector('.ap-g'); });
  const send = (type, id, y) => p.evaluate(([t, i, v]) => window.__g.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: i, pointerType: 'touch', clientX: 10, clientY: window.__y + v })), [type, id, y]);
  await touch('pointerdown', 71, 0); await send('pointermove', 71, 120); await send('pointerup', 72, 120); ok(await p.locator('.ap-r.drag').count() === 1, at + ' a second finger does not drop the row'); await send('pointercancel', 71, 120); await wait(); ok(await dom() === d0 && (await list()).join() === all.join(), at + ' a pointer taken back puts the row back');
  /* everything else still works in a changed order */
  await touch('pointerdown', 73, 0); await send('pointermove', 73, 120); await send('pointerup', 73, 120); await wait(); ok(await dom() !== d0, at + ' a finger moves a row'); { const turned = await dom();
    const kept = await p.evaluate(() => [...document.querySelectorAll('section.apx .q-r')].map(x => x.closest('section').id + x.innerHTML).sort().join()); await p.locator('.ap-u').click(); await wait(); ok(await p.evaluate(() => [...document.querySelectorAll('section.apx .q-r')].map(x => x.closest('section').id + x.innerHTML).sort().join()) === kept, at + ' answers are kept through a move');
    await row(all[0]).locator('.ap-g').focus(); await p.keyboard.press('ArrowDown'); await wait(); await set(0); await wait(); await agree('Core in a changed order', [], want.core); await set(2); await wait(); await agree('Advanced in a changed order', all, want.advanced); await follows('Advanced in a changed order');
    await row(all[0]).locator('a').click(); await wait(200); ok(Math.abs(await top(all[0])) < 80, at + ' a title still goes to its section in a changed order'); await p.evaluate(i => { location.hash = i; }, all[7]); await wait(250); ok(Math.abs(await top(all[7])) < 80, at + ' so does an address'); await panel(true); await p.locator('.ap-u').click(); await wait(); ok(turned !== d0 && await dom() === d0, at + ' and Reset order still puts all back'); }
  await panel(false); await p.evaluate(i => scrollTo({ top: document.getElementById(i).getBoundingClientRect().top + scrollY + 100, behavior: 'instant' }), lone[0].after); await wait(); await panel(true); { const [id, y] = await anchor(); await row(all[0]).locator('.ap-g').focus(); await p.keyboard.press('ArrowDown'); await wait(200); ok(Math.abs(await top(id) - y) < 3, at + ' a new order keeps the reader where they are', [y, await top(id)]); }
  await fresh(); ok(await dom() === d0, at + ' a reload brings the first order back');
  await p.close();
}
await Promise.all(Object.entries(WANT).flatMap(([l, w]) => [play(l, w, false), play(l, w, true)]).map(x => x.catch(e => ok(false, 'threw', String(e).slice(0, 300)))));
await b.close();
console.log(bad ? bad + ' of ' + n + ' checks failed' : 'PASS  test-picker: ' + n + ' of ' + n);
process.exit(bad ? 1 : 0);
