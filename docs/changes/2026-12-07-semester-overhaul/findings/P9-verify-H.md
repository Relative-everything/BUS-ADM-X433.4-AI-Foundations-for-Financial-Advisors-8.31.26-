# P9 verification of Pass H (Session 0.1, Session 1 and Case 1), head dbcbbe3

Read-only verification in a detached worktree of dbcbbe3 (`/tmp/claude-0/s/941159040808/scratchpad/wt/verify-H`). Started 2026-12-10 by a first verifier that stopped at a usage limit after writing only this file's header and some scratch runs; re-checked and completed 2026-12-11 by a second verifier, who re-created the worktree at dbcbbe3 and re-ran every check below with its own scripts. The first verifier's scratch results (`/tmp/claude-0/s/941159040808/scratchpad/p9-H/*.jsonl`, `kbd-*.txt`, `gate.out`) were read and re-tested, not trusted. Nothing in any checkout was changed except this file. Scratch: `/tmp/claude-0/s/941159040808/scratchpad/p9-H/` (the second verifier's own scripts and results are under `p9-H/mine/`: `learner.js`, `c1gated.js`, `kbd.js`, `kbd390.js`, `layout.js`, `measure.js`, `links.js`, `ranges.js`, `fitch.js`, `plan.js`, results in `learner-out/`, screenshots in `shots390/`, `mont/`, `mont2/`).

Status: COMPLETE (2026-12-11).

## Summary

Verdict: **holds, with residuals**. Every severity 2 row of the P7 reviews for these pages (Session 0.1 P7-01 to P7-05, Session 1 P7-01 and P7-02, Case 1 P7-13 and P7-23) is fixed, and so is every cohesion row and P6 Part D item sampled. The control standard holds on all 44 tasks in a fresh learner run at both widths: no console error, storage write, scripted commit click, request beyond Google Fonts, or page overflow. The bridge meets instructor answer 2. The minutes are honest. The gate has one red, and standing rule 11 allows it.

Residuals: 0 at severity 1, 2 at severity 2 (H-V01, H-V02), 6 at severity 3. Four editor claims are refuted (listed below). About 79 editor claims were checked.

## Residuals

| id | sev | page | where | what | evidence | fix |
|---|---|---|---|---|---|---|
| H-V01 | 2 | session-0.1/index.html; instructor-notes/session-0.1.md | page line 1579 (section 00, "If you have 32 minutes, not 80"); notes line 28 | The short path, added in this pass, says sections 00, 02, 03, 09 and 11 "are the ones Session 1 leans on". This pass's own Session 1 bridge rests on setup sections 01, 02, 03, 05, 07 and 08. Item 1 rests on 01, item 2 on 03, item 3 on 05, and item 4 on 07 and 08. A learner on the 32-minute path meets items 1, 3 and 4 on sections they were told to skip. | Page: "If you have 32 minutes, not 80: sections 00, 02, 03, 09 and 11 are the ones Session 1 leans on." Editor bridgeAnchors: item 1 "Rests on Session 0.1 core section 01", item 3 "Rests on section 05", item 4 "Rests on section 07". BR1 feedback (session-1/index.html 3194 to 3216) sends wrong picks to "Setup page, section 01", "section 02", "section 03", "section 05", "section 07" and "section 08". | Re-derive the path from what the next sessions use. Section 09 is the baseline Session 2 asks for. Print "If you have 51 minutes, not 80: sections 00, 01, 02, 03, 05, 07 and 08 are the ones Session 1 leans on, and 09 is the one Session 2 asks for" (chips 9+7+6+8+6+4+7+4 = 51). Or keep a shorter path and drop the claim. Update notes line 28 to match. |
| H-V02 | 2 | index.html (hub) and README.md; for the closing pass | index.html 1333; README.md 95 | The setup page now says about 80 minutes, and so do its notes. The hub card and the README still print "about an hour" for it. Decision 1 asks the pass to update "hub card if it prints one; list hub changes for the closing pass". Neither the editor's printedTotals nor its openItems lists them. | index.html 1333: `Self-paced &middot; about an hour`; README.md 95: "Start here: setup and click-along (self-paced, about an hour)"; session-0.1/index.html 1562: "This page takes about 80 minutes". Pass S's branch still prints the same (overhaul/pass-S index.html 1337, README.md 95). | Hand to the closing pass: the hub card becomes "Self-paced · about 80 minutes" and the README "(self-paced, about 80 minutes)". |
| H-V03 | 3 | session-0.1/index.html | phone media query, line 1083; `#privRange` (t-privacy); footer "Minutes by section" summary, line 2319 | At 390 px the privacy-scale slider is 304x6 px and the footer summary is 26 px tall. Session 1 and Case 1 make ranges 40 px, and Session 1 does the same for folds. Session 0.1 has neither rule. This refutes the editor's "no tap target under 40 px at 390". | `ranges.js` at 390x844: s01 `privRange:304x6`, small summary "Minutes by section" h 26, no range min-height rule. s1: every range 40 px tall, rule `input[type="range"] { min-height: 40px; margin: 2px 0px; }` (session-1 1046; fold rule 1047). c1: every range 40 px tall, same rule (case-1 997). | Add `input[type=range]{min-height:40px;margin:2px 0}` to 0.1's phone media query. Give the footer summary a 40 px minimum, as Session 1's `details.tfold>summary` rule does. |
| H-V04 | 3 | instructor-notes/session-1.md | line 107 (Close) | This pass rewrote the line but kept "two-minute". The page now states about 3 minutes for the closing check. | Notes: "Then the two-minute written check, then "Lock and compare"." Page (session-1/index.html 2648): "Closing check · in writing, then compare · about 3 minutes". | "Then the written check (about 3 minutes), then "Lock and compare"." |
| H-V05 | 3 | cases/case-1.html | t-next: task line 2006, key `cole()` line 2445, checkbox line 2452 | The D-02 rewrite made the second Cole example factually right. It no longer fits the task it is compared against. The task asks for a number "a model could compute correctly and still get wrong, because it computed the wrong thing". The checkbox reads "right arithmetic, wrong quantity". The Dunmore example is the right quantity, recomputed where it should have been copied. | Key: "And a figure worked out again instead of copied: ... $60,500 of $2,446,000 is 2.47%, so the arithmetic was sound; the figure was no longer the file's." Checkbox: "Mine is the same kind of error: right arithmetic, wrong quantity." At 88e6b87 the line read "a percentage of the wrong base", which fitted the frame but was wrong (D-02). | Present the Dunmore line as a second kind of error ("A different slip from the same file: ..."). Widen the checkbox to "Mine is one of these: right arithmetic on the wrong quantity, or a figure recomputed that should have been copied". Or drop the Dunmore line from this key, since section 4's matcher card already teaches it. |
| H-V06 | 3 | SOURCES.md, served in the session-1 footer | SOURCES.md 317 (`src-regsp` used_for.session-1); session-1/index.html 2762 | This pass added the location "(section 01)" for the NPI gloss. The gloss is in the glossary card of the unnumbered opening section (`#s1`, line 1640). Section 01 is the Case 1 section, which never names NPI. The only other use of the term is section 04's sort. | Footer: "named in the glossary with Session 4 as where the rule is taught (section 01)". `grep -n -i nonpublic` finds lines 1640 (glossary in `#s1`), 2464 and 2469 (section 04). The same pass wrote "the glossary card" for `src-context-window`. | Change the used_for line to "(the glossary card in the opening section; section 04's sort uses the term)" and regenerate the footers and registers. |
| H-V07 | 3 | session-0.1/index.html | lines 2543, 2832, 2866 (incomplete-answer lines) | With nothing answered, the decline presumes part of the answer exists: "0 of 6 placed. Place the other 6, or use the other button ...". The same form appears on the 7-line sort, the 8-cell grid, the twelve terms and the four recall answers. Session 1's lines read "Nothing placed yet. Place all eight first, or use the other button ...". | Learner run, empty-lock path (`learner-out/s01-1280-empty.json`): "0 of 6 placed. Place the other 6, ...", "0 of 8 cells filled. Fill the other 8, ...", "0 of 12 chosen. Choose the other 12, ...", "0 of 4 written. Write the other 4, ...". | When nothing is answered, print "Nothing placed yet. Place all six first," (likewise "all eight", "all twelve", "all four"). Keep "N of M" for partial answers. |
| H-V08 | 3 | records | docs/changes/2026-12-07-semester-overhaul/pass-handbacks.md 394; editor `left` item "session-0.1 P7-21" | The proposed register row lists "Project coordinator" among "Session 0.1 interface labels no record holds". A record holds it, and the page cites that record. | SOURCES.md 3060 to 3062 (`src-claude-projects`): `figures.session-0.1: ... "If you see Project coordinator, turn it off to create a classic project." (read in full 2026-12-08, findings/P5-batch-1.md)`. session-0.1/index.html 1795 cites `data-src="src-claude-projects"`. | Drop "Project coordinator" from the row. Keep only the live-read question in notes line 53: whether a Pro account shows the setting. |

## Editor claims refuted

1. learnerRun: "no tap target under 40 px at 390". On Session 0.1 the slider in t-privacy is 6 px tall and the footer summary 26 px (H-V03).
2. Left item session-0.1 P7-21 and hand-back row 4: "Project coordinator" is "held by no record". `src-claude-projects` holds it (H-V08).
3. printedTotals as the list of places the Session 0.1 total is printed. The hub card and README still say "about an hour" and are not listed for the closing pass, as Decision 1 asks (H-V02).
4. The Session 0.1 P7-05 judgment that its "32-minute path" is the set of sections "Session 1 leans on". The path leaves out 01, 05, 07 and 08, which carry three of the four new bridge items (H-V01).

Checked and holding, with one nuance: bridgeImpact. The editor's claim is limited to changes after 8b03e1f, and every parallel branch contains 8b03e1f (`git merge-base --is-ancestor` true for passes D, I, J, K, L and S). With that limit, the diff 8b03e1f..dbcbbe3 touches the core only in the lede, the case opener and the course rule. The nuance: the course rule (D5) changed wording as well as punctuation. "including the build transcript" became "including the record of how you built your project". The other changes are appendix `.scrollx` wrappers, the A2 label and the footer link.

## 1. P7, cohesion and P6 Part D rows

- Severity 2, all fixed:
  - Session 0.1 P7-01: the three reveal tables stack under 600 px (390 screenshots, layout audit). P7-02, P7-03, P7-04 and P7-05 are also fixed; P7-05's minutes are reprinted at the measure, but see H-V01 for the path.
  - Session 1 P7-01 (footer read dates) and P7-02 (the planted element is labelled at 2562 and in the footer at 2720).
  - Case 1 P7-13: sections 4 and 5 sit under `cf-gate` until the flag lock or show. `c1gated.js` shows the gate on `built,check` at load and gone after either route, and the leak scripts found no key text before it.
  - Case 1 P7-23: chips are 3, 8, 11, 10, 2 and 2, with the header "About 36 minutes, then Session 1".
- Cohesion rows checked as fixed:
  - Vocabulary: V-01, V-07 (the proposed wording "Also called standing instructions." is in the Session 1 glossary at 1649), V-08, V-10.
  - Bridges: B-02, B-03, B-06, B-08.
  - Cross-page facts: C-02 (Fable 5.2 at $8 / $40 from FACTS; 4,700 x $8/M + 1,600 x $40/M = $0.1016, printed "about $0.10"), C-05, C-10, C-13 (Session 0.1 part: "Homework 1" removed), C-14, C-15.
  - Household: D-02 (2.47% now stated; see H-V05 for the frame it left behind).
  - Interaction: E-01 (Case 1 has Shift+U), E-03, E-04, E-05 (`#csCheck` earns), E-06.
  - Progression and links: F-05, F-06, G-02, G-03.
- Left by the editor and agreed: C-04 (both sentences match FACTS `claude-plans`) and E-07 (instructor ruling).
- P6 Part D items checked:
  - D1: the hub link in the stamp line.
  - D4: the lede is in P6's words.
  - D5: the course rule; see the nuance above.
  - D6 item 1, `#fitCh` (`fitch.js`): 449 px at 1280 with no scroll, smallest label 12.2 px; 388 px at 881 px, 10.5 px; at 390 the chart is 460 px in a marked `.scrolls` region (tabindex 0, role region), 12.5 px. No document overflow at any width.
- Severity 3 rows sampled and fixed:
  - Session 0.1 P7-23: the notes now say "owner".
  - Session 1 P7-08: A9 tasks 5 and 6 are `any:1`, and the feedback says the tier does not protect you.
  - Session 1 P7-09 and E-05: one card-sort lock, with a gap line per card.
  - Session 1 P7-19: the case opener reads "explains each spouse's risk profile".
  - Session 1 P7-28: the A2 label takes a middle dot.

## 2. Minutes (Decision 1), re-measured in Chromium

Method: visible words outside closed details at load, before any lock, at 200 words a minute (readings card excluded), plus the stated task minutes parsed from `.plab`, `.tsecs` and `h3.stepsh`. Viewport 1280x800; Session 1 at appendix level 2, which shows all ten appendix sections.

| Page | Measured | Printed | Notes |
|---|---|---|---|
| Session 0.1 | 80.1 | 80 | By section, measure then chip: 8.5/9, 6.6/7, 6.4/6, 8.5/8, 6.5/6, 5.7/6, 13.0/13, 4.2/4, 6.6/7, 4.4/4, 4.8/5, 4.8/5. |
| Session 1 core | 56.1 | 60 | Counts s14c at its 12 in-room minutes, as the editor did. Counting its 4 minutes on your own as well gives 60.1, but the two are alternatives. The s14c chip keeps the ratified 15 (DW-040) against 13.0. My opener word count is 558 (editor 569). |
| Session 1 appendix | 42.7 | 42 | A1 2.3/2, A2 4.5/5, A3 2.3/2, A4 2.4/2, A5 2.9/3, A6 6.4/6, A7 6.6/7, A8 3.2/3, A9 6.1/6, A10 5.9/6. |
| Case 1 | 31.4 as loaded | 36 | The editor measured 32.4 as loaded and 34.6 with the gates open. Chips 3, 8, 11, 10, 2 and 2. |

The core is under its printed figure, and every chip is within a minute of its measure except the ratified s14c. Totals are honest. Closed folds: Case 1's intake pack (1,055 words, closed) is the source for the flag task. That task is time-boxed ("check what you can in four minutes"), so the fold does not hide anything the timed task needs. The Session 0.1 worksheet fold and the Session 1 "To explore" folds hold nothing a timed task needs.

The shared case task reads "about 6 minutes with the reveal" on Case 1 (1529) and "about 8 minutes" on Session 1 (1665). The difference is explained: the Session 1 copy adds the room tally for question 2.

## 3. Control standard (Decision 2, P8 standing rule 2, P7-cohesion e.3)

- **Lock wording.**
  - Session 0.1: "Lock my prediction", "Lock my guess" (x2), "Lock my sort" (x2), "Lock both", "Lock my ticks", "Lock my four", "Lock my grid", "Lock my twelve", "Lock and compare".
  - Session 1: "Lock both" (x3), "Lock my guess", "Lock my sort" (x3), "Lock my placement", "Lock my prediction", "Lock my pick", "Lock my flags", "Lock my estimate", "Lock my setup and compare", "Lock my vote", "Lock and compare".
  - Case 1: "Lock my estimate", "Lock both", "Lock my flags", "Lock my five lines", "Lock and compare".
  - No "Check", "Commit" or bare "Lock" remains.
- **Incomplete answer.** Every lock is enabled at load with `data-empty`. An empty press declines in its status line, names what is missing and ends "or use the other button to see the key without answering". Nothing is earned. By design, the frontier flags (t-s10) and Case 1's flags (t-flag) accept zero flags as a legal answer, as e.3 allows, and say so on the page. Session 0.1's baseline lock has no key, so it names no other button.
- **Show without answering.**
  - One string, "Show the key without answering", on 12 tasks in Session 0.1 (no key on t-plan or t-baseline), 20 in Session 1 and 6 in Case 1.
  - It disables itself and the lock, which is marked `data-empty`, and opens the key.
  - The outline stays at 0 of 14 or 0 of 18, and no cue ticks, at both widths.
  - Session 1's vote show path closes the first vote. A second vote after it prints "No first vote was locked" and returns before `mark('g16')`.
- **Shift+U.**
  - The label reads "Shift+U: show every key" and becomes "Every key shown". It is shown at 1280 and hidden at 390 by design.
  - A second press changes nothing. Visible text is identical across both presses: 41,712 characters (0.1), 79,430 (S1) and 49,337 (C1) at 1280.
  - It is ignored in a text field (tested in `#blTask` on 0.1 and `#caseWhy` on S1 and C1).
  - It earns nothing, even when every lock is pressed afterwards. All locks and shows are disabled, except 0.1's keyless `#blLock`.
- **No scripted commit click.** `HTMLElement.prototype.click` was instrumented on `[data-commit]`: 0 calls in all runs.
- **No hidden column in an unmarked scroll box at 390.** The layout audit found 0 unmarked boxes on all three pages. Session 0.1's reveal tables stack. Session 1's `table.dt`, `.egrid` and `.scrollx` boxes carry `.scrolls`, tabindex 0, role region and the cue "Wider than the screen: scroll sideways".
- **Tap targets at 390.** Every button, pick row and mini button is at least 40 px. Exceptions, all on Session 0.1: the t-privacy slider (6 px) and the footer summary (26 px); see H-V03.

## 4. Learner run (my own, headless Chromium, file://, 1280x800 and 390x844)

| Page | Paths | Result |
|---|---|---|
| Session 0.1 (14 tasks) | empty, show, Shift+U, right, wrong, at both widths | Right and wrong: each task earns exactly 1, with the learner's answer beside the key. t-plan earns 1 of 14 on a trusted keyboard choice (`plan.js`); a script `selectOption` earns nothing, as the outline intends. Empty and show earn 0. |
| Session 1 (18 outline tasks + 2 sub-tasks, t-s9b and the A4 guess panel) | same | Right and wrong: 18 tasks earn 1 each. The two sub-tasks have no outline row and earn nothing, as intended. The bridge pick shows "(your pick)" beside the keyed option. Empty: every lock declines, except t-s10, where none is a legal answer and it earns. Show: 0 earned. |
| Case 1 (6 tasks) | same, plus `c1gated.js` (16 runs) for the gated tasks after the flag lock or show | The gate is on `built,check` at load and lifts on either route. t-lines right gives "5 of 5 matched" with "your line" beside each key; wrong gives "0 of 5" with a reason per card. t-check right or wrong gives "(your pick)" and `gcheck`; show gives "Key shown without an answer" and no cue. t-case earns `gcommit`. |

On every run: 0 console errors, 0 page errors, 0 storage, cookie or indexedDB writes, 0 scripted commit clicks, document overflow 0. Requests went only to fonts.googleapis.com and fonts.gstatic.com.

The reveal opens only after the lock or show. The Case 1 leak checks found no key text before the flag lock, with every fold opened.

Keyboard: Tab from the top reaches every visible enabled control, with a visible focus ring.
- At 1280: 158/158 (0.1), 323/323 (S1 at level 2) and 57/57 (C1).
- At 390: 159/159, 328/328 and 57/57.
- The first verifier's two "misses" were false positives: `#printWs` sits in the closed `#wsDet` and a Case 1 Copy button in the closed intake pack. Opened, each is reached with a ring.

390 px screenshots of every section, at load and after Shift+U, are in `shots390/`, with montages in `mont/` and `mont2/`. They were viewed for all three pages. No layout breakage was seen; the reveal tables stack and the scroll boxes are marked.

## 5. Regressions

- **Keys re-derived.**
  - Session 1 bridge keys a, d, c, b against Session 0.1's core (below).
  - Case 1:
    - The window: 2029 to 2042 is 14 years inclusive, and 2043 - 2028 = 15.
    - The scores: 38 and 72, 34 points apart, in bands 30 to 44 and 65 to 79.
    - The matcher keys run Line 3, 4, 5, 1, then None, as the section's own account gives them.
    - 60,500 / 2,446,000 = 2.47%.
    - Fable costs $0.1016.
  - Session 1 A9 tasks 5 and 6 are `any:1`, per the page's feedback.
- **Records.** Every changed sentence sampled matches its record:
  - FACTS `claude-api-price-fable-5-2` is "$8 input / $40 output".
  - `src-personalization` records "Instructions (or "Instructions for Claude" in the older Settings layout)".
  - `claude-memory` holds the never-saved list at 0.1 line 2113.
  - The s13 pseudonymize sentence matches PEDAGOGY 1.13.
- **Dashes.** The gate's T7 count fell from 43 to 41, and no added served line carries a new em dash.
- **Links.** All 41, 87 and 22 hrefs on the three pages resolve, fragments included (`links.js`).
- **Language.** No grading, due-date, submission or LMS word appears in added served text. The only added "instructor" strings are CSS and JS comments, which are not rendered.
- **Vocabulary.** Six of the seven setup-page glossary terms on Session 1 are byte-identical to 0.1. "Standing instruction" fits Session 3's definition ("An instruction saved in a tool and applied to every meeting or chat").
- **Shared files.** The changes to Sessions 2 to 5 are the generated break row only (15 to 10).
- **New defects:** H-V01, H-V04, H-V05, H-V06 and H-V07.

## 6. Bridge (instructor answer 2)

- **Format.** Four items, each one pick among four options: (a) to (d) in `#brQuiz`, keys a, d, c, b. Every wrong option's feedback names the picture to unlearn and points to a setup-page section:
  - Item 1: "section 01" (b, c) and "section 02" (d).
  - Item 2: "section 03" (a, b) and "section 08" (c).
  - Item 3: "section 05" (a, b, d).
  - Item 4: "section 07" (a, c) and "section 08" (d).
- **Display.** After a pick, the picked button carries "(your pick)" beside the keyed one. The show path prints "Shown without an answer. The key is (x)."
- **Anchors.** Each editor bridgeAnchor exists in Session 0.1's core at 959e338, which is byte-identical to HEAD for this page:
  - Item 1: the `#ncGrid` new-chat sort, section 01.
  - Item 2: the `#ciGrid` line keyed "Not in any instructions", section 03.
  - Item 3: the `#cnTable` row "Changing or deleting files, where her login can: Reaches, potentially", section 05.
  - Item 4: `#incPred` statement B, "retained for 30 days by default", section 07.
  - Item 2's distractor (c) rests on section 08's never-saved list, line 2113.
- **Poll.** `instructor-notes/session-1-polls.md` has a "Bridge poll" with expected answers A, D, C and B, and a decision rule: "3 or more of 8 chose the same wrong option ... read that option's feedback ... and say which section tonight uses it".
- **Closing pointer.** Session 1's s15 hand-off ("Session 2 starts from one such answer in a client email: you write the request so the answer can be checked, decide what a tool may do without you, and run four checks on a citation") matches Session 2 at 959e338. It also matches Pass I's head 9ca90cd: sCase "The Roth Conversion Email and Its Four Citations", s6b Build a prompt, sDel Delegation brief, s10 Citations ("The four checks").

## 7. Gate on the verification worktree (dbcbbe3)

`/tmp/claude-0/s/941159040808/scratchpad/bin/gate-any.sh` run from the worktree (2 min 26 s; logs in `/tmp/claude-0/s/941159040808/scratchpad/gate-logs/verify-H__/`). `git status` in the worktree was empty afterwards (the gate's `build-case.mjs` rewrote its generated files byte for byte). One non-zero exit:

- `test-editorial-regions` RC=1: `FAIL  T7   R11 exclusion reproduces the recorded A9 baseline exactly` / `session-1: classifier gives 1/41, baseline records 1/43`.
  - This is the red standing rule 11 allows: the count fell.
  - It fell for the reasons given. The diff 88e6b87..dbcbbe3 adds no new em or en dash to any served page or note in this pass's scope: the four added Session 1 lines that carry one are pre-existing text moved into a reveal (`#embTalk`, `#whoAfter`, the A10 `DG[0].c` sentence "Statutory citations are arbitrary facts [em dash, U+2014] many plausible wrong answers") or the generated SOURCES comment. 21 were removed.
  - `scripts/editorial-baseline.json` was changed only by the coordinator commit 959e338.
- Every other check exited 0:
  - `verify-migration` (16 passed, 0 failed) and `verify-style` ("style fence clean"). This worktree has no `.claude/worktrees/` folder, so the editor's two "red only on other editors' worktrees" reds do not reproduce here, which supports the editor's explanation.
  - `verify-browser`: 0 failures.
  - `test-outline`: "outline and earned checks behave as checkpoint 3 asks".
  - `docs/next-term/checks.mjs`: 0 failures.
  - `verify-editorial`: 16 rules clean, 2 advisory.
  - `verify-facts`: clean, with 2 high-volatility advisories.

## Cross-pass

- **Closing pass (or Pass S, which owns the hub and README):** the Session 0.1 duration on the hub card and in the README (H-V02).
- **Pass I:** Session 2's bridge BR2 (overhaul/pass-I 9ca90cd) rests on Session 1 content present at dbcbbe3:
  - "never revising" (1839);
  - the planning-version RMD talk box (2292) and the pull line "Confident tone is not a claim about confidence. It is the output of the scoring rule." (2288), in section 03;
  - CARDSORT "removes the combination, not the name" (2791);
  - the pseudonymize sentence this pass added to the s13 key (2482);
  - the s14b table rows "Selected per conversation" and "That project only" (2581 to 2582).

  A later edit to those lines on any branch breaks BR2 items 1 to 4.
- **Pass I:** Session 1's closing pointer names Session 2's opening. If Session 2 reorders its core (Case 2 email, prompt, delegation, citations), s15 must follow.
- **Pass L:** Session 0.1 section 05 says MCP "the appendix terms of Session 5 come back to it". That holds only while Session 5 keeps "Connector; plugin ... MCP, the Model Context Protocol" under its "Appendix terms" (session-5 3234 to 3238, present at dbcbbe3 and on overhaul/pass-L).
- **Session 2 (Pass I):** it asks for the setup page's baseline ("as recorded on your worksheet", 07 Final Project Part 1 and Your Baseline). Session 0.1 section 09 and its notes depend on that wording surviving.
- **Coordinator:** re-record the Session 1 A9 baseline at 1/41 (standing rule 11). If H-V01 is fixed, the Session 0.1 notes and the progress rows change too.

## Not checked

- Fixed ids not individually re-verified: the severity 3 P7 rows on Session 0.1 (P7-06 to P7-20, P7-22, P7-24, P7-25) and Session 1 (P7-03 to P7-06, P7-10 to P7-12, P7-16, P7-17, P7-20 to P7-22, P7-24 to P7-27), and Case 1 P7-14. Each was spot-read in the diff only, with no residual found.
- No screen reader, no real touch device, Chromium only (no Firefox or Safari).
- The opt-in live console was not opened, and `window.print()` for the worksheet was not run.
- Session 1 was measured and tested at appendix level 2 only. Levels "Core only" and "Foundational" were not re-measured.
- The instructor notes were read for the lines cited and the minutes, not proofread in full.
- The source records themselves were not re-fetched; FACTS and SOURCES were taken as the reference.
