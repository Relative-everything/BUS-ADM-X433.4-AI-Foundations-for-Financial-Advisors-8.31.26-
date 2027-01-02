/* The right and wrong answers of Session 2, for test-marks.mjs. Runs inside the page. Keys are written from the lesson's
   sources (CLIENTS.md, the CFP Board's order, FACTS.json), not read from the page's own script. */
export const inPage2 = () => {
  const $$ = (s) => [...document.querySelectorAll(s)], w = (ms) => new Promise((r) => setTimeout(r, ms));
  const set = (s, v, only) => { const e = $$(s)[0]; e.value = v; ['input', 'change'].slice(0, only ? 1 : 2).forEach((t) => e.dispatchEvent(new Event(t, { bubbles: true }))); };
  const tap = (h, i) => { const l = $$(h + ' button:not(.vd-i)'); l[i % l.length].click(); }, go = (s) => $$(s)[0].click(), press = (s, i, k = 1) => { for (let j = 0; j < k; j++) $$(s)[i].click(); };
  const rows = (keys, n, h) => (v) => keys.forEach((k, i) => tap(h(i), v === 'right' ? k : (k + 1 + (v + i) % (n - 1)) % n));
  const order = (h) => (v) => [0, 1, 2, 3, 4, 5, 6].forEach((i) => $$(h + ' [data-s="' + (v === 'right' || v === 9 ? i : (i + 1 + v) % 7) + '"]')[0].click());
  /* seven models, cheapest finished task first (FACTS aa-cost-frontier-2026-12) */
  const COST = ['Haiku 5.5', 'Terra', 'Sol', 'Astra', 'Sonnet 5.5', 'Opus 5.5', 'Fable 5.2'];
  /* every: a wrong answer may be wrong all through, so no right mark has to stand beside it. bare: the key alone marks nothing */
  window.T = {
    't-sCase': { n: 4, pick: (v) => { tap('#ceVote', v === 'right' ? 3 : v); tap('#ceMove', v === 'right' ? 1 : [0, 2, 4, 0][v]); }, lock: () => go('#ceGo') },
    't-s0': { n: 2, pick: () => {}, lock: (v) => [1, 2, 0, 1].forEach((k, i) => $$('#brQuiz .qitem')[i].querySelectorAll('.qbtns button')[v === 'right' ? k : (k + 1 + (v + i) % 2) % 3].click()) },
    't-s6b': { n: 5, pick: (v) => { tap('#rdLeast', v === 'right' ? 5 : v); tap('#rdMost', v === 'right' ? 0 : v + 1); }, lock: () => go('#rdLock') },
    't-s9r': { n: 3, every: 1, pick: order('#svA'), lock: () => go('#svLock') },
    't-sDel': { n: 3, pick: (v) => tap('#stPick', v === 'right' ? 2 : [0, 1, 3][v]), lock: () => go('#stLock') },
    't-sDelb': { n: 2, pick: (v) => { const r = v === 'right'; [[0], [0], [0, 1, 2], [0], [0]].forEach((g, gi) => (r ? g : gi === 2 ? [3 + v] : [1 + (v && gi !== 4 ? 1 : v)]).forEach((oi) => $$('.dbopt[data-g="' + gi + '"][data-o="' + oi + '"]')[0].click()));
      const ap = $$('#dbGroups [data-i="0"]').map((b) => b.closest('.pkrow')).filter(Boolean); [0, 0, 1, 1, 1].forEach((k, i) => ap[i].querySelectorAll('button:not(.vd-i)')[r ? k : 1 - k].click()); }, lock: () => go('#dbGo') },
    't-s10': { n: 4, pick: (v) => { tap('#chOne', v === 'right' ? 2 : v); tap('#chTwo', v === 'right' ? 0 : 1 + v % 2); }, lock: () => go('#chLock') },
    't-s10b': { n: 2, pick: rows([0, 1, 0, 2], 3, (i) => '#bin' + i), lock: () => go('#binLock') },
    't-s10p': { n: 3, every: 1, bare: 1, pick: (v) => set('#s10pN', v === 'right' ? 60 : [5, 94, 100][v]), lock: () => go('#s10pLock') },
    /* 9 is the right order with the wrong three kept */
    't-s12s': { n: 2, every: 1, pick: (v) => { order('#svB')(v === 0 ? 9 : v); (v === 0 ? [0, 2, 4] : [1, 3, 5]).forEach((i) => $$('#svB [data-m="' + i + '"]')[0].click()); }, lock: () => go('#svbLock') },
    't-s6': { n: 3, pick: () => {}, each: 4, lock: (v, i) => { if (i) go('#dxNext'); const b = $$('#dxOpts .dxopt'), k = [2, 3, 0, 1][i]; b[v === 'right' ? k : (k + 1 + v % (b.length - 1)) % b.length].click(); }, bare: 1 },
    't-s1': { n: 3, pick: (v) => tap('#s1Pick', v === 'right' ? 3 : v), lock: () => go('#s1Lock') },
    't-s2b': { n: 3, nokey: 1, pick: (v) => tap('#cupOpts', v === 'right' ? 3 : v), lock: () => { go('#cupStart'); $$('#cupRow button')[0].click(); $$('#cupRow button')[1].click(); } },
    't-s2': { n: 2, pick: (v) => [0, 1, 0, 1, 0, 1].forEach((k, i) => $$('#lpRows .mrow')[i].querySelectorAll('button:not(.vd-i)')[v === 'right' || (v === 1 && i) ? k : 1 - k].click()), lock: () => go('#lpLock') },
    't-s3': { n: 3, miss: 1, pick: (v) => (v === 'right' ? [0, 2, 3, 4, 6, 7, 8] : [[1, 5], [0, 1, 2, 3], []][v]).forEach((i) => go('#s3c' + i)), lock: () => go('#s3Lock') },
    't-s4': { n: 2, pick: (v) => tap('#s4Pick', v === 'right' ? 1 : v * 2), lock: () => go('#s4Lock') },
    't-sZ': { n: 2, nokey: 1, pick: () => {}, lock: (v) => [0, 0, 1, 2].forEach((k, i) => $$('#zsQuiz .qitem')[i].querySelectorAll('.qbtns button:not(.vd-i)')[v === 'right' ? k : (k + 1 + (v + i) % 2) % 3].click()) },
    't-s7': { n: 2, nokey: 1, pick: () => {}, lock: (v) => [0, 0, 2, 0, 2, 1, 1].forEach((k, i) => $$('#quiz .qitem')[i].querySelectorAll('.qbtns button:not(.vd-i)')[v === 'right' ? k : (k + 1 + (v + i) % 2) % 3].click()) },
    't-s8': { n: 3, every: 1, bare: 1, pick: (v) => set('#bsN', v === 'right' ? 8 : [0, 3, 15][v]), lock: () => go('#bsLock') },
    't-s11': { n: 3, miss: 1, pick: (v) => (v === 'right' ? [1, 2, 4] : [[0, 3, 5], [0, 1, 2], [5, 2, 4]][v]).forEach((i) => go('#tsList [data-c="' + i + '"]')), lock: () => go('#tsGo') },
    't-s5': { n: 2, bare: 1, pick: (v) => { const names = () => $$('#rkList > *').map((e) => e.textContent), want = v === 'right' ? COST : v ? [...COST].reverse() : null;
      if (!want) { $$('#rkList [data-dn="0"]')[0].click(); return; } want.forEach((m, to) => { for (let at; (at = names().findIndex((x) => x.includes(m))) > to;) $$('#rkList [data-up="' + at + '"]')[0].click(); }); }, lock: () => go('#rkLock') },
  };
  /* an opinion, a plan of the learner's own, or a record: nothing in these is ever marked */
  window.NONE = ['t-s12d', 't-s12b', 't-s12', 't-s12c'];
  const dir = (o) => ['P', 'T', 'C', 'F', 'D'].forEach((k) => set('#drCtl [data-p="' + k + '"]', k in o ? o[k] : 2, 1)), scan = () => set('#gtScan', 100, 1);
  /* each passenger up to i called as the lesson's key has it: 1 is sound; 2 does not scan; 3 wrong flight; 4 yesterday; 5 another name */
  const pass = (i) => { for (let k = 0; k < i; k++) { scan(); if (k) { go('#gtStop'); press('.gt-r', k - 1); } else go('#gtBoard'); go('#gtBoard'); } scan(); }, stop = (k) => { go('#gtStop'); press('.gt-r', k); };
  const note = (n) => n.forEach((k, i) => press('#erNote .er-l', i, k)), home = async () => { set('#erWalk', 200, 1); await w(60); if (!$$('#erA')[0].hidden) { go('#erA'); await w(200); } };
  window.S = {
    bottles: { arrive: () => press('.bt-b', 1), bad: [[0, 'no ok no ok'], [1, 'ok no no ok'], [3, 'ok ok no no']].map(([i, m]) => [() => { press('.bt-b', i); go('#btNot'); }, m]), good: [[() => { press('.bt-b', 2); go('#btNot'); }, 'ok ok ok ok']] },
    directions: { arrive: () => dir({ C: 1 }), bad: [[() => { dir({ P: 0, T: 1, C: 0, F: 0, D: 0 }); go('#drGo'); }, 'no'], [() => { dir({ C: 0 }); go('#drGo'); }, 'no'], [() => { dir({ D: 0 }); go('#drGo'); }, 'no'], [() => { dir({ F: 0 }); go('#drGo'); }, 'half'], [() => { dir({ P: 0 }); go('#drGo'); }, 'half']], good: [[() => { dir({}); go('#drGo'); }, 'ok']] },
    holiday: { arrive: () => press('#hdRows .hd-g', 1, 2), bad: [[() => go('#hdGo'), 'ok no ok no ok no ok'], [() => { [0, 1, 2, 3, 4, 5, 6].forEach((i) => press('#hdRows .hd-g', i)); go('#hdGo'); }, 'no ok no ok no ok no']], good: [[() => { [1, 3, 5].forEach((i) => press('#hdRows .hd-g', i)); go('#hdGo'); }, 'ok ok ok ok ok ok ok']] },
    errand: { arrive: () => { press('#erNote .er-l', 1, 2); set('#erWalk', 50, 1); }, bad: [[home, 'no no no no no no'], [async () => { note([1, 1, 1, 1, 0, 1]); await home(); }, 'ok ok ok ok no ok'], [async () => { note([1, 1, 1, 1, 2, 1]); await home(); }, 'ok ok ok ok half ok']], good: [[async () => { note([1, 1, 1, 1, 1, 1]); await home(); }, 'ok ok ok ok ok ok']] },
    gate: { arrive: scan, bad: [[() => stop(3), 'no'], ...[1, 2, 3, 4].map((i) => [() => { pass2(i); go('#gtBoard'); }, 'no']), [() => { pass2(2); stop(3); }, 'ok half'], [() => { pass2(4); stop(1); }, 'half ok']], good: [[() => go('#gtBoard'), 'ok'], ...[1, 2, 3, 4].map((i) => [() => { pass2(i); stop(i - 1); }, 'ok'])] },
    flatpack: { arrive: () => { set('#fpS', 100, 1); set('#fpW', 100, 1); }, bad: [], good: [] },
  };
  const pass2 = pass;
};
