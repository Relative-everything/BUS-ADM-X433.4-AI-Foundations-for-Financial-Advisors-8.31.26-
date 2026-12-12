# P9 verify RW1: independent check of Pass RW1 (walkthrough fixes for Session 0.1 and Case 1)

Verifier: independent, read-only. Checkout: detached worktree at d9d85e9
(`/tmp/claude-0/s/941159040808/scratchpad/wt/verify-RW1`, VT), removed at the end. Base 0237969.
Scratch: `/tmp/claude-0/s/941159040808/scratchpad/p9-RW1/`. Nothing in any checkout was changed except this file.

Work list: the Session 0.1 and Case 1 residuals in `findings/P9-walk-A.md` (WA-02, WA-03, WA-05, WA-10 (0.1 half),
WA-13, WA-14, WA-15, WA-16, WA-17; WA-18 instructor-owned), plus RD-07 and RH-V01/RH-V02 that the pass took on.
Judged: only `git diff 0237969..d9d85e9`.

Severity: 1 blocks class; 2 wrong or misleading; 3 polish.

Status: COMPLETE (see the end of this file).

## Working log

- 2026-12-12 05:2x UTC: verifier (re)started; the file above was written by an earlier start that stopped before any
  check. Worktree VT re-created at d9d85e9. Full gate (`gate-any.sh`, with verify-browser) started on VT.
- Read: CLAUDE.md, `findings/P9-walk-A.md` (work list), `findings/P9-verify-RH.md` (RH-V01, RH-V02),
  `findings/P9-verify-RD.md` (RD-07), `passes/pass-RW1-progress.md`, `passes/pass-RW1-handback.md`, and
  `git diff 0237969..d9d85e9` for every page (15 files, +359 / -139).
- Gate on VT (`gate-any.sh`, full, with verify-browser), 05:23 to 05:26 UTC: prints only `gate-done`, so every check
  exits 0. Tails: verify-browser "0 failure(s)"; checks.mjs "0 failure(s)"; test-outline "outline and earned checks
  behave as checkpoint 3 asks"; test-editorial-regions "9 passed, 0 failed"; verify-stamps "0 stale (today
  2026-12-12)"; inject-deliverable "5 current, 0 stale"; case-inventory "current"; build-changelog "matches";
  verify-editorial "0 hard failure(s), 2 advisory" (A15 on session-5, not this pass). `git status` on VT clean after
  the run (build-case rewrote identical bytes). Gate claim CONFIRMED.
- WA-02 mapping, row by row against the pack text (`cases/case-1.html` 1693 to 1749): D holds the pre-tax $1,720,000
  (70.3%) and the five shares; A the stop dates, E the RMD years and windows; A Ruth's $4,650 and $7,900, H "no
  long-term care coverage for either spouse"; A marriage, Naperville, Emma and Ryan, C wages $330,000, D net worth and
  mortgage; B the five goals; G the September 2024 IPS, H the 2011 wills, Dorothy's death (H's wills paragraph) and
  "No trust exists"; H the designations, memo, SPD and insurance; F scores, bands, limits, 34 points and both
  quotations. Every row CONFIRMED. No "Part X.n" left on Case 1 (grep). Section 1's and section 2's facts (incl. the
  eight CASEF facts, 2156 to 2174) are all in the pack: "the intake pack in section 4" is true.
- Readme: 1,759 whitespace words at head, 1,686 at 0237969 (my count of `#preReadme`): CONFIRMED. Session 2's
  quotes of the readme (TASK, HOW TO RUN step 1, session-2 2581 to 2584) still match; Session 2 2597 does set out
  the twelve headings, so "Session 2 sets out the package" is true. Session 1's CASE1 (4645) unaffected.
- Sources records: src-regsp scope holds "written policies and procedures reasonably designed to require oversight of
  service providers" (H); src-advisers-204-2 is M, kind authority, (a)(7) read 2026-12-08 in the govinfo 2025
  edition; src-secpri used the same way on Session 4 4671 (M, ai-policy-requirement). The four legal sentences match
  their records. CONFIRMED.
- Precedent the pass did not weigh: `session-4/index.html` 8098 already says "Personal: not for client files. No rule
  names the tool, but Regulation S-P safeguards, recordkeeping and your firm's policy make it untenable", chipped M to
  `reg-sp-compliance` and `ai-policy-requirement`, and `session-0.1` 1702 says "no real client information goes into
  a consumer chat, in this course or after it". See RW1-V01.
- Session 0.1 harness `p9-RW1/s01.js` (output `s01.out`), 1280x800 and 390x844, every run clean (no console error,
  page error, request beyond Google Fonts, storage write, scripted commit click or page overflow):
  legend line and Sources-tab legend word for word (colons added); `.lgd` H/M/L computed styles identical to `.conf`
  (L compared against the one `.conf.l`, in the Sources tab); 0 unresolved `data-src`; show buttons per task: only
  t-plan and t-baseline have none (RD-07 sentence true); t-project and t-incognito right/wrong earn 1/1, show 0/1 and
  a later click changes nothing; g7 "did not know" opens g7yes (both chips resolve), "It knew it" swaps to g7no, cue
  green, outline stays 0/1; 390 tap heights: options 117 to 164, show 40, g7 277x44 and 81x40; vocab walkthrough picks
  show "pj ci" and "ci mm", each reversed pair only its own, all-right none, show none 0/1, empty and 5-of-12 decline in
  words; Shift+U one-way, "0 of 14", no note opens.
  One over-general claim: "partial-then-show ... show no note" holds only for right picks. Three picks with one
  ci-for-mm error, then Show, prints "Key shown. 3 of 12 were chosen, and 2 of those match the key." and opens the
  "ci mm" note (0/1, cue not green). Nothing is earned, so not a defect.
- Minutes reproduced (`p9-RW1/measure.js`, innerText whitespace words at 1280x900): Session 0.1 s0 716 -> 773, s2
  289 -> 290, other sections unchanged; Case 1 369 -> 368, 384 -> 379, 1316, 1294 -> 1460, 63, 161 -> 172. Every word
  count in the hand-back's table matches mine exactly; minutes follow (Case 1 31.35 -> 32.21; 0.1 +0.29).
- Case 1 harness `p9-RW1/c1.js` and `c1b.js` (outputs `c1.out`, `c1b.out`), 1280x800 and 390x844, every run clean (no
  console error, page error, request beyond Google Fonts, storage write, scripted commit click or page overflow on
  Case 1). Before any lock: the two new lead-in paragraphs are visible and leak nothing about the flags; the readme
  (`.cf-gated`) is hidden; the pack is visible and closed; all 16 chips in `#built` resolve and show. "Open the intake
  pack" opens and focuses `#prePack`, in view after the smooth scroll (pre top 185 / 207 px). Flag runs (right [2];
  four wrong [0,3,4,10]; Ruth alone [3]; none; key plus one [2,5]; show; partial [3] then show): result lines and
  per-statement notes as recorded; the Ruth branch ends "The statement still passes: Task A asked for one short clause
  ... Flag an inference only when it states, as fact, something the pack does not hold."; matching rows read
  "Checked against the intake pack (D. Balance sheet): it matches."; header "Statement in the draft | Intake pack |
  Result | You" after a lock, no "You" column after show or partial-then-show; sections 4 and 5 ungate after lock and
  after show; lock and show both disabled after either. 390 cell label `"Intake pack: "`. Readme summary "1,759 words".
  Case 1 has no outline drawer; its two work-along gates (gcommit, gcheck) are not on the touched tasks, so "earns
  nothing" is vacuous for t-flag and t-next (no mark() on either path).
  t-next: empty "Nothing written yet. Write one line first, or use the other button ..."; "ab" "Too short to compare
  yet ..."; a written line gives "Yours, beside one from the Cole file ..." and the note "Then keep yours as written,
  in your own notes: this page saves nothing, and Session 1 does not ask for it. Session 1 shows why a draft that gets
  that number wrong can still read as sound."; tick swaps to "Then you already have the pattern ..." and back; after
  show the box is read-only and the lock disabled (Playwright fill and click time out on both). Heights at 390: lock
  40, show 40, tick row 49. Shift+U: flags shown without "You", t-next "Key shown without an answer", second press no
  change. Section 6 copy: "One line to keep · about 45 seconds"; "Nothing you enter here is carried over, so your
  answers to section 2 can change when Session 1 asks again." CONFIRMED.
- The log note's link (`#built`, new in this pass): after the smooth scroll the section heading sits at 56 px (scroll
  margin); the pack's summary is 1,693 px further down at 1280 (2.1 screens) and 2,766 px at 390 (3.3 screens), and
  the pack stays closed. See RW1-V03.
- Session 1's generated copy (`p9-RW1/s1c.js`, `s1d.js`, `s1e.js`, `s1f.js`): the note, `../cases/case-1.html#built`
  and the "Intake pack" header are there. At 390, after "Show the key without answering" on t-case and opening "What
  the advisor checked", the log table is 333 px wide in a 304 px column (325 at 0237969) and its right edge is 395 px:
  `document.documentElement.scrollWidth` 395 against 390, and `scrollTo({left:100})` moves the page 5 px (0 at
  0237969, same steps). Cause: column 2's widest word is now "questionnaire" (93 px) where it was "Recomputed" (84
  px). The hand-back's "no overflow at either width" was measured at load, where the log is hidden. See RW1-V02.
- Correction to the Session 0.1 bullet above: no record makes a general claim about partial picks then Show. The
  hand-back's t-vocab row reports a run with three right picks ("3 of those match the key", no note), which I
  reproduce. A partial set that includes a wrong swap pair opens that pair's note on Show and earns nothing: an
  observation, not a refutation.
- Hash landing (pre-existing, not this pass): a fresh load of `cases/case-1.html#built` settles at a position that
  depends on when the Google Fonts arrive, at 0237969 and at d9d85e9 alike (`c1e.js`: base 1280 [234, 56, 236] px,
  head 390 [56, 868, 868] px, three loads each); with the font requests blocked every load lands at 56 px. Smooth
  scroll plus a late font swap. Listed under cross-pass.
- Merged head (main checkout c1ec17e, which holds d9d85e9 and 69103ee; read with `git show`, nothing written there):
  Session 1's DELIVERABLE fence is byte-identical to d9d85e9's; its own source line, now 1793, still reads "Every fact
  above is in the Cole case file (Parts A, C, F, G and H)"; the 390 overflow of RW1-V02 is the same (`s1g.js`: 333 px,
  scrollX 5).
- Records. RH-V02 (a) to (d) applied in place with dated notes (word diff of `pass-RH-progress.md` and
  `pass-RH-handback.md`); RH-V01's records follow the page. The hand-back's commit table matches `git log
  0237969..d9d85e9` (nine commits, two WIPs reviewed). Line citations hold: session-1 1785, notes session-1 172,
  notes session-0.1 26, 28 and 36, case-5 1598 to 1607 and session-5 3358 to 3365 (the Part numbers are there), and
  the `grep -c` counts 6, 2 and 4. The inventory account holds: `orphans()` needs a CASE_CTX word within 300
  characters (`scripts/case-inventory.mjs` 444), and the longer cells push it out of the `$244,600` row's window.
  Changelog paragraph: every sentence matches the pages. Case 1 chips 3+8+11+10+2+2 = 36, the header's 36.
  Proposed rows carry no id and drafted entries read D-?, so nothing is reused; none duplicates a register row
  (grep of `docs/deferred-work.md`).
- Em dashes: none added. Literal plus entity counts at 0237969 and d9d85e9: session-0.1 1 and 1, case-1 1 and 1,
  session-1 49 and 49; the only added line with a dash is the regenerated Sources fence comment. Purge list: no
  grading, due-date, submission or LMS word and nothing addressed to the instructor in the added served text
  (the matches are "required distributions", "34 points apart" and "scores").
- Section 6 and Session 1: Session 1 opens with "Four questions from the setup page" (1626), asks the ranking and
  both markers again in section 01 (`#sCase`), and frames itself as "Why a model writes a fluent answer that can be
  wrong" (1611, objective 1623): Case 1 section 6's new lead is true. No Session 1 step takes the line, here or at
  69103ee, so "Session 1 does not ask for it" is true. Nothing downstream names the old project name (grep of all
  pages and notes), so WA-15's kept name breaks nothing.

## 1. Work list, residual by residual

| Residual | Verdict | Evidence |
|---|---|---|
| WA-02 | Fixed as asked (the pack option), the Session 1 half handed back with a real reason | Twelve log rows map to the pack's text; header "Intake pack", 390 label "Intake pack: "; matching-row feedback names the section; source lines 1521 and 1558 name "the intake pack in section 4", true of every fact in sections 1 and 2; Session 1's copy regenerated. Session 1's own line is outside the fence on Pass RW2's page and is a proposed row (still open at the merged head, cross-pass). New link: RW1-V03. |
| WA-03 | Partly fixed | Firm policy first, Reg S-P service-provider oversight (H) and the pseudonymize sentence are in the lead-in, firm policy and pseudonymize in the readme; "Check it before anything real is pasted" and "check what your plan does with conversations" are gone; TOOL, PLAN says "for this synthetic case". The consumer-plan half is left with a reason the course contradicts: RW1-V01. |
| WA-05 | Fixed (the finding's second option) | Panel "One line to keep"; lead says what Session 1 does (true, above); notes "Session 1 does not ask for it"; the line under the panel now covers section 2 only. |
| WA-10 (Session 0.1) | Fixed | Legend line in section 00 in the Sources tab's words; `.lgd` samples styled as chips outside the STYLE fence (16 to 814; rules 1098 to 1109). |
| WA-13 | Fixed | "In this course, ... Session 2 sets out the package" (true: session-2 2597); subscription against API rate told apart with H chips; readme first line and model line follow. |
| WA-14 | Fixed, with a premise left inexact | Verdict and rule appended; the clause before them understates the pack: RW1-V04. |
| WA-15 | Fixed, equally well | Step 3 names the project as the prediction does and leaves the instructions empty; step 4 asks before instructions; no rename needed since the name agrees with the saved instructions and nothing downstream names the project. |
| WA-16 | Fixed (the finding's second option) | g7yes note says what the test shows and sends the learner to the history (both chips resolve); wording: RW1-V05. |
| WA-17 | Fixed | `data-swap="ci mm"` note (2248), each direction opens only its own note. |
| WA-18 | Rightly left (instructor) | Copied as hand-back question 2. |
| RD-07 | Fixed | "Every question with a key also has ..." (1587): only t-plan and t-baseline lack a show control, and neither has a key. |
| RH-V01 | Fixed | "If you have 56 minutes, not 80: sections 00, 01, 02, 03, 05, 07, 08 and 11 ..." (1599); chips 9+7+6+8+6+4+7+5+4 = 56; notes 28 the same. |
| RH-V02 | Fixed | (a) to (d) in place, dated. |

## 2. Residuals

| id | sev | page | where | what | evidence | fix |
|---|---|---|---|---|---|---|
| RW1-V02 | 3 | `session-1/index.html` (generated from `cases/case-1.html`) | DELIVERABLE fence, "What the advisor checked" log inside `#caseReveal` (note at 1757 at d9d85e9), 390 x 844 | Regression from the regenerated copy. At 390, once t-case is locked or shown and the log is opened, the page scrolls sideways by 5 px. Column 2's longest word is now "questionnaire" (93 px; it was "Recomputed", 84 px), so the table grows from 325 to 333 px in a 304 px column and passes the viewport edge. The copy has no narrow layout: `inject-deliverable` skips at-rules, so Case 1's stacked rows at 390 never reach it. The hand-back's "no overflow at either width" was measured at load, where the log is hidden, and `verify-browser` checks overflow only at 1280. | `s1d.js`, `s1e.js`: head 390 table 333 px, right edge 395, `scrollWidth` 395 against `clientWidth` 390, `scrollTo({left:100})` gives `scrollX` 5; 0237969, same steps: 325, 387, 390, `scrollX` 0; 1280 unaffected. Merged head c1ec17e the same (`s1g.js`). `scripts/verify-browser.mjs` 35 `WIDTH = 1280`, 228. | In Case 1's own style block (outside the STYLE fence) add a top-level rule the copy carries, such as `.cf-log td,.cf-log th{overflow-wrap:anywhere}` (no `#deliverable` in the selector: the generator drops id selectors). Tested on the copy (`s1f.js`): table 266 px in its 304 px column, no page scroll. Regenerate with `scripts/inject-deliverable.mjs`, run `--check` and the gate, and add the opened log at 390 to the learner harness. |
| RW1-V01 | 3 | `cases/case-1.html`; `passes/pass-RW1-handback.md` | `#built` lead-in, second paragraph; `#preReadme` TOOL, PLAN ("Plan: Pro, $20 per month, for this synthetic case. For real client information, use only the tool and the plan your firm's written policy allows.") and DATA-HANDLING NOTE; hand-back judgment call 3, question 1, proposed row 3 | WA-03's other half is not carried, and the reason given for leaving it is not true of the course. The readme the learner is told to "copy as a model for your own" runs on a personal Pro plan, a consumer plan, and frames real use only as whatever the firm's policy allows; Session 0.1 tells the same learner that no real client information goes into a consumer chat, in this course or after it. Judgment call 3 leaves the personal-plan point because the finding's sentence "matches no recorded quotation" and the Session 1 notes hold it "as teaching"; question 1 offers only notes line 172. Three served pages already state the point, one of them with chips. | session-0.1 1702: "That is why no real client information goes into a consumer chat, in this course or after it. Your firm's policy decides what may go into any tool, before the vendor's terms do."; session-4 8098: "Personal: not for client files. No rule names the tool, but Regulation S-P safeguards, recordkeeping and your firm's policy make it untenable." with M `src-regsp-guide` (`reg-sp-compliance`) and M `src-secpri` (`ai-policy-requirement`); session-5 7769: "Signed by your firm, the chat vendor is a service provider; clicked through by one person, it is that person's alone."; hand-back 23 and 95. | In the lead-in, after "and on which plan.", add Session 0.1's rule: "In this course and after it, no real client information goes into a consumer chat, and a personal Pro plan is one; Session 4 sets out why." For a legal clause, take Session 4's sentence with its two M chips, not the walkthrough's wording. In TOOL, PLAN add "A personal plan like this one is not for real client information." Rewrite question 1 and proposed row 3 to cite session-0.1 1702, session-4 8098 and session-5 7769, so the instructor rules on wording rather than on whether a source exists. |
| RW1-V04 | 3 | `cases/case-1.html` | flag script, RUTH branch (2396); pack B.4 (1707) | The verdict WA-14 asked for is there, but the clause before it understates the pack, and the new rule is read against that clause. The note says "the pack says only that Meg wants to know what it would cost"; the pack says she wants to know "what it would cost the household if Ruth's savings run out". The new last sentence: "Flag an inference only when it states, as fact, something the pack does not hold." Taken at its word, the note's account leaves an inference the pack does not hold, so the rule points to the flag the verdict calls wrong. | 2396 (entities as in the source): "&ldquo;Would fall on the household&rdquo; is the model&rsquo;s own inference; the pack says only that Meg wants to know what it would cost. The statement still passes: Task A asked for one short clause on why each fact changes the plan, and this is that clause. Flag an inference only when it states, as fact, something the pack does not hold."; 1707: "Ruth may need assisted living; Meg wants to know what it would cost the household if Ruth's savings run out." | Quote the pack: "'Would fall on the household' is the model's own clause: the pack has Meg asking what it would cost the household if Ruth's savings run out, and section H gives neither spouse long-term care coverage." Keep the verdict and the rule. |
| RW1-V03 | 3 | `cases/case-1.html`; `session-1/index.html` (generated) | log note link, case-1 1630 (`#built`), session-1 1757 (`../cases/case-1.html#built`); the pack `<details>` at case-1 1689 | The new link "The pack is printed in full in Case 1, section 4" lands on section 4's heading. The pack is a closed fold well below it, past the prompts, the standing instruction and the matching task, so a learner who follows the link to look up a letter still has to find it and open it. | `c1b.js`, after the smooth scroll: heading at 56 px, the pack's summary 1,693 px further down at 1280 (2.1 screens) and 2,766 px at 390 (3.3 screens), closed. "Open the intake pack" (`#flagPack`) by contrast opens it with the text in view (pre top 185 px at 1280, 207 px at 390). | Give the pack's `<details>` an id (for example `id="pack"`), link the note to `#pack` (the copy to `../cases/case-1.html#pack`), and open the fold when the hash names it, on load and on `hashchange`, reusing the `#flagPack` routine. Regenerate Session 1's copy and run `inject-deliverable --check`. |
| RW1-V05 | 3 | `session-0.1/index.html` | g7yes note (2098) | "What incognito changes shows in your history" reads first as a question ("What incognito changes?") and has to be parsed again. | 2098: "What incognito changes shows in your history: look through your recent chats, and the regular chat from step 5 is there, while the incognito chat is not." | "Your chat history shows what incognito changes: the regular chat from step 5 is listed there, and the incognito chat is not." Same chip. |

## 3. Editor claims refuted

1. Hand-back learner run, "Session 1, the generated copy": "no overflow at either width"; progress row 14: "no run
   shows ... page-level overflow". Both rest on a load-only check; with the log opened at 390 the page overflows by
   5 px (RW1-V02).
2. Hand-back judgment call 3 (with question 1 and proposed row 3): the personal-plan point is left because it
   "matches no recorded quotation" and the Session 1 notes hold it "as teaching, not as a recorded quotation".
   Session 4 8098 states it on a served page with two M chips, Session 0.1 1702 as the course rule, and Session 5
   7769 in substance (RW1-V01).

About 112 editor claims checked; the rest hold (sections above).

## 4. Cross-pass

- Session 1's own source line still cites "Parts A, C, F, G and H" at the merged head (session-1 1793; 1785 at
  d9d85e9; 1784 at 69103ee), right under the copy that now says the letters are the pack's sections. Pass RW2 did not
  change it; RW1's proposed row 1 has to be carried by the records pass, or the line fixed with RW1-V02 and RW1-V03.
- RW1-V02 holds at the merged head c1ec17e: the fence there is byte-identical to d9d85e9's.
- Hash landing on `cases/case-1.html#built` depends on web-font timing, at 0237969 too (above). Session 1's link
  into Case 1 meets it. A later pass could re-scroll to the hash after `document.fonts.ready`.
- Pass RW2's hand-back (merge note 4) found the merge conflicts only in generated files; both passes are merged
  (168f77e, 154e737). RW1's open item 3 (`inject-deliverable --check` and the gate after the merge) stays with the
  integrator.
- Other pages' check logs cite CASE.md part numbers (Case 5 1598 to 1607, Session 5 3358 to 3365; 6 lines on Case 2,
  2 on Case 4, 4 on Session 2): RW1's proposed row 2, for the passes that own those pages.

## 5. Not checked

- Real Claude behaviour: whether a project's name reaches Claude (section 02), the incognito history listing
  (section 07), memory and "Search and reference chats" (RW1's proposed checklist items 1 and 2).
- The opt-in live console, print, screen readers, the clipboard contents of Copy (only its status line), external
  links, browsers other than headless Chromium, widths other than 1280 and 390.
- The live sources behind the chips this pass added or moved (`claude-plans`, `claude-api-price-sonnet-5-5`,
  `reg-sp-compliance`, `ai-policy-requirement`, `src-advisers-204-2`); the legal readings themselves (instructor's,
  PEDAGOGY 1.3).
- Pass RW2's own Session 1 changes (its verifier's), beyond the lines this pass relies on.

## Verdict

Holds, with five severity-3 residuals. Every work-list item is fixed or rightly handed back (WA-03 partly, RW1-V01);
the full gate is green with no red; the keys, the twelve log mappings and the four regulatory sentences check out
against the pack and their records; no em dash, purge-list, storage, request or console regression; the records match
the commits. Missed: a 5 px sideways scroll at 390 on Session 1's regenerated log (RW1-V02), which the load-only check
could not see. Two editor claims refuted.

Status: COMPLETE (2026-12-12). Worktree VT removed after this file was written.
