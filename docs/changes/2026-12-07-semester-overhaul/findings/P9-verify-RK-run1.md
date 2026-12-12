<!-- Coordinator note, 2026-12-12 15:40 UTC: this is the first Pass RK verifier's complete file (finished 10:50 UTC), restored verbatim from that verifier's own final write. A resumed workflow re-ran the RK verifier at 15:31 UTC; the second run writes P9-verify-RK.md from scratch, which overwrote this text there. Both runs verify the same head, c12b3fe. -->

# P9 verify RK: independent verification of Pass RK (Session 4 and Case 4)

Verifier: independent, read-only. Worktree: detached at c12b3fe (pass head), base 0fdd345.
Started 2026-12-12 10:23 UTC, finished 2026-12-12 10:50 UTC. Status: COMPLETE.
An earlier verifier run left only a header here (06:05 UTC); this run started over.

## Summary

The pass holds. The gate on c12b3fe is green: every check in the gate exits 0. I also ran
`build-bibliography.mjs --check` and `test-build-changelog.py` on their own, and both exit 0. The tree is
clean after the gate.

Each item the pass lists as fixed is fixed, either as asked or equally well, at 1280 x 800 and at
390 x 844. Each item it leaves has a real reason:

- instructor questions 1, 4, 5 and 7;
- `docs/next-term/checks.mjs` line 33, which pins `#sCase` on every case page.

No regression at severity 1 or 2. Five residuals at severity 3, RK-V01 to RK-V05:

- RK-V01 to RK-V04 are in sentences or wiring the pass wrote.
- RK-V05 is older than the pass, but sits in a task the pass changed.

Residuals: 0 at severity 1, 0 at severity 2, 5 at severity 3.

| ID | Sev | Page | Where | What | Evidence | Fix |
|---|---|---|---|---|---|---|
| RK-V01 | 3 | case-4 | section 6, lines 1903 and 1917 (WC-01, Case 4 half) | The new hand-off says "The lesson opens with four recall questions on Session 3, then asks these same three questions". It adds: "its four recall questions are above them, at the top of the page." Session 4's `#s0` holds one more core item between the bridge and §01: "Session 4's one thing", the four-stop frame ("Do this now: 2 minutes"). The closing check reuses that frame, and WC-01 names it as the second thing the button skips. The sentence describes an order the page does not have, and the pointer names only half of what was skipped. | `session-4/index.html` 3922 (`#bridge4`), 3966 to 3988 (`.s0-frame`, `#s0Zoom`), 4002 (`#sCase`). Case 4 harness, both widths: the two lines read as quoted. The button is `../session-4/index.html#sCase`. | Line 1903: "The lesson opens with four recall questions on Session 3 and a two-minute picture of the four stops, then asks these same three questions and teaches ...". Line 1917: "... its four recall questions and the four-stop picture are above them, at the top of the page." |
| RK-V02 | 3 | session-4 (and SOURCES.md) | `#src-hallowell` (5390, generated from `SOURCES.md` 828), Sources tab; the new §00 line (3964) | WC-10 took the giveaway out of §04's source line. The same giveaway is still one tab away, and the pass's new §00 line sends the learner to that tab before §04: "every source (Sources tab)". The tab reads "Not a real source. Hallowell v. Commissioner, T.C. Memo. 2023-217 was invented for the §04 exercise, where it is the case cited in record 6 and the answer key names it as invented." The record's `scope` still says the citation is "labelled in the answer key and the section's source line". The source line no longer names it; it now says only "every case they cite, are constructed for this lesson". PEDAGOGY 1.5 requires the label in the footer, so the label stays. Only its wording is in question. | Static read, both widths: `#src-hallowell` visible in the Sources tab. `SOURCES.md` 828 to 846 (`scope`, `used_for.session-4`). §04 source line text after WC-10. | In `SOURCES.md` `src-hallowell`: set `used_for.session-4` to "the §04 exercise; its answer key names it as invented". Drop "it is the case cited in record 6". Set `scope` to "labelled in the answer key and in the footer". Regenerate the SOURCES fence (`inject-sources`) and `BIBLIOGRAPHY.md`, then run `verify-sources --check`. Or record in DECISIONS that the footer label outranks the catch. |
| RK-V03 | 3 | session-4 | `sCase` after-lock line, 6411 (WC-05) | After the lock, the line reads "The finished file is below: compare its vendor paragraph (Document 4C) and its timeline (Document 4D) with these three answers." It names two documents for three answers. Answer 1, pseudonymized not anonymized, is checked against Document 4A and its key, 4B, and those are dropped. The base line named three things ("its finished file, its vendor paragraph and its timeline"). | s4-dyn `sCase_lines`, both widths: the line as quoted. The answer 1 key text: "So the finished file is pseudonymized, not anonymized". | "The finished file is below: compare Document 4A and its key (4B) with answer 1, the vendor paragraph (4C) with answer 2 and the timeline (4D) with answer 3." |
| RK-V04 | 3 | session-4 | `STOPS` Keep, 6069: link `['s9','§07 Firm policy, clause 5','g10']`; `tickG10()` (P9-K-02) | Two of the pass's fixes interact. WC-02 ties the Keep link "§07 Firm policy, clause 5" to `g10`. P9-K-02 makes `g10` wait for the closing check's four lines as well as the flags. A learner who flags the draft, judges clause 5 and locks the flags sees no tick on the link that names clause 5. Keep is the only stop whose pill waits on the closing check; the other three tick from their own tasks. | `p9-RK/js/s4-keep.js`, both widths. After §04 and "Lock my flags": "Answered in: ✓ §04 The record · §07 Firm policy, clause 5", with g8 true and g10 false. After "Lock and compare": "✓ §04 The record · ✓ §07 Firm policy, clause 5". Pills: "✓✓✓-" after the flags, "✓✓✓✓" only after the lines. | Either label the link for what ticks it ("§07 Firm policy, clause 5, and the closing check"), or tick the link from the flags lock alone. For the second option: set a page gate in `polStamp`'s own lock (for example `g10f`, no cue) and put it in Keep's `core` and link in place of `g10`. Keep `g10` for the cue. Update the term-start checklist line that lists the links. |
| RK-V05 | 3 | session-4 | §02 crowd fold, `#redCopy` decline, 6797 (older than the pass; the pass rewrote the handler round it) | The decline joins whole phrases that end in a period, so it prints ".;" mid-list and ".." at the end: "Not yet. Still in the prompt: Meg Cole; ...; Her husband was told in confidence that his division may be sold in 2027.; daughter Emma; Emma has about $14,000 of card debt and doesn’t want her brother told..". | s4-dyn2 `crowd_early`, both widths: the message as quoted. Phrase data at 5943 and 5947. | `lf2.push((s.f||s.t).replace(/\.$/,''))` before the join. |

## Work list, item by item

Every item was checked at c12b3fe and, where it has a control, at both widths. Harness:
`/tmp/claude-0/s/941159040808/scratchpad/p9-RK/js/` (lib.js, s4-static.js, s4-dyn.js, s4-dyn2.js, s4-u.js,
s4-keep.js, c4-dyn.js). Output: `../out/`.

| Item | Editor says | Verified | Evidence |
|---|---|---|---|
| WC-01 | Case 4 half done; links stay `#sCase` | Holds, with RK-V01 | `checks.mjs` 33 pins ``../session-${n}/index.html#sCase``; walkthrough question 1 is the instructor's |
| WC-02 | Fixed | Holds, with RK-V04 | Readouts as listed below; pills tick In after `gcase`+`g2`, Where after `ga5`, Check after `g6`, Keep after `g10` |
| WC-03 | Left: question 5 | Real reason | The walkthrough's own question 5 asks whether the note may be carried |
| WC-04 | Fixed | Holds | All 40 dates: sentence count = `.btw` cells (0:31/31 ... 30:1/1, 31:0/0, 32:0/0, 33:0/0, 34:1/1 ... 39:6/6) |
| WC-05 | After-lock line fixed; banner waits on question 4 | Holds, with RK-V03 | The loop is gone; the copy sits under the answers in `#c4Reveal` |
| WC-06 | Fixed | Holds, with RK-V02 | Line 3964; Terms tab shows the 12 core terms at default depth |
| WC-07 | Fixed | Holds | Legend links `#built` on Case 4 and `../cases/case-4.html#built` in the Session 4 copy; both targets exist |
| WC-08 | Fixed | Holds | No "Part(s) [A-M]" citation left in served text of either page |
| WC-09 | Fixed | Holds | The paragraph sits inside `#caseReveal`: hidden at load, shown after the lock and after the show, both widths |
| WC-10 | Fixed | Holds at §04 | See RK-V02 for the Sources tab |
| WC-11 | Fixed | Holds | Clause 4 quotes "as soon as practicable, but not later than 30 days, after becoming aware ..." (same words as Case 4's R30). "the firm's notice to clients" matches the page's own wording ("notify clients", "to tell clients") |
| WC-12 | Fixed | Holds | Card text is the walkthrough's wording |
| P9-K-01 | Left: question 7 | Real reason | `s9`'s stated task minutes (2 + 1) already fill its 3-minute chip; core chips 7+10+6+8+5+6+15+3 = 60, as printed |
| P9-K-02 | Fixed | Holds, with RK-V04 | `g10` after flags then lines, and after lines then flags; a show on either step leaves it unearned |
| P9-K-03 | Fixed | Holds | D1 show, then Start again: "The key was shown first, so this run is practice and earns nothing."; stamp eight: row 0/1, `ga6` false |
| P9-K-04 | Fixed | Holds | Show disabled after D1 eight stamps, D5 lock, D6 second call and the first `sD` vote |
| P9-K-05 | Fixed | Holds | s5: "Still missing: switch 3 (send email as you) and a prediction." D3: "locks 1 to 6", "locks 2 to 6", "locks 2, 3, 5 and 6", "locks 2, 5 and 6", "locks 5 and 6", "lock 6", "lock 1", "locks 2, 4 and 6" |
| P9-K-06 | Fixed | Holds | Aid step 8 and "Never drop", run sheet line 23 and rule key line 35 all put the two folds first |
| P9-K-07 | Fixed | Holds | "Commit before the finished file opens · guessing wrong is the design" |
| P9-K-08 | Fixed | Holds | `#redMiss` "Show the key without answering" opens the key and is spent; copy after it: "Copied.", `g3` false; reset keeps it spent; after Shift+U the copy ticks nothing |
| DW-245 / P9-D-03 | Fixed | Holds | See the record notes below |

## Learner run (both widths)

- **Load audits.** Every Session 4 and Case 4 run had 0 console errors, 0 page errors, empty
  localStorage and sessionStorage, no cookie, 0 IndexedDB databases, no request beyond Google Fonts and
  no horizontal overflow. About 60 Session 4 runs and 52 Case 4 runs.
- **Show paths earn nothing.**
  - Every show pressed in turn leaves the pills at "----", no cue and "Activities done this sitting:
    0 of 8".
  - Shift+U with the appendix shown, then 106 control presses, 5 fields typed and every lock pressed
    again: no gate, pills "----", "0 of 18".
  - Case 4 after Shift+U: 0 enabled task controls, no gate.
- **Session 4 §07.**
  - Locking the four lines before the flags leaves `g10` false; it turns true after the flags.
  - With `polShow` first, the lines leave `g10` false; with `closeShow`, the textarea is read-only and the
    go button disabled.
  - Three words get "Write a line for each stop first, or use the other button to see the key without
    answering."
- **Session 4 §01.** The lock and show readouts are as RK-V03 quotes. After the show: `gcase` false,
  row 0/1.
- **Case 4 section 2.**
  - A partial lock lists everything missing, in question order.
  - The lock ticks `gcommit`. The show does not, and reads "Key shown without an answer. The reveal is open
    below."
  - Day 31 reads "One day early. You counted from the vendor's Day 0 ...", with no strip sentence and no
    shaded cell.
- **Tap targets at 390.**
  - Session 4, appendix at full depth with every fold open: 343 controls, 0 under 40 px. Every changed
    control is 40 px tall (`#redMiss`, `#redCopy`, `#redReset`, `#anonShow`, `#anonReset`, `#mmSkip`,
    `#staleShow`, `#voteShow`, `#polShow`, `#closeShow`, `#closeGo`).
  - Case 4: 160 controls, 0 under 40 px.
  - Case facts button: 84x40 at 390.

## Records

- **src-il-pipa** (SOURCES.md 1915 to 1931): `last_retrieved` 2026-12-08 and `confidence` H.
  `last_verified` is left blank, as it should be.
  - The scope adds 815 ILCS 530/10(e)(2).
  - The audit entry quotes (a) and (e)(2) exactly as browser read B31 does (browser-read-results.md 67:
    "Record H confirmed"), and notes B31's (e)(1) point.
  - The note's opening "NOT RETRIEVED ..." follows the file's convention for appended history: 27
    records open that way and carry a retrieval date.
  - "Audit 2026-12-12: (" matches the majority form: "Audit 2026-12-10: (" appears 11 times, "Audit
    2026-12-10 (" once.
- **The Case 4 Illinois sentence** (1874, chip H) quotes (a)'s phrase word for word. It restates (e)(2)
  faithfully: "when a single breach requires notice to more than 500 Illinois residents". The quotation
  stops before (a)'s "consistent with any measures necessary ..." without changing its sense (instructor
  question 8 covers it). BIBLIOGRAPHY.md, the queue and the generated fences are current
  (`build-bibliography --check`, `build-sources --check`, `verify-sources --check`).
- **Commits.** The progress rows and the hand-back cite edf8f81, bfdf9c3, 708ed4b, 9e5941b, 6c5221d,
  d5fc2df, 13c0c4e and c12b3fe, and each carries what it is said to carry. The Case 4 section 2 chip went
  10 to 9 in bfdf9c3 and back to 10 in 13c0c4e, as recorded. The header total is 39 = 3+10+10+12+2+2.
- **IDs and the verifier file.** No DECISIONS or register id was written. The hand-back proposes rows as
  `D-?` and leaves register ids blank for the records pass, so there is no reuse. The main checkout's
  `P9-verify-K.md` is dated 2026-12-11 19:47:16, as the hand-back says.
- **Text checks.**
  - Em dashes: literal and entity counts are unchanged in every touched file. The only added line with
    one is the regenerated SOURCES fence comment.
  - Purge list: no added served line carries grading, due-date, submission, LMS or instructor-addressed
    wording.
  - Links and anchors: every changed link resolves (`#built`, `#hsDoc`, the copied Case 4 links, every
    STOPS target).

## Gate (`gate-any.sh` from the verify worktree)

- `gate-done`, exit 0, with no RC line. Logs are in `/tmp/claude-0/s/941159040808/scratchpad/gate-logs/verify-RK__/`.
- Summaries:
  - checks: 0 failures
  - test-outline: "outline and earned checks behave as checkpoint 3 asks"
  - verify-browser: 0 failures
  - verify-editorial: 16 rules clean, 2 advisory, both on pages outside this pass (session-1, session-5)
  - verify-stamps: 0 stale
  - inject-deliverable: 5 current
  - test_live_console: 137 passed
- Outside the gate list: `build-bibliography.mjs --check` exits 0, and `test-build-changelog.py` passes
  4 of 4. `verify-wolfram-quotes.py` was not run (it needs the instructor's article and covers Session 1).
- `git status` is clean after the gate. `build-case.mjs` runs without `--check` inside the gate and wrote
  nothing new.

## Not checked

- Decision 1 minutes were not re-measured word by word; I checked only that the chips add to the printed
  totals.
- The live console was not exercised.
- Print view, screen-reader announcements and browsers other than Chromium were not checked.
- ilga.gov was not re-read (no egress); I relied on B31.
- The teaching-aid and rule-key PDF and htm exports were not checked.
