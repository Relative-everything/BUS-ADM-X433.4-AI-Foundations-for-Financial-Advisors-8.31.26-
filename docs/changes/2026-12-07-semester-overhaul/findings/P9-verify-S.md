# P9 verify: Pass S (the hub and shared files)

Verifier: independent, read-only. Checkout: detached worktree at f160635c072a8348dc4c784a1766b739f65bf068
(base 959e338). Scratch: /tmp/claude-0/s/941159040808/scratchpad/p9-S/.

Severity: 1 blocks class; 2 wrong or misleading; 3 polish.

Status: in progress. Findings are appended below as they are confirmed.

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
- verify-migration, same copy. A `.verify-shots/x.png` holding "Ohio Dayton QSBS 1202 qualified small business": new script PASS 2 and 3, exit 0;
  the 959e338 script on the same tree FAIL 2 and 3 on `.verify-shots/x.png:1`, exit 1. `.scratch/`, `scripts/__pycache__/`, `.claude/worktrees/...` planted: new exit 0, old exit 1.
  Control: `docs/planted-note.md` with "Ohio" still FAILs check 2 (exit 1). A tracked-style binary `docs/planted.png` with "Ohio": skipped (exit 0). A1 confirmed.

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
