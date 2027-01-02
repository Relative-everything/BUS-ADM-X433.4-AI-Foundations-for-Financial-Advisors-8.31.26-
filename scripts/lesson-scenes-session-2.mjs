/**
 * lesson-scenes-session-2.mjs: Session 2's six frames, played by test-lesson-scenes.mjs.
 *
 * The expected outcomes come from the scene documents, never from the page's code. Bottles: 3 is Rosa's. Directions:
 * 243 notes; the right door needs the place, what only you know and the finish all at full, so 9 notes reach it, 1 of
 * them with nothing to fix; 216 stop at a wrong place and 18 at a wrong door. Vacation: 1, 3, 5 and 7 may be handed
 * over, 2, 4 and 6 wait. Errand: 2 x 2 x 2 x 2 x 3 x 2 = 96 notes. Gate: passenger 1 is sound; 2 fails on the barcode,
 * 3 the flight, 4 the date, 5 the name. Flat pack, in minutes: shelf 5 (8 if read), wardrobe 60 + 10 + 2 x (redo + 10),
 * or 20 + 60 + 10 when read.
 */
const P = (k) => '#drCtl input[data-p="' + k + '"]';
const settle = (h, re, ms = 6000) => h.p.waitForFunction(([id, src]) => new RegExp(src).test(document.querySelector('.fr[data-scene="' + id + '"] .fr-say').textContent), [h.id, re.source], { timeout: ms }).catch(() => {});
const marks = (h, sel) => h.p.locator(sel).evaluateAll((es) => es.map((e) => e.classList.contains('vd-ok') ? 'ok' : e.classList.contains('vd-no') ? 'no' : e.classList.contains('vd-half') ? 'half' : '-').join());

export const makeT2 = (say) => ({
  bottles: async (h, at) => { await h.key('#btNot'); say(/Turn a bottle first/.test(await h.live()), at + 'no pick before a bottle is turned: ' + await h.live());
    const l = () => h.p.locator('.bt-b').nth(2).getAttribute('aria-label'); if (!/side/.test(await l())) await h.key('.bt-b', 2); say(/side: Rosa Hale, born 1949/.test(await l()), at + 'turned, bottle 3 names Rosa: ' + await l());
    await h.key('#btNot'); await settle(h, /You read the label/); say(/wrong person/.test(await h.live()) && await marks(h, '.bt-b') === 'ok,ok,ok,ok', at + 'bottle 3 is the one: ' + await h.live() + ' ' + await marks(h, '.bt-b')); },
  directions: async (h, at) => { if (/keys/.test(at)) { const c = await h.p.evaluate(() => { const W = window.__walk, o = {}; let bad = 0; for (const P of [0, 1, 2]) for (const T of [0, 1, 2]) for (const C of [0, 1, 2]) for (const F of [0, 1, 2]) for (const D of [0, 1, 2]) { const q = { P, T, C, F, D }, v = W.verdict(q), want = T < 2 || C < 2 ? 'Wrong place' : D < 2 ? 'Wrong door' : P === 2 && F === 2 ? 'ok' : 'half'; if (v[0] !== want && v[1] !== want) bad++; o[want] = (o[want] || 0) + 1; const p = W.plan(q); for (let i = 1; i < p.length; i++) if (!W.edges.some(e => e[0] === p[i - 1] && e[1] === p[i] || e[1] === p[i - 1] && e[0] === p[i])) bad++; } return { o, bad }; });
      say(c.bad === 0 && c.o['Wrong place'] === 216 && c.o['Wrong door'] === 18 && c.o.half === 8 && c.o.ok === 1, at + 'all 243 notes end where the rule says, on real streets: ' + JSON.stringify(c)); }
    await h.key('#drGo'); await settle(h, /not where you meant/); say(/not where you meant/.test(await h.live()), at + 'the first note stops at the station cafe: ' + await h.live());
    for (const [k, v] of [['T', 2], ['C', 2], ['P', 2], ['F', 2]]) await h.set(P(k), v); await settle(h, /wrong door/); say(/wrong door/.test(await h.live()), at + 'without the finish line they stop at a wrong door: ' + await h.live());
    await h.set(P('D'), 2); await settle(h, /Nothing was left/); say(/green door/.test(await h.live()) && await h.p.locator('#drFlag.vd-ok').count() === 1, at + 'every part full reaches the green door: ' + await h.live()); },
  holiday: async (h, at) => { for (const i of [1, 3]) await h.key('#hdRows .hd-g', i); await h.key('#hdGo'); say(/6 of 7 sorted/.test(await h.live()) && await marks(h, '#hdRows .hd-g') === 'ok,ok,ok,ok,ok,no,ok', at + 'paying without you is the one marked wrong: ' + await marks(h, '#hdRows .hd-g'));
    await h.key('#hdGo'); say(await h.p.locator('#hdSeat').isVisible(), at + 'the seats change'); await h.key('#hdGo'); say(await h.p.locator('#hdRows .hd-r').count() === 7 && /Three stay yours/.test(await h.live()), at + 'Anita has seven jobs, three of them hers');
    await h.key('#hdGo'); await h.key('#hdGo'); say(/Place all seven/.test(await h.live()), at + 'no check before all seven are placed: ' + await h.live());
    for (const s of [0, 1, 2, 3, 4, 5, 6]) await h.key('#hdRows .sv-tray [data-s="' + s + '"]');
    await h.key('#hdGo'); say(/All seven, in order/.test(await h.live()), at + 'the seven names in order: ' + await h.live()); },
  errand: async (h, at) => { if (/keys/.test(at)) { const c = await h.p.evaluate(() => { const E = window.__errand; let n = 0, bad = 0; for (const a of [0, 1]) for (const b of [0, 1]) for (const c of [0, 1]) for (const d of [0, 1]) for (const e of [0, 1, 2]) for (const f of [0, 1]) { n++; const r = E.result([a, b, c, d, e, f]).map(x => x[0]).join(), q = (v) => v ? 'ok' : 'no', w = [q(a), q(b), q(c), q(d), e === 2 ? 'half' : q(e), q(f)].join(); if (r !== w) bad++; } return { n, bad }; }); say(c.n === 96 && !c.bad, at + 'each of 96 notes is marked line by line: ' + JSON.stringify(c)); }
    await h.key('#erNote .er-l', 0); await h.set('#erWalk', 200); say(/Six cartons/.test(await h.live()) && await marks(h, '#erNote .er-l') === 'ok,no,no,no,no,no', at + 'a note with only the milk named brings six cartons: ' + await h.live());
    for (const i of [1, 2, 3, 4, 5]) await h.key('#erNote .er-l', i); await h.set('#erWalk', 200); say(/What now/.test(await h.live()) && await h.p.locator('#erA').isVisible(), at + 'the boundary line brings them back to ask: ' + await h.live());
    await h.key('#erA'); await settle(h, /asked once/); say(/did its job/.test(await h.live()) && await marks(h, '#erNote .er-l') === 'ok,ok,ok,ok,ok,ok', at + 'every line written does the job: ' + await h.live()); },
  gate: async (h, at) => { await h.key('#gtBoard'); say(/Sweep the scanner/.test(await h.live()), at + 'nobody boards unscanned');
    for (let i = 0; i < 5; i++) { await h.set('#gtScan', 100); say((i === 1 ? /Red/ : /Green/).test(await h.live()), at + 'the light on pass ' + (i + 1) + ': ' + await h.live());
      if (i === 0 || i === 4) { await h.key('#gtBoard'); say((i ? /name was wrong/ : /Four yeses/).test(await h.live()), at + 'passenger ' + (i + 1) + ' boarded: ' + await h.live()); }
      else { await h.key('#gtStop'); await h.key('#gtParts .gt-r', i - 1); say(/for the right reason/.test(await h.live()), at + 'passenger ' + (i + 1) + ' stopped on part ' + i + ': ' + await h.live()); }
      await h.key('#gtBoard'); }
    say(/4 of 5 called right/.test(await h.live()), at + 'the count at the end: ' + await h.live()); },
  flatpack: async (h, at) => { const say2 = async (s, w, c, re) => { await h.set('#fpS', s); await h.set('#fpW', w); await h.set('#fpR', c); const t = (await h.live()).replace(/\u00a0/g, ' '); say(re.test(t), at + [s, w, c] + ' should read ' + re + ': ' + t); };
    await say2(0, 0, 60, /Shelf 5 min, wardrobe 3 h 30\./); await say2(100, 100, 60, /Shelf 8 min, wardrobe 1 h 30\./); await say2(0, 0, 1, /wardrobe 1 h 32\./); await say2(0, 100, 1, /wardrobe 1 h 30\./); },
});
export const DRAG2 = { bottles: ['.bt-b >> nth=0', .12, 0] };
