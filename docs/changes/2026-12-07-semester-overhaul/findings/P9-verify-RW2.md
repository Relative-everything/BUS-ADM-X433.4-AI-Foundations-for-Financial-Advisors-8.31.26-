# P9 verify RW2: independent check of Pass RW2 (walkthrough fixes for Session 1)

Verifier: independent, read-only. Checkout: detached worktree at 69103ee
(`/tmp/claude-0/s/941159040808/scratchpad/wt/verify-RW2`, VT), removed at the end. Base 0237969.
Scratch: `/tmp/claude-0/s/941159040808/scratchpad/p9-RW2/`. Nothing in any checkout was changed except this file.

Work list: the Session 1 residuals in `findings/P9-walk-A.md` (WA-01, WA-04, WA-08 to WA-12, plus the
instructor-owned WA-06, WA-07, WA-18). Judged only what `git diff --stat 0237969..HEAD` lists
(10 files, 244 insertions, 57 deletions).

Severity: 1 blocks class; 2 wrong or misleading; 3 polish.

Status: COMPLETE.

## Verdict

Pass RW2 holds. Each of the seven Session 1 findings on its list (WA-01, WA-04, WA-08, WA-09, WA-10, WA-11,
WA-12) is fixed as the finding asked, or in an equally good way. Each part it left has a real reason:
- a generator that three pages share;
- an instructor ruling that the finding itself reserves;
- a missing record.

WA-06, WA-07 and WA-18 are the instructor's, and their questions are carried over correctly.

The gate is green on VT with no non-zero exit. My own learner harness (338 checks at 1280x800 and 390x844)
passes everything the pass touched. Its one failure was already there before the pass and comes from shared
viewer CSS: the Case facts tabs are 33 px tall on a phone.

No severity 1 or 2 residual. Six severity 3 residuals:
- two errors in the pass's own records, each of which refutes a claim;
- two wording points on sentences the instructor is already asked to read;
- one stale location in a footer line the pass edited;
- the tab height, which was already there, and whose record miscounts the pages and misplaces the rule.

## Residuals

### P9-RW2-01 · severity 3 · records · `passes/pass-RW2-progress.md` line 14
- What: the WA-12 row points to "hand-back question 6" for the earlier RMD ages. Hand-back question 6 is
  WA-18, the repeated commitment. The earlier ages are hand-back question 3.
- Evidence:
  - progress:14: "Not added: the walkthrough's "70½, 72 and 73 are the earlier versions", because no record
    quotes 70½ (hand-back question 6)."
  - Hand-back:85: "3. **The earlier RMD ages (WA-12, walkthrough question 6; DW-268).**"
  - Hand-back:88: "6. **The repeated commitment (WA-18, walkthrough question 5).**"

  The row used the walkthrough's question number in place of the hand-back's.
- Fix: "(hand-back question 3; walkthrough question 6)".

### P9-RW2-02 · severity 3 · records · `passes/pass-RW2-handback.md` line 3
- What: the hand-back says "Every one reproduced at 0237969 and every one is fixed; none was skipped." In
  fact, three parts of listed findings were handed back, not fixed, and the same file says so.
- Evidence:
  - Judgment call 5 (line 25): the readings card's "(watch before class; optional)" was left. This is WA-09's
    eighth bullet and open item 2. It is still at session-1:2683.
  - Judgment call 4 (line 24): "The bucket's name is kept for the instructor (question 1)". This is WA-04's
    rename.
  - Judgment call 7 (line 27): "Not added: the walkthrough's '70½, 72 and 73 are the earlier versions'". This
    is WA-12, question 3.

  Each reason is real. The summary line is not accurate.
- Fix: "Every one reproduced at 0237969. Each is fixed, with three parts handed back: the readings card's
  'watch before class' (open item 2), the bucket's name (question 1) and the earlier RMD ages (question 3)."

### P9-RW2-03 · severity 3 · Session 1 `#s9` · `session-1/index.html` 2295; `SOURCES.md` 2667
- What: the new reason line says "the 2024 final regulations set that age ... and 73 ...". The statute sets
  the applicable age: IRC 401(a)(9)(C)(v), as amended by SECURE 2.0 section 107. The final regulations confirm
  it.
  - CASE.md F.4 and Session 2 both say "confirm".
  - Session 2's citation triage drills this exact skill: match each authority to the proposition it supports.
  - The pass's records say the line matches Session 2 and F.4. It matches their age groups, not their verb.
- Evidence:
  - session-1:2295: "the 2024 final regulations set that age for anyone born on or after 1 January 1960 and 73
    for anyone born in 1951 through 1958, and leave 1959 to a proposed rule" (H, src-td10001).
  - CASE.md:394: "the 2024 final regulations (T.D. 10001) confirm 75 for births on or after 1 January 1960 and
    leave 1959 to a proposed rule".
  - session-2:1790: "the final regulations confirm 75 for people born on or after 1 January 1960".
  - session-2:3437 to 3438: "cited for the proposition that the final regulations confirm age 75 ... Real,
    final, and used correctly."
  - instructor-notes/session-1-polls.md:17 names "IRC 401(a)(9)(C)(v) as amended by SECURE 2.0 section 107;
    T.D. 10001".
  - The generated footer line, SOURCES.md:2667, repeats "set": "the applicable age the final regulations set
    ... the age of 73 they set".
  - The records: progress:14 says "as Session 2 states it"; hand-back judgment call 7 says "so the line matches
    Session 2 and CASE.md F.4".

  The P5-batch-3 record supports every age group in the line; only the verb is wrong. The line stays hidden
  until "Show the case file's figure", so no minute figure moves. Under PEDAGOGY 1.3 this is a legal
  characterization. Hand-back question 2 asks the instructor to read the line, but it does not raise the verb.
- Fix:
  - On the page: "the 2024 final regulations confirm that age for anyone born on or after 1 January 1960 and 73
    for anyone born in 1951 through 1958, and leave 1959 to a proposed rule" (same word count).
  - In SOURCES.md:2667: "the applicable age the final regulations confirm for births on or after 1 January
    1960, the age of 73 they confirm for births 1951 through 1958, and the 1959 paragraph they reserve for a
    proposed rule".
  - Then run inject-sources and the `--check` gate, and name the verb in hand-back question 2.

### P9-RW2-04 · severity 3 · Session 1 `#s13` and its footer · `session-1/index.html` 2491, 2769; `SOURCES.md` 339
- What: the M chip closes a sentence whose second half its record does not state. The chip cites src-secpri
  and FACTS `ai-policy-requirement`.
  - The record supports two things: compliance policies govern AI use, and examiners will review AI policies
    and procedures.
  - Neither the record nor the FY2027 priorities says that firm policy decides before vendor terms. That
    ordering is PEDAGOGY 1.13's course frame. Session 0.1 states it with no chip.
  - The generated footer says the source stands "behind" that second half.
- Evidence:
  - session-1:2491: "In practice your firm's compliance policies, which govern its use of AI, decide what may
    enter which tool, before any vendor's terms do M".
  - The value of FACTS `ai-policy-requirement`: "... Advisers Act Rule 206(4)-7 compliance policies, Regulation
    S-P and Rule 204-2 recordkeeping govern AI use, and the FY2027 examination priorities say examiners will
    review policies and procedures relating to monitoring AI and whether representations are fair and
    accurate". It says nothing about vendor terms.
  - The src-secpri scope in SOURCES.md (section VII, A.1 to A.3) names no vendor terms.
  - Footer session-1:2769 (from SOURCES.md:339): "Used for: that a firm's compliance policies govern its use of
    AI, behind section 04's line that your firm's policy decides what may enter which tool before any vendor's
    terms do."
  - session-0.1:1688 reads "Your firm's policy decides what may go into any tool, before the vendor's terms
    do." Neither it nor session-0.1:1866 carries a chip.
  - Hand-back question 2 raises the chip: "is 'before any vendor's terms do' the frame you want on a sentence
    chipped M to a record that supports only 'compliance policies ... govern AI use'?" It does not raise the
    footer wording, which a learner reads in the Sources tab.
- Fix:
  - Change SOURCES.md:339 to: "that examiners review a firm's policies and procedures on AI, behind section 04's
    line that a firm's compliance policies govern its use of AI". Then run inject-sources, build-bibliography
    and `--check`.
  - Unless the instructor answers question 2 otherwise, split the sentence so that the chip sits on what its
    record says: "In practice your firm's compliance policies govern its use of AI M, and they decide what may
    enter which tool, before any vendor's terms do." This is one word longer; `#s13` goes from 4.92 to 4.93 of
    its 5 minutes.

### P9-RW2-05 · severity 3 · Session 1 footer (Sources tab) · `SOURCES.md` 317; `session-1/index.html` 2767
- What: the pass extended the src-regsp line, but the line still says the NPI definition sits in "the glossary
  card in the opening section". At load the card is in Case facts, under the Terms tab (D-147), and the pass's
  own new `#s1` line says so. A learner who follows the footer looks in the opening section and finds only the
  pointer.
- Evidence:
  - SOURCES.md:317, printed at session-1:2767: "Used for: that nonpublic personal information is the client
    information Regulation S-P protects, named in the glossary with Session 4 as where the rule is taught (the
    glossary card in the opening section; section 04's sort uses the term); and that the rule requires ...
    (section 04, under the course rule)."
  - The first half was already there before the pass (H-V06). The pass added the second half and left the
    first unchanged.
  - session-1:1624 is the new pointer: "Case facts holds this session's terms (Terms tab)".
  - The walkthrough's WA-01 evidence already says: "H-V06 places the card in #s1, but at load it is not there."
- Fix: "(the Terms tab of Case facts, which the opening section points to; section 04's sort uses the term)".
  Then run inject-sources and `--check`.

### P9-RW2-06 · severity 3 · every page with the case block (already there before the pass) · `session-1/index.html` 815 to 817
- What: the Case facts tabs are 33 px tall at 390, under the 40 px floor. The pass's new `#s1` line now sends
  the learner to two of them (Terms, Sources). The editor's open item 1, register row 1 and checklist item 2
  carry the problem, but the record gets two facts wrong:
  - The count: the tabs are 33 px on 12 pages, not 11. The hub, index.html, carries the same block.
  - The source: the padding rule is not generated. It sits in the hand-written, page-local half of the viewer
    CSS, between STYLE:END and CASE:BEGIN. `scripts/verify-case.mjs` check 4 (DW-043) keeps that half the same
    on every page. inject-case.mjs writes only the later `.case-tab` rules into the CASE span.
- Evidence:
  - `p9-RW2/tabs2.js` at 390 on VT: every tab is 33 px tall on index.html, on Sessions 0.1 to 5, and on Cases
    1 to 5. Session 1 measured the same on the 0237969 copy.
  - session-1:815 to 817: `.case-tab{... padding:8px 12px ...}`. The rule is byte-identical on all 12 pages
    (its md5 is bf6538da on each).
  - `scripts/inject-case.mjs` lines 22 to 25: `LESSONS` lists 12 pages, index.html included. Lines 133 to 134
    write `.case-tab{font-weight:400}` and `.case-tab.on{font-weight:700}` into the span.
  - `scripts/verify-case.mjs` lines 13 to 20: "The viewer's layout rules (.case-tabs, .case-tab, ...) are
    hand-written in every lesson ... Edit inject-case.mjs instead, or make the same edit in every lesson."
- Fix:
  - Add `@media (max-width:480px){.case-tab{min-height:40px}}` to the CSS that inject-case.mjs writes, next to
    line 134. The span comes after the page-local rules in the cascade, so the new rule wins.
  - Run inject-case on all 12 pages, then verify-case, test-case-viewer, test-outline and verify-browser.
  - Correct open item 1 and register row 1 to say "12 pages" and "the page-local `.case-tab` rule; the fix is
    written by inject-case.mjs".

## Per-finding verdicts

- **WA-01: fixed as asked.**
  - The build panel (`#s2build`, session-1:1835) now defines next-token prediction, the probability
    distribution, sampling and the sampler, in words that agree with the glossary (lines 1639 to 1641).
  - The panel opens with the section 02 lock, its show control or Shift+U. All three come before section 03
    and the closing check, where those words are used.
  - session-1:1847 reads "the selection step (the sampler)".
  - session-1:1624 points to the Terms tab.
  - Not done, with a real reason: putting the card back in the flow (D-147). The pointer does the job of the
    finding's "Six new terms" line.
- **WA-04: fixed. The rename is left to the instructor, as the finding asks.**
  - The frame under the course rule carries both chips. The oversight clause uses the rule's own words, as
    P5-batch-4 records them (CONFIRMED).
  - Each landmine reason now ends "a client confidence, given to the firm to get advice". Each new fact matches
    CASE.md Part J:
    - David "has told Meg and the firm, and no one else".
    - Meg and David "are deciding whether to pay" Emma's debt.
    - For Ruth's loan, "the client has asked that it stay inside the engagement".
  - The reasons were written in the generator (scripts/build-cardsort.mjs 89 to 109), and build-cardsort
    `--check` reports them current.
  - The finding itself leaves the label to the instructor's ruling. Hand-back question 1 asks for that ruling
    and quotes the new clause.
  - Chip scope: see P9-RW2-04.
- **WA-08: fixed, and better than the finding's second option.**
  - The paragraph now appears only in `s2paths()` (session-1:3485 to 3487).
  - It opens "You just did ..." only after six words are placed, and "This is what the model does: it picks
    ..." after a show or Shift+U.
  - I checked this in the code and on every path in the browser.
- **WA-09: fixed for seven of the eight bullets.**
  - Each of the seven now carries "In a live room" with "On your own" beside it: the plan notes, the tally, the
    builder label, step 3, the section 03 bullet and the defence line.
  - The eighth, the readings card's "watch before class", was left. The reason is real: the wording comes from
    `scripts/build-readings.mjs:53`, which Sessions 0.1, 1 and 3 share, and the editor proposes a register row.
- **WA-10: fixed, in equivalent wording.** The line is visible at load, and the `.lgd` chips are styled
  (session-1:868 to 869). All four L chips on the page cite src-case, so "such as the Cole household" is true
  of the page.
- **WA-11: fixed as asked.** The card sort's key is unchanged. Four cards go in the first bucket (the three
  landmines and the combination) and four in the second, so the sentence matches the key.
- **WA-12: fixed, and leaving the earlier ages has a real reason.**
  - The reason line is in the hidden key.
  - The age comes from `COLE.megApplicableAge`: 75 for a 1968 birth, under T.D. 10001 paragraph (vi).
  - The earlier ages were left because no record quotes 70½. I searched every md, json, html and mjs file. The
    70½ in the poll file is an instructor note, not a record.
  - The verb is wrong: see P9-RW2-03.
- **WA-06, WA-07, WA-18: the instructor's.**
  - They are hand-back questions 4, 7 and 6, which matches open item 5.
  - Their evidence still holds at the head. "Fiduciary", "CFP Board" and "material fact" do not appear in
    Session 1, and every quote that Pass I's bridge relies on is still on the page.

## Regression checks (with evidence)

- Answer keys re-derived:
  - Section 04: four cards in each bucket, as above.
  - Section 02: S2TRUE is unchanged, and `built` is the same test as the old condition.
  - Section 03: the age comes from the case facts, and no figure is typed.
- Every changed sentence was checked against the record its chip names:
  - the `#s1` legend against the Sources-tab legend;
  - the build-panel definitions against the glossary;
  - the landmine facts against CASE.md Part J;
  - the oversight sentence against 248.30(a)(5)(i) in P5-batch-4;
  - the RMD age groups against P5-batch-3;
  - the Session 4 pointer against session-4:6282 ("this lesson treats an AI vendor under contract as one");
  - "four settings" against `#s14b`'s "Five steps, four settings and one dial".

  Every sentence matches except three: P9-RW2-03 (the verb), P9-RW2-04 (the chip scope) and P9-RW2-05 (the
  location).
- Word counts: commit b75e10c says its two sentences keep their word count. They do: 10 words before and after,
  and "four steps" became "four settings".
- Em dashes: none new (counts in the working log).
- Links and anchors:
  - The plan note's link `../session-0.1/index.html` resolves, and section 00 exists there.
  - The footer anchors src-secpri, src-regsp and src-td10001 exist.
  - verify-browser reports 0 failures.
- No grading, due-date, submission or LMS language in the added text.
- Nothing is addressed to the instructor. The "In a live room" lines address the learner, and the WA-08 note
  is a script comment that never renders.
- Records against commits:
  - Every commit in the hand-back table is on the branch and touches the items it names.
  - Line references in the progress and hand-back files match HEAD.
  - D-147, D-196, DW-267 and DW-268 exist with the meanings cited.
  - P9-walk-A at cee67f7 is byte-identical to the main checkout's copy (md5 c8589a1e) and is not in the
    branch's history, as stated.
  - The exceptions are P9-RW2-01, 02 and 06.
- Ids: none assigned. The six drafted DECISIONS entries read "D-?" and the four register rows have blank ids,
  so no id is reused or skipped.
- Merge claim (hand-back open item 4): holds.
  - I ran `git merge-tree <base> 69103ee <RW1>` in its old trivial-merge form, which writes nothing. I ran it
    against RW1 at 0c9fafa and again at RW1's current tip, d9d85e9.
  - Both runs conflict only in BIBLIOGRAPHY.md (3 hunks), DATA-PULL.md (1) and
    docs/source-verification-queue.md (5).
  - SOURCES.md, the inventory, the notes and session-1/index.html merge cleanly.
- Minutes: every per-section figure reproduces to the hundredth. The totals:

  | | base | head |
  |---|---|---|
  | words outside the readings card | 3605 | 3704 |
  | my total (words / 200 + 42 stated minutes) | 60.03 | 60.52 |
  | the editor's total | 60.06 | 60.55 |

  The gap is 6 to 7 words, which comes from how words are split. It changes no printed figure. The claim that
  "`#s1` measures exactly its chip" holds: 599/200 + 1 = 3.995. No chip was reprinted, and none needs to be.

## Cross-pass notes

- Case facts tabs: 33 px on all 12 pages (P9-RW2-06). For whichever pass may edit inject-case.mjs.
- Readings card: Sessions 0.1, 1 and 3 all say "watch before class". The wording comes from
  build-readings.mjs:53 (hand-back open item 2).
- Legend lines: Session 1's H, M and L line and RW1's Session 0.1 line say the same thing in different words
  (open item 3).
- RW1 merge: RW2 conflicts with RW1 in three generated files only, at both 0c9fafa and d9d85e9. Regenerate
  them after the merge (open item 4).
- Pass I bridge: every quote that Pass I's rebuilt Session 2 bridge relies on is still on this branch: "never
  revising", "several earlier versions", "removes the combination, not the name", and the pseudonymize
  sentence.
- T.D. 10001 verb across pages: CASE.md F.4 and Session 2 say "confirm"; Session 1 now says "set"
  (P9-RW2-03).
- Firm-policy frame: Session 0.1 states "firm policy before vendor terms" with no chip (lines 1688 and 1866).
  Session 1 chips it M (P9-RW2-04). Once the instructor answers question 2, give both pages the same treatment.

## Not checked

- Section 05's settings were not applied in a real Claude account.
- The opt-in live console was not connected.
- Drag and drop by finger, and screen readers.
- External links were not fetched. FACTS records and primary sources were not re-verified live.
- Section 03's right and wrong prediction paths, which the pass did not touch. I ran only the planning-version
  key and the task's show path.
- The editor's fast-gate result at 4a1b930. Only the head was gated.
- The merged RW1 and RW2 tree was not built or gated. Only its conflict list was checked.

## Working log

- Worktree recreated at 69103ee. A stale verify-RW2 worktree was removed first, as instructed.
- Full gate (`gate-any.sh`, with verify-browser) on VT at 69103ee: no check exited non-zero ("gate-done",
  exit 0). Logs: `/tmp/claude-0/s/941159040808/scratchpad/gate-logs/verify-RW2__/`.
  - test-outline: 95 PASS ("outline and earned checks behave as checkpoint 3 asks").
  - verify-browser and checks.mjs: "0 failure(s)" each.
  - test-editorial-regions: "9 passed, 0 failed".
  - build-cardsort: "OK current session-1/index.html".
  - verify-stamps: "0 stale (today 2026-12-12)".
  - `git status` in VT after the gate: clean (build-case rewrote identical files).
- Own learner harness (`p9-RW2/learn.js`, output `p9-RW2/learn-2.out`): Session 1 from file:// in VT at
  1280x800 and 390x844, with real clicks and key presses. 338 rows, 337 pass.
  - The one failure: the Case facts tabs are 33 px tall at 390 (Facts 71x33, Map 64x33, Terms 75x33, Sources
    87x33). They are the same on the 0237969 copy and on every page with the case block (`p9-RW2/tabs.js`,
    `p9-RW2/tabs2.js`).
  - Paths run:
    - load, the Case facts tabs, and both plan notes by keyboard (the link resolves);
    - `#sCase`: lock, show, empty;
    - `#s2`: right, wrong, show, empty, and a lock with 3 words then Shift+U;
    - `#s9`: the planning-version key and the task's show;
    - `#s13`: right, wrong, show, empty;
    - `#s14b`: lock and show; `#s14c`: vote and show;
    - Shift+U, pressed twice.
  - On every path: no console or page error, no request beyond Google Fonts, no storage or cookie write, no
    scripted commit click, and no page-level overflow. No show path earns anything.
  - At 390 with every key open, every task control in `#s1`, `#sCase`, `#s2`, `#s9`, `#s13`, `#s14b` and
    `#s14c` is at least 40 px tall.
- Decision 1 re-measure (`p9-RW2/measure.js`, `p9-RW2/measure.out`): the base copy against the head, Core only at
  load, at 200 words a minute plus the stated task minutes. Visible words:

  | section | base | head |
  |---|---|---|
  | `#s1` | 558 (3.79 min) | 599 (4.00 min) |
  | `#s2` | 457 | 419 |
  | `#s9` | 549 | 573 |
  | `#s13` | 327 | 384 |
  | `#s14b` | 841 | 856 |

  `#sCase`, `#s14c` and `#s15` are unchanged. The totals are under Regression checks.
- Em dashes: a Python count of the literal, entity and escape forms gives the same numbers at base and head in
  all eight changed files:

  | file | count |
  |---|---|
  | session-1 (literal / entity / escape) | 4 / 45 / 27 |
  | notes | 3 |
  | SOURCES | 21 |
  | build-cardsort | 1 |
  | BIBLIOGRAPHY | 177 |
  | DATA-PULL | 101 |
  | queue | 19 |
  | inventory | 8 |

  The only added line that holds one is the regenerated Sources fence comment. The two records files hold none.
- Purge words in the added served text (tags stripped): none.
- Live-room wording visible after Shift+U (`p9-RW2/room.js`): every room-only instruction the pass touched
  carries its label. Two untouched lines carry room wording ("about 12 minutes in a room ..." and the defence
  heading). Both were there before the pass.
- Read-only trial merges (`p9-RW2/mt.out`, `p9-RW2/mt2.out`): see Regression checks.
