# Plan: bibliography sweep, then a Sources tab in the docked case panel
Status: accepted (2026-11-29). Tier: Lite. Branch: `claude/affectionate-euler-t40zsr`.

## Request
Sweep every lesson bibliography so each source is live, current and the best available, with a working link; then move each page's source list off the bottom of the page into the right-side docked panel as a "Sources" tab beside Terms.

## Decisions taken at acceptance
- Sweep changes: mechanical fixes (moved URL, dead link to canonical, title/date corrections, `last_retrieved` on fetched pages) apply directly; any replacement of one work with another, or any change to what a page claims, returns to the instructor before Phase B.
- Pages: all 11 with a source list (Session 0.1, Sessions 1 to 5, Case files 1 to 5). The hub has none and gets no tab.
- PEDAGOGY 1.5: no PEDAGOGY edit; Sessions 2 and 4 gain one footer sentence saying one citation is invented for an exercise and the Sources tab labels it.
- Print: not handled (the instructor does not print lessons).

## Files that change
- `SOURCES.md` (Phase A), and by regeneration the `SOURCES:BEGIN` fences, `BIBLIOGRAPHY.md`, `DATA-PULL.md`, `docs/source-verification-queue.md`. `facts/FACTS.json`/`FACTS.md` only where a FACTS record cites a URL that moved.
- `scripts/inject-case.mjs`: the Terms block becomes one helper building Terms from `[data-case-terms]` and Sources from `[data-case-sources]` (order Facts, Map, Terms, Sources); the new-tab copy also strips `.case-sources`. All 12 `CASE` spans regenerate.
- 11 pages, outside every fence: the footer's source heading, confidence legend and list wrapped in `<div data-case-sources>`; Sessions 2 and 4 gain the 1.5 pointer sentence.
- `scripts/test-case-viewer.mjs`: V11 asserting the Sources tab.
- `MAINTAINING.md`, `CHANGELOG.md`, `changelog/index.html`, `docs/next-term/DECISIONS.md`, `docs/deferred-work.md`, this folder.

## Order of work
1. Gate baseline (`gate/baseline.txt`) before any edit.
2. Liveness pass over every link (scratch script; proxy-blocked hosts by web fetch or publisher-domain search, method recorded).
3. Currency pass, weighted to records likely to have moved since the 2026-10-27 audit.
4. Ledger (`ledger.md`), one row per record, tagged H/M/GAP.
5. Apply mechanical fixes; regenerate; gate. Return swaps for approval.
6. Phase B steps (generator, wrappers, test, docs); gate against baseline.
7. Handback; push the branch. No PR.

## Risks
- Riskiest: regenerating the viewer on 12 pages (verify-browser check 13, validate_dom in jsdom). Mitigation: full gate compared line by line with baseline.
- `last_verified` is TTY-locked and is not written.

## Rejected
- Physically moving the list out of the footer: breaks inject-sources insertion, region R7 and A15 for no visible difference.
- Chips that jump to their source: new behaviour, not asked.

## Proof
Gate identical to baseline on every line; V11 passes on 11 pages and reports no tab on the hub; ledger accounts for all 148 records.

## Departures from plan
- `docs/case-fact-inventory.md` regenerated (`case-inventory --report`): a generated measurement of number-like strings in the pages, made stale by the new retrieval dates and panel code. It holds no threshold. Not named in the plan; recorded here.
- `index.html` (the hub) changed by regeneration of the CASE span only; it has no source list and gets no tab.
- V8 in `test-case-viewer.mjs` gained one assertion (the source list stays out of the new-tab copy), alongside the planned V11.
