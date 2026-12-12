# P9 verify: Pass RD (documentation residuals and the records for Passes H and S)

Verifier: independent, read-only. Worktree VT at e813a96 (detached). Base 4476b2e.
Status: complete (2026-12-11). Pass RD holds, with 7 severity-3 residuals (RD-01 to RD-07).

## Scope

`git diff --stat 4476b2e..e813a96`: 10 files, all records (no served page, no script):
changelog-draft.md, handback-draft.md, pass-handbacks.md, passes/pass-RD-progress.md,
passes/pass-S-handback.md, passes/pass-S-progress.md, progress.md, docs/deferred-work.md,
docs/next-term/DECISIONS.md, instructor-notes/term-start-checklist.md.

## Findings (appended as checked)


### Resumed 2026-12-11 (second verifier)

The first verifier stopped after the scope list above. Re-checked: `git diff --stat 4476b2e..e813a96` in a fresh
detached worktree at e813a96 lists the same 10 files (546 insertions, 110 deletions), 8 commits (529072a, b5b631a,
54bc206, 0dd2fb3, 8418729, 7bb4870, 1014403, e813a96). No served page, script, fence source or baseline is in the diff.
Editor report read in full (scratchpad cached/RD.json). Findings follow.

### Check 4, the gate on VT (e813a96)

`gate-any.sh` (full, verify-browser included) from VT, 2026-12-11 19:24 to 19:27 UTC: no `RC=` line, only `gate-done`
(every check exit 0). Logs: scratchpad `gate-logs/verify-RD__/`. Tails: verify-browser "0 failure(s)"; test-outline
"outline and earned checks behave as checkpoint 3 asks"; checks.mjs "0 failure(s)"; verify-migration "16 passed, 0
failed"; test-editorial-regions "9 passed, 0 failed"; verify-editorial "16 rule(s) clean, 0 hard failure(s), 2 advisory";
verify-style "style fence clean"; verify-stamps "0 stale (today 2026-12-11)"; test_live_console "137 passed, 0 failed";
test-case-viewer "0 failure(s)"; build-changelog "OK changelog/index.html matches CHANGELOG.md"; verify-sources "11 of 11
lessons carry the current SOURCES.md block". `git status --porcelain` after the gate: 0 lines. CONFIRMED: gateAllGreen
true, gateReds [].

### Check 2, ids across every branch (no reuse)

DECISIONS at e813a96: 319 rows, D-001 to D-319, no gap, no duplicate, in order. Register: highest DW-287; DW-272 to
DW-287 at lines 444 to 459, in order, no duplicate among them (the 12 duplicated ids in the file, DW-010 to DW-194, are
pre-existing open/closed pairs, untouched). Checklist: items run to 31. Max ids on every local branch
(`git for-each-ref refs/heads`): overhaul/pass-RH 0237969, pass-RS 482ac2c, pass-RW1 c6520c7, pass-RW2 5671d65 stop at
D-285, DW-271, item 24 (the base); passes I to L and S stop at D-165, DW-227, item 14; only branches that already merged
e813a96 (claude/semester-repo-overhaul-o2jcxo 0fdd345 and its RI/RK/RR1/RX children) hold D-319, DW-289, item 31. No
id this pass took is held by another branch. CONFIRMED.

### Check 1, residuals P9-D-01 to P9-D-11 (register half)

- P9-D-01 (DW-238, deferred-work.md:410): FIXED as asked. Shift+U clause names Case 2 only; "Case 1 gained Shift+U in
  `5e2cc3f` (Pass H, kept in `ce84af8`)"; #ptrack/#rail half kept for both. Evidence: case-1.html:1022
  `<span id="ovr">Shift+U: show every key</span>`, :2091 `o.textContent='Every key shown'`; case-2.html has no `shiftKey`
  handler and keeps `<div id="ptrack">` (955) and `#rail` (1400); 5e2cc3f's case-1 diff adds the label and the handler;
  5e2cc3f, ce84af8, dbcbbe3 are ancestors of HEAD; d294b9a open item 12 reads "(note only, as Case 1)".
- P9-D-02 (DW-230, :402): FIXED. The LMBOX sentence is moved out of the list with the reason (DW-048 closed;
  MAINTAINING "Do not re-open it"); model id and the Session 4 items kept.
- P9-D-03 (DW-245 :417, D-251, DW-270 :442): FIXED in the records as asked (the page change is deferred to the
  integrator after Pass K merges, a real reason: Case 4 is Pass K's page and this pass was records-only). B31 at
  browser-read-results.md:67 reads "Quoted statutory phrase and the 500-resident AG trigger confirmed verbatim on
  ilga.gov ... Record H confirmed."; 8c67f6a (2026-12-09 01:55) is an ancestor of 2bbbc0f (2026-12-10 02:47); Case 4
  carries exactly one `<span class="conf m" data-src="src-il-pipa">`, the markup DW-245 names.
- P9-D-04: FIXED. Pass D's open items as numbered in b0f2f9a and d294b9a compared line by line: items 1 and 3 are the
  same in both (DW-239, DW-241 rightly unchanged); 8 to 12 and the C2-10 clause are d294b9a's; call 12 ("P5 says H is
  earned") is in both. DW-237, 238, 240, 242, 243, 245, 266, 268 now cite d294b9a (or b0f2f9a "extended in d294b9a").
- P9-D-06 (DW-235, DW-250): FIXED. DW-183 is closed 2026-10-27 "moved to checklist item 10" (deferred-work.md:612), as
  DW-250 now says.
- P9-D-11 register half: line 17 now reads "the fix passes I to L were still running and have no rows here" and
  "The next id is DW-288": true (DW-227, DW-271 to DW-276 are Pass H's; no I to L row exists).

### Check 1, residuals P9-D-01 to P9-D-11 (the rest) and the two extra items

- P9-D-05 (checklist item 16): FIXED. The item names `src-arena-board`, `src-gemini-models` and the FACTS records
  `leaderboard-snapshot-arena`, `leaderboard-snapshot-aa` and `aa-frontier-scatter-2026-12`; `git grep -n Argon` at
  e813a96 finds those, the generated registers and the notes the item mentions, nothing else.
- P9-D-07 (D-242): FIXED with a dated note, as asked.
- P9-D-08 (handback-draft.md Part 2 A, lines 610 to 621): FIXED as asked ("The break does not [wait]: answer 1 already
  requires ... The run sheets and teaching aids that still print or budget 15 move to 10 now, in the passes that hold
  them (J, K and L)"). The list the editor added after it, "At `4476b2e` they are ...", is incomplete: RD-01.
- P9-D-09 (checklist section F header): FIXED for timing (items 15, 16, 20, 27, 31 week-before; 17 to 19 on a key or
  capture; 21 to 26 and 28 to 30 one sitting before Session 1, each read against the items). The account clause the
  editor added beside it misses item 24: RD-03.
- P9-D-10 (checklist item 11): FIXED. It carries `node scripts/attest-verified.mjs --key <key> --date <date> --evidence
  "..."`, the script's own usage line.
- P9-D-11 (question 1.2): FIXED, "Pass C call 4 and open item 3".
- H-V08 (DW-275, deferred-work.md:447): FIXED. "Not on this list: "Project coordinator", which `src-claude-projects`
  quotes"; SOURCES.md:3062 holds "If you see Project coordinator, turn it off to create a classic project."
- S-07 (passes/pass-S-progress.md row 10, passes/pass-S-handback.md 120 to 141): FIXED, each in place with a dated note:
  "the proportion bar's widths are re-rounded to the shares (433, 49, 134)"; "the rollover IRA label and the Illinois
  note now fit inside their boxes"; "(line numbers and the declined counts: total 1,306 to 1,313 ...)", which matches
  `git diff 959e338 f4e8f03 -- docs/case-fact-inventory.md` ("1306 occurrence(s) declined" to "1313"); "now match the
  site" replaced by "are updated". No "seam" or "two account labels" is left in any record but the correction notes.

### Check 2, DECISIONS D-286 to D-319 (b5b631a)

34 rows, one per call; every "applied in" commit was opened and the change found in its diff (8b03e1f read-date
sentence, `any:1`, "(your pick)", Show the key; 063bf36 `scrollx` and "record of how you built"; 17e3a55 "To explore";
d976517 risk profile; 5e2cc3f and ce84af8 `cf-gate`, the title, "About 36 minutes", Fable 5.2, "worked out again",
"standing instruction"; dbcbbe3 and 6d442f8 "owner"; 51e5c6d `.claude` skip, `data-fact-date`; f4e8f03 legend, hint,
labels; 43be846 `aria-expanded`, "worked before the lesson", `.tag`; cd89a8e `test-outline`, Shift+U, top right;
4476b2e adds the seven `verify-style.mjs` lines). D-293's key (1)a (2)d (3)c (4)b matches `BR1` at session-1:3198 to
3222, each wrong option naming its setup section. Reversibility "low" on D-289 and D-291 fits the header (content
removed). Verifier notes cite the right findings (D-290 H-V01/H-V02, D-301 H-V05, D-305 and D-307 S-06, D-309 S-07,
D-313 S-11, D-315 S-02, D-317 S-04, D-318 S-12). Two rows are not true to what they record:
- D-291 (DECISIONS.md:298) says "the frequency claims cut ("the commonest way this fails" and four like it)". Four were
  cut; the fifth was softened, session-0.1:1641 "That is a common direction", as P7-17 allowed ("soften ... or cut").
  The editor knew (pass-RD-progress.md:39) and wrote the new append-only row with the error: RD-02.
- D-287 (DECISIONS.md:294) says the three reveal tables "stack under 600 px". The commit it cites, 2179482, adds
  `@media (max-width:640px)` (session-0.1:1082) with `table.gap`/`table.tgrid` set to `display:block`; no 600 px rule
  exists. Copied from Pass H call 2 (pass-handbacks.md:284) and P9-verify-H:38 without a look at the commit: RD-04.

### Check 2, register rows DW-272 to DW-287 (54bc206)

Every quoted line and location was opened at e813a96: DW-272 (A10 title session-1:2506; the `DGM[3]` line), DW-273
(NPI gloss session-1:1644 with chip H `src-regsp`; SOURCES.md:316; session-4:3883), DW-274 (both SOURCES quotes;
session-0.1:2011), DW-275 (0.1 lines 1871, 2076, 2078, 1799; `src-claude-projects-what`; C01 unread; notes line 46),
DW-276 (session-1:6, 1610, 2697; index.html:1345; README:99), DW-277 (README 78 and 98; MAINTAINING:111 `--minutes 57`;
hub 1326 and 1334), DW-278 (test-outline blocks at 71, 90, 119, 141, 163 have no `try`), DW-279 (CASE.md:329 in E.3,
:860 in Part M), DW-280 (PEDAGOGY:53; README 64 to 69; MAINTAINING:40), DW-281 (CASE.md:627, 664 to 666), DW-283,
DW-284 (README 81), DW-287 (MAINTAINING:250 to 251; inject-case.mjs:376 (the escape for U+2014); the dash in all twelve pages;
test-case-viewer.mjs:237 `/Cole Household/`). The rows named for Pass H's skipped items exist (DW-218, 224, 231, 232,
233, 267, 271). CONFIRMED. One open item the editor found is in no row: RD-07.

### Check 2, checklist items 25 to 31 and section F header (529072a, 0dd2fb3)

Items 25 to 31 read against what they name: 25 (notes list at instructor-notes/session-0.1.md:46 to 53 holds C01, C02,
C04; A07 at browser-read-results.md:16 quotes the usage-credit clauses), 26 (both quotes), 27 (verify-facts.mjs:102
reads `cases/case-${n}.html`; none of the four `claude-api-price-*` records lists `case-1` in `applies_to`;
case-1:1780, 1782, 1787 "$8 / $40" and "about $0.10", 1790 4,700 and 1,600), 29 (CASE.md:675), 30 (the hub has exactly
12 file links, `changelog/index.html` links back to `../index.html`), 31. CONFIRMED. Header line 91: RD-03.

### Check 2, hand-back draft (8418729, 529072a)

Every quotation the new questions carry was found once in its record (Pass H open items 1, 7, 8, 9, 10; Pass S open
items and calls; P7-25; P7-07; P7-15; V-01, V-08; P1-hub:83; P6 F4; P9-verify-H:49 E-07; the case-1 1.4 quotes). The
6.2 top-bar labels hold at 4476b2e (0.1 "Start here · setup and click-along"; S1 "Session 1 · Cole household"; S2
"BUS ADM X433.4 · Session 2"; S3 to S5 `data-outline-bar`). Questions 6.4 to 6.7 map to Pass S open items (DW-279 to
DW-282). "Already answered" entries hold (D-165 "Left as is ... Jared's answer"; DW-048 closed; DW-271; D-261). Part 2 A:
RD-01.

### Check 2, changelog draft (7bb4870)

Each new sentence of the Session 0.1, Session 1, Case 1, hub and "All sessions" paragraphs was checked against the
pages at e813a96 (no page differs from 4476b2e). True: 0.1 section s1 is "New chat" and its first card reads "with
**Search and reference chats** switched off" (1711); section 00's training sentence with chips H/M/H (1657); step "If
you see **Project coordinator**, turn it off" (1799) and the g2 note "If the project opened as one single conversation"
(1810); a `data-hit` reason on all seven instruction lines (1822 to 1857); the memory reveal "The two ordinary chats
were never deleted. An incognito chat is retained for 30 days by default; ... a deleted chat is removed from storage
within 30 days" (2108); "Session 2 asks for this number when you start your final project" (2144) and no "homework" on
the page; `#ovr` hidden at 720 px (0.1:826, S1:858) and 860 px (case-1:987). Session 1: `BR1` four items, first pick
locks, wrong picks end "Setup page, section 0N"; s9 "how many different dates come back, and how many are right?"
(2254) and the "I don't know" threshold (2272); s13 one lock, key "your bucket matches / you placed it under" (4449);
glossary "six terms this session adds" plus seven setup terms (1637 to 1655); footer "What changed · Course hub"
(2775); A9 tasks 5 and 6 `any:1` (4367, 4369); four `.scrollx` charts in A1, A3, A5, A6. Case 1: `cf-gate` notes at
1678, 1792, 1833; h2 "The Check You Would Rely On" (1987); the gloss at 1663; "the draft's figure is the more precise of
the two; the slip is that it worked out again a figure the file already states" (1816); footer "What changed" (2043).
Hub: 12 file links; setup card title equals the page `<title>`; intro sentences (1326); data rule (1399); `#caseBtn`
fixed top right, hidden on `aria-expanded="true"`, `display:none` in print (817, 818, 928). Map: legend change, both
labels, Illinois note and widths per f4e8f03; 10.5 to 14 px per Pass S and P9-verify-S:50; print hides `#caseBtn` on
all 12 pages; each retirement box names its beneficiary. Records line: D-157 is the first overhaul decision; DW-219 to
DW-223 belong to other work, so "DW-218 and DW-224 to DW-287" is right. Not true as written: the hub card sentence
(RD-05) and the 401(k) box sentence (RD-06).

### Check 2, pointers, pass-RD-progress, dashes, links

- progress.md and pass-handbacks.md "Pass S: the hub and shared files": D-303 to D-319 are Pass S rows, DW-277 to
  DW-287 Pass S rows, items 28 to 31 Pass S items, questions 6.4 to 6.7 Pass S questions. CONFIRMED.
- pass-RD-progress.md: its commit table matches `git log` and each diff; "Item 27 names all four price records ...
  since none of them names `case-1`" true; "Pass S open item 7 (done in 4476b2e)" true (4476b2e changes
  docs/next-term/checks.mjs by one line and adds seven lines to scripts/verify-style.mjs). "No paragraph states what a
  verifier refuted" is refuted by RD-05.
- Dashes: the 546 added lines carry no U+2014, no `&mdash;` or `&#8212;` entity, no JavaScript escape for U+2014, no U+2013, no spaced or double hyphen
  used as a dash.
- Links: no Markdown link was added; all 72 backticked file paths in added lines resolve to tracked files; all 32 cited
  commit ids are commits and ancestors of e813a96.
- Grading, due-date, submission, LMS: none in any added line of the student-facing draft ("Homework 1" appears only as
  "the page no longer sets Homework 1"; CHANGELOG.md:685 already names it). No record is a served page.

### Check 3, served pages

Not applicable: no served page, script or generated file is in `git diff 4476b2e..e813a96`, so no learner check was
run for this pass. The pages the draft describes were read in source at e813a96 (above).

## Residuals

| ID | Sev | File | Where | What | Evidence | Fix |
|---|---|---|---|---|---|---|
| RD-01 | 3 | docs/changes/2026-12-07-semester-overhaul/handback-draft.md | Part 2 A, lines 616 to 621 | The list of notes that "still print or budget 15" at 4476b2e leaves out the Session 4 rule key. | `git show 4476b2e:instructor-notes/session-4-rule-key.md` line 17: "7. **0:34 Break.** BREAK, 15 minutes, as the page's minutes table has it."; session-4/index.html:5219 at 4476b2e prints "Ten minutes, posted as a clock time \| 10". Pass K has since changed the line to 10 (2c981c4, in cd09ab6), so only the record is short. | Add "`session-4-rule-key.md` (line 17; Pass K moved it to 10 in 2c981c4)" to the list. |
| RD-02 | 3 | docs/next-term/DECISIONS.md | D-291, line 298 | New row says the frequency claims were "cut ("the commonest way this fails" and four like it)"; one of the five was softened, not cut. | session-0.1:1641 "That is a common direction"; P7-session-0.1.md:33 P7-17 lists "That is the common direction"; `git log -S'the common direction'` shows 2179482; the editor's own pass-RD-progress.md:39 says "four were, and one was softened". | Dated note on D-291: "Four were cut; the fifth, "That is the common direction", was softened to "That is a common direction" (session-0.1 line 1641), as P7-17 allowed." |
| RD-03 | 3 | instructor-notes/term-start-checklist.md | section F header, line 91 | "items 22, 25 and 26 need a signed-in Claude account" leaves out item 24, which runs on an account. | Item 24 (line 165): "On a clean account, work section 06 (Skills, the click-along that builds and uploads a skill)". | "items 22 and 24 to 26 need a signed-in Claude account". |
| RD-04 | 3 | docs/next-term/DECISIONS.md | D-287, line 294 | New row says the three reveal tables "stack under 600 px"; the commit it cites stacks them at 640 px. | 2179482 adds `@media (max-width:640px)` with `table.gap ... table.tgrid ... {display:block}` (session-0.1:1082 to 1094); no 600 px rule in the file; the figure comes from Pass H call 2 (pass-handbacks.md:284) and P9-verify-H:38. | Dated note on D-287: "They stack at 640 px and below (session-0.1 line 1082, from 2179482), not 600." |
| RD-05 | 3 | docs/changes/2026-12-07-semester-overhaul/changelog-draft.md | Hub paragraph, line 65; preamble lines 24 to 29 | "Each session card now says what that session's core asks you to do" is the claim P9-verify-S qualified ("cards true to the 959e338 cores except one verb (S-09)"), and the preamble's list of refuted claims it avoids omits S-09. | index.html:1355 at e813a96 (and at 482ac2c, 4e09b15): "... and run four checks on a citation."; P9-verify-S:184 S-09 "the core has the learner classify four citations and then read the checks; running them is appendix B9". | Add S-09 to the preamble's list and either write "Each session card now says what that session's core asks you to do (Session 2's after DW-285)" or hold the sentence until RX's card rewrite lands. |
| RD-06 | 3 | docs/changes/2026-12-07-semester-overhaul/changelog-draft.md | "All sessions" paragraph, lines 57 to 58 | "The 401(k) box no longer calls the whole account pre-tax": the label no longer does, but the box is still drawn amber under the legend "amber = pre-tax", while $60,000 of the account is Roth. | CASE.md Part L: `<rect class="cf-pre" x="490" y="130" ...>` behind "401(k) · $1,150,000"; legend "Boxes: amber = pre-tax, green = Roth, ..."; CASE.md:164 "Pre-tax $1,090,000; Roth $60,000"; Pass S's own row: the labels "drop the tax word the box colour and the detail table already carry". | "The 401(k) label no longer says pre-tax" (or drop the clause); if the colour matters, raise it as a map question, not a changelog line. |
| RD-07 | 3 | docs/deferred-work.md (missing row) | pass-RD-progress.md:40, "Left for the integrator" | An open item the editor found on a served page is in no register row, hand-back question or DECISIONS note: Session 0.1's opening list promises a Show button on every question, and D-286 records two tasks without one. | session-0.1:1572 "Every question also has a **Show the key without answering** button, so nothing here can hold you up." (still at 0237969, c6520c7, 5671d65, 482ac2c and 4e09b15:1582); D-286 "section 00 Task 1 (the plan menu) and section 09 (the baseline) have no key and so no show control". CLAUDE.md: "every open item as a register row". | Register a row at the next free id when it is written (DW-290 or later: RR1 is writing from DW-290) for the Session 0.1 owner: "Every question with a key also has ..." or name the two tasks. |

No residual at severity 1 or 2.

## Editor claims refuted

1. P9-D-08 as complete: the added list of notes at 4476b2e misses `session-4-rule-key.md` (RD-01).
2. "No paragraph states what a verifier refuted" (7bb4870, pass-RD-progress): the hub paragraph states the S-09 claim
   (RD-05).
3. "Each sentence was checked against the pages at 4476b2e": the 401(k) box sentence does not match the sheet (RD-06).
4. D-291 as a true record of Pass H call 6: "cut ... and four like it" (RD-02), a fault the editor itself noted.
5. D-287 as true to the commit it cites: 600 px against 640 px (RD-04).
6. Checklist header: "items 22, 25 and 26 need a signed-in Claude account" (RD-03).
7. `left: []`: one open item the editor found is left only in prose, not as a row (RD-07).

## Cross-pass notes

- RR1 (records after RD, now writing D-320 on): RD-02 and RD-04 dated notes; RD-01, RD-03, RD-05, RD-06 one-line record
  edits; RD-07 as a row. Ids at the current overhaul head 4e09b15: next D-320, DW-290, item 32 (DW-288 and DW-289 were
  taken by Passes I and J after RD; no reuse).
- RX: S-09, the hub's Session 2 card verb (DW-285), still "run four checks on a citation" at 4e09b15; RD-05 clears once
  it lands.
- RK, or the integrator after Pass K: DW-245's `src-il-pipa` back to H from browser read B31, with Case 4's chip.
- Session 0.1 owner (RH, RW1 or RW2): the opening-list sentence at session-0.1:1572 (RD-07).
- Pass K already fixed the rule key's break line (2c981c4, in cd09ab6); its `.htm` and `.pdf` exports still need
  re-export, as the file's own header says.
- Worktrees: `.claude/worktrees/wf_cbd802b6-29c-1` and `wf_890c33f5-9e3-1` still hold `overhaul/pass-RD` with 10 and 7
  changed entries against its tip e813a96 (`git --no-optional-locks status --porcelain`); a commit from either would undo
  RD's later work. RD is merged into the overhaul branch (e813a96 is an ancestor of 4e09b15), so the branch can be
  retired once those worktrees are removed.

## Not checked

- Learner run at 1280 x 800 and 390 x 844: no served page in this pass's diff.
- Live web reads behind any record (vendor pages, ilga.gov, claude.com/pricing): records were checked against the
  repository's quotes and browser-read results only.
- Passes I to L, RH, RS hand-backs: outside this pass, which wrote no rows for them.
- Whether the instructor will accept the hand-back's options: a judgment for the instructor.

## Verdict

Pass RD holds. The gate is green on e813a96 with no non-zero exit; all eleven P9-D residuals, H-V08 and S-07 are fixed
in the records as their fixes asked; ids D-286 to D-319, DW-272 to DW-287 and items 25 to 31 are sequential with no
reuse on any branch; no new em dash, broken path or commit id, and no grading or LMS language. Seven severity-3
residuals remain, all in record wording (RD-01 to RD-07), none blocking class and none misleading a learner.
