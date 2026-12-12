# P6 build spec: hub and shared files (closing pass)

Written 2026-12-10, read-only, from the repository as it stood that day (Sessions 0.1 to 3 and Cases 1 to 3 rebuilt when the spec was drafted; Session 4 and Case 4 re-checked after Pass F landed at 64dd94b; Session 5 and Case 5 being edited in Pass G). An ordered edit list for one editor. Line numbers are as read on 2026-12-10; find by the quoted text, not the number. Nothing here was applied.

Order of work: Part A (generators and validators, so the gate can check the rest), Part B (the case map, regenerated onto every page), Part C (the hub), Part D (lesson-level shared edits), Part E (README, CLAUDE.md, MAINTAINING.md), Part F (gate, changelog, register). Each part is one commit.

Three rules that bind every item: no edit inside a generated fence (change the source, regenerate); no new em dash (EDITORIAL D1); no grading, due-date, submission or LMS wording on a served page (PEDAGOGY 1.12).

## Status of the P1-hub findings on 2026-12-10

All 25 were re-read against the files. `index.html` has not been edited since P1 (stamp still "Last updated 2026-11-29").

| P1 id | Reproduces? | Item below |
|---|---|---|
| H-01 Session 4 card "Date to be confirmed" | yes, `index.html` 1369 | C4 |
| H-02 Session 1 card describes appendix | yes, 1342; the lesson's own lede repeats it, `session-1/index.html` 1569 | C4, D4 |
| H-03 Session 5 card describes appendix | yes, 1378 | C4 |
| H-04 directory hrefs | yes, and wider than P1 listed: hub 1330 to 1375 and 1406; README 95 to 100 and 156; `../changelog/` in all six lesson footers and all five case footers; changelog 839 `../` | C2, D1, A4, E1 |
| H-05 no lesson links to the hub | yes, 0 of 6 | D1 |
| H-06 "The four figures labelled [L]" | yes, 1311 | C6 |
| H-07 legend says arrows, sheet has none | yes, `CASE.md` 626 | B2 |
| H-08 map unreadable at 390 px | yes, measured again (Part B) | B1 |
| H-09 bracket room $162,680 | yes; a tax characterisation, not for this pass | F4 (instructor) |
| H-10 README "Case link in its top bar" | yes, README 87 to 88 | E1 |
| H-11 README "numbered entry in that lesson's footer" | yes, README 136 | E1 |
| H-12 README "synthetic or de-identified data" | yes, README 123 to 124; the same phrase is on `session-3/index.html` 2473 | E1, D5 |
| H-13 CLAUDE.md "prepared and not applied" | yes, CLAUDE.md 15 | E2 |
| H-14 setup card title | yes, 1335 | C4 |
| H-15 "core of about an hour" | yes, 1324 and README 76 | C3, E1 |
| H-16 "a real planning practice" | yes, 1342 and `session-1/index.html` 1569 | C4, D4 |
| H-17 names a vendor with no chip | yes; accepted (no price or model name on the hub) | none |
| H-18 "build transcript" undefined | yes, 1392; also `session-1` s13 and `session-3` 2473 | C5 |
| H-19 401(k) labelled pre-tax | yes, `CASE.md` 640 | B2 |
| H-20 text past its box | yes (not re-measured with Helvetica) | B2 |
| H-21 bar widths one unit off | yes, `CASE.md` 678, 680 | B2 |
| H-22 Case facts button overlaps and prints | yes, 813 and 929 | C7 |
| H-23 new-tab view overflows at 390 px | not re-measured; fix is in `scripts/inject-case.mjs` 375 | B3 |
| H-24 stale HTML comment | yes, 1314 to 1318 | C6 |
| H-25 em dashes, dead CSS, "Published", changelog footer | yes | C1, C4, C8, A4 |

## Part A. Generators and validators

### A1. `scripts/verify-migration.mjs`: stop scanning git-ignored folders (item vii)

`.gitignore` lists `.verify-shots/`, `.scratch/` and `__pycache__/`. `walk()` (lines 37 to 44) skips only `.git` and `node_modules`, so checks 1, 2 and 3 read every PNG under `.verify-shots` as UTF-8 text, and check 2's retired-state pattern or check 3's retired code-section number can match chance bytes.

Find (line 39):

```js
    if (e === '.git' || e === 'node_modules') continue;
```

Replace with:

```js
    /* Folders git ignores are not part of the repository: .verify-shots holds PNG
       screenshots, and a regex over image bytes can match by chance. Keep this list
       equal to the directory lines of .gitignore. */
    if (e === '.git' || e === 'node_modules' || e === '.verify-shots' || e === '.scratch' || e === '__pycache__') continue;
```

Second guard, same file, in the loop of checks 2 and 3 (line 356, after `if (isRegister(r)) continue;`), so a binary that is tracked is still not read as text:

```js
    if (/\.(png|jpe?g|gif|webp|pdf|zip|woff2?)$/i.test(r)) continue;   /* the FILENAME test above still applies */
```

Check: `mkdir -p .verify-shots && printf '<the retired state name and code-section number that checks 2 and 3 search for>' > .verify-shots/x.png && node scripts/verify-migration.mjs` exits 0; remove the file after.

### A2. `scripts/verify-facts.mjs`: a `data-fact-date` check (item viii)

The only two uses today are `session-0.1/index.html` 1575 and 2350: `<span data-fact-date="claude-plans">7 December 2026</span>`; FACTS `claude-plans.retrieved` is `2026-12-07`, so both pass. Hand-typed read dates with no attribute remain on `session-2/index.html` 2303 and 2311 ("read 7 December 2026", record `aa-cost-frontier-2026-12`, retrieved 2026-12-07).

Contract: the attribute value is one FACTS id; the element's text is that record's `retrieved` date written as `D Month YYYY`, `Month D, YYYY` or `YYYY-MM-DD`.

1. After line 112 (`const citedIds = new Set();`) add:

```js
const dateMismatch = [];  // (d)
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const dateForms = (iso) => { const [y, m, d] = iso.split('-').map(Number);
  return [iso, `${d} ${MONTHS[m - 1]} ${y}`, `${MONTHS[m - 1]} ${d}, ${y}`]; };
```

2. Inside the `for (const rel of FILES)` loop, after the `while ((m = cite.exec(t)))` block that ends at line 131, add:

```js
  if (/\.html?$/.test(rel)) {
    const fd = /<([a-z]+)\b[^>]*\bdata-fact-date="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g;
    while ((m = fd.exec(t))) {
      const id = m[2].trim(), shown = m[3].replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
      const r = FACTS.find((x) => x.id === id);
      citedIds.add(id);
      if (!r) { danglingIds.push(`${rel}:${lineOf(t, m.index)}  data-fact-date names FACTS id "${id}", which does not exist`); continue; }
      if (!dateForms(r.retrieved).includes(shown)) dateMismatch.push(`${rel}:${lineOf(t, m.index)}  [${id}] page shows "${shown}", record retrieved ${r.retrieved}`);
    }
  }
```

3. After the `(c)` line of the output block (line 155) add:

```js
say(dateMismatch.length === 0, '(d) every data-fact-date equals its record\'s retrieved date', dateMismatch);
```

4. Line 159: add `+ dateMismatch.length` to `fails`.
5. Header comment (near line 27): add "(d) an element carrying `data-fact-date="<id>"` must show that record's `retrieved` date".
6. Then mark the two Session 2 dates: `read <span data-fact-date="aa-cost-frontier-2026-12">7 December 2026</span>` at 2303 and 2311. On Session 1, do not add dates; its convention ("the read date is in the source list") stands. See also D3 (the Session 1 footer).
7. MAINTAINING.md, "The two dating fields" (line 1129): one sentence naming check (d).

Check: change one span to "8 December 2026", run, expect one FAIL line; revert.

### A3. `docs/design/meridian/test-outline.mjs` and the gate (item ix)

Recommendation: yes, add it. It is the only test that asserts the outline's earning rule in a browser (O2: revealing everything earns nothing; C1 to C3: reveal alone, empty lock, real commit), and passes B to E each ran it by hand.

State on 2026-12-10, at head 64dd94b (Session 4 rebuilt): O1 to O6 pass on Sessions 0.1, 1, 2, 3 and 4 (52 PASS lines). The Session 4 named steps (lines 93 to 104) then crash with a Playwright `TimeoutError`: the step collects `button.vopt` groups inside `[data-task="t-sCase"]`, finds two, clicks one option in each, and `#c4Commit` stays disabled because the rebuilt opener needs a third answer that is not a `button.vopt`. Session 5 is never reached. Pass F reported the full gate green, which is true only because this test is not in the gate. Before the test joins the gate:

1. Lines 93 to 104: make the step fill all three answers of `t-sCase` (read the third control's type from the page: it is not a `button.vopt`), or replace the hand-rolled fill with the page's own `data-commit-needs` fields; keep the `#c4Commit` click and the `1/1` assertion. Run it and confirm Session 5's block is reached.
2. Line 71 onward (Session 2): keep; `#bridge button.btn.ghost` still resolves.
3. Wrap each named block in `try { ... } catch (e) { ok(false, 'session-N named steps threw', String(e).slice(0, 200)); }` so a moved selector is one FAIL line, not a crash that hides the later pages.
4. If Shift+U becomes one-way on every page (D2), O2 needs no change.

Exact lines to add once it exits 0:

MAINTAINING.md line 123, replace

```
`test_live_console.js`, `verify-browser`, and `docs/next-term/checks.mjs`.
```

with

```
`test_live_console.js`, `verify-browser`, `docs/next-term/checks.mjs`, and
`docs/design/meridian/test-outline.mjs` (the outline's earning rule, in Chromium; it lives
outside `scripts/` because it shares `css-rules.mjs` with the Meridian audits).
```

CLAUDE.md, the third working rule, replace

```
then every `verify-*`, `test-*`, `build-* --check` script in `scripts/`, `docs/next-term/checks.mjs`, and `verify-browser.mjs`.
```

with

```
then every `verify-*`, `test-*`, `build-* --check` script in `scripts/`, `docs/next-term/checks.mjs`, `verify-browser.mjs`, and `docs/design/meridian/test-outline.mjs`.
```

MAINTAINING.md line 575 (the outline section) already documents the command; add "(part of the pre-push gate)".

### A4. `scripts/build-changelog.py`: the back link and the footer sentence

Line 146: `<a class="back" href="../">` to `<a class="back" href="../index.html">`.
Line 150: delete the sentence "Regenerate and commit both files whenever the changelog changes." (addressed to a maintainer on a served page, H-25). Keep "Generated from CHANGELOG.md by scripts/build-changelog.py." or drop the whole paragraph.
Then `python3 scripts/build-changelog.py` and `python3 scripts/test-build-changelog.py`.

## Part B. The case map (items v, and H-07, H-08, H-19 to H-21, H-23)

### What generates it

`scripts/case-flowchart.html` is not the source. `scripts/build-case.mjs` line 535 cuts the block between `<!-- CASE:FLOWCHART ... -->` and `<!-- CASE:FLOWCHART END -->` out of `CASE.md` (lines 605 to 716, Part L), scopes its style rules under `.cole-flow` (`scopeFlowchart`, lines 559 to 579) and writes `scripts/case-flowchart.html` (line 539). `scripts/inject-case.mjs` line 43 reads that file, splits it at `<!-- SHEET-BREAK -->` (line 53) and injects both sheets, with generated detail tables, into the CASE fence of all 12 pages. So every edit below is in `CASE.md` Part L, followed by `node scripts/build-case.mjs`, `node scripts/inject-case.mjs`, `node scripts/verify-case.mjs`.

### Measured, Chromium 390 x 844, deviceScaleFactor 1, Case facts panel, Map tab (identical on `cases/case-1.html`, `session-1/index.html`, `index.html`)

| | svg width | scale | `.cf-h` (14) | `.cf-t` (12) | `.cf-s` (10.5) | container |
|---|---|---|---|---|---|---|
| Today | 294 px of a 720 viewBox | 0.408 | 5.7 px | 4.9 px | 4.3 px | `.cole-flow` 326 px, scrollWidth 326 (does not scroll) |
| Trial: `min-width:640px` on each sheet's wrapper div | 640 | 0.889 | 12.4 | 10.7 | 9.3 | scrollWidth 672, scrolls inside the panel; document scrollWidth stays 390 |
| Trial: `min-width:720px` | 720 | 1.000 | 14.0 | 12.0 | 10.5 | scrollWidth 752, scrolls; document 390 |

71 text nodes (34 and 37), all classed. Both trials were applied in the live DOM only.

### B1. The change: natural size inside the existing scroller

`.cole-flow` already has `overflow-x:auto` (`CASE.md` 606). The sheets shrink because each wrapper div is `width:100%` with no minimum.

`CASE.md` line 622, find

```
<div style="width: 100%; max-width: 720px; margin: 0 auto; box-shadow: rgba(30, 26, 18, 0.18) 0px 2px 18px;"><svg viewBox="0 0 720 560"
```

replace the div's style with

```
<div style="width: 100%; min-width: 720px; max-width: 720px; margin: 0 auto; box-shadow: rgba(30, 26, 18, 0.18) 0px 2px 18px;"><svg viewBox="0 0 720 560"
```

`CASE.md` line 685, the same for the second sheet (`margin: 24px auto 0`, `viewBox="0 0 720 420"`).

Why 720 and not 640: at 640 the smallest label is 9.3 px, still under the 10.5 px the sheet was drawn for; at 720 the drawing is exactly as designed and the reader scrolls 426 px sideways. No font size and no viewBox changes, so the box overruns in H-20 are not made worse.

Add a cue, because a phone user will not know the sheet scrolls. `CASE.md` after line 606 (inside `.cole-flow`, before `<style>`):

```
<p class="cf-hint" style="margin:0 0 8px;font:12px/1.4 Helvetica,Arial,sans-serif;color:#5B534A">On a narrow screen, scroll the sheet sideways. "Show detail" gives every figure as text.</p>
```

Check that `scopeFlowchart` leaves a `<p>` alone (it only rewrites the `<style>` block) and that `build-case.mjs` line 538 still counts exactly two `<svg>`.

HTML fallback: none needed. The generated detail tables (`#caseDetail1`, `#caseDetail2`, `inject-case.mjs` line 60 onward) already carry every figure as text behind "Show detail". Optional, in `inject-case.mjs` where the detail toggle is built: open both details by default when `matchMedia('(max-width:480px)').matches`.

### B2. Label fixes in the same edit (all `CASE.md` Part L)

| Line | Find | Replace | P1 |
|---|---|---|---|
| 626 | `Arrows = who the account passes to.` | `Lines group the accounts by owner; who each account passes to is written in its box.` | H-07 |
| 640 | `401(k) · $1,150,000 · pre-tax` | `401(k) · $1,150,000 · mostly pre-tax` and widen the rect at 639 from `width="190"` if `getBBox()` shows the text past x 680 (or shorten to `401(k) · $1,150,000`, since the detail table carries the split) | H-19 |
| 646 | `Rollover IRA · $210,000 · pre-tax` runs 5 units past its box | `Rollover IRA · $210,000` (the red box and the detail table say pre-tax) | H-20 |
| 713 | the Illinois sentence runs 7 to 9 units past its box | split into two `<text>` lines at "included." or shorten to `Illinois does not tax retirement income. The federal bracket does. Nothing here says how much to convert.` (a tax sentence: keep the meaning, instructor to confirm) | H-20 |
| 678, 680 | `width="434"`, `x="486"`; `x="535" width="133"` | `width="433"`, roth `x="485"` (width 49), tax `x="534" width="134"` | H-21 |

Lines 59 to 61 of `scripts/case-flowchart.html` (three paths that land on Emma, Ruth and the edge of Ryan's box, H-07): with the legend reworded they no longer claim succession. If the instructor wants them gone, delete the three `<path class="cf-line" d="M135 226 L135 330"/>`, `M585 288 L585 330`, `M360 288 L360 330` in `CASE.md`.

After the edit, re-measure in Chromium with `getBBox()` that no `<text>` right edge passes its rect, at 1280 px.

### B3. New-tab view at 390 px (H-23)

`scripts/inject-case.mjs` line 375: `'body{background:var(--page);padding:34px 20px}'+`. Add after it:

```js
"      '@media(max-width:480px){body{padding:16px 8px}.case-standalone{padding:14px 12px}}'+"
```

Check in Chromium at 390 px: `document.documentElement.scrollWidth === 390` in the Blob page.

### B4. Regenerate and verify

`node scripts/build-case.mjs && node scripts/inject-case.mjs && node scripts/inject-deliverable.mjs --check && node scripts/verify-case.mjs && node scripts/test-case-viewer.mjs && node scripts/verify-browser.mjs`. The CASE fence hash changes on all 12 pages; that is expected and is one commit. `docs/design/meridian/svg-text-rules.json` and `restore-svg-sizes.mjs` may pin SVG text sizes: read both before the run, and if either lists `.cole-flow`, leave the sizes as they are (this change touches no size).

## Part C. The hub, `index.html`

No fence is touched: every line below is between line 1319 and 1410, or the page CSS between 813 and 929, or the two hand-written lines 1311 to 1318.

### C1. Title and lede (em dashes out)

Line 5 area, `<title>`: `BUS ADM X433.4: AI Foundations for Financial Advisors`.

Line 1322, replace the lede with:

```html
<p class="lede">BUS ADM X433.4. Five sessions, from how a language model produces an answer to a workflow of your own that you can hand to a colleague and explain to an examiner, plus a self-paced setup page to do first.</p>
```

### C2. Links that work from a folder (H-04)

`href="session-0.1/"` to `href="session-0.1/index.html"`, and the same for `session-1/` to `session-5/` (1330, 1339, 1348, 1357, 1366, 1375). Line 1406: `href="changelog/"` to `href="changelog/index.html"`.

### C3. Intro paragraph (H-15), line 1324

```html
<p>Do the setup page first: it takes about an hour and has no appendix. Each session page then has a core of 45 to 60 minutes and an optional appendix, and a control at the top of the page sets how much of the appendix shows. Every section opens with a question you answer before the answer is shown. Nothing you type is saved, so copy out what you want to keep.</p>
```

### C4. The six session cards (H-01, H-02, H-03, H-14, H-16, H-25)

In every card delete `<span class="tag">Published</span>`. Card text is written from each lesson's core rows as rendered on 2026-12-10.

Setup, line 1335 and 1336:

```html
<h3>Start here: setup and click-along</h3>
<p>Set up your own paid Claude account and click through every menu you will use: the model picker and effort, projects, custom instructions, search and research, connectors, skills, incognito and memory. Each section opens with a question to answer first. A baseline timing worksheet and a twelve-term vocabulary card come with it.</p>
```

Session 1, line 1342:

```html
<p>Why a model writes a fluent answer that can be wrong. You rank the facts of a client intake before the finished summary opens, build a sentence one word at a time, ask one question three times, sort what never goes into a tool, set up your own account for the task, and argue whether a client must be told. The appendix goes further into the mechanism, the model tiers and what a practice pays.</p>
```

Session 2, line 1351:

```html
<p>Writing a request whose answer can be checked. You find the wrong citation in a client email, rebuild an old prompt for a current model, draw the line on what a tool may do without you across the seven planning steps, write a delegation brief with approval points, and run four checks on a citation.</p>
```

Session 3, line 1360:

```html
<p>Handing the model your own documents, and measuring what that fixes and what it does not. You check a meeting's follow-up tasks against the transcript, see how retrieval picks a passage and when it picks the wrong one, write the standing instruction for a note-taker, and prepare a client file so that what was said in confidence never reaches the tool.</p>
```

Session 4, lines 1369 and 1372 (`<span class="dt">Fourth meeting</span>`). Checked against the rebuilt core rows at 64dd94b (case opener; rules and client data; the thirty-day and 72-hour clocks; the record; hidden instructions; discussion; firm policy):

```html
<p>The rules that bind you and the client data they protect. You prepare a client file whose key stays at the firm, work the two clocks of a breach under Regulation S-P, build the record an examiner can re-check, meet an instruction hidden in a document an assistant reads, and draft your firm's AI use policy.</p>
```

Session 5, line 1378. Written from the current core rows (case opener, model retirement, Felt Faster, Eight Moments, discussion). Re-read when Pass G lands:

```html
<p>What you do when the model under your workflow is retired. You decide what to re-test on a client one-pager after a model change, measure whether a workflow is faster or only feels faster, mark the moments of a client meeting that stay with you, and present your own project. The appendix has you explain, break and improve a stranger's workflow.</p>
```

### C5. Case files paragraph and the data rule (H-18, H-25)

Line 1380, keep, with one word changed ("opened before class" to "worked before the lesson"; the lesson's own opener carries the same commitment):

```html
<p class="dim" style="font-size:var(--fs-small);margin:-6px 0 14px">One case file per session, worked before the lesson: a finished advisor deliverable set up as a problem, your call first, then how it was built. Every figure is synthetic (the Cole household).</p>
```

Case 4 card title (1385) says "De-Identified File". Sessions 3 and 4 now teach "pseudonymized where a key exists". Pass F did not rename it (`cases/case-4.html` 6 and 1464 still read "De-Identified File", while the note inside Document 4A says "pseudonymized, not anonymized": P7-cohesion S4-05). Recommended: rename to "Pseudonymized File, Vendor Decision and Breach Timeline" on the case `<title>` and `<h1>`, the Session 4 opener (3946, 3947), this card and README row 4, in one commit; the Document 4A header is a capture and keeps its wording with a line under it. If the instructor keeps the title, leave all five places.

Line 1392:

```html
<p><b>No real client data or personally identifying information enters any AI tool at any point in this course</b>, including the record of how you built your project.</p>
```

The same sentence with "including the build transcript" is on `session-1` (s13) and `session-3` 2473; change those in D5 so the three agree.

Line 1397 (footer): replace `&mdash;` with a colon after "BUS ADM X433.4".

### C6. Two hand-written lines under the case fence (H-06, H-24)

Line 1311: delete the sentence "The four figures labelled [L] are the weakest in the case file." Keep the first sentence.

Lines 1314 to 1318: replace the comment with

```html
<!-- The case panel's controller is generated into the CASE span above by
     scripts/inject-case.mjs. It is a side panel, not a dialog: focus is not
     trapped, and the page behind it stays readable. Edit the generator. -->
```

### C7. Case facts button (H-22), page CSS

Line 929, extend the print rule:

```css
@media print{#caseModal,#caseModal.open{display:none}#caseBtn.casefab{display:none}body.case-docked{padding-right:0}}
```

If line 929 is inside the generated CASE style (it is emitted by `inject-case.mjs` line 154), make the change there instead and regenerate with Part B. After line 813 add, in page CSS:

```css
body.case-docked #caseBtn.casefab,#caseModal.open~#caseBtn.casefab{display:none}
@media(max-width:480px){#caseBtn.casefab{bottom:14px}}
```

Confirm in Chromium which of the two selectors matches this page's DOM order (the button may precede the panel; if so toggle a class from the panel script in `inject-case.mjs`), and that the button no longer overlaps the first card at 390 px and 1024 px.

### C8. Dead CSS

Delete lines 856 (`.sx.soon{...}`) and 860 (`.tag.soon{...}`), and the `.tag` rules if no element uses `.tag` after C4.

### C9. Not added to the hub, on purpose

No dates, no "due", no reading schedule, no grading or submission line, no LMS name. No task: the hub is an index (P1's question about the per-section floor is the instructor's; this spec leaves the hub without one). No price or model name, so no chip is needed.

### C10. Hub checks

`node scripts/verify-stamps.mjs --fix`; `node scripts/verify-editorial.mjs`; `node scripts/test-editorial-regions.mjs` (the hub's em-dash count falls by four: if the ratchet baseline is exact, it reads green-lower, not red; do not move the baseline without the instructor); `node scripts/verify-browser.mjs`; open `index.html` from `file://` and click all twelve links.

## Part D. Shared edits on the lessons and cases

### D1. A hub link and a file link on every lesson and case footer (H-04, H-05)

Every lesson and case page has a stamp paragraph of the form `<p class="stamp">...Last updated YYYY-MM-DD. <a href="../changelog/">What changed</a></p>`. `verify-stamps.mjs` line 57 matches `(<p class="stamp">[\s\S]*?Last updated )(date)([\s\S]*?</p>)`, so text after the date is free.

On each of `session-0.1/index.html` 2352, `session-1` 2720, `session-2` 2704, `session-3` 2569, `session-4` 5319, `session-5` 3931: replace

```html
<a href="../changelog/">What changed</a></p>
```

with

```html
<a href="../changelog/index.html">What changed</a> &middot; <a href="../index.html">Course hub</a></p>
```

On `cases/case-1.html` 1994, `case-2` 1797, `case-3` 1933, `case-4` 1931, `case-5` 1721: only `../changelog/` to `../changelog/index.html` (each case page already has "Back to the course hub").

Session 4 is rebuilt: apply its line here. Session 5 is in Pass G (its stamp had moved to line 4078 by the second read): hand that line to Pass G or apply it after.

Also for the instructor to rule on (finding E-07 in P7-cohesion): the six lesson top bars carry four different left-hand labels ("Start here · setup and click-along", "Session 1 · Cole household", "BUS ADM X433.4 · Session 2", and the generated outline bar on Sessions 3 to 5). One form, "BUS ADM X433.4 · Session N", linked to `../index.html`, would give the hub link a second, more visible home.

### D2. Shift+U, one behaviour (P7-cohesion E-01, E-02, E-06)

PEDAGOGY 4: "Shift+U, one-way, labeled in the top bar". Measured: one-way on 0.1 and Session 1; absent on Session 2 and all case pages; a toggle on Sessions 3, 4 and 5.

1. `session-1/index.html` 1052: `Shift+U &mdash; reveal all answer panels` to `Shift+U: reveal all answer panels`.
2. `session-3/index.html` 2728 to 2731 and 4318: make the handler one-way (`if(on)return; on=true; ...`) and set the label to `All revealed`, as 0.1 2395 does.
3. `session-2/index.html`: add `<span id="ovr" class="mono">Shift+U: reveal all answer panels</span>` to the top bar (1120 to 1123) and a handler that clicks every "Show ... without ..." button and opens the five older tasks' keys; it must not be a trusted click, so no outline check is earned (`outline.js` already ignores script clicks).
4. Session 4 (rebuilt, unchanged by Pass F): line 3325 `<div id="ovr">Shift+U &middot; reveal all answer panels</div>` is `display:none` until the key is pressed. Make it visible at 1280 px, change `&middot;` to a colon, make the handler one-way and the pressed label "All revealed". Session 5: the same, to Pass G.
5. Case pages: instructor's decision whether they carry it; if not, record the exception in DECISIONS.
6. README line 83 then reads true without "that carry it" (E1).

### D3. Session 1 footer read dates (P7-cohesion C-10)

`session-1/index.html` 2671, outside the SOURCES fence. Find: "The frontier scatter reflects Artificial Analysis data pulled on 17 and 24 July 2026, the leaderboard snapshots were read on 11 October 2026, and Claude pricing is as of 11 October 2026. Verify every benchmark and price before relying on it." Replace with: "Benchmark, leaderboard and price figures carry the read date shown in the source list. Verify every benchmark and price before relying on it."

### D4. Session 1 lede (H-02, H-16)

`session-1/index.html` 1569, find "Build next-token prediction by hand, then price it against a real planning practice." Replace with: "Why a model writes a fluent answer that can be wrong, worked by hand on one client file and then set up in your own account."

### D5. The data rule, one wording on three pages (H-12, H-18)

`session-3/index.html` 2473: "including the build transcript. Every exercise here runs on synthetic or fully de-identified facts." to "including the record of how you built your project. Every exercise here runs on synthetic facts." (PEDAGOGY 1.4: construction, not redaction.) `session-1/index.html`, section 04 course rule: the same first sentence, and its em dash becomes a comma.

### D6. Older SVG charts with small labels at 390 px (item vi; P1 Session 1 F20, Session 2 F21 and F24)

Measured 2026-12-10, Chromium 390 x 844, full appendix open, every key shown. Rendered size is computed font size times (rendered width / viewBox width).

| Page | Section | Chart | viewBox | Rendered width | Text size | Labels under 9 px | In a scroller |
|---|---|---|---|---|---|---|---|
| Session 1 | A1 `#s3` | `#wallCh` (1855) | 700 | 304 | 5.4 px | 17 of 17 | no |
| Session 1 | A3 `#s6` | `#embCh` (1966) | 700 | 308 | 5.5 | 21 of 21 | no |
| Session 1 | A5 `#s4` | `#fitCh` (2057) | 460 | 304 | 8.3 | 13 of 13 | no |
| Session 1 | A6 `#s8` | `#plCh` (2122) | 700 | 308 | 5.5 | 13 of 13 | no |
| Session 2 | B1 `#s1` | `#powerChart` svg (1646) | 700 | 300 | 4.5 to 4.7 | 26 of 26 | no |
| Session 2 | B3 `#s6` | `#personaChart` svg (1934) | 700 | 300 | 4.5 to 4.7 | 16 of 16 | no |
| Session 2 | B5 `#s4` | `#shallowChart` svg (2120) | 700 | 300 | 4.5 to 4.7 | 13 of 13 | no |
| Session 3 | six figures | `#cubeWrap`, `#mapWrap`, `#tunWrap`, `#chainWrap`, `#ntFunnel`, `#polWrap` | 720 | 640 | 7.6 to 9.8 minimum | 0 to 17 | yes (`.scrollx`) |

Session 1's A7 frontier chart (`#frontCh` in P1 F20) was rebuilt as buttons in Pass C and is no longer in the list. Session 2's other three charts in P1 F21 were removed in Pass D. Session 0.1 has no SVG chart. Sessions 4 and 5 are listed at the end for their passes.

Fix, the pattern Pass E already uses on Session 3 (`session-3/index.html` 979 to 980, page CSS, not the STYLE fence):

```css
.scrollx{overflow-x:auto;margin:14px 0}
.scrollx>svg,.scrollx>figure,.scrollx>.wide{min-width:640px}
```

1. Session 1: add those two rules to the page CSS (after the STYLE fence, which ends at line 809; `svg.ch` itself is in the fence at 405 to 419 and is not edited). Wrap each of the four `<svg class="ch" ...>...</svg>` at 1855, 1966, 2057 and 2122 in `<div class="scrollx">...</div>`. `#fitCh` has a 460 viewBox: give it `style="min-width:460px"` so it is not enlarged. At 640 px the 12.5 px labels render at 11.4 px.
2. Session 2: add the same two rules to the page CSS (near `.dlab`, line 969) and wrap the three `<svg viewBox="0 0 700 ...">` at 1646, 1934 and 2120. The 11 px `.dlab` labels render at 10.1 px.
3. Session 2 F24, lines 3027, 3028, 3216, 3220: the `'font-size'` attributes (13, 30, 19) are overridden by the class rule `.dlab{font-size:11px}`. Replace each attribute with a style, for example at 3216 `{x:x+16,y:52,class:'dlab',style:'font-size:30px;font-weight:700',fill:'var(--ink)'}`; at 3220 `style:'font-size:19px;font-weight:700'`; at 3027 and 3028 `style:'font-size:13px'`. Then check in Chromium that the three tiles "162", "4" and "2,410" still fit their boxes at 1280 px (they were laid out for 30 but have only ever been seen at 11).
4. Session 3 `#ntFunnel` (17 labels at 7.6 to 8.9 px even in its scroller): raise its wrapper to `min-width:720px` (`.scrollx>.wide.full{min-width:720px}` and add `full` to the funnel's wrapper), which brings the smallest label to 8.6 px, or raise the funnel's smallest font size by 1.5 units in its draw function. `#cubeWrap` and `#tunWrap` (minimum 8.0 px, 2 and 6 labels): the same class.
5. `docs/design/meridian/svg-text-rules.json` and `layout-audit.mjs` record SVG text sizes: run `node docs/design/meridian/layout-audit.mjs` if it is part of the pass's checks, and update nothing by hand.
6. Verify: no horizontal document overflow at 390 px on either page (`document.documentElement.scrollWidth === 390`), each wrapper scrolls, and `verify-migration` check 14b (SVG hygiene) still passes.

Session 4 after Pass F (17 of 19 figures now have no label under 9 px; two remain, wrap both in `.scrollx` with `min-width:420px` and `380px`, their viewBox widths), then Session 5 for Pass G, same measurement: Session 4 `#ladFig` (30 of 42 labels under 9 px, minimum 8.1) and `#imgFig` (9 of 10, 8.8). Session 5, scaled and not scrolling: `#s0Fig` 6.3 px, `#e1Fig` 6.1, `#s5Fig` 6.5, `#s8Fig` 6.4, `#s7RankFig` 6.9, `#s7Fig` 7.2, `#s4Fig` 7.4, `#s2Meter` 7.4, `#e3Fig`, `#e4Fig`, `#s2Fig` 8.0; already in scrollers and still under 9 px: `#libFig` 7.1, `#e5Fig` 7.6, `#e2Fig` 7.9, `#s1Fig` 8.5, `#s1GFig` 8.4, `#s6Fig` 8.4.

### D7. Session 3 and Session 4 glossaries in the Terms tab

`session-3/index.html` 1548: `<div class="panel" id="gloss">` to `<div class="panel" id="gloss" data-case-terms>`, as Sessions 1 (1594) and 2 (1592) have, so the case panel shows a Terms tab (today Session 3's panel has Facts, Map, Sources only). Session 4 still lacks it after Pass F: the same edit at `session-4/index.html` 3876.

## Part E. Documentation

### E1. `README.md`: each stale statement and its replacement (item iii)

| Line | Stale statement | Why stale (state on 2026-12-10) | Replacement |
|---|---|---|---|
| 12 to 14 | "There is nothing to install, no account to create, and no login." | True of the pages; the course itself requires a paid Claude account (setup page section 00: "Pro or higher ... The free plan is below the minimum"). | "The pages themselves need nothing installed and no login. The course does need one thing of yours: a paid Claude account, which the setup page walks you through." |
| 16 to 17 | "sort a list, run a sampler, score your own prompt, commit to a prediction before the answer opens" | The sampler and the prompt scorer are appendix; every section now opens with a locked answer. | "Every section opens with a question you answer and lock before the answer is shown: rank, sort, estimate, flag, write a line." |
| 38 to 39 | "The setup page and Sessions 2, 3 and 5 have neither" | Still true (checked: no console host string on those four pages). | keep |
| 51 | "Every exercise works, and every gate completes, with no key." | No page has gates (PEDAGOGY 1.10); the cue is called "Work along". | "Every exercise works with no key, on captured runs." |
| 76 | "a **core** of about an hour that always runs" | Core minutes are 60, 63, 61, 60 and 45; the setup page has no core or appendix (57 minutes). | "a **core** of 45 to 60 minutes" and add "The setup page is one hour with no appendix." |
| 77 to 79 | "Gold links in the core point down to the appendix ... and every appendix section links back" | Back-links exist on Sessions 1 to 4 (Session 4: 10 after Pass F); Session 5 gains them in Pass G (strategy X6). | keep once F and G land; until then "on the rebuilt lessons" is not worth a README edit. Re-check before merging. |
| 80 to 82 | "filters the appendix by depth (foundational, standard, advanced)" | Session 3 has no advanced sections and no Advanced button. | "(foundational, standard and, where a lesson has it, advanced)" |
| 83 to 84 | "The **Shift+U** label on the lesson pages that carry it" | Session 2 has no Shift+U today; D2 restores it. | After D2: "The **Shift+U** label in each lesson's top bar is the reveal-all override: it shows every answer and cannot be undone until you reload." |
| 73 to 75 | "Answer panels stay shut until you open them." | Rebuilt tasks have a lock and a second button that shows the key without an answer. | "Answer panels stay shut until you lock an answer. A second button shows the key without one; using it skips the part that does the teaching." |
| 87 to 88 | "The lesson opens on the same case, and the Case link in its top bar takes you back to the file." | Only the setup page has a top-bar "Case 1" link; lessons link to the case page from the case opener (H-10). | "The lesson opens on the same case, and a link in that opening section takes you back to the file. The Case facts button on every page opens the household's figures." |
| 89 | "Print preview gives you a clean copy without the navigation." | The floating Case facts button prints on the hub until C7. | keep after C7. |
| 95 to 100, 156 | `(session-0.1/)` ... `(session-5/)`, `(changelog/)` | Directory links (H-04). | `(session-0.1/index.html)` ... `(session-5/index.html)`, `(changelog/index.html)` |
| 95 | "| 0 | Start here ..." | The page is Session 0.1 everywhere else. | "| 0.1 |" |
| 99 | "Case 4: de-identified file, vendor decision and breach timeline" | Matches the Case 4 title today; follows the rename in C5 if the instructor takes it. | conditional |
| 102 to 104 | "Session dates, deadlines, submission and grading are set by the instructor outside this site." | Accurate; README is not a served lesson or case page, so the wording is allowed. | keep |
| 122 to 124 | "using your own synthetic or de-identified data" | PEDAGOGY 1.4; the hub rule says no real client data (H-12). | "using synthetic data you construct yourself" |
| 132 to 136 | "Each chip resolves to a numbered entry in that lesson's footer." | Sources are in the Sources tab of the Case facts panel on all six lessons and all five case pages (checked in Chromium). | "Each chip resolves to an entry in the Sources tab of that page's Case facts panel." |
| 139 to 142 | "labelled as such on the page where it appears and again in the footer" | The second label is in the source list, which moved with the footer. | "and again in the page's source list" |
| 65 to 67 | two console endpoints | True (Sessions 1 and 4; MAINTAINING 39 to 40). PEDAGOGY 1.8(b) names only the Gemini host. | keep the README; register the PEDAGOGY mismatch for the instructor (F4). |

### E2. `CLAUDE.md` line 15 (item iv)

Evidence: `docs/deferred-work.md` line 17 ("The site was restyled to the Meridian design system in three steps with content frozen ... DW-210 is closed. DW-209 stays open for the skill"); `docs/changes/2026-11-15-meridian-restyle/`; `docs/design/meridian/MIGRATION.md` line 3 ("applied in this repository"); P1-hub found the same STYLE fence payload on all 13 fenced pages.

Find:

```
| `docs/design/meridian/` | The Meridian restyle, prepared and not applied: design rules, drafted style sheets, the migration plan and the content-freeze check. |
```

Replace with:

```
| `docs/design/meridian/` | The Meridian design system, applied to all 13 styled pages on 2026-11-16: design rules, the style sheets the STYLE fence is built from (`assets/`), the outline script and its commit map, the migration record and the audits. The lesson-builder skill is not yet aligned (DW-209). |
```

### E3. `MAINTAINING.md`

1. Line 123: the gate list (A3).
2. Line 575: "(part of the pre-push gate)".
3. "The two dating fields" (1129): one sentence on `data-fact-date` and `verify-facts` check (d) (A2).
4. "The case-facts viewer" (726) or "The case pages": one paragraph, "The two map sheets are drawn at 720 px and scroll sideways inside `.cole-flow` below that width; they are never scaled down (2026-12 measurement: scaled, the labels were 4.3 to 5.7 px at 390 px). Their source is `CASE.md` Part L; `scripts/case-flowchart.html` is generated by `build-case.mjs`."
5. Wherever MAINTAINING says the flowchart source is `scripts/case-flowchart.html`: correct to `CASE.md` Part L. (The P1 files and strategy X3 name the generated file as the source.)

## Part F. Close

1. Full gate as CLAUDE.md lists it, plus `test-outline.mjs`; `verify-browser.mjs` last.
2. `CHANGELOG.md` entry for the hub, the map and the shared edits; `python3 scripts/build-changelog.py`.
3. `docs/next-term/DECISIONS.md`: the map drawn at natural size and scrolled (B1); Shift+U one-way on every lesson (D2); `test-outline` in the gate (A3); the hub left without a task (C9).
4. Register rows (`docs/deferred-work.md`) and instructor questions:
   - H-09: is conversion room in the 24% bracket measured from taxable income ($162,680) or ordinary income ($166,780)? Not changed by this pass.
   - PEDAGOGY 1.8(b) ratifies one console host; README, MAINTAINING and Sessions 1 and 4 use two.
   - Case pages: carry Shift+U or record the exception.
   - Top-bar label, one form on six lessons (D1).
   - Hub card text for Session 5 to be re-read after Pass G (C4); Case 4 title, rename or keep (C5).
   - Break length 10 or 15 minutes (PEDAGOGY 4 carries both; pass D and E open items).
5. Not in this spec because another pass owns it: every finding in `findings/P7-cohesion.md` sections a to c that is a one-page text edit (the bridge attributions, the Session 1 handoff sentence, the glossary rows). Those belong with a short cohesion pass over Sessions 1 to 3 after Passes F and G, so the Session 4 and 5 terms can be reconciled in the same sitting.
