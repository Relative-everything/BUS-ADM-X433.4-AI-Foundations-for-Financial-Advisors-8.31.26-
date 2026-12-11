## Pass S: the hub and shared files (head cd89a8e plus the records commit; gate green except `docs/next-term/checks.mjs` "hub lists the setup page before Session 1")

Spec: `designs/P6-hub-and-shared.md`, Parts A (not A3), B, C and E. Part D, A3 and Part F items 2 to 4 belong to other passes; Part F's changelog paragraph, DECISIONS entries, register rows and instructor questions are drafted below for the pass that may write them.

Where the commits are. `overhaul/pass-S` holds Parts A and B (51e5c6d, f4e8f03). It is checked out in the stale worktree `.claude/worktrees/wf_3a92f334-e94-2`, which is clean (identical to f4e8f03 apart from the git-ignored `.verify-shots/`) and which the session harness will not let git enter. Parts C and E and the records were committed on `worktree-wf_a7f28fd7-0f9-2` (worktree `.claude/worktrees/wf_a7f28fd7-0f9-2`), reset to f4e8f03 first, so that branch holds every Pass S commit: merge it, or fast-forward `overhaul/pass-S` to its head once the stale worktree is removed.

| Commit | Part |
|---|---|
| 51e5c6d | A: validators skip ignored folders, a `data-fact-date` check, the changelog's back link names a file |
| f4e8f03 | B: the case map at natural size, labels inside their boxes, a new-tab view that fits a phone, print hides the button |
| 43be846 | C: the hub |
| cd89a8e | E: README, the CLAUDE.md Meridian row, MAINTAINING |
| (records) | this file and `pass-S-progress.md` |

### Judgment calls

1. **Worktree.** Continued on this worktree's branch from the tip of `overhaul/pass-S` rather than forcing a second checkout of the branch or moving its ref under the stale worktree: either would leave that worktree's files out of step with its branch, and a later WIP commit there would revert this pass.
2. **A1.** `verify-migration` also skips `.claude` (ignored through `.git/info/exclude`, not `.gitignore`): the worktrees under it are whole copies of the repository, and their registers would be read as prose. The spec listed only the three `.gitignore` folders.
3. **A2.** Step 6 (marking Session 2's two read dates) is left to Pass I, whose page it is. Check (d) passes on the three dates already marked (Session 0.1 twice, Session 5 once).
4. **B1, the hint.** The spec's text said Show detail "gives every figure as text". The detail tables carry the balance sheet by owner and the dates, not every figure drawn (the 3.1% mortgage rate and the 21.7% share are on the sheet only). The hint reads "On a narrow screen, scroll each sheet sideways. Show detail opens the figures behind each sheet as tables." at 13 px. The optional auto-open of the details under 480 px was not built.
5. **B2, the legend.** The spec's "Lines group the accounts by owner; who each account passes to is written in its box" misdescribes three of the lines, which run from Meg's Roth IRA, David's rollover IRA and the house down to the row of Emma, Ryan and Ruth. The legend says "Lines do not show who inherits." Each box already names who the account passes to. The three lines stay (question 2 below).
6. **B2, labels.** The 401(k) and rollover IRA labels drop "pre-tax" instead of reading "mostly pre-tax" (the box colour and the detail table carry the split; "mostly" would be a new characterisation). The Illinois note keeps its words on two lines in a taller box, so no tax sentence changed and none needs the instructor.
7. **C3, the intro.** Kept the 959e338 figure "a core of about an hour" and left out the spec's setup-time clause: the setup page prints "about 80 minutes" (Pass H) while the hub's setup card says "about an hour", and the brief leaves printed minute figures to the integrator.
8. **C4, the cards.** Each card names its core's section tasks at the level of what the learner does, not the exhibits or numbers inside them, so a pass that moves a secondary step into a closed panel or the appendix to fit the core (Decision 1) does not falsify it. Every card was checked against the core text of its page at 959e338. The Session 5 card mentions the final project talks as part of the meeting, and the appendix's explain, break and improve exercise, because the old card described only that.
9. **C5.** The Case 4 card keeps "De-Identified File, Vendor Decision and Breach Timeline" (Pass K owns the rename, standing rule 8); "opened before class" became "worked before the lesson".
10. **C7, the button.** Measured: the spec's position (bottom right, `bottom:14px` under 480 px) still covers the setup card's text at load at 390 px. At the top right the button sits in the page's empty top padding at load at 390, 1024 and 1280 px and never covers text at 1280. It hides while its panel is open through `#caseBtn.casefab[aria-expanded="true"]` (the generated script sets the attribute). The spec's `body.case-docked ...` selector names a `.case-*` class, so `verify-case` check 4 would demand it on all twelve pages; its sibling selector cannot match, because the button comes before the panel in the page.
11. **C8.** The `.tag` rules went with `.sx.soon` and `.tag.soon`: no element uses `.tag` after C4.
12. **E1, Decision 2 wording.** The README's answer-panel and Shift+U bullets describe the Decision 2 standard (a lock, a second button that shows the key without an answer, Shift+U one-way in the top bar). On this tree Sessions 0.1, 1 and 5 and Cases 1 and 5 carry it; Passes I to K are applying it to Sessions 2 to 4 and Cases 2 to 4 now. If one of them does not land, those two bullets need a qualifier.
13. **E1, back-links.** "Every appendix section links back to where it came from" is kept, as the spec's re-check rule says. Checked in Chromium: true on Sessions 1, 3, 4 and 5; on Session 2 the appendix sections s1 and s2 have no link back to the core (open item 9).
14. **E1, figures.** README keeps "a **core** of about an hour" and "(self-paced, about an hour)" for the same reason as item 7. The Case 4 row is left for Pass K's title.
15. **E3.** Also corrected MAINTAINING's sentence on where the Case facts button sits, which Part C made wrong for the hub. Item 5 found nothing to correct: no line in MAINTAINING names `scripts/case-flowchart.html` as the map's source.
16. **E3 item 1** documents `test-outline.mjs` in MAINTAINING's gate list only. The matching CLAUDE.md working-rule line (A3) is outside this pass's permission, which was line 15.

### Legal, tax and regulatory sentences changed

None. The Illinois note on the timeline keeps its words. The Session 4 card says the learner will "find the moment a leak starts the notice clock" without naming a regulation or a period.

### Printed minute figures, left as at 959e338

| Where | Prints | The pages at 959e338 |
|---|---|---|
| `index.html`, intro | "a core of about an hour" | cores 60, 63, 61, 60, 45 (spec C3 proposes "45 to 60 minutes") |
| `index.html`, setup card | "Self-paced &middot; about an hour" | the setup page prints "about 80 minutes" (Pass H, was 57) |
| `index.html`, Session 1 to 5 cards and Case cards | no minutes | |
| `README.md` 78 | "a **core** of about an hour" | as above |
| `README.md` 98, row 0.1 | "(self-paced, about an hour)" | 80 |
| `MAINTAINING.md` 110 and 111 (not edited) | `--minutes 125` for Session 5, `--minutes 57` for the setup page | Session 5 allocation; the setup page now 80 |

### Gate reds

`docs/next-term/checks.mjs` FAIL "hub lists the setup page before Session 1": line 48 searches for `href="session-0.1/"` and `href="session-1/"`, which C2 changed to name the file. The file is outside this pass. One-line fix:

```js
  const first = t.indexOf('href="session-0.1/index.html"'), s1 = t.indexOf('href="session-1/index.html"');
```

### Open items

1. **H-09, instructor.** "Is the room left in the 24% bracket for a 2026 conversion measured from the Coles' taxable income ($240,870, leaving $162,680, as `CASE.md` prints) or from their ordinary income ($236,770, leaving $166,780, the base `CASE.md` §E.3 uses to place them in the bracket)? The difference is the $4,100 of qualified dividends." No figure was changed.
2. **The map's three bottom lines, instructor.** "On the household map, three lines run from Meg's Roth IRA, David's rollover IRA and the house down to the row of Emma, Ryan and Ruth. The legend now says 'Lines do not show who inherits.' Keep the three lines, or delete them?" (`CASE.md` Part L: `M135 226 L135 330`, `M585 288 L585 330`, `M360 288 L360 330`.)
3. **PEDAGOGY 1.8(b), instructor.** "PEDAGOGY 1.8(b) ratifies one live-console host, `generativelanguage.googleapis.com`; README, MAINTAINING and Sessions 1 and 4 also send to `api.anthropic.com` with a Claude key. Amend 1.8(b) to name both hosts, or take the Claude key path out of the two consoles?"
4. **The hub without a task, instructor.** "The hub is an index and carries no commit-then-reveal task (P6 spec C9). Confirm that the per-section commit floor (D-160) applies to lessons and case pages and not to the hub?"
5. **Minute figures, integrator.** Set the figures in the table above once the page passes' measured cores are merged (Decision 1: the setup page's printed total must be honest). Proposed: intro "a core of 45 to 60 minutes" if every merged core is in that range; setup card and README "about 80 minutes" or the page's merged figure; MAINTAINING's `--minutes 57` to the same figure.
6. **Case 4 title, integrator.** Apply Pass K's title to the hub's Case 4 card and README's Case 4 row.
7. **`checks.mjs`, integrator.** The one-line fix above.
8. **CLAUDE.md's gate rule.** Add `docs/design/meridian/test-outline.mjs` to the third working rule (spec A3 gives the text), and wrap each named block of the test in its own try and catch (A3 step 3).
9. **Session 2 back-links.** Appendix sections s1 and s2 on `session-2/index.html` have no link back to the core (at 959e338); Pass I may close it.
10. **Hub cards after the merge.** Re-read the six cards against the merged pages; they were written from the cores at 959e338.
11. **Map labels in Helvetica Neue.** The sheets' first font is Helvetica Neue; this environment measured another face. The tightest label, "independent living, Wheaton · Meg holds her POA", ends 1.4 units inside its box.
12. **The floating button while scrolling.** At 390 px text passes under the hub's Case facts button at 66 of 94 scroll positions, and at 1024 px at 11 (the dates of the cards). A fixed control does this; `test-case-viewer` V1 needs a fixed button or a top bar, and the hub has no top bar. Sessions 0.1, 1 and 2 and the case files keep their button at the bottom right.
13. **Spec items overtaken.** F4's "case pages carry Shift+U or record the exception" and "top-bar label, one form" were decided by Decision 2 and standing rule 2; "break length" by instructor answer 1 (10 minutes).
14. **New-tab title.** The case-facts view opened in a new tab is titled "The Cole Household", an em dash, then "case facts" (generated by `inject-case.mjs`); `test-case-viewer` V8 pins the title, so removing the dash is a change to both.
15. **MAINTAINING's migration-checks block** still describes `test-case-viewer.mjs` as testing "focus trap ... the veil", which is the dialog it replaced (D-145).

### Proposed register rows

| id | phase | description | file:line | severity | owner | status |
|---|---|---|---|---|---|---|
| | semester overhaul Pass S, 2026-12-10 | **The hub and README print minute figures the pages no longer carry.** Hub intro and README: "a core of about an hour" (cores 60, 63, 61, 60, 45 at 959e338). Hub setup card and README's table: "about an hour" against the setup page's "about 80 minutes". MAINTAINING runs the setup page's validator with `--minutes 57`. Left as at 959e338 by Pass S's brief, for the merged figures. | `index.html` intro and setup card; `README.md` 78 and 98; `MAINTAINING.md` 111 | medium | integrator | open |
| | semester overhaul Pass S, 2026-12-10 | **`test-outline.mjs` is in MAINTAINING's gate list but not CLAUDE.md's.** Add it to CLAUDE.md's third working rule (P6 spec A3 text), and make each named block catch its own error so one moved selector is one FAIL line, not a crash that hides the later pages (A3 step 3). | `CLAUDE.md` 21; `docs/design/meridian/test-outline.mjs` | low | Claude Code | open |
| | semester overhaul Pass S, 2026-12-10 | **H-09: the bracket room's base.** The Facts tab and the spine note say the 24% bracket has $162,680 of room in 2026, measured from taxable income ($240,870); `CASE.md` §E.3 places the household in the bracket by ordinary income ($236,770), which would leave $166,780. The $4,100 is the qualified dividends. A tax characterisation: not changed from memory. | `CASE.md` §E.3 and the cash-flow row; the generated Facts tab | medium | instructor | open |
| | semester overhaul Pass S, 2026-12-10 | **PEDAGOGY 1.8(b) names one console host; the pages use two.** README, MAINTAINING and Sessions 1 and 4 send to `api.anthropic.com` with a Claude key as well as to `generativelanguage.googleapis.com`. Amend 1.8(b) or remove the Claude key path. | `PEDAGOGY.md` 1.8; `README.md` 64 to 69 | medium | instructor | open |
| | semester overhaul Pass S, 2026-12-10 | **Three lines on the household map mean nothing now.** The legend says "Lines do not show who inherits"; the lines from Meg's Roth IRA, David's rollover IRA and the house to the bottom row stay until the instructor says keep or delete. | `CASE.md` Part L | low | instructor | open |
| | semester overhaul Pass S, 2026-12-10 | **The hub's floating Case facts button passes over text while the page scrolls** at 390 px (66 of 94 positions) and 1024 px (11). At load it covers nothing at any width, it hides while the panel is open, and it does not print. A hub top bar would end it; `test-case-viewer` V1 accepts a button in a top bar. | `index.html` page CSS | low | instructor | open |
| | semester overhaul Pass S, 2026-12-10 | **Two stale lines found by Pass S.** MAINTAINING's migration-checks block describes `test-case-viewer.mjs` as testing a focus trap and a veil, which D-145 removed. The case-facts new-tab title carries an em dash that `test-case-viewer` V8 pins; removing it changes `inject-case.mjs` and V8 together. | `MAINTAINING.md` (the `test-case-viewer` comment); `scripts/inject-case.mjs`; `scripts/test-case-viewer.mjs` V8 | low | Claude Code | open |

### Proposed term-start checklist items (section D, one sitting at a browser)

1. **The hub on a phone.** Open the published hub at phone width: the Case facts button sits top right without covering the title; open Case facts, then Map: each sheet scrolls sideways inside the panel at full size; "Open in a new tab" fits the screen. Print preview the hub: no Case facts button on paper.
2. **The map in Helvetica Neue.** On a Mac or an iPhone, open Case facts, then Map, and check that no label runs past its box. The build measured another face; the tightest label ("independent living, Wheaton · Meg holds her POA") had 1.4 units to spare.
3. **From a folder.** Unzip the repository, open `index.html` from the folder and click the twelve links on the hub: each opens a page, none a directory listing.
4. **Week before: the hub's cards.** Read the six session cards against the pages as merged; they describe each core as it stood at 959e338.

### Drafted DECISIONS entries (ids to be assigned)

| id | phase | options considered | choice | reason | reversibility |
|---|---|---|---|---|---|
| D-? | Semester overhaul Pass S, 2026-12-10 | the case map at 390 px: (a) keep scaling the sheets to the panel (labels 4.3 to 5.7 px); (b) a 640 px minimum (smallest label 9.3 px); (c) draw at 720 px, the size the sheets were drawn for, and scroll sideways inside `.cole-flow` with a hint; (d) an HTML fallback | (c); no fallback beyond the Show detail tables | at 720 every label is at its drawn size (10.5 to 14 px) and the page stays 390 px wide; the tables already carry the balance sheet and the dates | high |
| D-? | Semester overhaul Pass S, 2026-12-10 | the map legend: (a) "Lines group the accounts by owner; who each account passes to is written in its box"; (b) "Lines do not show who inherits."; (c) delete the three lines to the bottom row | (b), the lines kept pending the instructor | three lines run to the row of Emma, Ryan and Ruth, so (a) misdescribes them; each box names its beneficiary | high |
| D-? | Semester overhaul Pass S, 2026-12-10 | `docs/design/meridian/test-outline.mjs`: (a) a by-hand test; (b) in the pre-push gate | (b), documented in MAINTAINING's gate list; CLAUDE.md's rule left to a pass that may edit it | the only test of the earning rule in a browser; it exits 0 on this tree with every lesson's block reached; the P8 brief already put it in every pass's gate | high |
| D-? | Semester overhaul Pass S, 2026-12-10 | a task on the hub (P1's question on the per-section floor): (a) add one; (b) leave the hub an index | (b) | every page the hub lists carries the commit floor; a hub task would repeat a lesson's opener | high |
| D-? | Semester overhaul Pass S, 2026-12-10 | the hub's Case facts button (H-22): (a) bottom right, 14 px from the bottom under 480 px; (b) top right in the page's top padding, hidden while its panel is open, never printed | (b) | measured: (a) still covers the setup card's text at load at 390 px; (b) covers nothing at load at 390, 1024 and 1280 px | high |
| D-? | Semester overhaul Pass S, 2026-12-10 | minute figures on the hub and README while the page passes re-measure: (a) the spec's "45 to 60 minutes" and "one hour" now; (b) keep the 959e338 figures and list them for the integrator | (b) | the brief's rule; a figure set before the merge could be falsified by a merged core or by the setup page's 80 | high |
| D-? | Semester overhaul Pass S, 2026-12-10 | the hub's session cards while Passes H to L change the cores: (a) name exhibits and numbers; (b) name each core section's task at the level of what the learner does | (b) | Decision 1 moves secondary steps into closed panels or the appendix; a card at task level survives that | medium |
| D-? | Semester overhaul Pass S, 2026-12-10 | where Pass S's later commits live, with `overhaul/pass-S` held by a stale, clean worktree the harness will not enter: (a) force a second checkout; (b) move the branch ref; (c) continue on this worktree's branch from the branch's tip | (c) | (a) and (b) leave the stale worktree out of step with its branch, where a later WIP commit would revert this pass | high |

Decision 2's Shift+U entry (spec F3) is the instructor's decision of 2026-12-10 and is recorded with it, not here.

### Changelog paragraph (spec F2), for the pass that writes `CHANGELOG.md`

```
### The hub, the case map and the shared files

- **The hub** works opened from a folder: every session link and the changelog link name a
  file. Each card now says what that session's core asks you to do; the "Published" tags and
  the Session 4 "Date to be confirmed" are gone, and the setup card carries its page's title.
  The intro says the setup page has no appendix, that every section asks for your answer
  before it shows its own, and that nothing you type is saved. The Case facts button sits
  top right, hides while its panel is open and does not print. No em dash is left in the
  title, the lede or the footer.
- **The case map** is drawn at full size in the Case facts panel: on a phone each sheet
  scrolls sideways, with a line that says so, and its labels read at 10.5 to 14 px (they were
  4.3 to 5.7). The legend no longer says the lines show who inherits; the rollover IRA label
  and the Illinois note now fit inside their boxes; the bar's widths are re-rounded to the
  shares. No case figure changed. "Open in a new tab" fits a phone, and print hides the Case
  facts button on every page.
- **The changelog page** links back to the hub's file and drops a sentence addressed to a
  maintainer.

### Tooling

- `verify-migration` skips folders git ignores and tracked binaries; `verify-facts` checks
  that every date marked `data-fact-date` matches its record's retrieved date.
- README, the Meridian row in CLAUDE.md and MAINTAINING are updated (the gate list gains
  `docs/design/meridian/test-outline.mjs`; a note on the map's sheets).
```

Corrected in place on 2026-12-11 by the records pass RD, as `findings/P9-verify-S.md` S-07
asks: the bar had no seams (its widths are re-rounded to the shares, 433, 49 and 134); at
959e338 only the rollover IRA label and the Illinois note ran past their boxes, since the
401(k) label fit; and "now match the site" did not hold at this pass's head (S-02, S-04, S-08).
The paragraph as `changelog-draft.md` carries it leaves out the Tooling part.

### Checks at the end of the pass

Gate (`gate-any.sh`, every script CLAUDE.md lists plus `test-outline.mjs`, `test-build-changelog.py` and `build-bibliography --check`): green except `docs/next-term/checks.mjs` above. `test-outline.mjs` 0 failures with every lesson's block reached. `verify-browser.mjs` 0 failures. `test-case-viewer` all pass on the hub (V1 fixed button, V4 focus back to the button, V5 toggle, V8 new tab). `verify-case`: the 20 lesson-local `.case-*` rules agree in all twelve pages. No new em dash in any file this pass touched.

Learner run, Chromium, the hub from `file://` at 1280 x 800 and 390 x 844: no console or page error; nothing in localStorage, sessionStorage, cookies or IndexedDB before or after; no request beyond fonts.googleapis.com and fonts.gstatic.com; no horizontal overflow (document width equals the viewport); the Case facts button covers no text at load at either width and none while scrolling at 1280 (at 390, see open item 12); `display:none` under print; hidden while the panel is open; Close returns focus to it. All twelve hub links name a file, and each, clicked, loads its page; the changelog's back link loads `index.html`. The map at 390 x 844: both sheets 720 px at scale 1, labels 10.5 to 14 px, `.cole-flow` scrolls (326 px wide, 752 px of content), page 390 px wide, hint visible; at 1280 x 800 the sheets fit the 880 px panel. No label runs past its box at either width. The new-tab view: 390 px wide at 390, 1280 at 1280, nothing outside the map wider than the screen.
