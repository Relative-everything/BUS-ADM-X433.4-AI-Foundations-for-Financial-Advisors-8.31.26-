## Pass RH: residual fixes for Session 0.1, Session 1 and Case 1 (head 9db2c80 plus the records commit; full gate green, no red)

Work list: the Pass H residuals in `findings/P9-verify-H.md` that touch Session 0.1, Session 1 and Case 1, which are H-V01 and H-V03 to H-V07. H-V02 (the hub card and README's setup minutes) belongs to Pass RS and H-V08 (a Pass H register row) to Pass RD; neither was touched here.

Where the commits are. `overhaul/pass-RH` already pointed at 4476b2e and was held by the stale worktree `.claude/worktrees/wf_57dc16ab-520-1`, which had no commits past 4476b2e and no uncommitted change to any file this pass may edit (each compared byte for byte). This editor checked the branch out in `.claude/worktrees/wf_227638a4-c65-1` with `--ignore-other-worktrees`, as the brief allows, and committed every item there, one commit per item. The fast gate was green at 4476b2e before the first edit, with no red at all.

| Commit | Item |
|---|---|
| 658ac23 | H-V01: Session 0.1's short path re-derived from Session 1's bridge; notes line 28 |
| c39e6ae | H-V03: Session 0.1's privacy slider and footer fold reach 40 px at 390 |
| edf181b | H-V04: Session 1 notes give the closing check the page's 3 minutes |
| 3a289e4 | H-V05: Case 1 section 6 key keeps only the example the task asks for |
| 78e67fa | H-V06: `src-regsp` names where Session 1 glosses NPI; footer and registers regenerated |
| 9db2c80 | H-V07: Session 0.1 empty locks ask for all, not "the other 6" |
| (records) | this file and `pass-RH-progress.md` |

### Judgment calls

1. **H-V01, which path.** Took the verifier's first option rather than a shorter path without the claim. Each section on the path is one Session 1 sends a learner back to, or one the next sessions need: Session 1's four bridge items send a wrong pick to setup sections 01 and 02 (item 1), 03 and 08 (item 2), 05 (item 3), and 07 and 08 (item 4); its work along needs the account from 00; Session 2 asks for the section 09 baseline (at 4476b2e and on `overhaul/pass-I`, read without checking it out). Section 00's own "You are done when" list (account, project from 02, baseline from 09) is inside the path. Left out: 04 (Search), 06 (Skills) and 10 (Vocabulary), which no bridge item points to (Session 1's section 05 re-teaches the picker, effort, projects, instructions and skills it needs), and 11 (Close), whose recall answers no item points to and whose Case 1 link is also in the page's top bar. The printed 51 is the sum of the eight chips (9 + 7 + 6 + 8 + 6 + 4 + 7 + 4); the eight sections measure 51.0 minutes. *[2026-12-11, Pass RW1, RH-V01: the reason for leaving 11 out did not weigh its reading card, the only list of Session 1's assigned reading, or its "Open Case 1 first" hand-off. Pass RW1 put 11 back (7c4c059): 56 minutes, the nine sections' chips (9 + 7 + 6 + 8 + 6 + 4 + 7 + 5 + 4); they measure 56.0 at 7c4c059.]*
2. **H-V01, the notes.** Line 28 now records how the path was derived and says to re-derive it if Session 1's bridge changes, so the next editor does not have to reconstruct it.
3. **H-V03, where the rules live.** The two rules went into the page's own 640 px query, outside the `STYLE` fence, with Session 1's selectors (`input[type=range]{min-height:40px;margin:2px 0}`, `details.tfold>summary{min-height:40px;padding:8px 0;box-sizing:border-box}`), as Session 1 carries both and Case 1 the range rule. *[2026-12-11, Pass RW1, RH-V02: this said "as Session 1 and Case 1 carry them"; Case 1 has no `details.tfold`.]* Putting them in the shared sheets would regenerate every page's `STYLE` fence, which is a shared-file change outside this pass.
4. **H-V03, what was left.** The outline drawer's section links are 31 px tall at 390 px when the drawer is open, on Session 0.1 and Session 1 alike: `#outline a` in `docs/design/meridian/assets/typography.css` has 6 px of vertical padding on an 18.9 px line. Not changed here for the reason in item 3; open item 2 and register row 1.
5. **H-V05, drop rather than widen.** Of the verifier's two options, dropped the Dunmore line from section 6's key instead of presenting it as a second kind of error and widening the checkbox to "Mine is one of these". The task asks for a number "a model could compute correctly and still get wrong, because it computed the wrong thing", and the self-check ("right arithmetic, wrong quantity") tests exactly that; a widened checkbox would accept either error and stop testing the distinction the task teaches. Nothing leaves the case: section 4's matcher card already teaches a figure "recomputed when it should have been copied", with its own commitment. The pre-lock line now reads "An example from the Cole file appears beside it" and the reveal header "Yours, beside one from the Cole file"; the checkbox and the follow-up note are unchanged; the block's `usd()` helper, which formatted only the Dunmore figures, went with it. No case figure was typed: the example that stays is unchanged and reads the window from the injected case extract (`COLE.megWindowYears`).
6. **H-V06, wording.** The verifier's wording, verbatim. The claim the record makes about Regulation S-P is unchanged, so no legal sentence changed (below). The regenerated case-fact inventory's declined tally fell by one (1,313 to 1,312, `megAge` 40 to 39): Session 1's old footer hash held the digits "58" (Meg's age) and the new one does not. Generated noise; no figure changed.
7. **H-V07, the words.** Number words as Session 1 writes them ("all six", "all seven", "all eight", "all twelve", "all four"). The grid's empty line is "No cell filled yet." because its partial line counts "cells filled". Partial lines keep "N of M" and gain the "first" that Session 1's and Case 1's partial lines carry ("1 of 6 placed. Place the other 5 first,"). Session 0.1's other locks (picker, privacy, search, connectors, skills, baseline) already declined without presuming an answer and are unchanged.
8. **H-V07, the outline test.** Two steps added to the Session 0.1 block of `test-outline.mjs` (t-memory's grid empty, t-newchat's sort empty), and the existing one-cell step for t-memory now also checks its words, only for the two tasks whose decline changed and that the block already drives. Each asserts the new words and that nothing is earned. *[2026-12-11, Pass RW1, RH-V02: this said "Three steps added"; the one-cell step existed at 4476b2e.]*

### Legal, tax and regulatory sentences changed

None. H-V06 changed where `SOURCES.md` says Session 1 names nonpublic personal information, not what it says about Regulation S-P. Before: "that nonpublic personal information is the client information Regulation S-P protects, named in the glossary with Session 4 as where the rule is taught (section 01)". After: the same sentence ending "(the glossary card in the opening section; section 04's sort uses the term)". The page's glossary line itself was not touched.

### Printed minute figures

| Where | Prints now | Measured (Decision 1 method) |
|---|---|---|
| `session-0.1/index.html` 1585, section 00 | "If you have 56 minutes, not 80" since Pass RW1 (7c4c059), sections 00, 01, 02, 03, 05, 07, 08, 09 and 11; this pass printed "51 minutes" without 11 (was 32, sections 00, 02, 03, 09 and 11) *[2026-12-11, Pass RW1, RH-V01]* | the nine sections' chips sum to 56; they measure 56.0 at 7c4c059 (this pass: eight chips, 51, measured 51.0) |
| `session-0.1/index.html`, section 00 chip | 9 min (kept) | 8.6 (was 8.5; 705 to 716 visible words, 5 minutes of stated tasks) |
| `session-0.1/index.html` 1568 | "This page takes about 80 minutes" (kept) | 80.1 before and after; chips sum to 80 |
| `instructor-notes/session-0.1.md` 28 | "a 56-minute path ... 9, 7, 6, 8, 6, 4, 7, 5 and 4" since Pass RW1 (7c4c059); this pass printed "a 51-minute path ... 9, 7, 6, 8, 6, 4, 7 and 4" *[2026-12-11, Pass RW1, RH-V01]* | as the page |
| `instructor-notes/session-1.md` 107 | "the written check (about 3 minutes, as the page says)" (was "two-minute") | the page's label: "Closing check · in writing, then compare · about 3 minutes" |
| `cases/case-1.html`, section 6 chip | 2 min (kept) | 1.6 before and after (161 visible words plus "about 45 seconds"); the dropped line was inside the post-lock key |
| `cases/case-1.html` 1478, header | "About 36 minutes, then Session 1" (kept, Pass H) | 31.4 as loaded before and after (this harness); no visible word at load changed |
| `session-1/index.html` | no figure changed | only the Sources footer changed, outside every section; core 60.1 at HEAD |

Places that still print the old path, not edited (outside this pass): `docs/changes/2026-12-07-semester-overhaul/progress.md` 127 ("the 32-minute path", Pass H's row for 6d442f8) and `pass-handbacks.md` 287 ("names a 32-minute path (sections 00, 02, 03, 09 and 11)"). Both are accurate history of what Pass H shipped; a pointer to this pass would help a reader (open item 3). `designs/P6-session-0.1.md` 989 to 990 ("If you have 25 minutes, not 60") is the dated spec. Unrelated but on the same page: Session 0.1's generated reading card for Session 1 says "Four items, about 51 minutes" (30 + 10 + 3 + 8); the match with the path's 51 is a coincidence. *[2026-12-11, Pass RW1, RH-V01: the path now prints 56, so the page no longer prints 51 with two meanings. After Pass RW1's other Session 0.1 changes the page measures 80.3 (section 00: 8.8), 80 printed; see `pass-RW1-handback.md`.]*

### Gate

Full gate (`gate-any.sh` with `verify-browser.mjs`) at 9db2c80 plus this file and the progress file: every check green, with no red at all, so no T7 red to report. `test-editorial-regions`: 9 passed, T7 reproduces the recorded baseline exactly (classifier figures: Session 0.1 0 literal and 0 entity, Session 1 1 literal and 41 entity, as at 4476b2e). `test-outline.mjs`: 95 PASS, "outline and earned checks behave as checkpoint 3 asks", the two new Session 0.1 steps and the one-cell step that now checks its words among them. *[2026-12-11, Pass RW1, RH-V02 (b): this said "the three new Session 0.1 steps"; the one-cell step existed at 4476b2e.]* `verify-browser.mjs`: 0 failures. `docs/next-term/checks.mjs`: 0 failures. `build-changelog.py --check`: the page matches `CHANGELOG.md`. The fast gate ran before each item's commit and was green each time; after H-V03 it first read `build-unsourced` red, because the unsourced register's Session 0.1 line moved from 1647 to 1649 with the two new CSS lines, and the register was regenerated in the same commit.

### Learner run

Headless Chromium (Playwright), the three pages from `file://` in this worktree, at 1280 x 800 and 390 x 844, real clicks and key presses only. Harnesses, all in the scratch folder: `learner.js` (empty, show, Shift+U, right and wrong on every task: 30 runs), `partial.js` (Session 0.1's five changed declines at 1 of N and at N-1 of N), `c1next.js` (Case 1 section 6) and `c1gated.js` (Case 1's two tasks behind the flag gate).

| Page | Paths | Result |
|---|---|---|
| Session 0.1 (14 tasks) | empty, show, Shift+U, right, wrong at both widths; partial declines | Right and wrong: 13 tasks earn exactly 1 each, with the learner's answer beside the key. t-plan, chosen by a script's `selectOption`, earns nothing, as the outline intends (the verifier's `plan.js` showed a keyboard choice earns it; not re-run, t-plan did not change). Empty: every lock declines in words, earns nothing and leaves its show control open; the five changed declines read as in the progress row. Show: nothing earned, each lock closed. Shift+U: the label turns to "Every key shown", every show control closes, nothing is earned, a second press changes nothing and pressing each lock afterwards earns nothing; the baseline lock stays open because section 09 has no key. Shift+U typed in a text box does nothing. Partial declines: 24 of 24 checks pass. |
| Session 1 (18 outline tasks and 2 sub-tasks) | empty, show, Shift+U, right, wrong at both widths | Right and wrong: the 18 tasks earn 1 each, with the answer beside the key; t-s9b and the guess panel earn nothing, as intended. Empty: every lock declines in words, except t-s10, where an empty frontier is a legal answer and earns. Show and Shift+U: nothing earned. |
| Case 1 (6 tasks) | the same, plus t-next (35 checks) and the gated t-lines and t-check after the flag lock and after the flag show (108 checks) | t-next: as in the progress row for H-V05. Gated: t-lines right gives "5 of 5 matched" with "your line" on all five cards, wrong "0 of 5 matched" with a reason on each card, show "The five answers are beside each failure" with no "your line"; t-check right gives "Right" and wrong "Not this one", each with "(your pick)" and the `gcheck` cue, and show gives "Key shown without an answer" and no cue. In `learner.js` each right or wrong path starts on a fresh page, where t-lines and t-check sit behind the closed flag gate by design (Pass H, P7-13), so those paths time out there (both tasks, right and wrong, at both widths); `c1gated.js` covers them. |

On every run: no console error, no page error, nothing written to localStorage, sessionStorage, cookies or IndexedDB, no scripted click on a commit control, no request beyond fonts.googleapis.com and fonts.gstatic.com, and no page-level horizontal overflow (measured on every right and wrong path). Tap targets at 390: Session 0.1's privacy slider 304 x 40 and footer fold 350 x 42; Case 1's t-next lock, show and checkbox row 40, 40 and 49 px; t-lines lock, show and pick buttons 40; t-check options 74 and show 40. The open outline drawer's links are 31 px on Session 0.1 (12 rows) and Session 1 (8 rows); Case 1 has no outline drawer (open item 2).

### Open items

1. **Case 1 section 6, instructor.** "Case 1 section 6 now compares the learner's line with one example from the Cole file, the 15-year subtraction. The second example (the Dunmore stock's share recomputed instead of copied) was dropped because it is a different error from the one the task and its checkbox ask for, and section 4's matcher already teaches it. Keep it dropped, or restore it as a second kind of error and widen the checkbox to 'Mine is one of these: right arithmetic on the wrong quantity, or a figure recomputed that should have been copied'?" Register row 2.
2. **Outline drawer rows, for the pass that may edit the shared sheets.** At 390 px the open outline drawer's section links are 31 px tall on Session 0.1 and Session 1 (`#outline a`, 6 px padding, in `docs/design/meridian/assets/typography.css` and so in every page's `STYLE` fence). A `min-height:40px` on `#outline a` inside the sheet's `max-width:1099px` block, then a `STYLE` regeneration on every styled page and a `test-outline` and `verify-browser` run, would close it. Register row 1.
3. **Pass H's records, for Pass RD or the integrator.** `progress.md` 127 and `pass-handbacks.md` 287 describe the 32-minute path Pass H shipped. A one-line pointer ("Superseded by Pass RH, H-V01, and Pass RW1, RH-V01: 56 minutes, sections 00, 01, 02, 03, 05, 07, 08, 09 and 11") would keep a reader from re-adopting it. *[2026-12-11, Pass RW1, RH-V01: the pointer read "51 minutes, sections 00, 01, 02, 03, 05, 07, 08 and 09".]*
4. **After the merge.** The path rests on Session 1's bridge feedback and on Session 2 asking for the section 09 baseline. Pass I's branch still asks for it; re-check both once Passes I and RH are merged (checklist item 1 below).
5. **H-V02 and H-V08** are not in this pass: Pass RS (hub card and README minutes) and Pass RD (the "Project coordinator" register row).

### Proposed register rows

| id | phase | description | file:line | severity | owner | status |
|---|---|---|---|---|---|---|
| | semester overhaul Pass RH, 2026-12-11 | **The outline drawer's links are 31 px tall on a phone.** At 390 px, with the drawer open, each section link in the outline is 31 px tall on Session 0.1 and Session 1 (6 px padding on an 18.9 px line), under the 40 px floor the three pages' other controls meet (inline text links aside). The rule is shared: `#outline a` in `typography.css`, copied into each page's `STYLE` fence. Fix in the sheet (`min-height:40px` under the 1099 px query) and regenerate. | `docs/design/meridian/assets/typography.css` 81 to 82 | low | Claude Code | open |
| | semester overhaul Pass RH, 2026-12-11 | **Case 1 section 6: one Cole example or two.** The key now shows only the 15-year subtraction, the error the task and its checkbox ask for; the Dunmore figure recomputed instead of copied was dropped (section 4's matcher teaches it). The instructor may prefer it back as a second kind of error with a widened checkbox (hand-back open item 1). | `cases/case-1.html` t-next (`cole()`, the `nxSame` checkbox) | low | instructor | open |

### Proposed term-start checklist items

1. **Week before: Session 0.1's short path.** Check that Session 1's four opening questions still send a wrong pick back to setup sections 01, 02, 03, 05, 07 and 08, that Session 2 still asks for the section 09 baseline, and that section 11 still carries the reading card for Session 1. If any changed, re-derive the path in Session 0.1's section 00 and notes line 28 from the chips (56 minutes now). *[2026-12-11, Pass RW1, RH-V01: this item said "51 minutes now" and did not name section 11.]*
2. **Session 0.1 on a phone (section D, one sitting at a browser).** On a phone, drag the privacy-scale marker in section 00 to each stop with a finger, and open "Minutes by section" at the foot of the page: both should answer a fingertip without zooming. Headless Chromium measured both at 40 px or more; it cannot test a finger.

### Drafted DECISIONS entries (ids to be assigned)

| id | phase | options considered | choice | reason | reversibility |
|---|---|---|---|---|---|
| D-? | Semester overhaul Pass RH, 2026-12-11 | Session 0.1's short path (H-V01): (a) "If you have 56 minutes, not 80: sections 00, 01, 02, 03, 05, 07, 08 and 11 are the ones Session 1 leans on, and 09 is the one Session 2 asks for"; (b) keep a shorter path and drop the claim; (c) no short path | (a), as corrected by Pass RW1 (7c4c059) *[2026-12-11, Pass RW1, RH-V01: this pass chose the same sentence at 51 minutes without section 11]* | each listed section is one Session 1's bridge sends a wrong pick back to, the account its work along needs, section 11's reading card for Session 1 and link to Case 1, or the baseline Session 2 asks for; 56 is the chips' sum and the sections measure 56.0 | high |
| D-? | Semester overhaul Pass RH, 2026-12-11 | Case 1 section 6 key (H-V05): (a) keep the Dunmore line as a second kind of error and widen the checkbox to "Mine is one of these"; (b) drop it and keep the one example of the error the task asks for | (b), pending the instructor (open item 1) | the task and its self-check test "right arithmetic, wrong quantity"; a widened checkbox stops testing that distinction; section 4's matcher card already teaches a figure recomputed where it should have been copied | high |
| D-? | Semester overhaul Pass RH, 2026-12-11 | Session 0.1's empty-lock declines (H-V07): (a) Session 1's form, "Nothing placed yet. Place all six first," with number words, and "first" added to partial lines; (b) keep "0 of 6 placed. Place the other 6," | (a) | an empty answer should not be described as part of one; the three pages now decline in one form | high |
| D-? | Semester overhaul Pass RH, 2026-12-11 | where Session 0.1's 40 px rules for its range and footer fold live (H-V03): (a) the page's own 640 px query, as on Session 1 (both rules) and Case 1 (the range rule); (b) the shared sheets, regenerating every `STYLE` fence | (a); the outline drawer's 31 px links left for a shared-sheet pass (open item 2) | the pass may not change the shared fences; Session 1 carries both rules in its own CSS, and Case 1 carries the range rule *[2026-12-11, Pass RW1, RH-V02: this said "the two other pages already carry the same rules in their own CSS"; Case 1 has no `details.tfold`]* | high |

### Changelog paragraph, for the pass that writes `CHANGELOG.md`

```
### Session 0.1, Session 1 and Case 1: residual fixes

- **Session 0.1.** The short path in section 00 now reads "If you have 56 minutes, not 80":
  section 00, where you set up the account; sections 01, 02, 03, 05, 07 and 08, the ones
  Session 1's opening questions send you back to; section 11, with the reading for Session 1
  and the link to Case 1; and section 09, the baseline Session 2 asks for. The old 32-minute
  list skipped four of them. On a phone, the privacy-scale marker and the "Minutes by section"
  fold are at least 40 px tall. A lock pressed with nothing answered now says so ("Nothing
  placed yet. Place all six first"), as Session 1 and Case 1 do; a part-finished answer still
  shows how many are done.
- **Case 1.** Section 6 compares your line with one example from the Cole file, a count of
  years written as a subtraction, which is the kind of error the task asks for. The other
  example, a figure recomputed where it should have been copied, is a different error, and
  section 4 still teaches it.
- **Session 1.** The source list says where the page names nonpublic personal information: the
  glossary card at the start and the section 04 sort.
```

*[2026-12-11, Pass RW1, RH-V01 and RH-V02 (d): the paragraph said "If you have 51 minutes, not 80" and named sections 00, 01, 02, 03, 05, 07 and 08 as "the ones Session 1's opening questions send you back to", though no opening question points to 00 and section 11 was left out. Corrected in place; Pass RW1 made the page change (7c4c059).]*

### Checks at the end of the pass

Em dashes: none added. Counts at 4476b2e and at the head: `session-0.1/index.html` 1 and 1, `session-1/index.html` 4 and 4 (the only diff line that holds a dash is the generated Sources fence comment, whose hash changed), `cases/case-1.html` 1 and 1, `instructor-notes/session-0.1.md` 0 and 0, `instructor-notes/session-1.md` 3 and 3, `SOURCES.md` 21 and 21, `docs/case-fact-inventory.md` 8 and 8, `test-outline.mjs` and `docs/unsourced-claims.md` 0 and 0; this file and the progress file have none.

Stamps: `verify-stamps --fix` before each commit that changed a served page and before this one: 0 stale. No generated or versioned fence edited by hand: Session 1's Sources fence, the unsourced register and the case-fact inventory were regenerated by their scripts; no live-console fence (`LM`, `LMBOX`, `LMSTYLE`) touched; `scripts/editorial-baseline.json` untouched. No legal, tax or regulatory sentence, Cole household figure, captured model output or `last_verified` changed. Minutes: Session 0.1 80.1 measured and 80 printed; Session 1's core 60.1; Case 1 31.4 as loaded and 36 printed, each as at 4476b2e. Worktree clean after the records commit; nothing pushed, no pull request.
