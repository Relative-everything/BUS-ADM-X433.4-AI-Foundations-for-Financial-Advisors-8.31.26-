#!/usr/bin/env node
/**
 * verify-browser.mjs — checks 13, 14 and 15 of the migration battery, in a real
 * browser rather than jsdom (jsdom is not installed here; Chromium is, and is
 * strictly stronger: it runs layout, so it can answer the geometry questions
 * jsdom cannot).
 *
 *   13  DOM and handlers: handlers bind, Shift+U present and labelled, tabs work
 *   13b DW-064 negative: Shift+U from inside the first text box must reveal nothing
       (retargeted 2026-10-27, DW-196: the cold-open textarea is gone)
 *   14  flowchart fragment: zero JS errors, zero network requests beyond fonts
 *   14b var() in an SVG presentation attribute: measured, not asserted
 *   15  visual: screenshot at the target width
 *
 * NODE_PATH must point at the global modules (playwright lives there).
 */
import { readFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

/* ESM does not honour NODE_PATH, so playwright is resolved explicitly. Set
   PLAYWRIGHT_PATH if it lives somewhere other than the global npm root. */
import { execSync } from 'node:child_process';
const PW = process.env.PLAYWRIGHT_PATH ||
  join(execSync('npm root -g', { encoding: 'utf8' }).trim(), 'playwright');
const pw = await import(pathToFileURL(join(PW, 'index.js')).href);
const chromium = (pw.chromium || pw.default.chromium);

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const LESSONS = ['index.html', 'session-0.1/index.html', 'session-1/index.html',
                 'session-2/index.html', 'session-3/index.html', 'session-4/index.html',
                 'session-5/index.html',
                 'cases/case-2.html', 'cases/case-3.html', 'cases/case-4.html', 'cases/case-5.html'];
const SHOT = process.env.SHOT_DIR || join(REPO, '.verify-shots');
const WIDTH = 1280;
mkdirSync(SHOT, { recursive: true });

let fails = 0;
const say = (ok, s) => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${s}`); };

const browser = await chromium.launch();
for (const rel of LESSONS) {
  const ctx = await browser.newContext({ viewport: { width: WIDTH, height: 1000 } });
  const page = await ctx.newPage();
  const errors = [], external = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => {
    /* Offline, the one permitted external (Google Fonts, pedagogy R8 as amended
       by D-2026-08-18-1) fails to load. That is the intended degradation, not a
       page error, so it is not counted. */
    if (m.type() === 'error' && !/ERR_(CONNECTION|NAME|INTERNET|NETWORK|BLOCKED)/.test(m.text()))
      errors.push('console: ' + m.text());
  });
  page.on('request', (r) => {
    const u = r.url();
    if (!u.startsWith('file://') && !u.startsWith('data:')) external.push(u);
  });
  await page.goto(pathToFileURL(join(REPO, rel)).href, { waitUntil: 'load' });
  await page.waitForTimeout(400);

  console.log(`\n--- ${rel} ---`);
  say(errors.length === 0, `13  zero JS errors on load` + (errors.length ? `\n        ${errors.slice(0, 4).join('\n        ')}` : ''));

  /* COLE INTERPOLATION, and this is the check that makes preference 3 safe.
     An answer key that reads COLE.notePrincipal instead of typing 20020000
     cannot drift from CASE.md — but a MISSPELLED key gives `undefined`, which
     is not a JS error and renders as a word in a sentence a student is being
     marked against. Reveal everything first (Shift+U is bound later, so the
     reveal-all handlers are invoked directly), then read the rendered text. */
  const interp = await page.evaluate(() => {
    const bad = [];
    const seen = new Set();
    document.querySelectorAll('button,[data-gate]').forEach((b) => { try { b.click(); } catch { /* inert */ } });
    /* script and style bodies are text nodes inside <body>; they are source,
       not rendered text, and a checker that reads them is reading the code it
       is meant to be testing the output of. */
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement && /^(SCRIPT|STYLE|TEMPLATE)$/.test(n.parentElement.tagName)
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      const t = n.nodeValue;
      if (!t || !/\b(undefined|NaN)\b/.test(t)) continue;
      const s = t.replace(/\s+/g, ' ').trim().slice(0, 110);
      if (seen.has(s)) continue;
      seen.add(s); bad.push(s);
    }
    return bad;
  });
  say(interp.length === 0, `13  no "undefined" or "NaN" in rendered text after every control is exercised`
      + (interp.length ? `\n        ${interp.slice(0, 4).join('\n        ')}` : `  [COLE interpolation resolves]`));

  const nonFont = external.filter((u) => !/fonts\.(googleapis|gstatic)\.com/.test(u));
  say(nonFont.length === 0, `14  zero network requests beyond Google Fonts (pedagogy R8)` + (nonFont.length ? `\n        ${nonFont.slice(0, 4).join('\n        ')}` : ` [${external.length} font request(s)]`));

  /* the side panel of a lesson built on the kit (Session 1): two tabs, Terms and Sources, beside the page and never over it */
  if (await page.locator('#caseModal #spS').count()) {
    const sp = await page.evaluate(() => {
      const $ = (id) => document.getElementById(id), m = $('caseModal'), btn = $('caseBtn');
      if (!m.classList.contains('open')) btn.click();
      const open = m.classList.contains('open') && btn.getAttribute('aria-expanded') === 'true', left = document.querySelector('.wrap').getBoundingClientRect().right <= m.getBoundingClientRect().left + 1;
      $('spS').click(); const sources = $('spTerms').classList.contains('sp-off') && !$('spSources').classList.contains('sp-off') && $('spS').tabIndex === 0;
      const li = $('spSources').querySelectorAll('li').length; $('spT').click(); const terms = !$('spTerms').classList.contains('sp-off'), words = $('spTerms').innerText.trim().split(/\s+/).length;
      $('caseClose').click(); return { open, left, sources, li, terms, words, shut: !m.classList.contains('open') };
    });
    say(sp.open && sp.left && sp.shut, `13  side panel opens beside the page from the topbar button, and closes`);
    say(sp.sources && sp.terms && sp.li > 5 && sp.words > 40, `13  side panel tabs switch: ${sp.words} words of terms, ${sp.li} sources`);
  } else {
  /* case modal + Structure tab */
  const modal = await page.evaluate(() => {
    const btn = document.getElementById('caseBtn');
    const m = document.getElementById('caseModal');
    if (!btn || !m) return { ok: false, why: 'no caseBtn or caseModal' };
    /* The button is a toggle since 2026-11-29 (D-148), and every control on the page has
       already been pressed once by this point, so read the state before pressing. */
    if (!m.classList.contains('open')) btn.click();
    const open = m.classList.contains('open');
    const tf = document.getElementById('caseTabFacts'), ts = document.getElementById('caseTabStruct');
    if (!tf || !ts) return { ok: false, why: 'no case tabs' };
    ts.click();
    const structVisible = !document.getElementById('casePanelStruct').classList.contains('case-off');
    const factsHidden = document.getElementById('casePanelFacts').classList.contains('case-off');
    const svgs = document.querySelectorAll('#casePanelStruct svg').length;
    const titles = document.querySelectorAll('#casePanelStruct svg title').length;
    const descs = document.querySelectorAll('#casePanelStruct svg desc').length;
    const stamp = (document.querySelector('.case-stamp') || {}).textContent || '';
    const focusable = ts.tabIndex === 0;
    tf.click();
    return { ok: true, open, structVisible, factsHidden, svgs, titles, descs, stamp: stamp.trim(), focusable };
  });
  say(modal.ok && modal.open, `13  case modal opens from the topbar button` + (modal.why ? `  (${modal.why})` : ''));
  say(modal.ok && modal.structVisible && modal.factsHidden, `13  Structure tab switches panels`);
  say(modal.svgs === 2 && modal.titles === 2 && modal.descs === 2,
      `14  flowchart: ${modal.svgs} SVG, ${modal.titles} <title>, ${modal.descs} <desc> preserved`);
  say(/^Case v5\.0 [0-9a-f]{7}$/.test(modal.stamp), `13  version stamp rendered: "${modal.stamp}"`);
  say(modal.focusable === true, `13  Structure tab is keyboard reachable (tabIndex 0 when selected)`);
  }

  /* Shift+U override */
  const ovr = await page.evaluate(() => {
    const el = [...document.querySelectorAll('span,div,kbd')]
      .find((n) => n.children.length <= 2 && /shift\s*\+?\s*u/i.test(n.textContent) && n.textContent.length < 80);
    return { label: el ? el.textContent.replace(/\s+/g, ' ').trim() : null,
             id: el ? el.id : null,
             hidden: document.querySelectorAll('.hidden').length,
             text: el ? el.textContent : '' };
  });
  await page.keyboard.down('Shift'); await page.keyboard.press('KeyU'); await page.keyboard.up('Shift');
  await page.waitForTimeout(200);
  const after = await page.evaluate(() => ({
    hidden: document.querySelectorAll('.hidden').length,
    ovrText: (document.getElementById('ovr') || document.getElementById('pnum') || {}).textContent || '',
    bothPanels: [['casePanelFacts', 'case-off', 'casePanelStruct'], ['spTerms', 'sp-off', 'spSources']].some(([x, off, y]) => { const p = document.getElementById(x); return p && !p.classList.contains(off) && !document.getElementById(y).classList.contains(off); }),
  }));
  /* A lesson whose source binds no shiftKey handler carries no override at
     all (session-2 since 2026-09-13, on the instructor's instruction; DW-116).
     The two override assertions do not apply there; the case-tab assertion
     below still does, because pressing the keys must still do nothing. */
  const hasOverride = /shiftKey\s*&&\s*\(e\.key===?'U'/.test(readFileSync(join(REPO, rel), 'utf8'));
  if (rel === 'index.html') {
    console.log('      13  hub carries no answer panels, so no Shift+U override is expected');
  } else if (!hasOverride) {
    console.log(`      13  ${rel} carries no Shift+U override (removed 2026-09-13, DW-116); the two override assertions do not apply`);
  } else {
    say(!!(ovr.label && /shift\s*\+?\s*u/i.test(ovr.label)),
        `13  Shift+U override visibly labelled${ovr.id ? ` (#${ovr.id})` : ''}: "${ovr.label}"`);
    /* the label after the press is "Every key shown" under the 2026-12-10 control standard; older pages still say "revealed" */
    say(after.hidden < ovr.hidden || /revealed|every key shown/i.test(after.ovrText),
        `13  Shift+U reveals (.hidden ${ovr.hidden} -> ${after.hidden}, badge "${after.ovrText.trim()}")`);
  }
  say(!after.bothPanels, `13  Shift+U does not reveal both side-panel tabs at once`);

  /* handlers actually bound */
  const bound = await page.evaluate(() => {
    const btns = [...document.querySelectorAll('button')];
    const dead = btns.filter((b) => !b.onclick && !b.getAttribute('onclick') && b.type !== 'submit');
    return { total: btns.length, dead: dead.length };
  });
  console.log(`      13  ${bound.total} buttons present (${bound.dead} without an inline handler; addEventListener is not introspectable)`);

  /* 14b measured: does var() in an SVG presentation attribute actually resolve? */
  const varTest = await page.evaluate(() => {
    const el = document.querySelector('svg [fill^="var("], svg [stroke^="var("]');
    if (!el) return null;
    const prop = el.getAttribute('fill') ? 'fill' : 'stroke';
    const computed = getComputedStyle(el)[prop];
    return { attr: el.getAttribute(prop), computed };
  });
  if (varTest) console.log(`      14b var() in SVG presentation attribute MEASURED: ${varTest.attr} -> computed ${varTest.computed}`);

  /* geometry: any text outside its viewBox */
  const outside = await page.evaluate(() => {
    const bad = [];
    document.querySelectorAll('svg[viewBox]').forEach((svg) => {
      if (!svg.getBoundingClientRect().width) return;      /* not laid out */
      const vb = svg.getAttribute('viewBox').split(/[\s,]+/).map(Number);
      const [vx, vy, vw, vh] = vb;
      svg.querySelectorAll('text').forEach((t) => {
        let b; try { b = t.getBBox(); } catch { return; }   /* rendered box, transforms applied */
        if (!b.width && !b.height) return;
        /* getCTM() maps to the SVG VIEWPORT (rendered pixels), not to user
           space, so comparing its output against the viewBox compared two
           different units and flagged every label past viewBox_width / scale.
           The matrix that lands in user space is the element's screen matrix
           relative to the svg's own. getBBox() is already in user space, so
           with no transform on the element the two agree. */
        let m = null;
        try {
          const st = t.getScreenCTM && t.getScreenCTM(), ss = svg.getScreenCTM && svg.getScreenCTM();
          if (st && ss) m = ss.inverse().multiply(st);
        } catch { m = null; }
        const x0 = m ? b.x * m.a + b.y * m.c + m.e : b.x;
        const y0 = m ? b.x * m.b + b.y * m.d + m.f : b.y;
        const x1 = m ? (b.x + b.width) * m.a + (b.y + b.height) * m.c + m.e : b.x + b.width;
        const y1 = m ? (b.x + b.width) * m.b + (b.y + b.height) * m.d + m.f : b.y + b.height;
        const lo = (a, c) => Math.min(a, c), hi = (a, c) => Math.max(a, c);
        if (lo(x0, x1) < vx - 2 || lo(y0, y1) < vy - 2 || hi(x0, x1) > vx + vw + 2 || hi(y0, y1) > vy + vh + 2)
          bad.push(`"${t.textContent.slice(0, 28)}" box ${lo(x0,x1).toFixed(0)},${lo(y0,y1).toFixed(0)} to ${hi(x0,x1).toFixed(0)},${hi(y0,y1).toFixed(0)} outside viewBox ${vb.join(' ')}`);
      });
    });
    return bad;
  });
  /* Standing count, re-measured 2026-09-21 after the unit bug above was fixed.
     The old numbers (0, 12, 32, 64, 11, 3) were inflated 5x to 60x by comparing
     rendered pixels against viewBox units: every label past viewBox_width over
     the render scale counted, whether or not it was really outside. In user
     space every page measures zero, rotated axis labels included, so the
     allowance is zero and any text genuinely drawn outside its viewBox now
     fails. The check still fails on a REGRESSION against these numbers, and the
     standing count is reported either way. */
  const BASELINE = { 'index.html': 0, 'session-0.1/index.html': 0, 'session-1/index.html': 0,
                     'session-2/index.html': 0, 'session-3/index.html': 0, 'session-4/index.html': 0,
                     'session-5/index.html': 0, 'cases/case-2.html': 0,
                     'cases/case-3.html': 0, 'cases/case-4.html': 0, 'cases/case-5.html': 0 };
  const base = BASELINE[rel] ?? 0;
  say(outside.length <= base,
      `14b SVG text outside viewBox: ${outside.length} (pre-migration baseline ${base}, no regression)` +
      (outside.length > base ? `\n        ${outside.slice(0, 4).join('\n        ')}` : ''));

  /* horizontal overflow of the page body */
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2);
  say(!overflow, `15  no horizontal page overflow at ${WIDTH}px`);

  await page.screenshot({ path: join(SHOT, rel.replace(/\//g, '_') + '.png'), fullPage: false });

  /* session-1 widget drives. The blanket click pass above has already mangled
     widget state, so these re-load the page and work it through the page's own
     controls, the way a student would. */
  if (rel === 'session-1/index.html') {
    await page.goto(pathToFileURL(join(REPO, rel)).href, { waitUntil: 'load' });
    await page.waitForTimeout(400);

    /* s08: the card sort is one lock (control standard, instructor decision 2026-12-10).
       The lock is live from the start and declines in words until all eight are placed,
       opening nothing; the lock reports the count and opens all eight key rows with the
       learner's bucket beside each; a second press changes nothing. The lines stay live
       after the lock (instructor, 2026-12-28: a scene never locks).
       On a fresh page the show button opens the key with no bucket and earns no cue. */
    const cs = await page.evaluate(() => {
      const $ = (id) => document.getElementById(id);
      const res = {};
      const key = CARDSORT.cards.map((d) => d.b);
      res.deck = document.querySelectorAll('.cscard').length;
      res.hiddenAtLoad = $('csKey').classList.contains('hidden') && $('csKeyBody').querySelectorAll('.cskrow').length === 0;
      res.lockLiveAtLoad = $('csCheck').disabled === false && $('csCheck').hasAttribute('data-empty');
      $('csCheck').click();
      res.declined = $('csOut').textContent;
      res.sealedAfterDecline = $('csKey').classList.contains('hidden');
      const placeVia = (i, b) => {
        document.querySelector('.cscard[data-c="' + i + '"]').click();
        $(b === 0 ? 'csTo0' : 'csTo1').click();
      };
      key.forEach((b, i) => { if (i > 0) placeVia(i, b); }); /* seven placed, all right */
      $('csCheck').click();
      res.seven = $('csOut').textContent;
      res.sealedAtSeven = $('csKey').classList.contains('hidden') && $('csKeyBody').querySelectorAll('.cskrow').length === 0;
      placeVia(0, 1 - key[0]);                               /* the eighth placed wrong */
      res.readyWhenComplete = !$('csCheck').hasAttribute('data-empty');
      $('csCheck').click();
      res.locked = $('csOut').textContent;
      res.revealed = !$('csKey').classList.contains('hidden');
      res.keyRows = $('csKeyBody').querySelectorAll('.cskrow').length;
      res.marks = $('csKeyBody').querySelectorAll('.mk2').length;
      res.live = [...document.querySelectorAll('.cscard')].every((c) => !c.disabled) && $('csCheck').disabled && $('csShow').disabled;
      res.gateDone = document.querySelector('[data-gate="g13"]').classList.contains('done');
      $('csCheck').click();
      res.again = $('csOut').textContent;
      return res;
    });
    say(cs.deck === 8 && cs.hiddenAtLoad && cs.lockLiveAtLoad, `s08 card sort renders 8 cards, the key sealed and the lock live`);
    say(/^Nothing placed yet\. Place all eight first, or use the other button/.test(cs.declined) && cs.sealedAfterDecline,
        `s08 an empty lock is declined in words and opens nothing (got "${cs.declined}")`);
    say(/^7 of 8 placed\. Place the other one first/.test(cs.seven) && cs.sealedAtSeven,
        `s08 seven placed is declined and the key stays sealed and unrendered (got "${cs.seven}")`);
    say(cs.readyWhenComplete && cs.locked === 'Locked. 7 of 8 match the key.' && cs.revealed && cs.keyRows === 8 && cs.marks === 8 && cs.live && cs.gateDone,
        `s08 the lock leaves the lines live, reports the count and opens all 8 key rows with the bucket beside each (got "${cs.locked}")`);
    say(cs.again === cs.locked, `s08 a second press changes nothing`);
    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(400);
    const csh = await page.evaluate(() => {
      const $ = (id) => document.getElementById(id);
      $('csShow').click();
      return { out: $('csOut').textContent, open: !$('csKey').classList.contains('hidden'), rows: $('csKeyBody').querySelectorAll('.cskrow').length,
        marks: $('csKeyBody').querySelectorAll('.mk2').length, lockOff: $('csCheck').disabled, cue: document.querySelector('[data-gate="g13"]').classList.contains('done') };
    });
    say(csh.open && csh.rows === 8 && csh.marks === 0 && csh.lockOff && !csh.cue && csh.out === 'Key shown. No sort was locked.',
        `s08 the show button opens the key with no bucket, closes the lock and earns no cue`);

    /* s02: the sampler's weights render as percentages only at runtime, so a
       source grep can never see a retired Part K figure enter the DOM (the
       DW-063 defect class). Step the widget through every distribution, plus
       a reset, and assert (a) the retired render forms never appear, (b) each
       rendered distribution sums to 100 and is ranked non-increasing, which is
       what catches a future COLE.discount move that outruns the hand-typed
       tail of S2[1]. The banned strings are composed, never spelled, so this
       file stays clean under verify-migration check 1. */
    const samp = await page.evaluate(() => {
      const banned = [(30 + 1) + '%', (30 + 1) + ' years'];
      const bad = [];
      const scan = (step) => {
        const text = document.body.innerText;
        for (const b of banned) if (text.indexOf(b) !== -1) bad.push('step ' + step + ': renders ' + b);
        const pv = [...document.querySelectorAll('#s2dist .pv')].map((e) => parseInt(e.textContent, 10));
        if (pv.length) {
          const sum = pv.reduce((a, v) => a + v, 0);
          if (sum < 99 || sum > 101) bad.push('step ' + step + ': weights sum to ' + sum);
          for (let i = 1; i < pv.length; i++) if (pv[i] > pv[i - 1]) bad.push('step ' + step + ': rank order broken at ' + i);
        }
      };
      const one = () => { const r = document.querySelector('#s2dist .drow'); if (r) r.click(); };
      /* The five channels are open from arrival (2026-12-28); the reset arrow takes the boat back. */
      const drawn = document.querySelectorAll('#s2dist .drow').length;
      document.querySelector('.rs[data-reset="scene-canoe"]').click();
      scan('0');
      for (let i = 1; i <= 6; i++) { one(); scan(String(i)); }
      document.querySelector('.rs[data-reset="scene-canoe"]').click();
      scan('0 after reset');
      return { bad, drawn, placed: document.getElementById('s2count').textContent };
    });
    say(samp.bad.length === 0 && samp.placed === '0' && samp.drawn === 5,
        `s02 no retired Part K figure renders, and every distribution sums to 100 ranked (8 states)` +
        (samp.bad.length ? `\n        ${samp.bad.slice(0, 4).join('\n        ')}` : ''));
  }
  await ctx.close();
}

/* ---------------------------------------------------------------- 13b DW-064
   The instructor override must not fire from inside a typing surface. The
   reproduction is audit/AUDIT-2026-09-03.md section 2, driven in Chromium on all
   five lessons: with focus in the key box (session-0.1, session-1) or the
   cold-open textarea (session-2 to session-4), Shift+U cleared every .hidden
   element and marked 12 to 18 gates. session-2's cold-open textarea is the first
   thing the room types into on 2026-09-14, which is why this is a standing test
   and not a one-off measurement.

   Each lesson gets its own fresh context: the battery above clicks every button
   and every gate on the page, so by the end there is nothing withheld left to
   measure. The signature covers all five reveal mechanisms, because the eight
   handlers do not share one -- .hidden stripping and gate marking (session-0.1,
   session-1), .qfb/.fbx display and #sortKey (session-2), body.reveal and
   .keyhide (session-3), .ansk/.lbox (session-4). */
const REVEAL_SIGNATURE = () => ({
  hidden: document.querySelectorAll('.hidden').length,
  gatesDone: document.querySelectorAll('[data-gate].done').length,
  anskShown: document.querySelectorAll('.ansk.show').length,
  lboxLit: document.querySelectorAll('.lbox.lit').length,
  keyhideShown: [...document.querySelectorAll('.keyhide')].filter((e) => e.style.display === 'block').length,
  bodyReveal: document.body.classList.contains('reveal'),
  panelsShown: [...document.querySelectorAll('.qfb,.fbx')].filter((e) => e.style.display === 'block').length,
  sortKeyOpen: !!(document.getElementById('sortKey') && document.getElementById('sortKey').disabled === false),
  ovr: ((document.getElementById('ovr') || document.getElementById('pnum') || {}).textContent || '')
    .replace(/\s+/g, ' ').trim(),
});
const TYPING = 'textarea, input[type="text"]';

{
  console.log(`\n--- 13b  Shift+U from inside a text box (DW-064) ---`);
  /* DW-196 (2026-10-27): the cold open and its #coldPrompt textarea left every lesson
     in the 2027-term rebuild, so the old "first, then coldPrompt" pair tested nothing.
     One target per page now: the first textarea or input[type="text"] a reader can
     type into. A candidate is scrolled into view and focused; where every candidate
     sits in a panel that is closed at load (session-4's console body, session-5's
     answer-key fields), the panel is opened the way the page opens it (its
     aria-controls button) or, failing that, by lifting the hiding class, and the
     line says so. A page with no text input at all is a skip with the count. */
  for (const rel of LESSONS) {
    if (rel === 'index.html') {
      console.log('      13b hub carries no override handler and no answer panels; nothing to guard');
      continue;
    }
    const ctx = await browser.newContext({ viewport: { width: WIDTH, height: 1000 } });
    const page = await ctx.newPage();
    await page.goto(pathToFileURL(join(REPO, rel)).href, { waitUntil: 'load' });
    await page.waitForTimeout(400);

    const target = await page.evaluate((sel) => {
      const cands = [...document.querySelectorAll(sel)];
      const tryFocus = (el) => { el.scrollIntoView({ block: 'center' }); el.focus(); return document.activeElement === el; };
      const describe = (el, skipped, opened) => ({ id: el.id || null, tag: el.tagName, value: el.value, skipped, of: cands.length, opened });
      /* pass 1: as the page loads */
      for (let i = 0; i < cands.length; i++) if (tryFocus(cands[i])) return describe(cands[i], i, []);
      /* pass 2: open whatever hides the candidate, nearest ancestor first */
      for (let i = 0; i < cands.length; i++) {
        const el = cands[i], opened = [];
        for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
          const cs = getComputedStyle(a);
          const closed = cs.display === 'none' || cs.visibility === 'hidden' || (a.tagName === 'DETAILS' && !a.open);
          if (!closed) continue;
          const btn = a.id ? document.querySelector(`[aria-controls="${a.id}"]`) : null;
          if (btn) { btn.click(); opened.push(`#${a.id} via its button`); }
          if (a.tagName === 'DETAILS') { a.open = true; opened.push(`<details${a.id ? '#' + a.id : ''}>`); }
          const still = getComputedStyle(a);
          if (still.display === 'none' || still.visibility === 'hidden') {
            if (a.classList.contains('hidden')) a.classList.remove('hidden');
            if (getComputedStyle(a).display === 'none') a.style.display = 'block';
            if (getComputedStyle(a).visibility === 'hidden') a.style.visibility = 'visible';
            opened.push(`${a.tagName.toLowerCase()}${a.id ? '#' + a.id : ''} by lifting its hiding style`);
          }
        }
        if (tryFocus(el)) return describe(el, i, opened);
      }
      return { none: true, of: cands.length };
    }, TYPING);

    if (target.none) {
      console.log(`      13b ${rel} has no ${target.of ? 'focusable ' : ''}text box (${target.of} textarea/input[type=text] candidate(s)); skipped`);
      await ctx.close();
      continue;
    }

    const before = await page.evaluate(REVEAL_SIGNATURE);
    await page.keyboard.down('Shift'); await page.keyboard.press('KeyU'); await page.keyboard.up('Shift');
    await page.waitForTimeout(200);
    const after = await page.evaluate(REVEAL_SIGNATURE);
    const typed = await page.evaluate((id) => (id ? (document.getElementById(id) || {}).value : null), target.id);

    const moved = Object.keys(before).filter((k) => String(before[k]) !== String(after[k]));
    say(moved.length === 0,
        `13b ${rel} Shift+U in #${target.id || target.tag} reveals nothing `
        + `(.hidden ${before.hidden}, gates ${before.gatesDone} done, badge "${before.ovr}"`
        + `${target.skipped ? `, ${target.skipped} earlier box(es) unfocusable at load` : ''}`
        + `${target.opened.length ? `; opened ${target.opened.join(', ')}` : ''})`
        + (moved.length ? `\n        moved: ${moved.map((k) => `${k} ${before[k]} -> ${after[k]}`).join(', ')}` : ''));
    if (typed !== null && typed !== undefined) {
      console.log(`      13b the U lands in the box instead: value "${String(typed).slice(-8)}"`);
    }
    await ctx.close();
  }
}

/* the flowchart fragment on its own, with no lesson around it */
{
  const ctx = await browser.newContext({ viewport: { width: WIDTH, height: 1000 } });
  const page = await ctx.newPage();
  const errors = [], external = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('request', (r) => { const u = r.url(); if (!u.startsWith('file://') && !u.startsWith('data:')) external.push(u); });
  const frag = readFileSync(join(REPO, 'scripts/case-flowchart.html'), 'utf8');
  await page.setContent(`<!doctype html><meta charset="utf-8"><body>${frag}`, { waitUntil: 'load' });
  await page.waitForTimeout(300);
  console.log(`\n--- scripts/case-flowchart.html (standalone) ---`);
  say(errors.length === 0, `14  zero JS errors` + (errors.length ? `: ${errors[0]}` : ''));
  say(external.length === 0, `14  zero network requests` + (external.length ? `: ${external[0]}` : ''));
  say(!/<script|unpkg|cdn\.|https?:\/\/[^"']*\.(js|css)/i.test(frag), `14  no <script>, unpkg or CDN reference in the source`);
  const g = await page.evaluate(() => {
    const svgs = [...document.querySelectorAll('svg')];
    return { n: svgs.length, titles: document.querySelectorAll('svg title').length,
             descs: document.querySelectorAll('svg desc').length,
             wider: svgs.some((s) => s.getBoundingClientRect().width > document.documentElement.clientWidth + 2) };
  });
  say(g.n === 2 && g.titles === 2 && g.descs === 2, `14  2 sheets, ${g.titles} <title>, ${g.descs} <desc>`);
  say(!g.wider, `15  flowchart fits ${WIDTH}px without overflowing`);
  await page.screenshot({ path: join(SHOT, 'flowchart.png'), fullPage: true });
  await ctx.close();
}

await browser.close();
console.log(`\nsummary: ${fails} failure(s). Screenshots in ${SHOT}`);
process.exit(fails ? 1 : 0);
