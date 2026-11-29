# Handback: bibliography sweep and the Sources tab
Branch: `claude/affectionate-euler-t40zsr`. Change: `docs/changes/2026-11-29-sources-tab/`. Tier: Lite. Status: complete.

## Summary
All 148 source records were checked on 2026-11-29. The 11 pages that carry a source list (Session 0.1, Sessions 1 to 5, Case files 1 to 5) now show it as a **Sources** tab, the last tab in the Case facts panel, and no longer at the bottom of the page. Every real source on a page is linked except the Vanguard paper, which you chose to leave unlinked. The gate reads the same as the baseline on all 36 lines.

## What changed
- **Sweep (SOURCES.md):** 7 links moved to their final or canonical URLs (Anthropic context engineering, deprecation commitments, prompt-injection defenses; Arena rename; Bostrom; Claude memory; 0DIN). `last_retrieved` moved to 2026-11-29 on 32 non-moving records this build fetched. Every record has a dated `Audit 2026-11-29` line. `last_verified` was not touched.
- **Your four decisions:** Vanguard is kept and unlinked (the 2022 PDF is gone); Arup is recited to Fortune 2024-05-17 and stays H on the two-source rule; the METR caveat is DW-223; the sampler check is DW-222.
- **Sources tab:** `inject-case.mjs` builds Terms and Sources tabs from `data-case-terms` and `data-case-sources`. The new-tab copy drops the list. Panel styles: 13 px entries, links in the panel accent.
- **Pages:** each footer source block (heading, legend, list) is wrapped in `<div data-case-sources>`. Sessions 2 and 4 gained one footer sentence pointing at the invented citation (PEDAGOGY 1.5).
- **Test:** `test-case-viewer` V11 (all `src-` entries are in the panel, none in the footer, the tab is last, the hub has none) and a V8 line (none in the new tab). 408 PASS.
- **Docs:** MAINTAINING (the Sources tab), CHANGELOG plus `changelog/`, D-152 and D-153, DW-222 and DW-223.

## What to watch for
- Open Session 4 and press Case facts, then Sources. 79 entries; Arup should read Fortune, with a link.
- Session 5, Sources: the Vanguard entry has no link, by your decision.
- Sources open at 420 px. Long URLs wrap, so scroll inside the panel.
- On a phone the panel covers the page, as Facts already did.

## How to read the sweep
The ledger (`ledger.md`) tags each record. H 75: this build fetched the page. M 42: confirmed by publisher-domain search, page not read. GAP 28: not confirmed today, or flagged. n/a 3: exempt by design. 70 hosts are outside this container's network allowlist for every tool here (curl and WebFetch alike), which is why those records rest on search. 22 of the GAPs are stable identifiers (DOI, eCFR, statutes, IRS, GAO, YouTube) that were last confirmed on 2026-10-27 and were not re-searched.

## Verification output
- `gate.sh`: `gate/after.txt` matches `gate/baseline.txt` on all 36 lines (24 in-repo PASS; the 8 skill-validator lines red by design). Within those red lines, Session 4's V2 count is 79 to 80 (Arup gained a link) and Session 5's is 31 to 30 (Vanguard lost one); the other V2 changes are the 7 URLs renamed. These are the "one per footer link" class MAINTAINING lists.
- `test-case-viewer`: 408 PASS, 0 FAIL.
- Screenshots in `shots/` (Session 1 at 1440 px with Sources open; the Session 1 footer after the move; Session 2 at phone width; Session 4; Case 1). They were taken before the link colour was set to the panel accent, so links show default blue there.

## Self-review findings
Important: none.
Nits (3): the panel's aria-label still reads "case facts" though it now holds sources; the moved list does not print (you said printing does not apply); a source entry has no "back to claim" path, since chips were never links.
Looked for and did not find: a check that reads the footer list by position (none; all read by id or fence); a page whose legend paragraph was left orphaned in the footer (Session 3 keeps its legend after the "No client data" paragraph, by the wrap rule, since chips appear across the page); a duplicate `li` id after the move (V11 counts equal); a new network request or storage call (none).

## Flags
1. Pre-existing: Session 1's footer says Claude pricing is "as of 11 October 2026" while its Pricing source shows a 14 November retrieval (carried from the declutter handback).
2. 44 moving-target records were fetched but kept their dates (D-152). Their figures move with the FACTS week-before check.

## Next session should
1. Before the next class, open DW-222 in a browser (Vanguard relink, the sampler, three unconfirmed URLs, 22 stable-identifier GAPs).
2. Decide the wording for DW-223 (METR caveat).
