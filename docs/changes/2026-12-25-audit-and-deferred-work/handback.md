# Handback: repo audit and deferred-work run
Branch: claude/relaxed-hopper-44mmze. Change: docs/changes/2026-12-25-audit-and-deferred-work. Tier: Lite. Status: complete, with 37 register rows still open by nature.

## Summary
You asked for a repository audit, then all open and deferred work, with interactivity and shorter text first. All six lessons now have one signature interaction, the words on screen are down about 8% (53,193 to 48,803), and your 62 decisions of 12 December are applied. The register went from 114 open rows to 37: 80 closed, 3 opened. Nothing is merged, so the live site is unchanged.

## What changed
- **Session 0.1:** lift the layers in front of a new chat. **Session 1:** turn a landscape of next words and temperatures. **Session 2, Appendix B8:** stretch a box whose volume is the bill. **Session 3:** tilt a map until each passage's date shows. **Session 4:** turn an email edge-on to find the hidden instruction. **Session 5:** cut a block of 160 results by round or by check.
- Long source notes fold under "Sources and notes". No citation left a page.
- Appendices on Sessions 2, 4 and 5 are numbered in the order a reader meets them.
- Case 2 claims B and C are closed with IRC 402A(c)(4)(A), Notice 2010-84 Q&A-6 and Illinois Pub-120.
- Session 3's recordkeeping appendix rests on Rule 204-2 and the SEC's proposal of 10 December 2026.
- The Session 4 breach question accepts events 1 and 2 as starting the 30 days, and marks 4 and 5 late.
- Session 5's design board has a sixth choice and no longer shows which three slots are the gaps.
- The room left in the 24% bracket is $166,780, measured from ordinary income.
- PEDAGOGY is at v2.2. The four instructor handouts are generated from their Markdown.

## What to watch for
- **24% bracket room.** $403,550 less ($240,870 taxable income less $4,100 qualified dividends) is $166,780. $162,680 anywhere means an old copy.
- **Session 1 landscape.** Slide the temperature to either end: the true name should never be the tallest bar.
- **Session 3 date floor.** Raise it past 2009: the 2009 beneficiary form must drop out. If it stays, the floor is not being applied.
- **Session 5 block.** The passes and failures must total 160, with 13 failures, all under one check.
- **Session 4 breach clock.** Event 1 and event 2 are both accepted, with different explanations. Event 4 or 5 marked right would be a fault.

## How to read the result
- Tax and regulatory sentences carry their own chip. The ones applied from decisions you marked accepted are "Accepted" in DECISIONS D-396 to D-457; the rest are "Provisional".
- Section minutes are estimates at 200 words a minute plus each task's stated time. No room has tested them.
- The Session 1 landscape and the Session 2 box are models drawn to teach a relation, not vendor measurements.

## Verification output
The gate: every in-repository `verify-*`, `test-*`, `build-* --check` script, `docs/next-term/checks.mjs`, `verify-browser.mjs` and `test-outline.mjs` exits 0.

`validate_lesson.py` fails on all six lessons, as MAINTAINING's red-by-design table says:

| Lesson | Fail lines |
|---|---|
| 0.1 | 30 |
| 1 | 48 |
| 2 | 49 |
| 3 | 34 |
| 4 | 87 |
| 5 | 34 |

The increases over the start of the session are "external request" lines, which count each new source link.

Browser audit, 13 pages at 1280, 820 and 390 px, first load and every key shown: 0 script errors, 0 sideways overflow, 0 duplicate ids, 0 dead anchors, 0 storage writes, no request but Google Fonts.

Scripted learner, 11 pages at 1280 and 390 px, every keyed task answered, missed and left empty: 0 errors, 0 overflow.

## Self-review findings
**Important:** none open. One found and fixed: Session 5's design board printed "click to ask" only on the three empty slots, which gave the answer away.

**Nits (3 of 3):**
- Four appendix sections print 1 to 3 minutes more than they now take (DW-320).
- Session 3's figure labels stay under 12 px on a phone (DW-321).
- 21 small controls on Sessions 2 and 4 measure under 40 px at 390, the same 21 as at the start.

**Looked for and did not find:** browser storage, `eval`, external scripts, network calls, grading or due-date language, new em dashes in prose, personal details, or typed text placed into a page unescaped, in the 2,729 added page lines. No test was edited to pass; the three whose expected value or location changed are under Flags.

## Rejected options
- Re-running the Case 2, 3 and 4 captures: needs the class API key.
- Naming Opus 5.6 and Sonnet 5.6 now: you chose one sweep before the term (DW-319).
- Moving the four generous minute chips: each also moves marks in the run sheets.
- A 3D scene on the case pages: the rule is one gesture per lesson.

## Flags
### Blocking
None.

### Non-blocking
1. **The breach clock key is a provisional regulatory reading (D-431).** Session 4 asks when the firm's 30 days start. The page accepts event 2 as the latest defensible start and event 1 as the cautious one. You had not accepted this default yourself. Recommendation: confirm it before Session 4, since a learner will act on it.
2. **Three checks changed with the thing they check.** `verify-migration.mjs` computes the bracket room from ordinary income (your decision 6.4). `verify-case.mjs` check 4 looks for the viewer rules in their new home. `checks.mjs` expects the case links to open the top of the session (decision 6.9).
3. **No independent reader has gone over the final tree (DW-313).** Everything here was checked by the session that built it.
4. **Two empty table cells in Session 1 use a dash** so that a recorded baseline did not move.

## Next session should
1. Read this file, then `docs/deferred-work.md`, "Where things stand, 2026-12-25".
2. Review the tree with fresh eyes (DW-313) before the merge.
3. Before the term, with the class key: the model sweep (DW-319), then the captures (DW-240, DW-248, DW-257).
