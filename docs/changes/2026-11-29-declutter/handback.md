# Handback: lesson declutter, phase 1 of 3 (heavy text cut)
Branch: `claude/dreamy-knuth-0hsgrt`. Change: `docs/changes/2026-11-29-declutter/`. Tier: Full. Status: partial (Phase 1 complete; Phases 2 and 3 not started).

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
1. Read `docs/changes/2026-11-29-declutter/plan.md` and this file, then `scripts/inject-case.mjs` and `scripts/test-case-viewer.mjs` in full.
2. Build Phase 2 (DW-219): the docked, non-modal case panel with Facts, Map and Terms tabs, all 12 pages regenerated together, viewer tests rewritten, `MAINTAINING.md` updated including DW-220a.
3. Draft the PEDAGOGY 5.6 and 9.1 wording and a section 13 entry for Jared's approval before Phase 3 starts.
