#!/usr/bin/env node
/**
 * test-tryit.mjs: every scene in a rebuilt lesson is followed by a "Try it out" in Claude (LESSON-DESIGN.md section 4,
 * PEDAGOGY 3.18), in Chromium.
 *
 *   NODE_PATH=$(npm root -g) node scripts/test-tryit.mjs           desktop, 1366 px, then phone, 390 px
 *
 * For each lesson in WANT: the strips named there are on the page, in that order, each after its scene and in the same
 * section; each has a prediction, a prompt with a Copy button, a link that opens Claude, a check with its reason behind
 * an "i", a fallback and a reset; a closed strip shows one line; Copy puts the prompt, word for word, on the clipboard;
 * the reset puts everything back. No prompt may hold a client's name or a fact told in confidence: the names are read
 * from CLIENTS.md, and the confidences are listed in SECRET. A lesson joins WANT in the change that rebuilds it.
 */
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
/* strip: [its section, the scene it follows] */
const WANT = { 'session-1': { river: ['s1', 'river'], car: ['sCase', 'car'], canoe: ['s2', 'canoe'], exam: ['s9', 'exam'], postcard: ['s13', 'postcard'], desk: ['s14b', 'desk'], curtain: ['s14c', 'curtain'], shelf: ['s15', 'shelf'] },
  'session-2': { bottles: ['sCase', 'bottles'], directions: ['s6b', 'directions'], holiday: ['s9', 'holiday'], errand: ['sDel', 'errand'], gate: ['s10', 'gate'] } };
/* a core scene that is discussed in the room instead, by the accepted plan; its row in TRY-IT-OUT.md says so */
const TALK = { 'session-2': ['s12d'] };
/* every invented person in CLIENTS.md, by first name and surname, and what each client told in confidence */
const NAMES = [...new Set([...readFileSync(join(REPO, 'CLIENTS.md'), 'utf8').matchAll(/^## Session \d: (.+)$/gm)].flatMap(m => m[1].split(/ and | /)))]
  .concat(['Nora', 'Paul', 'Joan', 'Sofia', 'Marco', 'Ben', 'Ortega', 'Fernway', 'Bell Harbor']);
const SECRET = [/diagnos/i, /borrowed/i, /do(es)? not know about/i, /private equity/i, /outside offer/i, /her mother/i];
let n = 0, bad = 0;
const ok = (c, m, got) => { n++; if (!c) { bad++; console.log('FAIL  ' + m + (got === undefined ? '' : '   got: ' + JSON.stringify(got))); } };
ok(NAMES.includes('Frances') && NAMES.includes('Doyle') && NAMES.length >= 14, 'the client names could not be read from CLIENTS.md', NAMES);
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

for (const [lesson, want] of Object.entries(WANT)) for (const phone of [false, true]) {
  const at = lesson + (phone ? ' 390 ' : ' 1366 ');
  const ctx = await b.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1366, height: 768 }, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'] });
  const p = await ctx.newPage(); let asked = 0;
  p.on('pageerror', e => ok(false, at + 'page error', e.message));
  await p.route(/^https?:/, r => { asked++; r.abort(); });
  await p.goto('file://' + join(REPO, lesson, 'index.html')); await p.waitForTimeout(600);
  const before = asked;
  const found = await p.evaluate(() => [...document.querySelectorAll('details.try')].map(t => {
    const sec = t.closest('section.slide'), fr = sec.querySelector('.fr[data-scene="' + t.dataset.try + '"]') || [...sec.querySelectorAll('.fr')].pop();
    return { id: t.dataset.try, sec: sec.id, core: !sec.matches('.apx,.apxdiv'), scene: fr && fr.dataset.scene, after: !!fr && !!(fr.compareDocumentPosition(t) & 4), open: t.open,
      line: t.innerText.trim(), pred: t.querySelectorAll('.try-p button').length, prompts: [...t.querySelectorAll('.try-pr')].map(x => x.textContent),
      copies: t.querySelectorAll('.try-c').length, links: [...t.querySelectorAll('a[href]')].map(a => [a.href, a.target, a.rel]), i: t.querySelectorAll('.try-i').length,
      why: [...t.querySelectorAll('.try-w')].map(w => w.textContent.trim().split(/\s+/).length), fb: t.querySelectorAll('.try-fb').length, rs: t.querySelectorAll('.try-h .rs').length,
      note: (t.querySelector('.try-n') || {}).textContent || '', task: !!t.closest('[data-task]') };
  }));
  ok(found.map(f => f.id).join() === Object.keys(want).join(), at + 'the strips, in order', found.map(f => f.id));
  /* every core section that has a scene has a strip */
  const bare = await p.evaluate(() => [...document.querySelectorAll('section.slide:not(.apx):not(.apxdiv)')].filter(s => s.querySelector('.fr') && !s.querySelector('details.try')).map(s => s.id));
  ok(bare.join() === (TALK[lesson] || []).join(), at + 'a core section has a scene and no Try it out', bare);
  for (const f of found) {
    const w = want[f.id] || [], T = `#try-${f.id}`, me = at + f.id + ': ';
    ok(f.sec === w[0] && f.core, me + 'its section', f.sec); ok(f.scene === w[1] && f.after, me + 'it follows its scene', [f.scene, f.after]);
    ok(!f.open && /^Try it out in Claude: [^?]{4,40}\?$/.test(f.line), me + 'closed, it shows one line that asks its question', f.line); ok(!f.task, me + 'it is no outline task');
    ok(f.pred >= 2 && f.pred <= 4, me + 'two to four predictions', f.pred); ok(f.prompts.length >= 1 && f.prompts.length === f.copies, me + 'a Copy for each prompt', [f.prompts.length, f.copies]);
    ok(f.links.length === 1 && f.links[0][0] === 'https://claude.ai/new' && f.links[0][1] === '_blank' && /noopener/.test(f.links[0][2]), me + 'one link, to a new Claude chat, in a new tab', f.links);
    ok(f.i === 1 && f.why.length === 1 && f.why[0] <= 40, me + 'one reason of 40 words at most', f.why); ok(f.fb === 1 && f.rs === 1, me + 'a fallback and a reset', [f.fb, f.rs]);
    ok(/firm.s policy decides/.test(f.note), me + 'the line on real clients', f.note);
    for (const t of f.prompts) { ok(t.trim().length > 20 && !/[\u2018\u2019\u201C\u201D\u2014]/.test(t), me + 'a prompt with plain quotes and no long dash', t);
      const hit = NAMES.filter(x => new RegExp('\\b' + x + '\\b').test(t)).concat(SECRET.filter(r => r.test(t)).map(String)); ok(!hit.length, me + 'a prompt holds a client name or a confidence', hit); }
    /* by keyboard: open, predict, copy, why, reset */
    await p.locator(T + '>summary').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
    ok(await p.locator(T + ' .try-s').isVisible(), me + 'Enter opens it');
    const pb = p.locator(T + ' .try-p button'); await pb.nth(1).click(); await pb.nth(0).click();
    ok((await pb.evaluateAll(l => l.map(x => x.getAttribute('aria-pressed')))).filter(x => x === 'true').length === 1 && await pb.nth(0).getAttribute('aria-pressed') === 'true', me + 'one prediction at a time');
    for (let k = 0; k < f.prompts.length; k++) { const c = p.locator(`${T} .try-c[data-n="${k}"]`); await c.click(); await p.waitForTimeout(120);
      ok(await p.evaluate(() => navigator.clipboard.readText()) === f.prompts[k], me + 'Copy ' + (k + 1) + ' puts its own prompt on the clipboard'); ok(await c.textContent() === 'Copied', me + 'Copy says so'); }
    if (f.prompts.length > 1) ok(await p.locator(`${T} .try-c[data-n="0"]`).textContent() === 'Copy', me + 'only the last Copy pressed says Copied');
    const i = p.locator(T + ' .try-i'), why = p.locator(T + ' .try-w');
    ok(!(await why.isVisible()), me + 'the reason waits'); await i.focus(); await p.keyboard.press('Enter');
    ok(await why.isVisible() && await i.getAttribute('aria-expanded') === 'true', me + 'the i opens the reason');
    await p.locator(T + ' .try-fb>summary').click(); ok(await p.locator(T + ' .try-fb p').first().isVisible(), me + 'the fallback opens');
    const box = await p.locator(T).boundingBox(); ok(box.x >= -1 && box.x + box.width <= (phone ? 391 : 1367) && await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, me + 'it fits the screen', box);
    ok(await p.locator(T + ' .try-h .rs').evaluate(e => { const r = e.getBoundingClientRect(); return r.width >= 44 && r.height >= 44; }), me + 'the reset is 44 px');
    await p.locator(T + ' .try-h .rs').click();
    ok(await p.evaluate(s => { const t = document.querySelector(s); return t.open && !t.querySelector('[aria-pressed=true]') && t.querySelector('.try-w').hidden && !t.querySelector('.try-fb').open && [...t.querySelectorAll('.try-c')].every(c => c.textContent === 'Copy') && t.querySelector('.try-i').getAttribute('aria-expanded') === 'false'; }, T), me + 'the reset puts it all back');
    await p.locator(T + '>summary').click();
  }
  ok(asked === before, at + 'a strip made the page ask for something', asked - before);
  /* class view keeps every strip and its three steps */
  await p.locator('.cv-b').click(); await p.waitForTimeout(150); await p.locator('#try-' + Object.keys(want)[0] + '>summary').click();
  ok(await p.locator('details.try>summary').evaluateAll(l => l.every(e => e.getClientRects().length)) && await p.locator('#try-' + Object.keys(want)[0] + ' .try-s>li').evaluateAll(l => l.length === 3 && l.every(e => e.getClientRects().length)), at + 'class view hides a strip or a step');
  await ctx.close();
}
await b.close();
console.log(`${n - bad} of ${n} checks pass`); console.log(bad ? `FAIL  ${bad} problem(s)` : 'PASS  every scene is followed by a Try it out'); process.exit(bad ? 1 : 0);
