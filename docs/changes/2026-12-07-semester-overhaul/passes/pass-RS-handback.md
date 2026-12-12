## Pass RS: residual fixes for the hub and shared files (head 37df04d plus the records commit; full gate green)

Work list (brief P8, Pass RS): H-V02 of `findings/P9-verify-H.md` with the Session 0.1 part of S-03 and S-10, and S-05, S-06, S-09, S-11 and S-12 of `findings/P9-verify-S.md`. Every item was reproduced against the files before it was changed. Not this pass's: S-02 and S-04 (after Passes I to L merge), S-07 (Pass RD), S-08 (Pass I) and the Case 4 card title (Pass K, whose change is a line of the 959e338 hub in a card this pass did not touch).

Where the commits are. Every commit is on `overhaul/pass-RS`, from 4476b2e: merge that branch. `git worktree list` shows three worktrees on it. `wf_57dc16ab-520-2` belonged to the first editor, who stopped before a commit. `wf_227638a4-c65-2` made 620bbfe to 09118a3 and stopped at a usage limit before the records. `wf_704ba56d-fd9-1` (this one) re-checked every commit, made 37df04d and wrote the records. The first two hold files from 4476b2e and 09118a3 while the branch has moved on, so an editor resuming in either would see this pass's later commits as changes to revert: remove them, or resume from a clean checkout of the branch head.

| Commit | Item |
|---|---|
| 620bbfe | H-V02, S-03 for the setup page, S-10: the setup page's 80 minutes on the hub's card and intro, README's row and MAINTAINING's validator flag |
| eb7865a | S-12: CLAUDE.md's gate rule names `docs/design/meridian/test-outline.mjs`; S-09 checked and left |
| e546f3f | S-05: `verify-facts` check (d) reads every form of `data-fact-date`, with a count guard |
| b412152 | S-06: the new-tab case view names no Show detail; the Map panel names it once (CASE fence of all twelve pages regenerated, stamp c7b2a79) |
| 09118a3 | S-11: under 480 px the hub's Case facts button is 40 px tall, in a strip of page ground |
| 37df04d | S-11 follow-up: the strip hangs off `.wrap`, so the new-tab view draws none |
| (records) | this file and `pass-RS-progress.md` |

Merge notes for the integrator:

- The CASE fence is generated. This branch carries stamp c7b2a79 on all twelve pages. Passes I to L carry a8c8dfb, and Passes RH, RW1, RW2 and RD carry 2ec59bf (the 4476b2e fence). Do not resolve a conflict inside the fence by hand. Take either side, then run `node scripts/build-case.mjs`, `node scripts/inject-case.mjs`, `node scripts/case-inventory.mjs --report` and `node scripts/build-unsourced.mjs`, as the passes did. `docs/case-fact-inventory.md` and `docs/unsourced-claims.md` change on almost every branch for the same reason: their line numbers and declined counts follow the pages.
- The hub's page CSS for S-11 sits between `/* STYLE:END */` and the CASE fence. No other branch touches it.

### Judgment calls

1. **S-11: a strip, not a floating button** (drafted entry 1). Measured on the hub at 390 x 844, from `file://`, with the verifier's method: a scroll position counts when any text box meets the part of the button that the strip does not already cover. The button as Pass S left it (85 x 25, floating) lay over part of a line at 134 of 189 positions (20 px steps). At 40 px tall and still floating, it did so at 148 of 189, because a taller button covers more. In the strip it did so at 0 of 189. Shift+Tab back through the page's 13 focus stops left 5, 6 and 0 stops partly hidden in those three layouts. At load the strip covers nothing: the eyebrow starts at 94 px, below the 52 px strip.
2. **S-11: the strip hangs off `.wrap`, not `body`** (37df04d, part of entry 1). "Open in a new tab" copies every `<style>` of the page into a Blob page, which has a body but no button and no `.wrap`. At 09118a3, `body::before` drew a fixed 52 px bar across the top of the new tab, and the case facts scrolled under it. This was measured on 09118a3's `index.html` (`body::before top 0px height 52px z 54`). `#caseBtn.casefab~.wrap::before` exists only on the hub. `html{scroll-padding-top:60px}` still reaches the new tab, where it only keeps a focused link 60 px from the top and draws nothing.
3. **S-11: 40 px only under 480 px** (drafted entry 2). Decision 2 sets the 40 px target at 390 px. On this tree, on all twelve pages at 1280 x 800, the case-facts button is 85 x 25. At 390 it is 85 x 40 on the hub, Session 0.1, Session 1 and Case 1. It is 85 x 25 on Session 2 and Cases 2 to 5, 85 x 25 at the bottom on Session 3, and 83 x 29 at the bottom on Sessions 4 and 5. A 40 px button at every width would lie over text more at 1024 (30 of 155 positions instead of 22) and would change nothing at 1280 (0 of 154).
4. **S-11: 481 px and wider left as they were** (open item 1). The brief scoped the change to screens under 480 px, and a strip at tablet and laptop widths amounts to a top bar for the hub, which DW-286 assigns to the instructor. Measured after the change, the floating button lies over part of a line at these positions (20 px steps):

   | Viewport | Positions with text under the button |
   |---|---|
   | 481 x 844 | 104 of 162 |
   | 520 x 844 | 94 of 156 |
   | 560 x 900 | 74 of 146 |
   | 600 x 960 | 28 of 141 |
   | 667 x 375 (a phone held sideways) | 33 of 171 |
   | 768 x 1024 | 22 of 137 |
   | 844 x 390 (a phone held sideways) | 26 of 170 |
   | 1024 x 768 | 22 of 155 |
   | 1100 x 800 and wider (1180, 1280) | 0 |

   At 480 x 844 the strip applies: 0 of 164. Probe: `/tmp/claude-0/s/941159040808/scratchpad/rs/resume/s11-probe5.js`. Figures: `s11c-file-mid.json`, `s11c-file-curve.json` and `s11c-file-curve2.json` in the same folder.
5. **S-06: the generator, not `CASE.md`** (drafted entry 3). The new-tab copy drops any sentence that names Show detail, and the generated Map heading drops its own copy of that sentence. The hint in `CASE.md` Part L, beside the button in the panel, still says it once. The brief preferred `standalone()`, and `CASE.md` did not need to change. Both routes rewrite the CASE fence of every page, because `standalone()` is emitted inside the generated block. So "every page's case fence unchanged" could not hold, and the twelve fences were regenerated through the pipeline. Cost: the splitter cuts the paragraph's text at each full stop and writes it back as plain text (proposed register row 3).
6. **S-05: a strict count guard** (drafted entry 4). A `data-fact-date` that check (d) cannot read fails. This includes the name appearing in a script, a selector or prose on a served page. Today no page has such an occurrence. Marked dates read: 3 on this tree, 5 on `overhaul/pass-I`, and 3 on each other branch (J, K, L, RH, RW1, RW2, RD). The twelve served pages of `overhaul/pass-I` 299ae02, `overhaul/pass-L` d62a1a8, `overhaul/pass-RW1` 457994d and `overhaul/pass-RW2` cf5135b, each copied into the scratch copy only, give `OK (a)`, `OK (c)` and `OK (d)`.
7. **S-09 left.** The verifier's wording ("and sort four citations by how they fail before you read the four checks") is false at 4476b2e and at `overhaul/pass-I` 299ae02. The triage keys T.D. 10001 as sound, so one of the four citations does not fail, and a card saying all four fail would tilt a learner away from the sound bucket. A wording true on both is in open item 2.
8. **H-V02 and S-10.** The intro uses the verifier's S-10 sentence word for word: "Do the setup page first: it takes about 80 minutes and has no appendix." The 80 is the page's own figure ("This page takes about 80 minutes", minutes table allocated 80, validator V5 80 = 80 = 80). It is the same at 4476b2e, at `overhaul/pass-RH` 0237969, and at the tips of the two passes now working on the setup page, `overhaul/pass-RW1` 457994d and `overhaul/pass-RW2` cf5135b. If either moves the page off 80, the card, README's row and the flag follow it.
9. **S-12.** The spec A3 text was used word for word. A3 step 3 (each named block of the test catching its own error) is not this pass's file and stays with DW-278.
10. **The re-check on resuming.** Every committed row was re-measured rather than trusted: the validator runs, the S-05 proof in a fresh scratch copy, S-06 on all twelve pages at 390 and 1280, the S-11 probe and the learner check. The S-11 figures came out the same as the first editor's at 390, 1024 and 1280. The re-check found one defect, the strip in the new tab (item 2).

### Legal, tax and regulatory sentences changed

None. No sentence of a lesson, a case or the case facts was changed by hand. The S-06 generator change removes one sentence from the Map heading ("Show detail opens the balance sheet by owner and the table of dates behind the bars."). In the new tab only, it also removes the hint's Show detail sentence. Neither sentence is a legal or tax statement, and no Cole figure moved (`verify-case`: the 7 drawn figures equal `case-facts.json`).

### Printed minute figures

| Where | Prints | The pages |
|---|---|---|
| `index.html` 1347, intro | "Do the setup page first: it takes about 80 minutes and has no appendix." (this pass) | Session 0.1: "This page takes about 80 minutes"; allocated 80 at 4476b2e, `overhaul/pass-RH` 0237969, `overhaul/pass-RW1` 457994d and `overhaul/pass-RW2` cf5135b |
| `index.html` 1355, setup card | "Self-paced · about 80 minutes" (this pass) | as above |
| `README.md` 98, row 0.1 | "(self-paced, about 80 minutes)" (this pass) | as above |
| `MAINTAINING.md` 111 | `--minutes 80` (this pass; was 57) | `PASS V5 segments sum to 80 = allocated 80 = target 80`; with 57, `FAIL V5 timing arithmetic: segments 80, allocated cell 80, target 57` |
| `index.html` 1347, intro | "a core of about an hour" (left) | printed cores at the branch tips: Session 1 60 (RH 0237969; RW1 457994d and RW2 cf5135b the same), 2 61 (I 299ae02), 3 60 (J f65c0c9), 4 60 (K cd09ab6), 5 45 (L d62a1a8); at 4476b2e 60, 63, 61, 60, 45 |
| `README.md` 78 | "a **core** of about an hour" (left) | as above |
| `index.html`, Session 1 to 5 cards and the five case cards | no minutes | |
| `MAINTAINING.md` 110 | `--minutes 125`, "Session 5 is 125 allocated" (left) | Session 5 allocates 128 at 4476b2e and at `overhaul/pass-L` d62a1a8: `FAIL V5 timing arithmetic: segments 128, allocated cell 128, target 125`; `--minutes 128` passes |
| `MAINTAINING.md` 139, red-by-design table, V5 row | red on "session-0.1 and session-5 without the `--minutes` flags above", "the validator assumes 150" (left) | V5 is red at the default 150 on Sessions 1 to 4 too: allocations 102, 147, 121, 148 at 4476b2e; 102, 120, 131, 164 at the branch tips |

### Gate

- **Full gate** (`gate-any.sh` at 37df04d, `verify-browser` included). No check exited non-zero. `verify-browser`, `test-outline`, `checks.mjs` and `test-case-viewer` each reported 0 failures.
- **Checks the wrapper does not run.** `build-bibliography --check` exits 0 ("all three generated files are current"). `test-build-changelog.py` reports 4 passed, 0 failed.
- **No T7 red.** `test-editorial-regions` gives 9 passed, 0 failed.
- **Em dashes.** T7 literal / entity: session-0.1 0 / 0, session-1 1 / 41, session-2 2 / 15, session-3 1 / 0, session-4 1 / 2, session-5 1 / 2. `verify-editorial` A8 and A9 pass: 16 rules clean, 0 hard, 2 advisory. Against 4476b2e, no file this pass touched changed its em-dash count, and no added line carries one. `scripts/editorial-baseline.json` is untouched.

### Open items

1. **Instructor: the hub's Case facts button from 481 to 1099 px wide.** Exact question: "On a phone the hub's Case facts button now sits in a band of page colour across the top, and no text passes under it. From 481 to 1099 px wide (a phone held sideways, a tablet, a narrow laptop window) it still floats at the top right. While the page scrolls, text passes under it at about one scroll position in five (22 of 155 at 1024 px, 26 of 170 on a phone held sideways), and at about two in three just above phone width (104 of 162 at 481 px). From 1100 px it never does. Should the band reach every width under 1100 px, or should the button keep floating at those widths?" The figures are in judgment call 4. Applying the band is one media query, `max-width:1099px` instead of 480, then a re-measure. At every width the page's top padding (46 px on the body, at least 48 px on the column) puts the eyebrow below a 52 px strip at load. Proposed register row 1.
2. **Integrator: the hub's Session 2 card (S-09, DW-285).** After Pass I merges, replace the card's last clause, "and run four checks on a citation.", with "and classify four citations an AI assistant returned, then read the four checks in order." This holds at 4476b2e and at `overhaul/pass-I` 299ae02: "Four citations an AI assistant returned on questions from the Coles' file"; work-along "Lock your estimate, classify all four citations, then read the four checks in order." Re-read the merged page first, and do not print that each bucket gets one citation.
3. **Integrator: "a core of about an hour" (DW-277).** This is the hub intro (1347) and README 78. With the cores in the table, it is false for Session 5 (45). Spec C3's "a core of 45 to 60 minutes" is one minute short of Session 2's 61. Proposed: "a core of about 45 to 60 minutes" if the merged cores are these; otherwise set it from the merged pages.
4. **Integrator: MAINTAINING's validator lines (proposed register row 2).** Set Session 5's flag to the merged page's allocated figure (128 on every branch today). Bring the V5 row of the red-by-design table to the merged pages, either with a flag per session or by naming Sessions 1 to 4. Pass RS's brief allowed only the setup page's flag.
5. **Integrator: the stale worktrees.** `wf_57dc16ab-520-2` and `wf_227638a4-c65-2` still hold `overhaul/pass-RS` with older files (see "Where the commits are").
6. **For the pass that fixes S-04.** MAINTAINING 825 to 829 says the hub's button sits top right, hidden while the panel is open, with page-local narrow-screen rules. That stays true, so this pass did not edit it. The S-04 rewrite could add that under 480 px the hub's button sits in a strip (`#caseBtn.casefab~.wrap::before`).

No instructor question other than item 1.

### Proposed register rows

| id | phase | description | file:line | severity | owner | status |
|---|---|---|---|---|---|---|
| | semester overhaul 2026-12-07 (Pass RS) | **The hub's Case facts button still passes over text from 481 to 1099 px wide.** Under 480 px it sits in a strip since Pass RS (0 of 189 scroll positions at 390 x 844; 09118a3, 37df04d). From 1100 px it meets no text (0 of 154 at 1100 and 1280). Between them it floats at 85 x 25 and lies over part of a line at 104 of 162 positions at 481 x 844, 94 of 156 at 520, 74 of 146 at 560, 28 of 141 at 600, 33 of 171 at 667 x 375, 22 of 137 at 768 x 1024, 26 of 170 at 844 x 390 and 22 of 155 at 1024 x 768 (the cards' dates). At load it covers nothing, it hides while the panel is open, and it does not print. Pass RS open item 1 (records commit after 37df04d). What would close it: the instructor's answer. If the band, widen the media query to `max-width:1099px` and re-measure. If not, record the overlap in DECISIONS.md with these figures. | `index.html` page CSS (`#caseBtn.casefab`, the `max-width:480px` block) | S3 | instructor; Claude Code to apply | open |
| | semester overhaul 2026-12-07 (Pass RS) | **MAINTAINING's validator lines do not match the session pages' minute tables.** `--minutes 125` for Session 5 ("Session 5 is 125 allocated") fails V5 against the page's 128 at 4476b2e and at `overhaul/pass-L` d62a1a8 (`segments 128, allocated cell 128, target 125`); `--minutes 128` passes. The V5 row of the red-by-design table names only session-0.1 and session-5, but at the default 150 V5 is red on Sessions 1 to 4 too: allocations 102, 147, 121, 148 at 4476b2e and 102, 120, 131, 164 at the branch tips (RH, I, J, K). Pass RS open item 4. What would close it: after the merge, the Session 5 flag at the merged page's figure and the V5 row (or a flag per session) brought to the merged pages. | `MAINTAINING.md` 110 and 139 | S3 | Claude Code | open |
| | semester overhaul 2026-12-07 (Pass RS) | **The new-tab case view drops the Show detail sentence by splitting text at full stops.** `standalone()` in `scripts/inject-case.mjs` (b412152) takes each paragraph that names Show detail, cuts its text at every full stop, drops the parts that name Show detail and writes the rest back as plain text. Today only the map hint names Show detail and it is plain text, so the result is exact: "On a narrow screen, scroll each sheet sideways." A later hint with a decimal, an abbreviation or inline markup in that paragraph would be cut wrongly or lose its markup. Pass RS judgment call 5. What would close it: the sentence marked in `CASE.md` Part L (a span with a class) and removed by class in `standalone()`, with the twelve fences regenerated, or a `test-case-viewer` V8 assertion that the new tab's hint is the panel's hint less that sentence. | `scripts/inject-case.mjs` (`standalone()`); `CASE.md` Part L (`.cf-hint`) | S3 | Claude Code | open |

Progress notes for rows and entries already on `overhaul/pass-RD`:

- **DW-229.** CLAUDE.md's gate line names `docs/design/meridian/test-outline.mjs` in spec A3's words (eb7865a). Check (d) now reads every form of the attribute and fails any it cannot read (e546f3f). Both conditions of "what would close it" are met once `overhaul/pass-RS` merges. The test's own robustness stays DW-278.
- **DW-277.** The setup card, README's setup row and MAINTAINING's setup flag print 80 (620bbfe, V5 80 = 80 = 80). What remains is "a core of about an hour" in the hub intro and README 78 (open item 3).
- **DW-285.** S-09 was checked at 4476b2e and at `overhaul/pass-I` 299ae02. The verifier's wording is false on both, and a wording true on both is in open item 2.
- **DW-286.** What would close it is met by 09118a3 and 37df04d: 40 px under 480 px, in an opaque strip, with the decision and figures in drafted entry 1. Close it at the merge. The remainder from 481 to 1099 px is proposed register row 1.
- **D-313.** It stands at 481 px and wider. Drafted entry 1 governs the button under 480 px.

### Proposed term-start checklist items

1. **Amend item 28 (the hub on a phone)** to read: "**The hub on a phone.** Open the published hub at phone width, in Safari on an iPhone if one is at hand. At load the Case facts button sits top right, 40 px tall, in a band of page colour with a thin line under it, and covers no text. Scroll down and back up, quickly too: text passes under the whole band, never beside the button alone, and nothing shows above the band. Open Case facts: the panel covers the band and the button hides. Open Map: each sheet keeps its drawn width of 720 px and scrolls sideways inside the panel, under the line "On a narrow screen, scroll each sheet sideways."; the panel names Show detail once, beside its button. "Open in a new tab" fits the screen, with no band across its top and no sentence naming Show detail. Print preview the hub: no Case facts button and no band on paper. (Pass S proposed checklist item 1; amended by Pass RS for S-06 and S-11.)"
2. **Amend item 31 (the hub's cards)** to add: "The Session 2 card's last clause is the one the verifier found the core does not bear out (S-09); Pass RS proposed a replacement true at 4476b2e and on `overhaul/pass-I` (DW-285)."

### Drafted DECISIONS entries (ids to be assigned)

| id | phase | options considered | choice | reason | reversibility |
|---|---|---|---|---|---|
| D-? | Semester overhaul, Pass RS (residual fixes for the hub and shared files), 2026-12-11 | the hub's Case facts button under 480 px (S-11, DW-286): (a) leave it floating at 85 x 25 and record the overlap; (b) floating at 40 px; (c) 40 px inside a fixed strip of page ground, 52 px tall with a 1 px `--line` rule, `scroll-padding-top:60px`, screen only | (c), the strip hung off the hub's content column (`#caseBtn.casefab~.wrap::before`; z-index 54, under the panel at 55 and the button at 60); 481 px and wider unchanged | measured at 390 x 844 from `file://` with the verifier's method: text under the button at (a) 134, (b) 148, (c) 0 of 189 scroll positions at 20 px steps (67, 73, 0 of 95 at 40 px); Shift+Tab through 13 stops left 5, 6 and 0 partly hidden. At load the strip covers nothing (eyebrow at 94 px), the panel opens over it, and print draws neither. On `.wrap`, not `body`, because "Open in a new tab" copies every style sheet into a page with a body and no `.wrap`, where `body::before` drew a fixed 52 px bar over the case facts (measured at 09118a3, fixed in 37df04d). From 481 px the button still floats (104 of 162 at 481, 22 of 155 at 1024, none from 1100): the brief scoped the change to under 480 px, and a strip there is a hub top bar, the instructor's (proposed register row 1). Record: Pass RS, judgment calls 1, 2 and 4 (records commit); applied in 09118a3 and 37df04d | high |
| D-? | Semester overhaul, Pass RS (residual fixes for the hub and shared files), 2026-12-11 | the 40 px minimum height of the hub's Case facts button: (a) at every width; (b) under 480 px only | (b) | Decision 2 sets 40 px targets at 390 px, and at 1280 every page's case-facts button is 85 x 25 (all twelve measured); a 40 px floating button at every width would lie over text more at 1024 (30 of 155 positions against 22) and change nothing at 1280 (0 of 154) (record). Record: Pass RS, judgment call 3 (records commit); applied in 09118a3 | high |
| D-? | Semester overhaul, Pass RS (residual fixes for the hub and shared files), 2026-12-11 | the Show detail sentence in the "Open in a new tab" view, which has no Show detail button (S-06): (a) cut it from the hint in `CASE.md` Part L, so the panel loses it too; (b) mark it in Part L and remove it by class in `standalone()`; (c) `standalone()` drops any sentence naming Show detail from its copy, and the generated Map heading drops its duplicate | (c), in `scripts/inject-case.mjs` only; `CASE.md` unchanged | in the panel the sentence beside the button is true, so (a) loses a pointer; the brief preferred the generator; (b) and (c) both rewrite all twelve CASE fences, since `standalone()` is emitted inside the generated block; the panel had said the same thing twice and now says it once. Checked on all twelve pages at 390 and 1280: the panel names Show detail once, and the new tab names it nowhere (record). Cost: the splitter (proposed register row 3). Record: Pass RS, judgment call 5 (records commit); applied in b412152 | high |
| D-? | Semester overhaul, Pass RS (residual fixes for the hub and shared files), 2026-12-11 | `verify-facts` check (d) (S-05): (a) the verifier's regular expression alone; (b) that expression, a reader that runs to the matching close tag with nested tags of the same name counted, `&#160;` and `&#xA0;` read as spaces, and a count guard failing every `data-fact-date` in a page that is not one of the elements read | (b) | the defect was a silent pass; with the guard, a form the reader misses becomes a FAIL line. Proved in a scratch copy against the 4476b2e script: nine wrong-date forms, four unreadable forms and an unknown id fail under the new script and passed under the old; eleven right-date forms pass (the old failed a nested child and `&#160;`); this tree and the pages of Passes I, L, RW1 and RW2 give `OK (d)` (record). Cost: a page that one day prints the attribute's name in prose, a script or a selector fails (d) until the guard is narrowed; none does today. Record: Pass RS, judgment call 6 (records commit); applied in e546f3f | high |

### Changelog paragraph, for the pass that writes `CHANGELOG.md`

```
### The hub and the case facts

- **The hub** says the setup page takes about 80 minutes, on its card and in the line
  that asks you to do it first. On a phone the Case facts button is easier to tap and
  sits in a band of page colour across the top of the screen, so text no longer slides
  under the button while you scroll; the band does not print.
- **The case facts opened in a new tab** no longer mention a Show detail button the new
  tab does not have: its tables are already open. In the panel, the Map tab names Show
  detail once, beside the button.

### Tooling

- `verify-facts` reads a date marked `data-fact-date` in any form HTML allows, and fails
  one it cannot read instead of passing it.
- CLAUDE.md's gate rule names `docs/design/meridian/test-outline.mjs`, as MAINTAINING's
  gate list does.
```

### Checks at the end of the pass

The learner check ran in headless Chromium on the hub from `file://`, at 1280 x 800 and 390 x 844, on 37df04d. Script: `/tmp/claude-0/s/941159040808/scratchpad/rs/resume/learner.js`. Results: `learner.json` in the same folder.

- **Errors, storage and requests.** No console or page error. No storage call; localStorage, sessionStorage, cookies and IndexedDB are empty. Requests go only to fonts.googleapis.com and fonts.gstatic.com.
- **Overflow.** Document width equals the viewport with the panel closed, on Facts and on Map.
- **The button at 390.** 85 x 40 at top 6, `min-height:40px`, in a 52 px fixed strip of `rgb(246, 246, 243)` at z-index 54.
- **The button at 1280.** 85 x 25 at top 14, no strip.
- **Keyboard.** Enter opens the panel with focus on the Facts tab and hides the button. Escape closes it and returns focus to the button.
- **Print.** The button, the panel and the strip are all `display:none`.
- **Map.** At 390 the panel is 367 px and the sheets scroll inside `.cole-flow` (326 of 752 px). At 1280: 880, and 839 of 839. The panel names Show detail once, in the hint.
- **New tab, both widths.** No Show detail button and no sentence naming it. The hint reads "On a narrow screen, scroll each sheet sideways." Both detail tables are open. Width equals the viewport, there are 0 scripts, and there is no fixed element or pseudo-element.
- **Links.** All twelve file links resolve and load with no error and no request beyond the font hosts; the Blob link was opened as the new tab above.
- **Wording.** No grading, due-date, submission or LMS wording, and nothing addressed to the instructor. The only hits were "mark up an old prompt", "approval points", "still points to one household", "mark the clauses", "at any point" and the footer's instructor byline, which is unchanged.

The other checks, re-run on resuming:

- **S-05.** In a fresh scratch copy (`/tmp/claude-0/s/941159040808/scratchpad/rs/resume/s05-harness.mjs`, results `s05-results.txt`, planted at `session-0.1/index.html` 1611, copy restored after): every case as in the progress row.
- **S-06.** On all twelve pages at 390 and 1280 (`/tmp/claude-0/s/941159040808/scratchpad/rs/s06-probe.js`, output `rs/resume/s06/`): the panel names Show detail once, and the new tab has no button, no sentence and a shortened hint, with no error and only the font hosts.
- **S-11.** Re-measured with `/tmp/claude-0/s/941159040808/scratchpad/rs/resume/s11-probe4.js` and `s11-probe5.js`, as in judgment calls 1 to 4.
