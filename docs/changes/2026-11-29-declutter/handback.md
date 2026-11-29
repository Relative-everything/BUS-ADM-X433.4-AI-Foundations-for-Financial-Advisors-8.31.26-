# Handback: lesson declutter, phases 1 and 2 of 3 (heavy text cut; docked case panel)
Branch: `claude/dreamy-knuth-0hsgrt`. Change: `docs/changes/2026-11-29-declutter/`. Tier: Full. Status: partial (Phases 1 and 2 complete; Phase 3 not started). The Phase 1 report follows; the Phase 2 report is the last section.

## Summary
You asked for the repository-describing text off the served pages, a heavy cut of text about page mechanics, and a one-tab teaching layout. Phase 1, the text cut, is done on all 12 served pages: 1,826 words removed (116,403 to 114,577), and the case opener starts 950 to 1,400 px higher in every lesson. The gate reads the same as before the work on all 36 lines. The side panel (Phase 2) and the inline case deliverable (Phase 3) are not built.

## What changed
- The case dialog on all 12 pages no longer carries the paragraph about `CASE.md` and the build scripts. Three source lines say "the case file".
- The footer stamp reads "Last updated 2026-11-29. What changed".
- The hub's "Bookmark this page" box is one sentence. The "every revision is recorded" line is gone.
- Session 1's opening lost the two "Two ways through this session" paragraphs, the Shift+U line under the title and the figure-label legend.
- In Sessions 1 to 5, Appendix contents is one closed row after the case opener. Click it to see the ten cards.
- In the six lessons, the minute table is inside a closed "Minutes by section" row.
- Footers lost the final-project sentence, and the figures-move note joined the synthetic-case paragraph. Session 3's footer paragraph about gating and Shift+U is gone.
- Sessions 2 and 3 no longer print a predicted split. Sessions 2 and 4 no longer print "Instructor:" beside the tally boxes.
- Case pages 1 to 4 show model and capture date; the prompt hash appears on hover. Case 5 is unchanged.

## What to watch for
- Open Session 1 at your teaching zoom. The case opener should be reachable in under two screens. The "Open the case first" callout and the glossary are still there on purpose (Phases 3 and 2).
- Click "Appendix · 10 optional sections · 90 min" under the case opener. Ten cards should open, and each should jump to its section when the depth control shows that section.
- Sessions 2 and 4: the tally boxes under "The room" still take numbers and draw. Their caption now reads "How many picked each statement" or "each event".
- Open your instructor notes for Sessions 2 and 3 and confirm the predicted split there is the one you want, since it is now the only copy.
- Hover a "model claude-sonnet-5-5 · captured 2026-10-12" label on Case 1. The hash should appear as a tooltip.
- Print one lesson if you hand out paper: a closed row prints closed.

## How to read the result
Word counts are every word in the page body, scripts and styles excluded, including text hidden in the case dialog and appendix sections (`word-counts.md`). The pixel figures are the top of the case opener at 1440 x 900 in headless Chromium: Session 1 3,065 to 1,669; Session 2 2,992 to 2,020; Session 3 2,788 to 1,778; Session 4 3,497 to 2,525; Session 5 3,807 to 2,854. The proposal estimated about 2,400 words; the result is 1,826 because the footer notes were merged, not rewritten, and the minute tables are folded, not deleted.

## Verification output
- `bash docs/changes/2026-11-29-declutter/gate.sh`: `gate/baseline.txt` (before any edit) and `gate/after-phase-1.txt` agree on every one of the 36 lines. 24 in-repo checks PASS. The 8 lines red in both are the skill validator's (6 `validate_lesson`, `validate_dom` on Sessions 0.1 and 4), which MAINTAINING lists as red by design; the failure-line counts I compared are unchanged (Session 1: 33 and 33; Session 3: 22 and 22; `validate_dom` Session 4: 2 and 2; Session 0.1: 1 and 1).
- During the work two checks went red and were brought back without moving a baseline: `verify-editorial` A8 on Sessions 4 and 5, and `test-editorial-regions` T7 on Session 3 (D-141).
- Screenshots: `shots/` (Session 1 top at 1440 px, at 130% zoom and at phone width, before and after; the case dialog; the hub; Session 3's footer).

## Self-review findings
Important: none.
Nits (3 of 3): the prompt hash on hover cannot be reached by touch or keyboard; closed rows do not print their contents; `MAINTAINING.md` still describes the old appendix panel. All three are DW-220.
Looked for and did not find: a page script error after the Session 1 script edit (none on load; `verify-browser` passes); a link to `#apx` that a closed row would strand (none); a check that reads the visible hash label (none in `scripts/` or `checks.mjs`); new network requests, storage calls or scripts (none added); a baseline file changed (`scripts/editorial-baseline.json` is untouched).

## Rejected options
- Re-recording the EDITORIAL baseline to allow the shorter footer sentence: you asked to be consulted on each baseline move, and keeping the original sentence avoided the question.
- Rewriting each footer to two uniform lines: it would have reworded no-advice and deliberately-wrong labels that PEDAGOGY 1.3 and 1.5 put in your hands.
- Removing the appendix panel's core-count sentence: EDITORIAL A4 hard-fails without it.
- Light cut, layout A and option C: as in `plan.md`.

## Flags
### Blocking
None for Phase 1.

### Non-blocking
1. **Footer sentence on Sessions 3, 4 and 5.** The sentence "Figures that move — model prices, capability benchmarks, regulatory dates — carry an as-of date where they appear. Verify every benchmark, price and compliance date against the primary source before relying on it outside this classroom." is kept whole. A 16-word version would need the EDITORIAL dash baseline re-recorded for those three pages. Say so if you want the shorter one.
2. **Hub orientation line (D-143).** I kept one sentence about the core and the appendix where the approved table said the box goes. Say so if you want it gone.
3. **Pre-existing, out of scope:** Session 1's footer says Claude pricing is "as of 11 October 2026" while its source list gives a 14 November 2026 retrieval for the pricing page.
4. **Stale governance:** `MAINTAINING.md` on the appendix panel (DW-220a); `docs/design/meridian/content-freeze.mjs` now reads red by design (DW-220d).

## Next session should
1. Read `docs/changes/2026-11-29-declutter/plan.md` and this file, including the Phase 2 section below.
2. Get Jared's approval of the PEDAGOGY wording in Phase 2 flag 1 before any Phase 3 edit.
3. Build Phase 3 (DW-219): a generator that puts each case page's finished deliverable behind the reveal of the lesson's `#sCase` opener, Session 1 first, with a `--check` in the gate; then remove the "Case N" top-bar link and Session 1's "Open the case first" callout.

---

# Phase 2: the docked case panel (2026-11-29)

## Summary
Case facts now opens in a panel docked on the right of all 12 pages, beside the page and not over it. The lesson stays visible and usable while it is open. Session 1's glossary is the panel's Terms tab and is out of the opening scroll, which puts Session 1's case opener at 1,208 px (3,065 px before this work began). The gate reads the same as the baseline on all 36 lines; the viewer's own test file was rewritten and passes 384 assertions.

## What changed
- Pressing Case facts opens a panel 420 px wide under the top bar. From a 1280 px window the page narrows to make room. On a narrower window, including a 1440 px window zoomed to 130%, the panel lies over the right edge of the page with no dimming.
- The panel has a Close control at its top. Escape closes it when the keyboard focus is inside it. The Case facts button opens it and does not close it.
- The Map tab widens the panel to 880 px so the two sheets are readable; Facts and Terms return it to 420 px.
- Session 1 has a third tab, Terms, holding the twelve-term glossary. The other pages have Facts and Map only.
- The fact table stacks each label above its text so it reads at 420 px.

## What to watch for
- Session 1, case opener, panel open: you should be able to rank the three facts while reading the balance sheet beside them. If any exercise looks cramped with the panel open, tell me which one.
- Zoom to your teaching level. Past about 115% on a 1440 px screen the panel covers the right of the lesson; that is intended, and Close is at the top.
- Sessions 3 to 5: the floating Shift+U label at the bottom right is under the open panel. The shortcut still works.
- Press Case facts twice. The panel stays open. If you expected a toggle, see flag 2.

## Verification output
- `gate.sh`: `gate/after-phase-2.txt` agrees with `gate/baseline.txt` on all 36 lines.
- `node scripts/test-case-viewer.mjs`: 384 PASS, 0 failure. The old assertions for a veil and a focus trap were replaced by their opposites (D-145), because the panel is no longer a dialog. This is a rewritten test, named in the plan, and not a test edited to let unchanged code pass.
- Two checks went red during the build and were fixed in the code, not in the checks: `verify-browser` check 13 on five pages (a toggling button; D-146) and the skill's `validate_dom` on Sessions 2, 3 and 5 (the script named an id those pages do not carry; it now finds the glossary by attribute).
- Screenshots: `shots/p2-*.png` (Session 1 with Facts, Terms and Map at 1440 px; Facts at 130% zoom and at phone width; the hub, Case 1 and Session 4).

## Self-review findings
Important: none.
Nits (5 of 6, all DW-221): the shared sheet still carries the overlay rules the panel overrides; the element is still named `#caseModal`; a glossary moved into the panel does not print; Shift+U label under the panel on Sessions 3 to 5; dragging inside an exercise with the panel open was not tested by hand.
Looked for and did not find: a page script that reads `#caseModal`'s old modal attributes (none; `verify-browser` and the outline script use only the ids and the `open` class, both kept); a network request, storage call or new external dependency (none); a difference between the 12 generated copies (`verify-case` passes: one hash); the new tab picking up the glossary (it is removed from the copy; the new-tab assertions pass unchanged).

## Flags
### Blocking for Phase 3 only
1. **PEDAGOGY wording, for your approval.** Phase 3 makes the lesson, not the case page, the thing on screen at minute zero. Proposed text:
   - 3.12, first sentence: "Each session begins on its case opener" (now: "on its case page").
   - 5.6, last sentence: "Lesson pages keep their session > section scroll format. Each lesson's case opener carries the case page's commitment and, behind its reveal, the finished deliverable, generated from the case page so the two cannot drift. The case page remains the pre-class reading and the fuller record: how it was built, and the check." (now: "...and are not rebuilt to accommodate cases.")
   - 9.0 item 3: "Lesson file open at its case opener before the room fills." (now: "Case page and lesson file open in tabs...")
   - 9.1, first bullet: "Open the lesson's case opener at minute zero." (now: "Open the case page at minute zero.")
   - 13.1: one dated row recording the change and its reason (three surfaces in class; the lesson already repeated the commitment).

### Non-blocking
2. **The Case facts button does not toggle (D-146).** A toggle is the more usual behaviour for a side panel. It needs one line in the generator and a change to `verify-browser.mjs` check 13, which presses every control and then expects the panel open. Say so if you want it.
3. **Sessions 2 to 5 have no glossary card**, so no Terms tab, though PEDAGOGY 4 asks for one on every session page (DW-221c). Pre-existing; adding the four glossaries is content work for you to direct.
