#!/usr/bin/env node
/**
 * test-case-viewer.mjs — the case-facts viewer, exercised in a real browser.
 *
 * verify-browser.mjs already asserts that the panel opens and that the tabs
 * switch. It says nothing about the parts a keyboard reader depends on, and
 * nothing about the second affordance.
 *
 * Until 2026-11-29 the viewer was a modal dialog and this file asserted a veil
 * and a focus trap. It is now a docked panel beside the lesson
 * (docs/changes/2026-11-29-declutter), so the assertions are the opposite ones:
 * nothing on the page is hidden, focus can leave, and the page makes room.
 *
 * Every assertion below is measured against the rendered page. Nothing here
 * reads the source and concludes the behaviour from it.
 *
 *   NODE_PATH=$(npm root -g) node scripts/test-case-viewer.mjs
 *
 * pedagogy R8: the page under test must reach the network for nothing, and the
 * new-tab affordance is checked against that rather than exempted from it.
 */
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execSync } from 'node:child_process';

const PW = process.env.PLAYWRIGHT_PATH ||
  join(execSync('npm root -g', { encoding: 'utf8' }).trim(), 'playwright');
const pw = await import(pathToFileURL(join(PW, 'index.js')).href);
const chromium = (pw.chromium || pw.default.chromium);

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const LESSONS = ['index.html', 'session-0.1/index.html', 'session-1/index.html',
                 'session-2/index.html', 'session-3/index.html', 'session-4/index.html',
                 'session-5/index.html',
                 'cases/case-1.html', 'cases/case-2.html', 'cases/case-3.html', 'cases/case-4.html', 'cases/case-5.html'];

let fails = 0;
const say = (ok, s, detail) => {
  if (!ok) fails++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${s}${!ok && detail ? `\n        ${detail}` : ''}`);
};

const browser = await chromium.launch();
for (const rel of LESSONS) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(pathToFileURL(join(REPO, rel)).href, { waitUntil: 'load' });
  await page.waitForTimeout(250);
  console.log(`\n--- ${rel} ---`);

  const pre = await page.evaluate(() => ({
    hiddenBefore: [...document.body.children].filter((e) => e.getAttribute('aria-hidden') === 'true').length }));

  /* ---- V1 one entry point, in persistent chrome, reachable by keyboard ---- */
  const entry = await page.evaluate(() => {
    const b = document.getElementById('caseBtn');
    if (!b) return null;
    const cs = getComputedStyle(b);
    const bar = b.closest('#topbar,[class*="topbar"],[class*="tb"]');
    return { tag: b.tagName, text: b.textContent.trim(), tabIndex: b.tabIndex,
             pos: cs.position, fixedAncestor: !!bar || cs.position === 'fixed',
             controls: b.getAttribute('aria-controls'), expanded: b.getAttribute('aria-expanded'),
             count: document.querySelectorAll('#caseBtn').length };
  });
  say(!!entry && entry.count === 1 && entry.tag === 'BUTTON' && entry.tabIndex >= 0,
      `V1  exactly one entry point, a real button in the tab order: "${entry && entry.text}"`,
      JSON.stringify(entry));
  say(!!entry && entry.fixedAncestor,
      `V1  the entry point is persistent chrome, not something to scroll back to (position: ${entry && entry.pos})`);
  say(!!entry && entry.controls === 'caseModal' && entry.expanded === 'false',
      `V1  entry point names the panel it controls and says it is collapsed (aria-controls, aria-expanded="false")`);

  /* ---- V2 the panel announces itself as a region, and veils NOTHING ------ */
  await page.evaluate(() => document.getElementById('caseBtn').focus());
  await page.keyboard.press('Enter');
  await page.waitForTimeout(120);
  const opened = await page.evaluate(() => {
    const m = document.getElementById('caseModal');
    const kids = [...document.body.children].filter((e) => e !== m);
    return {
      open: m.classList.contains('open'),
      role: m.getAttribute('role'), modal: m.getAttribute('aria-modal'),
      label: m.getAttribute('aria-label'),
      expanded: document.getElementById('caseBtn').getAttribute('aria-expanded'),
      hiddenNow: [...document.body.children].filter((e) => e.getAttribute('aria-hidden') === 'true').length,
      focusInside: m.contains(document.activeElement),
      focusId: document.activeElement && document.activeElement.id,
    };
  });
  say(opened.open && opened.expanded === 'true', `V2  Enter on the entry point opens the panel and the button says expanded`);
  say(opened.role === 'complementary' && opened.modal === null && !!opened.label,
      `V2  role="complementary", no aria-modal, and a label: "${opened.label}"`);
  say(opened.hiddenNow === pre.hiddenBefore,
      `V2  opening the panel hides nothing on the page from a screen reader`);
  say(opened.focusInside, `V2  focus moves into the panel on open (#${opened.focusId})`);

  /* ---- V3 the page beside the panel stays in use ------------------------- */
  const geo = await page.evaluate(() => {
    const m = document.getElementById('caseModal').getBoundingClientRect();
    const bar = document.getElementById('topbar');
    const flow = document.querySelector('main,.wrap,section.slide,section');
    const fr = flow ? flow.getBoundingClientRect() : null;
    return { left: Math.round(m.left), right: Math.round(m.right), top: Math.round(m.top), vw: innerWidth,
             barBottom: bar ? Math.round(bar.getBoundingClientRect().bottom) : 0,
             flowRight: fr ? Math.round(fr.right) : null,
             docked: document.body.classList.contains('case-docked') };
  });
  say(geo.right === geo.vw && geo.left >= geo.vw * 0.5 && geo.top >= geo.barBottom,
      `V3  the panel is docked on the right, under the bar (left ${geo.left}, top ${geo.top}, viewport ${geo.vw})`);
  say(geo.docked && (geo.flowRight === null || geo.flowRight <= geo.left + 1),
      `V3  at 1280px the page makes room: its content ends at ${geo.flowRight}, the panel starts at ${geo.left}`);

  /* Focus is NOT trapped. Tab well past the panel's last stop and focus must
     be able to leave it for the page. */
  const stopsN = await page.evaluate(() => {
    const m = document.getElementById('caseModal');
    return [...m.querySelectorAll('a[href],button,input,select,textarea,[tabindex]')]
      .filter((e) => !e.disabled && !e.hasAttribute('hidden') &&
                     e.getAttribute('tabindex') !== '-1' && (e.offsetWidth || e.offsetHeight)).length;
  });
  say(stopsN >= 2, `V3  ${stopsN} focus stops inside the panel`);
  let left = false;
  for (let i = 0; i < stopsN + 6 && !left; i++) {
    await page.keyboard.press('Tab');
    left = await page.evaluate(() => !document.getElementById('caseModal').contains(document.activeElement));
  }
  const stillOpen = await page.evaluate(() => document.getElementById('caseModal').classList.contains('open'));
  say(left && stillOpen, `V3  Tab walks out of the panel into the page, and the panel stays open`);

  /* ---- V4 Escape closes it from inside, and focus goes back -------------- */
  await page.keyboard.press('Escape');
  const escOutside = await page.evaluate(() => document.getElementById('caseModal').classList.contains('open'));
  say(escOutside, `V4  Escape pressed in the page leaves the panel open`);
  await page.evaluate(() => { document.getElementById('caseCloseTop').click(); document.getElementById('caseBtn').focus(); });
  await page.keyboard.press('Enter');
  await page.waitForTimeout(120);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(120);
  const closed = await page.evaluate(() => {
    const m = document.getElementById('caseModal');
    return { open: m.classList.contains('open'),
             focusId: document.activeElement && document.activeElement.id,
             expanded: document.getElementById('caseBtn').getAttribute('aria-expanded'),
             docked: document.body.classList.contains('case-docked') };
  });
  say(!closed.open && closed.expanded === 'false' && !closed.docked, `V4  Escape pressed inside the panel closes it and the page takes its width back`);
  say(closed.focusId === 'caseBtn', `V4  focus returns to the control that opened it (landed on "#${closed.focusId}")`);

  /* ---- V5 the entry point is a toggle; a Close control sits at the top --- */
  const again = await page.evaluate(() => {
    const m = document.getElementById('caseModal'), b = document.getElementById('caseBtn');
    b.click(); const wasOpen = m.classList.contains('open');
    b.click(); const closedByButton = !m.classList.contains('open');
    b.click();
    const top = document.getElementById('caseCloseTop');
    const r = top ? top.getBoundingClientRect() : null, mr = m.getBoundingClientRect();
    const nearTop = !!r && r.top - mr.top < 200 && r.width > 0;   /* above the fold of the panel */
    if (top) top.click();
    return { wasOpen, closedByButton, nearTop, nowOpen: m.classList.contains('open') };
  });
  say(again.wasOpen && again.closedByButton, `V5  a second press of the entry point closes the panel`);
  say(again.nearTop && !again.nowOpen, `V5  a Close control sits at the top of the panel and closes it`);

  /* ---- V6 the Close button still closes it ------------------------------ */
  const closeBtn = await page.evaluate(() => {
    const m = document.getElementById('caseModal');
    document.getElementById('caseBtn').click();
    const c = document.getElementById('caseClose');
    if (!c) return { ok: false, why: 'no #caseClose' };
    c.click();
    return { ok: true, open: m.classList.contains('open') };
  });
  say(closeBtn.ok && !closeBtn.open, `V6  the Close button closes it` + (closeBtn.why ? ` (${closeBtn.why})` : ''));

  /* ---- V7 non-colour state on the tabs ---------------------------------- */
  const state = await page.evaluate(() => {
    document.getElementById('caseBtn').click();
    const tf = document.getElementById('caseTabFacts'), ts = document.getElementById('caseTabStruct');
    const read = (e) => ({ weight: getComputedStyle(e).fontWeight,
                           border: getComputedStyle(e).borderBottomWidth,
                           mark: (e.querySelector('.case-mk') || {}).textContent,
                           sel: e.getAttribute('aria-selected') });
    const before = { f: read(tf), s: read(ts) };
    ts.click();
    const after = { f: read(tf), s: read(ts) };
    document.getElementById('caseTabFacts').click();
    return { before, after };
  });
  const b = state.before, a = state.after;
  say(b.f.weight !== b.s.weight, `V7  the selected tab differs in WEIGHT, not only colour (${b.f.weight} vs ${b.s.weight})`);
  say(b.f.mark !== b.s.mark, `V7  and in its MARKER glyph ("${b.f.mark}" vs "${b.s.mark}")`);
  say(b.f.sel === 'true' && b.s.sel === 'false' && a.f.sel === 'false' && a.s.sel === 'true',
      `V7  aria-selected tracks the switch in both directions`);

  /* ---- V8 the second affordance: a Blob URL, built from the same span ---- */
  const blob = await page.evaluate(() => {
    const a = document.getElementById('caseNewTab');
    if (!a) return { ok: false, why: 'no #caseNewTab' };
    return { ok: true, hidden: a.hasAttribute('hidden'), href: a.getAttribute('href') || '',
             target: a.getAttribute('target'), rel: a.getAttribute('rel'),
             text: a.textContent.trim(), tabIndex: a.tabIndex };
  });
  say(blob.ok && !blob.hidden, `V8  the new-tab control is present and shown` + (blob.why ? ` (${blob.why})` : ''));
  say(blob.ok && /^blob:/.test(blob.href), `V8  its href is a Blob URL, not a file and not a fetch: "${String(blob.href).slice(0, 24)}..."`);
  say(blob.ok && blob.target === '_blank' && blob.rel === 'noopener' && blob.tabIndex >= 0,
      `V8  it opens in a new tab, is rel="noopener", and is in the tab order`);

  /* The Blob document itself: does it carry the case, and does it reach the
     network for anything? Opened for real, with requests recorded. */
  const requests = [];
  const [popup] = await Promise.all([
    ctx.waitForEvent('page'),
    page.evaluate(() => window.open(document.getElementById('caseNewTab').href, '_blank')),
  ]);
  popup.on('request', (r) => requests.push(r.url()));
  const perrors = [];
  popup.on('pageerror', (e) => perrors.push(String(e)));
  await popup.waitForLoadState('load');
  await popup.waitForTimeout(200);
  const standalone = await popup.evaluate(() => ({
    title: document.title,
    panels: document.querySelectorAll('.case-panel').length,
    hiddenPanels: document.querySelectorAll('.case-panel.case-off').length,
    tabs: document.querySelectorAll('.case-tabs').length,
    scripts: document.querySelectorAll('script').length,
    links: document.querySelectorAll('link').length,
    svgs: document.querySelectorAll('svg').length,
    styled: getComputedStyle(document.body).backgroundColor,
    hasMeg: /Margaret/.test(document.body.textContent),
    hasSpine: /runs through every session/.test(document.body.textContent),
    chars: document.body.textContent.replace(/\s+/g, ' ').trim().length,
    srcItems: document.querySelectorAll('li[id^="src-"]').length,
  }));
  const offsite = requests.filter((u) => !/^blob:|^data:|^file:|^about:/.test(u));
  /* The title carries no em dash (EDITORIAL D1; DW-287): the character is built from its
     code point so this file holds no dash in any form. */
  say(/Cole Household/.test(standalone.title) && standalone.title.indexOf(String.fromCharCode(8212)) < 0,
      `V8  the new tab is titled "${standalone.title}", with no em dash`);
  say(standalone.panels === 2 && standalone.hiddenPanels === 0 && standalone.tabs === 0,
      `V8  both panels are open in the new tab and the dead tablist is gone (${standalone.panels} panels, ${standalone.hiddenPanels} hidden, ${standalone.tabs} tablists)`);
  say(standalone.scripts === 0 && standalone.links === 0,
      `V8  it carries no script and no <link>: ${standalone.scripts} script(s), ${standalone.links} link(s)`);
  say(offsite.length === 0, `V8  it reaches the network for NOTHING`, offsite.slice(0, 3).join(' '));
  say(standalone.hasMeg && standalone.hasSpine && standalone.chars > 1500,
      `V8  it carries the case: the household, the spine question, ${standalone.chars} characters of text`);
  say(standalone.svgs === 2, `V8  both flowchart sheets survive the copy (${standalone.svgs} SVG)`);
  say(standalone.srcItems === 0, `V8  the page's source list stays out of the new tab (${standalone.srcItems} entries)`);
  say(perrors.length === 0, `V8  zero JS errors in the new tab`, perrors.slice(0, 2).join(' | '));
  await popup.close();

  /* ---- V10 the Terms tab: only where the page has a glossary card ------- */
  const terms = await page.evaluate(() => {
    const tab = document.getElementById('caseTabTerms'), panel = document.getElementById('casePanelTerms');
    const g = document.querySelector('[data-case-terms]');
    if (!g) return { has: false, tab: !!tab };
    if (!tab || !panel) return { has: true, ok: false };
    if (!document.getElementById('caseModal').classList.contains('open')) document.getElementById('caseBtn').click();
    tab.click();
    const r = { has: true, ok: true, inside: panel.contains(g), shown: !!(g.offsetWidth || g.offsetHeight),
                terms: g.querySelectorAll('dt').length, sel: tab.getAttribute('aria-selected'),
                factsOff: document.getElementById('casePanelFacts').classList.contains('case-off') };
    document.getElementById('caseTabFacts').click(); document.getElementById('caseCloseTop').click();
    return r;
  });
  if (terms.has) say(terms.ok && terms.inside && terms.shown && terms.terms >= 1 && terms.sel === 'true' && terms.factsOff,
      `V10 the page's glossary card is the Terms tab (${terms.terms} terms, shown when selected)`, JSON.stringify(terms));
  else say(!terms.tab, `V10 no glossary card on this page, so no Terms tab`);

  /* ---- V11 the Sources tab: only where the page has a source list ------- */
  const srcs = await page.evaluate(() => {
    const tab = document.getElementById('caseTabSources'), panel = document.getElementById('casePanelSources');
    const g = document.querySelector('[data-case-sources]');
    const all = document.querySelectorAll('li[id^="src-"]').length;
    if (!g) return { has: false, tab: !!tab, all };
    if (!tab || !panel) return { has: true, ok: false };
    const foot = document.querySelector('footer');
    if (!document.getElementById('caseModal').classList.contains('open')) document.getElementById('caseBtn').click();
    tab.click();
    const r = { has: true, ok: true, inside: panel.contains(g), shown: !!(g.offsetWidth || g.offsetHeight), all,
                inPanel: panel.querySelectorAll('li[id^="src-"]').length,
                inFooter: foot ? foot.querySelectorAll('li[id^="src-"]').length : 0,
                links: panel.querySelectorAll('li[id^="src-"] a[href^="http"]').length,
                sel: tab.getAttribute('aria-selected'), last: tab === tab.parentNode.lastElementChild,
                factsOff: document.getElementById('casePanelFacts').classList.contains('case-off'),
                narrow: !document.getElementById('caseModal').classList.contains('case-wide') };
    document.getElementById('caseTabFacts').click(); document.getElementById('caseCloseTop').click();
    return r;
  });
  if (srcs.has) say(srcs.ok && srcs.inside && srcs.shown && srcs.inPanel >= 1 && srcs.inPanel === srcs.all && srcs.inFooter === 0
                    && srcs.sel === 'true' && srcs.last && srcs.factsOff && srcs.narrow,
      `V11 the page's source list is the Sources tab, the last tab (${srcs.inPanel} of ${srcs.all} entries, ${srcs.links} linked, none left in the footer)`, JSON.stringify(srcs));
  else say(!srcs.tab && srcs.all === 0, `V11 no source list on this page, so no Sources tab`, JSON.stringify(srcs));

  say(errors.length === 0, `V9  zero JS errors in the lesson across the whole exercise`, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

await browser.close();
console.log(`\nsummary: ${fails} failure(s)`);
process.exit(fails ? 1 : 0);
