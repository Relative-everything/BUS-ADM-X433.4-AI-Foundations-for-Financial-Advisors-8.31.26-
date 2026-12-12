# P9 verify: Pass S (the hub and shared files)

Verifier: independent, read-only. Checkout: detached worktree at f160635c072a8348dc4c784a1766b739f65bf068
(base 959e338). Scratch: /tmp/claude-0/s/941159040808/scratchpad/p9-S/.

Severity: 1 blocks class; 2 wrong or misleading; 3 polish.

Status: complete, 2026-12-11. The working log is below; the summary, the residual table, the P1 closure, the spec items, the learner run and what was not checked close the file.

Resumed 2026-12-11 by a second verifier after the first stopped at a usage limit: worktree re-created detached at f160635;
every line of the working log below is re-checked before it is relied on (re-check notes are marked "Re-check 2026-12-11").

## Working log (evidence as gathered)

### Validators (check 2 of the brief)

- verify-facts check (d), scratch copy `p9-S/copy` (cp -r of the checkout, `.git` pointer removed):
  unmodified copy `OK (d)`, exit 0. `session-0.1/index.html` 1603 changed to `8 December 2026`:
  `FAIL (d) ... session-0.1/index.html:1603 [claude-plans] page shows "8 December 2026", record retrieved 2026-12-07`, exit 1.
  `December 7, 2026`, `2026-12-07`, `7&nbsp;December 2026` pass; an unknown id fails under (c). On the checkout itself: `OK (d)`, exit 0
  (three marked dates: Session 0.1 1603 and 2384 `claude-plans`; Session 5 3264 `claude-model-lifecycle-table-2026-12`; both records retrieved 2026-12-07).
- Gap: the check's regex misses valid HTML forms and then passes silently. With a WRONG date (`8 December 2026`):
  `data-fact-date='claude-plans'` (single quotes), `<SPAN data-fact-date="claude-plans">`, and `data-fact-date = "claude-plans"`
  all give `OK (d)`, exit 0. A nested same-tag child (`<span data-fact-date=...><span>7</span> December 2026</span>`) fails loudly (shown "7"). Severity 3 (no page uses those forms today).
- verify-migration, same copy. A `.verify-shots/x.png` holding four planted Part K strings (redacted by the coordinator: a findings file naming them turns verify-migration red): new script PASS 2 and 3, exit 0;
  the 959e338 script on the same tree FAIL 2 and 3 on `.verify-shots/x.png:1`, exit 1. `.scratch/`, `scripts/__pycache__/`, `.claude/worktrees/...` planted: new exit 0, old exit 1.
  Control: `docs/planted-note.md` with one planted Part K name still FAILs check 2 (exit 1). A tracked-style binary `docs/planted.png` with that name: skipped (exit 0). A1 confirmed.

### Gate red on the pass head

- `docs/next-term/checks.mjs` FAIL "hub lists the setup page before Session 1" (line 48 looks for `href="session-0.1/"`). The editor's one-line fix,
  applied in the scratch copy only, turns it PASS (`summary: 0 failure(s)`).

### Gate on the checkout (check 6 of the brief)

`gate-any.sh` from the checkout: one non-zero, `RC=1 checks` (`docs/next-term/checks.mjs`, the hub href check above). Every other check exits 0:
build-case, inject-case/inject-deliverable/build-cardsort/build-appendix/build-outline/build-readings/build-sources/build-unsourced `--check`,
case-inventory `--report-check`, build-facts-md `--check`, verify-case, verify-migration (16 passed), verify-sources, verify-facts (clean, 2 advisory),
verify-editorial (0 hard, 2 advisory), test-editorial-regions (9 passed), test-case-viewer (0 failures), verify-style, verify-stamps (0 stale),
test_live_console (137 passed), build-changelog `--check`, test-outline (93 PASS, 0 FAIL, Session 5 reached), verify-browser (0 failures).
Also run by hand: build-bibliography `--check` exit 0; test-build-changelog.py 4 passed. `git status --porcelain` in the checkout after the gate: 0 lines.
Not run: verify-wolfram-quotes.py (needs the instructor's article file).

### The case map (check 3 of the brief)

Chromium, file://, deviceScaleFactor 1, Case facts then Map, on `cases/case-1.html`, `session-1/index.html`, `index.html`:

| width | panel | .cole-flow client / scroll | document / viewport | sheets (px, scale) | 72 text nodes | label past its box | new tab scrollWidth / clientWidth |
|---|---|---|---|---|---|---|---|
| 390 x 844 | 367 | 326 / 752 (scrolls) | 390 / 390 | 720 at 1.000, 720 at 1.000 | 10.5 to 14 px, none under 9 | none (tightest "independent living, Wheaton · Meg holds her POA", 1.4 units spare) | 390 / 390, nothing outside the map wider |
| 1280 x 800 | 880 | 839 / 839 (fits) | 1280 / 1280 | 720 at 1.000 | 10.5 to 14 px | none | 1280 / 1280 |

Identical on all three pages. No console or page error; requests only to fonts.googleapis.com and fonts.gstatic.com.
The hint (`.cf-hint`, 13 px) is visible above the sheets. CASE.md diff is confined to the CASE:FLOWCHART block of Part L (hunks at
604, 620, 638, 676, 708); the seven drawn $-figures are unchanged and `verify-case` reports each equals a case-facts.json value;
`build-case` Part M self-check 67 identities agree. B1, B3, B4 and the H-08, H-23 fixes confirmed.

Found here:
- The new-tab (Blob) view drops the Show detail control (`standalone()` removes `.case-dtl`) but keeps both sentences that name it:
  the new hint "Show detail opens the figures behind each sheet as tables." and the generated `.case-h` "Show detail opens the balance
  sheet by owner ...". Measured in the Blob page: `#caseDetailBtn` absent, hint present. In the panel the two sentences sit one above
  the other and say the same thing twice (screenshot `p9-S/shots/map-index_html-390.png`).
- H-21: the bar had no seams before (52+434=486 = Roth x; 486+49=535 = taxable x). The change re-rounds the widths to the shares
  (433/616 = 70.3%, 49 = 8.0%, 134 = 21.7%). The progress row and the drafted changelog paragraph say "the bar's seams close".

### Where the Case facts button sits (MAINTAINING line 826, edited by this pass)

Measured at 1280 and 390: on `session-0.1`, 1, 2 and all five case files `#caseBtn` has no `casefab` class and sits inside the fixed
`#topbar` (top right, position static in the bar); on Sessions 3 to 5 it sits in a fixed `div.topbar-case`, top right at 1280 and at
the bottom of the screen at 390; only the hub's button is the floating `position:fixed` casefab. MAINTAINING now says "today the
button sits bottom right in `session-0.1`, 1 and 2 and the case files, and top right in the hub and in 3 to 5"; the hand-back's open
item 12 repeats "Sessions 0.1, 1 and 2 and the case files keep their button at the bottom right".

### Re-check 2026-12-11: validators (fresh `cp -r` of the checkout to `p9-S/copy`, `.git` pointer removed; the copy diffed identical to the checkout before and after)

- verify-facts on the unmodified copy: `OK (d)`, exit 0. Line 1603 of `session-0.1/index.html` changed to `8 December 2026`:
  `FAIL (d) ... session-0.1/index.html:1603 [claude-plans] page shows "8 December 2026", record retrieved 2026-12-07`, exit 1; restored: exit 0.
  ISO, `December 7, 2026` and `7&nbsp;December 2026` pass; an unknown id fails under (c); `<b>` and `<time>` hosts fail correctly.
  Silent passes with a WRONG date (`8 December 2026`), all exit 0: single-quoted attribute, `<SPAN>`, `data-fact-date = "..."`,
  and two more found today: a host tag with a digit (`<h2 data-fact-date=...>`) and a custom element (`<x-d ...>`). The tag pattern `[a-z]+\b` cannot match either.
  Earlier verifier's finding confirmed and widened.
- verify-migration: `.verify-shots/x.png` with the same four planted Part K strings: new script 16 passed, exit 0; the 959e338 script FAIL 2 and 3, exit 1.
  `.scratch/n.txt`, `scripts/__pycache__/x.cpython-311.pyc`, `.claude/worktrees/w/notes.md`: new exit 0; old FAIL 1, 2 and 3 (13 passed, 3 failed), exit 1.
  Controls: `docs/planted-note.md` with one planted Part K name still FAILs (exit 1); a binary `docs/planted.png` with that name is skipped by checks 2 and 3 as by check 1 (exit 0).
  No tracked file lives under any skipped folder name (`git ls-files` count 0), so the skip list hides nothing that is in the repository. A1 confirmed.

### Re-check 2026-12-11: gate on the checkout

`gate-any.sh` from the re-created checkout: one non-zero, `RC=1 checks` (`docs/next-term/checks.mjs` line 48, `FAIL hub lists the setup page before Session 1`,
it searches `href="session-0.1/"`). Every other check exits 0 (build-case Part M 67 identities; inject-case 12 current, stamp 2ec59bf; verify-case 20 rules agree in 12,
7 drawn $-figures equal case-facts.json; verify-migration 16 passed; verify-facts clean with (d) OK; verify-editorial 0 hard, 2 advisory; test-editorial-regions 9 passed;
test-case-viewer 0 failures; verify-style clean; verify-stamps 0 stale; test_live_console 137 passed; build-changelog --check OK; test-outline 93 PASS, 0 FAIL, Session 5 block reached;
verify-browser 0 failures). `git status --porcelain --ignored` after the gate: only `!! .verify-shots/`. The editor's one-line fix, applied to the scratch copy only, gives
`PASS hub lists the setup page before Session 1`, `summary: 0 failure(s)`. Earlier verifier's gate result confirmed.

### Re-check 2026-12-11: the case map (own script `p9-S/v2/map2.js`, Chromium, file://, deviceScaleFactor 1)

Same numbers on `cases/case-1.html`, `session-1/index.html` and `index.html`: at 390 x 844 `.cole-flow` overflow-x auto, 326 px client / 752 px scroll, both sheets 720 px at scale 1.000,
72 text nodes 10.50 to 14.00 px (0 under 9), no text past its box's right or bottom edge (tightest "independent living, Wheaton · Meg holds her POA" 1.4 units), document 390 = body 390 = viewport;
scrolled fully right the sheet's right edge is visible and the document stays 390. At 1280 x 800: 839 / 839 (no scroll needed), sheets 720 at 1.000, document 1280.
New tab: 390 / 390 and 1280 / 1280, no element outside the map wider than the viewport, the map scrolls inside it (350 / 752), detail tables fit (318 and 350 px), smallest HTML text 12.5 px.
No console or page error; requests only fonts.googleapis.com and fonts.gstatic.com. Earlier verifier's table confirmed.

### Re-check 2026-12-11: the hub (own script `p9-S/v2/hub2.js`, Chromium, file://, 1280 x 800, 1024 x 768, 390 x 844)

No console error or warning, no page error; localStorage, sessionStorage, cookies, IndexedDB 0 before and after; requests only fonts.googleapis.com and fonts.gstatic.com;
document = body = viewport at every width, no element wider than the viewport. Twelve links outside the panel; each names an existing file and, clicked from file://,
loads its page (no directory listing); the changelog's `../index.html` back link loads the hub. Print: `#caseBtn` and `#caseModal` display none (also checked on all twelve pages).
Button: covers no text at load at any width; while scrolling at 390 it covers text at 66 of 94 positions (40 px steps) and 132 of 187 (20 px steps); at 1024, 11 of 77; at 1280, 0.
At 959e338 (bottom right) the 390 figure was 83 of 147 (20 px steps): the move ends the at-load overlap but raises the scrolling share from 56% to 71%.
Panel open: button display none, aria-expanded true, focus on the Facts tab; Escape closes, button back, focus on it. Button 85 x 25 px at 390 (the lesson top bars' button is 85 x 40 on 0.1, 1 and Case 1).
Em dashes in `index.html`: 959e338 one raw, three `&mdash;`, one escaped U+2014; head only the generated U+2014 in the new-tab `<title>`. No added line in the pass's diff (any file) carries an em dash.
Visible text: no grading, due-date, submission or LMS word; no sentence addressed to the instructor (the footer byline "Instructor: Jared Winkers" is unchanged); no model name or price outside the case fence.

### Re-check 2026-12-11: where the Case facts button sits (`p9-S/v2/btnpos.js`)

| page | 1280 | 390 |
|---|---|---|
| hub | top right, floating `.casefab` | top right, floating |
| session-0.1, 1, 2, case-1 to case-5 | top right, inside the fixed `#topbar`, no `casefab` class | top right, in `#topbar` |
| session-3 | top right, `.casefab` in fixed `div.topbar-case` | bottom LEFT |
| session-4 | top right, `.casefab` in fixed `#casebar` | bottom right |
| session-5 | top right, `.casefab` in fixed `div.topbar-case` | bottom right |

MAINTAINING (edited by this pass) says "bottom right in session-0.1, 1 and 2 and the case files, and top right in the hub and in 3 to 5": wrong for eight pages. Earlier verifier's finding confirmed.

### Re-check 2026-12-11: the hub's session cards against each core at 959e338 (`p9-S/v2/sections.py` on the 959e338 pages)

Setup card: true (model picker and effort, projects, instructions, search, connectors, skills, incognito, memory; s9 baseline worksheet; s10 twelve-term card).
Session 1: true (sCase ranks three intake facts before the finished summary opens; s2 a six-word sentence; s9 one question three times; s13 the never-in-a-tool sort;
s14b own account; s14c the disclosure vote; the appendix A1 to A10). Session 3, 4 and 5 cards: true section by section (S3 sCase, s4 ranker, s6 grounding, s10 rules,
sOff summary; S4 re-identification, notice clock, examiner record, hidden instruction, policy clauses; S5 sCase stopped step, s1 retirement dates, s5 clock against feeling,
s7 draft or only you, sE5 discussion, final talks, E7 to E9). Session 2: one verb overstates. The card ends "and run four checks on a citation". In the core (s10, 6 min) the
learner sets an estimate, classifies four citations and then reads the checks: its work-along line is "Lock your estimate, classify all four citations, then read the four
checks in order." Running the checks on one's own question is appendix B9 (`s7`, "Time the four checks on your own question"). The page's objective uses the same verb,
so this is wording, severity 3. Screens at 390 px (`p9-S/v2/hub390-part1.png` to `part3.png`): cards, case list, data rule and footer read cleanly, nothing clipped.

### Re-check 2026-12-11: documentation statements, each run or measured

- CLAUDE.md line 15: true (MIGRATION.md says applied 2026-11-16; thirteen fenced pages; the four asset files; DW-209 open).
- MAINTAINING, gate list: `test-outline.mjs` is in the list and exits 0 (93 PASS, Session 5 reached). True. Its "(part of the pre-push gate)" note: true.
- MAINTAINING, verify-facts: "(d) an element marked `data-fact-date`" and the comment "exit 1 on a, c or d; on b too with --as-of or --session": both true
  (`--as-of 2026-12-30` exit 1 with 25 hard (b) lines; `--session 0.1` exit 1 with 2).
- MAINTAINING, the dating paragraph: "a page that prints it marks it `<span data-fact-date=...>`" is the rule; at this head Session 2 still prints
  "read 7 December 2026" unmarked at 2307 and 2315 (spec A2 step 6, left to Pass I and disclosed). Session 5's printed dates use its own `data-asof`, set by script.
- MAINTAINING, the map paragraph: true (`build-case.mjs` writes `scripts/case-flowchart.html`; sheets 720 px, scroll inside `.cole-flow`).
- MAINTAINING, the button sentence (826 to 828): false for eight pages (table above).
- MAINTAINING 111, not edited: `--minutes 57` for the setup page. Run: `FAIL V5 timing arithmetic: segments 80, allocated cell 80, target 57`; with 80, `PASS V5`. Disclosed by the editor.
- README, each changed statement: no install or login for the pages and a paid account for the course: true. Setup page has no appendix: true. Depth filter's
  advanced level only where a lesson has it: true (Session 3 has none). A link in the opening section back to the case file: true on Sessions 1 to 5. Case facts button
  on every page: true (twelve). Session and changelog links name files and resolve: true. Final-project data "synthetic data you construct yourself": consistent with the hub rule.
  Planted citations labelled in the source list: true (Session 2 Kessler, Session 4 Hallowell "Not a real source").
  False at this head: "A second button on each task shows the key without an answer" (missing on Session 2 `t-sZ`, `t-s7`, `t-s12d`; Session 3 `t-s15`; Session 4 `t-sW2`, `t-sD`;
  Case 2 `t-check`); "The Shift+U label in each lesson's top bar ... cannot be undone until you reload" (Session 2: no label; Session 3: a toggle, label `#ovr` fixed bottom
  right; Session 4: a toggle, label hidden until pressed; Cases 2 to 4: no label). The editor disclosed both (hand-back item 12) as Passes I to K's work in progress.
  False for two chips: "Each chip resolves to an entry in the Sources tab": every chip on the eleven pages carries a `data-src` that resolves (`p9-S/v3/factchips2.js`),
  except Session 2 2145 and 2151, `data-fact="zero-shot-definition"` with no `data-src`; Session 2's Sources tab has no Brown et al. (2020) entry.
  Kept, pre-existing, disclosed: "every appendix section links back" (Session 2 `s1`, `s2` have no link back).
- Records: "the bar's seams close" (progress row 10, hand-back 124, the report's B2 line): there were no seams (52 + 434 = 486, 486 + 49 = 535 at 959e338); the change re-rounds.
  "two account labels and the Illinois note fit inside their boxes" (hand-back 123): at 959e338 only the rollover IRA label (5.5 units past) and the Illinois note (8.9) ran out;
  the 401(k) label fit (`p9-S/v2/labels.js`). "(line numbers only)" for the inventory: its declined total moved 1306 to 1313 (`ryanAge` 510 to 517, `megRiskScore` 27 to 20,
  `davidAge` 8 to 15) because the map's SVG numbers changed; the unsourced register is line numbers only. "now match the site" (hand-back 133 to 134): not at this head (S-02, S-04, S-08).

## Summary

1. Pass S did what it claims in Parts A1, A2 (steps 1 to 5 and 7), A4, B1 to B4, C1 to C10 and E1 to E3: validators, map, hub, and documentation all verified by running them.
2. The gate on f160635 is red on one check only, `docs/next-term/checks.mjs` (the hub's links now name files); the editor's one-line fix makes it green.
3. Residuals: 0 at severity 1, 4 at severity 2 (S-01 to S-04), 8 at severity 3 (S-05 to S-12).
4. Refuted: MAINTAINING's and the hand-back's sentence on where the Case facts button sits; "the bar's seams close"; "two account labels ... fit"; the inventory "line numbers only"; "now match the site" at this head; the README chip sentence for two Session 2 chips; the Session 2 card's "run four checks".
5. Two severity-2 items were disclosed by the editor and wait on other passes or the integrator (S-02 the README's control bullets, S-03 the minute figures); they must be closed at merge, not after.

## Residuals

| id | sev | where | what | evidence | proposed fix |
|---|---|---|---|---|---|
| S-01 | 2 | `docs/next-term/checks.mjs` 48 | Gate red at the pass head: the check searches `href="session-0.1/"` and `href="session-1/"`; the hub now links `session-0.1/index.html`. | `gate-any.sh`: `RC=1 checks`, `FAIL hub lists the setup page before Session 1`; the fix below in the scratch copy: `summary: 0 failure(s)`. | In the merge that brings 43be846: `const first = t.indexOf('href="session-0.1/index.html"'), s1 = t.indexOf('href="session-1/index.html"');` |
| S-02 | 2 | `README.md` 74 to 77 and 85 to 86 | The answer-panel and Shift+U bullets state the Decision 2 standard for every lesson; at this head it holds on Sessions 0.1, 1 and 5 and Cases 1 and 5 only. | Session 2: no Shift+U label, no show-without on `t-sZ`, `t-s7`, `t-s12d`; Session 3: `classList.toggle('reveal')`, `#ovr` fixed bottom right, none on `t-s15`; Session 4: toggle, label hidden until pressed, none on `t-sW2`, `t-sD`; Case 2 none on `t-check`; Cases 2 to 4 no label. Hand-back item 12 discloses it. | Merge the README only with Passes I to K; re-run the per-task show-without and Shift+U check on all eleven pages; if any page misses, write "on the lesson pages that carry it" into both bullets. |
| S-03 | 2 | `index.html` 1334 and 1326; `README.md` 78 and 98; `MAINTAINING.md` 111 | Minute figures: the setup card and README row say "about an hour", the setup page says "about 80 minutes"; "a core of about an hour" against a 45-minute Session 5 core; the validator flag is 57. Pre-existing, disclosed, left to the integrator by the brief. | `session-0.1/index.html` 1566 "This page takes about 80 minutes"; cores at 959e338 60, 63, 61, 60, 45; `validate_lesson.py --minutes 57`: `FAIL V5 ... segments 80, allocated cell 80, target 57`, `--minutes 80`: `PASS V5`. | At merge, from the merged pages: setup card and README row "about 80 minutes" (or the merged figure); intro and README 78 "a core of 45 to 60 minutes" if every merged core is in range; spec C3's "Do the setup page first: it takes about 80 minutes and has no appendix."; MAINTAINING 111 `--minutes 80`. |
| S-04 | 2 | `MAINTAINING.md` 826 to 828; hand-back item 12 | Says the button "sits bottom right in session-0.1, 1 and 2 and the case files, and top right in the hub and in 3 to 5". Wrong for eight pages. | `p9-S/v2/btnpos.js`: 0.1, 1, 2 and Cases 1 to 5 top right inside the fixed `#topbar` at 1280 and 390; Session 3 top right at 1280, bottom left at 390; Sessions 4 and 5 top right at 1280, bottom right at 390; the hub top right. | "today the button sits in the fixed top bar on `session-0.1`, 1 and 2 and the case files; in Sessions 3 to 5 it is a `.casefab` at the top right that moves to the bottom of the screen under the narrow-screen width (left on 3, right on 4 and 5); on the hub it floats at the top right (since 2026-12-10, hidden while the panel is open)". Same correction in hand-back item 12. |
| S-05 | 3 | `scripts/verify-facts.mjs`, check (d) regex | Silent pass on valid HTML forms with a wrong date: single quotes, upper-case tag, spaces round `=`, a tag with a digit (`h2`), a custom element; a nested same-tag child gives a false failure. No page uses those forms today. | Scratch copy, `8 December 2026` planted in each form: exit 0, `OK (d)`; `<b>` and `<time>` hosts fail correctly. | Match `/<([a-z][a-z0-9-]*)\b[^>]*\bdata-fact-date\s*=\s*(["'])([^"']+)\2[^>]*>([\s\S]*?)<\/\1>/gi`, and fail when `(t.match(/data-fact-date/gi) \|\| []).length` differs from the number parsed. |
| S-06 | 3 | `CASE.md` Part L `.cf-hint`; `scripts/inject-case.mjs` `standalone()` | The new-tab view removes Show detail but keeps the hint "Show detail opens the figures behind each sheet as tables."; in the panel the hint repeats the generated `.case-h` sentence "Show detail opens the balance sheet ...". | Blob page: `#caseDetailBtn` absent, hint present; screenshot `p9-S/v2/map-index_html-390.png` shows the two sentences one above the other. | Hint to "On a narrow screen, scroll each sheet sideways." only, or have `standalone()` drop the hint's second sentence. |
| S-07 | 3 | `passes/pass-S-progress.md` row 10; `pass-S-handback.md` 123 to 124 and 133 to 134; the report's B2 line | Record wording: "the bar's seams close" (there were none); "two account labels ... fit" (only the rollover IRA label ran out); "(line numbers only)" (declined counts changed); "now match the site" (not at this head). | 959e338 bar 52 + 434 = 486, 486 + 49 = 535, contiguous; `labels.js`: 401(k) label fit, rollover IRA 5.5 units past; inventory 1306 to 1313; S-02, S-04, S-08. | "the bar's widths are re-rounded to the shares (433, 49, 134)"; "the rollover IRA label and the Illinois note now fit inside their boxes"; "line numbers and the declined counts"; drop "now match the site" or qualify it. |
| S-08 | 3 | `README.md` 139 to 140; `session-2/index.html` 2145, 2151 | "Each chip resolves to an entry in the Sources tab" is false for the two `data-fact="zero-shot-definition"` chips (appendix B6). | `p9-S/v3/factchips2.js`: every other chip on eleven pages has a resolving `data-src`; Session 2's Sources tab has no Brown et al. (2020) entry. | Pass I: a SOURCES.md record for Brown et al. (2020), arXiv 2005.14165, and `data-src` on both chips; or the README qualifies. |
| S-09 | 3 | `index.html` 1355, Session 2 card | "and run four checks on a citation": the core has the learner classify four citations and then read the checks; running them is appendix B9. | 959e338 Session 2 s10 work-along: "Lock your estimate, classify all four citations, then read the four checks in order."; `s7` (B9): "Time the four checks on your own question". | "... and sort four citations by how they fail before you read the four checks." |
| S-10 | 3 | `index.html` 1326 | "Do the setup page first: it has no appendix." The colon promises a reason the clause does not give, and the lede already says the setup page comes first. | Hub text at 390 and 1280. | With S-03: "Do the setup page first: it takes about 80 minutes and has no appendix." Until then: "Do the setup page first, at your own pace; it has no appendix." |
| S-11 | 3 | `index.html` page CSS, `#caseBtn.casefab` | At 390 the button is 85 x 25 px (the lesson bars' button is 85 x 40; Decision 2 sets 40 px targets), and while scrolling it covers text more often than the old place: 132 of 187 positions (71%) against 83 of 147 (56%) at 959e338. Scroll overlap disclosed (hand-back item 12); the comparison and the height are not. | `p9-S/v2/hub2.js` and `btnpos.js` at 390 x 844, 20 px steps. | `min-height:40px` on the hub button under 480 px; give the hub a narrow opaque top strip for the button, or keep it top right and accept, recorded in DECISIONS with these figures. |
| S-12 | 3 | `CLAUDE.md` 21 | The gate rule omits `docs/design/meridian/test-outline.mjs`, which MAINTAINING's gate list now names. Registered; outside the pass's permission. | `CLAUDE.md` 21 text; MAINTAINING gate list. | Spec A3's CLAUDE.md text, by the pass permitted to edit that line. |

Pre-existing or other passes' (not counted above): Session 2 `s1`, `s2` lack the link back that README 81 promises (Pass I); Session 2 read dates 2307 and 2315 unmarked (A2 step 6, Pass I);
lesson footers still link `../changelog/` and no lesson links to the hub (D1, H-04, H-05); "build transcript" wording on Sessions 1 and 3 data rules (D5);
Session 5 `#ovr` visible in print (Pass L); the generated new-tab `<title>` "The Cole Household (U+2014) case facts" in `scripts/inject-case.mjs` 376 (pre-existing, pinned by test-case-viewer V8).

## P1 hub findings, closure at f160635

| P1 | state | evidence |
|---|---|---|
| H-01 | fixed | Session 4 card "Fourth meeting". |
| H-02 | fixed on the hub | Session 1 card names core tasks; the lesson's own lede is D4 (other pass). |
| H-03 | fixed | Session 5 card names core tasks; appendix named as appendix. |
| H-04 | fixed on hub, README, changelog | all twelve hub links and README links name files and load from file://; lesson and case footers left to D1. |
| H-05 | open, Part D | no lesson links to the hub. |
| H-06 | fixed | "[L]" sentence gone. |
| H-07 | fixed | legend "Lines do not show who inherits." |
| H-08 | fixed | 720 px sheets in a scroller, labels 10.5 to 14 px at 390. |
| H-09 | open, instructor | no figure changed. |
| H-10 | fixed | README names the link in the opening section. |
| H-11 | fixed, two chips aside | README names the Sources tab; S-08. |
| H-12 | fixed in README | "synthetic data you construct yourself"; Session 3's own wording is D5. |
| H-13 | fixed | CLAUDE.md 15. |
| H-14 | fixed | setup card title matches the page. |
| H-15 | partly | wording fixed; the figure kept for the integrator (S-03). |
| H-16 | fixed on the hub | "a real planning practice" gone. |
| H-17 | accepted | no price or model name on the hub. |
| H-18 | fixed on the hub | "including the record of how you built your project"; Sessions 1 and 3 are D5. |
| H-19 | fixed | 401(k) label drops "pre-tax". |
| H-20 | fixed | no label past its box (tightest 1.4 units spare). |
| H-21 | fixed | widths 433, 49, 134 (record wording S-07). |
| H-22 | fixed as decided | top right, hidden while open, not printed, nothing covered at load; S-11. |
| H-23 | fixed | new tab 390 / 390. |
| H-24 | fixed | comment replaced. |
| H-25 | fixed | title, lede, data rule, footer em dashes gone; dead CSS and "Published" gone; changelog footer sentence gone. |

## Spec items

| item | state | how verified |
|---|---|---|
| A1 | done | planted `.verify-shots`, `.scratch`, `__pycache__`, `.claude`: new exit 0, old exit 1; control file still fails. |
| A2 steps 1 to 5, 7 | done | wrong date fails (d), right forms pass; MAINTAINING sentence; S-05 for coverage. |
| A2 step 6 | left, Pass I | Session 2 2307, 2315 unmarked. |
| A3 | left (MAINTAINING lines added) | test-outline exits 0; CLAUDE.md line not changed (S-12). |
| A4 | done | back link `../index.html` loads the hub; maintainer sentence gone; test-build-changelog 4 passed. |
| B1 | done | measured at 390 and 1280 on three pages. |
| B2 | done | legend, two labels, Illinois note (same words), bar widths; CASE.md diff inside the FLOWCHART block only. |
| B3 | done | new tab fits at 390 and 1280; print hides the button on twelve pages. |
| B4 | done | twelve fences current; verify-case 20 rules agree, 7 drawn figures equal case-facts.json; Part M 67 identities. |
| C1 | done | title and lede without em dashes. |
| C2 | done | twelve links load from file://. |
| C3 | done in wording, figure kept | S-03, S-10. |
| C4 | done | cards true to the 959e338 cores except one verb (S-09). |
| C5 | done | case paragraph, data rule, footer colon; Case 4 title left to Pass K. |
| C6 | done | sentence and comment. |
| C7 | done, place changed by measurement | spec's bottom place covers setup text at load at 390 (confirmed in a live-DOM trial); S-11. |
| C8 | done | no `.tag`, `.soon`, "Published" left. |
| C9 | done | no storage, no request beyond Google Fonts, no grading words, no task added. |
| C10 | done | hub checks green. |
| E1 | done, three statements false at this head | S-02, S-08; S-03 figures kept. |
| E2 | done | CLAUDE.md 15 true. |
| E3 | done, one sentence wrong | S-04. |

## Learner run (the hub has no tasks)

| step | 1280 x 800 | 390 x 844 |
|---|---|---|
| open from file:// | no console error, no storage, fonts only | same |
| read top to bottom | no overflow, button covers nothing at load | no overflow; button covers text while scrolling (S-11) |
| open each of 12 links | each page loads | each page loads |
| Case facts, Map, new tab | sheets fit, new tab 1280 / 1280 | sheets scroll inside the panel, labels at least 10.5 px, new tab 390 / 390 |
| Escape | panel closes, focus back on the button | same |
| print | button and panel hidden | same |

## Not checked

- Safari, a real phone, and Helvetica Neue metrics (Chromium substitutes a sans; label room measured with `getBBox()` there).
- `verify-wolfram-quotes.py` (needs the instructor's article file).
- Google Fonts responses themselves; screen-reader output beyond focus order.
- Whether "every section opens with a question you answer and lock" (README, hub intro) holds in every section of every lesson; only tasks were walked.
- The editor's Pass S prompt (the brief's exact wording on minute figures); the hand-back's account of it was taken as given.
