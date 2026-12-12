# P7 independent review: Session 5 and Case 5 (Pass G)

Read-only, 2026-12-10, branch `claude/semester-repo-overhaul-o2jcxo`. Pages: `session-5/index.html`, `cases/case-5.html`,
`instructor-notes/session-5*.md`. Built by Pass G (`progress.md`, `pass-handbacks.md` "Pass G"). Read against
`agent-brief-P7.md` and `agent-brief-P8.md`, including the instructor answers of 2026-12-10 (commit `24b316b`).
Severity: 1 blocks a class, 2 wrong or misleading, 3 polish.

Three reviewers. The first stopped part-way (work in progress committed at `684c22e` and `5e2cc3f`, against head `2f03120`;
scripts and dumps in `/tmp/claude-0/s/941159040808/scratchpad/p7-s5b/`). The second re-verified every row and finished
the open checks against head `959e338` (scripts re-run from `/tmp/claude-0/s/941159040808/scratchpad/p7-s5c/`, plus
`clock.js`, `touch.js`, `drag3.js`, `links.js`, `terms.js`, `words.js` and `extra.js` there). Since `0e5fec9` the only
change to the five files under review is one line of `session-5/index.html`: line 4259, the break row of the minutes
table, regenerated at `8b03e1f` (Pass H, instructor answer 1). Every line number below therefore still holds.
`cases/case-5.html` and the three notes files are unchanged since `0e5fec9`.

How the re-check is marked: the evidence cell of every row opens with **Kept** (re-run, same result), **Kept,
extended** (same result, more evidence added) or **Corrected** (part of the row was out of date; the change is said).
No row was struck. Rows P7-S5-28 to P7-S5-35 are the second reviewer's.

Third reviewer (resumed review after the second also stopped at the usage limit, its work in progress committed at
`063bf36`; 2026-12-10, head `063bf36`, which the Pass H editor moved to `17e3a55`, `d976517` and `dbcbbe3` during
the review with changes to Session 1, the Session 0.1 notes and Pass H's records only; scripts and outputs in
`/tmp/claude-0/s/941159040808/scratchpad/p7-s5c/r3/`). The five files under review are unchanged since `959e338`
(`git diff --stat 959e338 dbcbbe3` names none of them), so every line number still holds. This pass: re-measured (a) in
Chromium with the earlier script and an independent `innerText` count; re-ran `noop.js`, `run5.js` and `run5b.js`, and
probed Shift+U and the show buttons again for (b) with four new scripts (`shiftu.js`, `ulive.js`, `upress.js`,
`e6u.js`); read the page source for every severity 2 row (each of the nine carries a "Third reviewer" note: six kept,
P7-S5-06 and P7-S5-07 extended, P7-S5-28 corrected); re-checked (c) to (g) at head; looked at the 390 px tiles the second reviewer
had not reached (section "Screens"); re-ran the gate. Corrections made in place: the sCase measure in (a) and its
knock-on figures (the second call's minute is inside "4 minutes, two calls" and had been counted twice); P7-S5-28's
minute; section (e)'s md5 claim; section (g) and P7-S5-31 (the 190-word count is not lost with `t-flag`, and the task
removes 2.8 minutes, not 2); the P1 closure note on C5-04. New: P7-S5-36 (severity 3, the s5 axis labels) and
P7-S5-37 (severity 2, E6 after Shift+U); P7-S5-16 and P7-S5-34 extended; (d) and (f) given the line references at the
new head, and (f) the two other quotations of the 72-hour clause on Sessions 3 and 4. One slip, outside the repository: `run5.js` writes its JSON to a
fixed path, so the third reviewer's first re-run overwrote `p7-s5c/run5-1280.json` with an identical-content copy
before the copies in `r3/` were repointed.

## Summary

1. Counts: **0 at severity 1, 10 at severity 2, 27 at severity 3** (37 rows: 35 kept, several extended or corrected in place; P7-S5-36 and P7-S5-37 added by the third reviewer; none struck). Nothing blocks the class: both pages load clean at 1280 and 390 px (no console or page error, no storage, no request beyond Google Fonts, no page overflow), and the read-only gate, re-run as the head moved from `063bf36` to `d976517`, is red in three scripts, none on these pages: `verify-migration` and `verify-style` fail only on other passes' worktrees under `.claude/worktrees/` (`verify-style` passes all 143 lesson documents once the skill path is set), and `test-editorial-regions` T7 fails on Session 1's em dash baseline after the Session 1 editor's `17e3a55`, as that commit records.
2. The control standard holds at every lock and every show, but the reference implementation still leaks outline checks after a show, after Shift+U and on an empty-bucket click (P7-S5-01), three cues count a part the learner only showed (P7-S5-02), the s1 gate's show path invents a pair (P7-S5-03), and after Shift+U Appendix E6's row lock stays live beside its open key and earns cue ga6 and the outline check (P7-S5-37, third reviewer). Shift+U is one-way with its label (shown from 860 px up, hidden below, as e.3 accepts) and earns nothing at the press; what else fails about it is P7-S5-01 (a later click still earns a check), P7-S5-37 (E6), and two severity 3 differences from Case 5: the label shown over body text after a press below 860 px (P7-S5-14) and the folds it leaves closed (P7-S5-17). No show button earns a cue or an outline check at the moment of the show.
3. The core re-measures at **43.3 minutes** (43.6 with SVG labels), identical to the earlier counts and to an independent `innerText` count; four chips misstate their section (s0 6.7 / 5, s5 6.1 / 5, sE5 16.4 / 15, sCase 5.8 / 10; P7-S5-08). Recommended chips: s0 7, sCase 7, s1 4, s5 6, s7 5, sE5 16 (still 45). No fold hides what a learner's timed task needs, but Polls 2 and 4 run on the optional s1 and s7 panels, so the core as the notes script it runs about 51 minutes, and the first presenter starts near minute 21 by page measure, near 25 if sCase takes the 10 minutes its own script gives it, against the minute-20 checkpoint (P7-S5-28, corrected).
4. Instructor answers of 2026-12-10: the page's break row is now 10 (`8b03e1f`) but the run sheet and teaching aid still say 15, so page and notes disagree (P7-S5-05, corrected); the bridge named as the reference still has three options on items 1, 3 and 4, no pointers to the earlier pages and no poll line, and Session 1's Pass H copy now exceeds it (P7-S5-04); the objective is printed one way and spoken another (P7-S5-06).
5. Checks (c) to (g): calendar rows match FACTS; with the browser clock set to 15 March 2027 the page prints exactly what it prints today, and with `AS_OF` moved every status, tense and day count updates correctly. The four bridge items rest on Sessions 1 to 4's cores with the same answers. The three handoff paragraphs carry the same clean body (only the lead-in differs in form). E10's Regulation S-P sentence agrees with `src-regsp`, the corrected FACTS value and Session 4; no 72-hour clause is quoted on either page (Sessions 3 and 4 still put words the rule does not use inside quotation marks for it, Passes J and K's to fix). Removing Case 5's `t-flag` (Pass L) touches six places C5-03 does not name and takes 2.8 measured minutes off the page; the draft's 190-word count survives in the open fold (P7-S5-31, corrected).

## (a) Minutes, re-measured in Chromium

Method (P8 Decision 1, "the reviewers' way"): headless Chromium, 1280 x 800, page as loaded (tier bar "+ Standard"
and "Core only"); every top-level section; words counted only in text nodes that are rendered and not inside a closed
`details` (a closed fold's summary line is counted), before any lock; screen-reader-only text excluded; SVG labels
counted separately; minutes = words / 200 + every stated task time visible at load. Forcing every `details` closed gives
identical counts (no core fold is open at load), and 390 x 844 gives identical counts. Script `m.js`, outputs
`m-session_5_index_html-1280-core.json`, `-1280-closed.json`, `-390-core.json` (second reviewer, all three identical to
the first reviewer's).

| section | chip | words visible | SVG words | stated task min | measured | words in closed folds | words hidden until a lock |
|---|---|---|---|---|---|---|---|
| s0 (objective + bridge) | 5 | 530 | 0 | 4 | **6.7** | 744 | 186 |
| sCase | 10 | 358 | 0 | 4 ("Do this now: 4 minutes, two calls" holds both calls; the "Second call: 1 minute" label inside it opens after lock 1) | **5.8** (7.4 if the 321 words the first lock opens are read) | 765 | 321 |
| s1 | 5 | 366 | 0 | 2 (fold: "Optional: 3 minutes") | **3.8** | 363 | 126 |
| s5 | 5 | 420 | 0 | 4 (2 + 2; fold: "Optional: 1 minute") | **6.1** | 184 | 390 |
| s7 | 5 | 327 | 47 | 3 (fold: "Optional: 2 minutes") | **4.6** (4.9 with SVG) | 165 | 58 |
| sE5 | 15 | 460 | 13 | 14 (12 + 2) | **16.3** (16.4 with SVG) | 0 | 218 |
| **core** | **45** | | | | **43.3** (43.6 with SVG) | | |

Third reviewer, head `063bf36`: `r3/m.js` (the same script, output repointed) gives this table word for word at 1280
as loaded, 1280 with every `details` closed, and 390 (`r3/m-session_5_index_html-*.json`). An independent count of
each section's `innerText` (`r3/xcheck.js`) agrees exactly on s0, sCase, s1 and s5 and differs only in SVG labels on
s7 (57 against 47) and sE5 (22 against 13), under 0.1 minute each. **Corrected:** the earlier "6.8 with call 2" and
"44.6 with call 2" added the second call's minute twice: the sCase task line reads "4 minutes, two calls". What the
first lock opens in sCase (321 words: call 1's reveal, the second call's own prompt, the tally inputs and the "Since
then" lines; `r3/hid.js`) is the honest addition, 1.6 minutes.

The builder's 43.8 reproduces to within 0.5 minute, and its s0, sCase and sE5 figures match exactly. But **s5 also
measures over its chip (6.1 against 5)**; the handback names only s0 and sE5. About 25 of s0's 530 words are page chrome
that sits inside s0 (the course line, the three total tiles, the tier bar); without them s0 is 6.6.

Appendix (Core only off, "+ Advanced"): E3 8.3 / 8, E4 6.7 / 7, E7 10.7 / 11, E8 4.9 / 5, E9 6.7 / 7, E2 7.3 / 7,
E6 9.7 / 10, E1 10.9 / 11, E10 6.8 / 7, E11 10.0 / 10 (with SVG labels). Sum 82.0 against the printed 83: every
appendix chip is within half a minute of its measure. Case 5 (no `.do` lines; stated times read from the gold labels:
1, 4 incl. call 2, 2, 1, 1, 1): brief 3.3 / 3, commit 5.7 / 6, deliverable 7.6 / 8, built 11.4 / 12, check 1.7 / 2,
next 1.7 / 2; total 31.4 against the printed 33. The deliverable's fold "What the advisor checked in Document 5A: 10
statements, 0 flagged" is open at load; with every fold closed the deliverable is 6.6 and the total 30.4
(`m-cases_case_5_html-1280-closed.json`).

Folds. No core fold hides anything a learner needs for a timed task: the bridge items are self-contained; sCase's two
calls need only the five steps and the count prompt (the documents 5A and 5B in the closed DELIVERABLE fold come after
both calls); s1's six lines carry their own ids; s5's two tasks carry their own data; s7's sorter is complete without
the ranking fold; sE5 has no fold. What the folds hold is optional (the gate builder, the own-task timer, the ranking)
or reference (the Coles in two lines, Part 2, the glossary). One judgment remains for the instructor: s0's "Part 2" fold
is how the final talk runs, in the session where the talk happens.

**The live run does need two folds** (second reviewer). Poll 2 "opens its second panel, The Gate and the Scorecard (a
closed panel under the first task; open it on the shared screen)", and the teaching aid then has the room drag gate B
and rule 2 and advance the model four times; Poll 4 "opens its second panel, Rank the Reasons", and the teaching aid
has the room rank and lock. Those panels carry 363 and 165 words and stated times of 3 and 2 minutes, none of it in the
measure. As scripted, s1 runs about 8.6 minutes (3.8 + 1.8 + 3) and s7 about 7.4 (4.6 + 0.8 + 2), against 5 each in
the run sheet; the core as the notes run it is about 51 minutes. **Corrected (third reviewer):** by page measure the
first presenter starts near minute 21 (s0 6.7 + sCase 5.8 + s1 8.6 = 21.1; the earlier 22.1 counted the second call
twice), and near minute 25 if sCase runs the 10 minutes the notes' own sCase script gives it (1 + 3 + 1 + 2 + 2 + 1,
plus the log moment). Even by the notes' own step times, s1 is 2 + 3 + 0.5 = 5.5 minutes before anyone reads the
panel (P7-S5-28).

Re-chipping recommended (keeps 45): **s0 5 to 7, sCase 10 to 7, s1 5 to 4, s5 5 to 6, s7 stays 5, sE5 15 to 16**.
Every chip then sits within 0.4 of its measure except sCase, which is set 1.2 above its at-load 5.8 on purpose: its
first lock opens 321 words, the second call's own prompt among them (7.4 read in full). The alternative, sCase 6 and a
printed core of 44, is as honest; the minutes table, run sheet and teaching aid print 45 today, so 7 changes fewer
places. If the bridge is held to PEDAGOGY 4's "7 min" row instead of its stated 4, s0 measures
about 9.7 and the core cannot stay at 45 without a cut elsewhere (instructor question). The named discussion's own
stated time is 12 minutes (the 2-minute done line is the closing check), under PEDAGOGY 4's 15 to 20; measured with the
case text that opens after the first vote it is about 14.6.

## (b) to (g), in brief

**(b) Control standard (agent-brief-P8.md Decision 2; P7-cohesion e.3).** Bullet by bullet, both pages, every task (17
task roots and their second steps on Session 5, six tasks on Case 5). Second reviewer: `run5.js` re-run at 1280 and 390
is byte-identical to the first run apart from the width label; `run5b.js`, `runc5.js`, `noop.js`, `audit.js` and
`f33.js` give the same results. Third reviewer (head `063bf36`, `r3/`): `noop.js` at 1280 and 390, `run5.js` and
`run5b.js` at 1280 give the same results again; new probes `shiftu.js` (the label at 1280, 861, 860, 859 and 390 on
both pages, before and after one and two presses), `ulive.js` (which controls stay live after Shift+U), `upress.js`
(press each of them) and `e6u.js` (Appendix E6 after Shift+U, at 1280 and 390).
- One lock behaviour on an incomplete answer: met. Every lock is live and an empty press writes a status line naming what is missing and the other button. Wording is one family ("Lock both", "Lock my ticks / guess / pick / count / three / row / prediction / order", "Lock and compare"). Exceptions, both severity 3: E1's commit is "Start the clock", and the s1 gate builder's "Advance the model" stays disabled until both slots are filled (P7-S5-09, P7-S5-11).
- Show control on every task, opening the key for good: present everywhere: 24 show controls across Session 5's task roots and their second steps, and one on each Case 5 task; both buttons disable on the show. At the moment of the show nothing is earned: no cue and no outline check on any show button of either page (`run5.js` column S; third reviewer, `upress.js`). Afterwards: **not met** (P7-S5-01, P7-S5-02), and the s1 gate's show invents a pair (P7-S5-03).
- Shift+U one-way with a label: the press itself is met on both pages; what can happen after it on Session 5 is not (below). Label "Shift+U: show every key", then "Every key shown"; a second press changes nothing; ignored in a text field (also `verify-browser.mjs` 13b: "Shift+U in #e5Say reveals nothing", "in #nxLine reveals nothing"); no cue or check at the press. The label is visible from 860 px up on Session 5 (hidden at 859 and 390 before the press, as e.3 accepts) and above 860 px on Case 5 (hidden at exactly 860, a one-pixel difference between the two reference pages). After a press below 860 px Session 5 shows it bottom-right over body text, stacked above Case facts; Case 5 keeps it hidden (P7-S5-14). After the press a click can still earn a check (P7-S5-01). Third reviewer (`shiftu.js`): the label boxes reproduce (Session 5 visible at 1280, 861 and 860, hidden at 859 and 390 until pressed, then 126 x 36 px at the bottom right; Case 5 visible at 861 and up, hidden at 860 and below before and after the press); one press and a second press leave the same state; 0 cues and 0 outline checks at the press. **Two more things go wrong after the press on Session 5:** after Shift+U, Appendix E6's row lock stays live beside the key Shift+U opened, and picking five fields and locking earns cue ga6 and the outline check (P7-S5-37, `e6u.js` at 1280 and 390); and 13 per-task "Show the key without answering" buttons stay enabled beside keys already shown (`ulive.js`: `s1GShow`, `e3Show`, `e4Show`, `s2Show`, `s2PkShow`, `s3Show`, `s4Show`, `e6Show`, `e1Show`, `s7KeyShow`, `s6Show`, `libGovShow`, `e5VoteShow`). Two other live controls are commits: E9's "Run it again" (`s4Again`) and E11's "Send as the adviser" (`libSend`). Pressed after Shift+U, each of the 13 show buttons, "Run it again", and Send followed by the push earn nothing (`upress.js`: cues and outline unchanged), so the stale buttons are part of P7-S5-37's fix, not a row of their own. Case 5 leaves 0 controls live after the press.
- Commit through any on-page route earns its check, and nothing calls `.click()` on a commit control: met. The only scripted clicks are E11's Enter key pressing Send after the lock (line 8227; Send is not a commit control) and Case 5's case-facts opener (line 1971). Keyboard routes (slider arrows, Enter on buttons) earn their checks. Second reviewer: a touch tap-to-place (`hasTouch`, `isMobile`, 390 px) and a pointer drag at 1280 and 390 each place an s7 moment ("1 of 8 placed · 1 right").
- No reveal table hides a column in an unmarked scroll box at 390 px: met. Every overflowing box carries "Wider than the screen" and `tabindex="0"` (cf-lw, s1GFig, s3Fig, s4Flow, s6Fig, libFig, e5Fig; Case 5's log and prompt blocks). The generated case-viewer tab strip scrolls unmarked, but it is navigation, not a table.
- Tap targets 40 px on pick rows and mini buttons: met for pick rows and buttons. Below 40 px: the range inputs (6 px boxes), E10's SVG ports (36 px) and the shared Case facts button (29 px) (P7-S5-14). The three 20 px check boxes of sE5's closing test sit inside 304 x 41 to 61 px labels, so they pass.

**(c) Retirement calendar.** Every `LIFE` row matches `claude-model-lifecycle-table-2026-12`, and the three `OAI` groups
match `openai-api-deprecations-early-2027`, including dates, ids and the undated `claude-opus-4-5` covered by the Opus
4.5 notice (deprecated 2026-11-23, retires 2027-01-22: 60 days, as s1 says; Sonnet 4.5 61). The rows are a hand copy
inside the page with no validator, and the four Mythos rows are left off with no caption saying so (P7-S5-18). Three
rows retired before the calendar's June 2026 window are filtered from the drawing by design. Third reviewer (head
`063bf36`): all 21 `LIFE` rows (the FACTS table's 25 rows less the four Mythos rows) and the three `OAI` groups compared
again field by field against `facts/FACTS.json`: they match. The page's date test `dpast()` (line 4514) reads only
`AS_OF` (line 4510). The only clock reads on the page are the drag kit's click suppression (lines 4627 and 4635) and
E1's stopwatch (lines 7301 and 7400); line 5252's `new Date(n*86400000)` only formats a day number. Case 5 reads no
clock.

What the page shows after a listed date passes (second reviewer, `clock.js`, output `clock.json`):
- With the browser clock set to 15 March 2027 and the page as shipped, every text of sCase, s1, E2, E6 and E10, the calendar's `aria-label` and the "As read on" label are identical to today's. The page reads `AS_OF` only (`Date.now` serves only E1's stopwatch and the drag kit), so after 11 December 2026, 14 January, 22 January or 26 February 2027 it still prints "The calendar on 7 December 2026", "shuts down 11 December 2026, in 4 days", "retires 22 January 2027, in 46 days". Not wrong, because every status names its date, but stale in the room unless the week-before step moves `AS_OF` (handback open item 8; run sheet "Before the room fills" item 5 says so).
- With `AS_OF` moved to 2027-03-15 in a scratch copy and the rows unchanged, every status, tense and count follows: Opus 4.5 "Retired ... 52 days ago"; the three OpenAI groups "Shut down ... 94, 60, 17 days ago"; Opus 4.6 and Sonnet 4.6 "a floor that has passed"; sCase "retired 22 January 2027, 52 days ago" and "OpenAI shut down GPT-4o ..."; s1's task line and the Opus 4.5 explanation ("stopped on 22 January 2027"). The s1 key stays lines 1, 3, 5 and 6, still right. Two things do not follow: the "As read on 15 March 2027" label would claim a read of the vendor pages on that day, true only if the FACTS rows were re-read with it; and the typed "read 7 December 2026" in the s1, E2, E6 and E10 source lines (P7-S5-18).

**(d) Bridge rests on the earlier cores.** Pass: item 1 on Session 1's core (s9, "The Same Question, Asked Three
Times": "the sampler drew from a distribution over plausible dates and no step checked anything"), item 2 on Session 2's
core (s6b, the four parts and "Context"), item 3 on Session 3's core (s6: "Only a person who knows the plan changed
catches it"), item 4 on Session 4's core (s7, the record: model and setting, date, sources quoted, decision). Each key is
the answer that page gives today. Against instructor answer 2 it falls short (P7-S5-04): items 1, 3 and 4 offer three
options; wrong-option feedback names the misconception but points to the earlier page only once (1b, "Session 2");
misses are sent to this page's appendices (`BUSE`); the polls file has no bridge poll and the run sheet's poll column for
the bridge is "none". Session 1's bridge as Pass H rebuilt it (`8b03e1f`, `BR1` line 3187) already has four options on
every item, "Not quite: the key is (x)." with the earlier page and section ("Setup page, section 05"), a strip saying
where each answer is used, and a "Bridge poll (optional)" section in its polls file: the copy now exceeds the reference.
Third reviewer (`bridge.js` and the source): keys a, c, b, c; item 1's answer is the result text Session 1's s9 prints
after its run (lines 4156 and 4162 of Session 1 at heads `063bf36` and `d976517`, read with `git show` because the
editor's working copy was changing), so it is core but only once the room has run the three attempts. **Corrected:**
item 4's key does not name "date" and "decision" (the Record Block's slots, line 4482); it names the four slots of Session 4's core s7 record sorter (line 4436; `SL`, line 10866: "PROMPT AS SENT", "MODEL AND
SETTING", "SOURCE, QUOTED", "WHO DECIDED, WHEN"), and its distractor (a) is that sorter's "CRM note" row. Session 1's
`BR1` now sits at line 3194. Same answers; the shortfall against answer 2 stands.

**(e) Grading, due-date, submission and LMS wording.** The three handoff paragraphs (Session 2 line 2593, Session 4
line 5140, Session 5 line 3595) carry the same reworded sentence and are clean, with no upload, submit, due, grade,
Canvas, course site, deadline, homework or assignment. **Corrected (third reviewer):** they are not identical in full.
The 173-word body ("The Part 1 handoff package is one .zip file. ... it goes with Part 2.") is the same on all three
(tags stripped, words joined by single spaces: md5 `f47cdb56eff0b0135d9a3e87cba2c48d`); Sessions 4 and 5 open it with
the bold lead-in "What a handoff package holds." and are identical in full (178 words, md5
`1f476ba6dc1a42fb2c7308b08a0dbdf5`); Session 2 has no lead-in, its panel label naming the package instead. The earlier
"identical text" and its md5 described the body only. The difference is form, not wording, and needs no fix
(`r3/ho-session-*.txt`). Case 5 is clean (its footer names the instructor only). Left on Session 5: the s0 fold summary
"(what you hand in and how the talk runs)" (line 3210, added in `0e5fec9`) and the instructor-facing room-tally label
(line 3287) (P7-S5-19, P7-S5-20), and, found by the second reviewer, "The assigned paper" in s5 (line 3922) and the
generated footer's "assigned reading sections" (line 4306) (P7-S5-20); the third reviewer's word search
(`grep` for upload, submit, due, grade, Canvas, course site, deadline, homework, assign, LMS, hand in, turn in and
points) finds nothing else in either page's served text: the other hits are comments in the generated style fence,
"points" as percentage points, and an input-type test in the outline script. "Nothing is assigned after the last session" in the generated readings card negates
assignment and is left alone.

**(f) Regulatory sentences.** E10's note-taker card (line 7768): "Regulation S-P puts the duty to oversee a service
provider on the firm, and this lesson treats an AI vendor under contract as one" (M, applied). Its first clause is
Session 4's sentence word for word (Session 4 line 7957), and it matches `src-regsp`'s scope (written policies and
procedures reasonably designed to require oversight of service providers, 248.30(a)(5)(i)) and the corrected FACTS
value of `959e338` ("the firm's policies and procedures must be reasonably designed to ensure its service providers
notify it ..."). Session 3 (line 2340, "the 72-hour service-provider notice the firm's policies must secure") agrees.
No 72-hour quotation, and no FINRA or other SEC sentence, appears on Session 5, Case 5 or the Session 5 notes, and
`reg-sp-compliance` does not apply to session-5 (its `applies_to` is sessions 1, 3 and 4), so it is not on the Session 5
facts card: the corrected value has no Session 5 consequence. Outside these pages: Session 4 line 4417 still quotes the
clause shortened ("... after becoming aware of a breach in security"), Pass K's to fix. The footer marks `src-regsp` H
while the chip says "M, applied", the course's convention for an applied reading. Third reviewer (heads `063bf36` and
`d976517`): E10's sentence re-read at line 7768, `src-regsp` (`SOURCES.md` line 301, scope and `used_for.session-5`)
and Session 4 line 7957: they agree. The only `SOURCES.md` change since `959e338` is the `used_for.case-1` line. Two
more quotations outside these pages, like Session 4 line 4417, put inside quotation marks words the rule does not use:
Session 3 line 2337 ("no later than 72 hours after becoming aware of a breach in security", then a paraphrase) and
Session 4 line 7981 (the same words). The rule reads "after becoming aware that a breach in security has occurred resulting in unauthorized
access to a customer information system maintained by the service provider" (FACTS `reg-sp-compliance`). They belong
to Passes J and K and are listed here only because (f) asks that Session 5 agree with them: E10 quotes no part of the
clause, so there is nothing to disagree with.

**(g) Case 5 after Pass L.** Instructor answer 4 accepts the third-person draft; Pass L removes the `t-flag` task
("find the instruction the draft breaks") with its lock, reveal, outline and cue wiring, rewrites the "form of address"
bullet and every place that calls the third person a miss, regenerates the lesson copy and updates the notes. What
depends on the task, by line of `cases/case-5.html` (P7-S5-31):
- The panel (1559 to 1565, gold label "Commit first · 2 minutes · read Document 5A again before you pick") and its work-along cue `gdeliv` (1566).
- The script (2078 to 2120): `SEVEN`, the pick, the highlighter that wraps "Meg" and "David" in `mark.cf-you`, `wireLock` with gate `gdeliv` (which also registers the task's Shift+U entry), the reveal, the `.ck6` "five checks and the one nobody wrote" list, and line 2117 ("Sending it back or accepting the third person ... either way it earns a row").
- **Corrected (third reviewer): no fact is lost with the script.** The second reviewer wrote that `SEVEN[2].f` (line 2088, "190 words on this page's count") is the page's only statement of the draft's length and `SEVEN[5].f` (line 2091) the only pointer to "the advisor's ten-statement check". Neither holds: the deliverable's note under the advisor's check, in a fold that is open at load (line 1589, `details.cf-det ... open`), says "The draft runs 190 words as shown here, against the 300 asked." (line 1606), and the lesson's copy says the same (`session-5/index.html` line 3366); the ten-statement check is that same open fold, directly above the task. C5-04's fix survives the removal.
- CSS that goes dead with it: `mark.cf-you` and `.ck6` (lines 968 to 972, 985).
- The minutes: the deliverable chip (8) and the header "33 minutes, then Session 5" (line 1444) include the task's 2 minutes. **Corrected (third reviewer):** the panel (142 visible words) and its cue (21) also leave (`r3/flagw.js`), so the removal takes about 2.8 measured minutes, not 2: the deliverable drops from 7.6 to about 4.8 and the page from 31.4 to about 28.6 (the earlier 5.6 and 29.4 subtracted the stated 2 minutes only).
- The lesson copy is unaffected: `scripts/inject-deliverable.mjs` copies the legend, Documents 5A and 5B and the log into Session 5, not the `t-flag` panel, so the regenerated copy changes only if the documents' own text changes.
- The `t-flag` reveal is also the page's only place that marks the ten "Meg" and "David" in the draft (`mark.cf-you`); with answer 4 accepting the third person, nothing needs to mark them.
- Named by C5-03 already: the "Where the human decides" bullet (line 1776, "either way it earns a row and a sixth check"), line 2117, and `instructor-notes/session-5.md` line 58.
- Nothing else depends on it: no reference in `session-5/index.html` (its copies of Documents 5A and 5B carry no task), `scripts/verify-browser.mjs`, `docs/design/meridian/test-outline.mjs` or `outline-commits.json`.

## Findings

| id | sev | where | what | evidence | proposed fix |
|---|---|---|---|---|---|
| P7-S5-01 | 2 | `session-5/index.html`: generated OUTLINE fence `hit()` (lines 8840 to 8937); the `data-commit-in` holders s0 (3159), sE3 (3509), s4/E9 (3710), s7 (3979), s6/E10 (4030), sE5 (4147); E9 `choose()` (around 6950, `mark('g5')` line 6972) | **The outline check is earned without a commit.** (1) At load, one click on an empty bucket or port with nothing in hand marks the section done: s7 (core), E3, E10 (destination chip or port). (2) After "Show the key without answering", or after Shift+U, one further activation earns the check on every `data-commit-in` task except E4: the s0 bridge (Enter on an `aria-disabled` option), s7, E3, E10, sE5 (mouse), and E9 (mouse), where the click also ticks cue g5. This breaks Decision 2's "earns no outline check" for the show and for Shift+U. Handback item 5 says a shown key earns nothing; `test-outline.mjs` passes because it tests only `data-commit` locks. Standing rule 2 makes Passes H to L copy this. | **Kept** (second reviewer, `noop.js` at 1280 and 390, `run5.js` at both widths, same results). `noop.js`: "s7 bucket, no moment in hand: outline done 1/1, 0 of 8 placed"; same for E3 and both E10 routes. `run5.js` post-show probe, identical at 1280 and 390: s0, sE3, s7, s6, sE5 to "ol done 1/1"; s4 "cue DONE ol done 1/1"; sE4 stays "todo". Third reviewer: **kept**; `r3/noop.js` at 1280 and 390 and `r3/run5.js` at 1280 reproduce every line at head `063bf36` (`r3/out-noop-1280.txt`, `r3/out-noop-390.txt`, `r3/out-run5-1280.txt`, byte for byte apart from font timings); `hit()` and the holders re-read at the lines named. | In the outline generator (`scripts/build-outline.mjs`, then regenerate every page): skip targets that are `:disabled` or `[aria-disabled="true"]`, and ignore `data-commit-in` activations while the holder carries `data-empty`. In the page kit: keep `data-empty` on a sorter's holder until its first placement lands; set it for good in the show path and in Shift+U. Guard E9 `choose()` with its shown or locked state. Add two outline-test steps: click an empty bucket; click after the show. |
| P7-S5-02 | 2 | S5 `sCase` (`mark('gCase')` line 5183); Case 5 `t-case` (`lk2` line 2060, gate `gcommit`); S5 E11 `gate()` (around line 8151) with `govShow` (line 8305) | **A work-along cue counts a part the learner only showed.** gCase and Case 5's gcommit ("Lock a step and a reason, then lock a count out of eight") tick when call 1 was opened with "Show the key without answering" and only call 2 was locked. E11's `gl` ("... and place all four proposals") ticks after the proposals were placed by their show control, once the learner locks, sends a second question and pushes. Decision 2: a shown key earns no work-along cue. | **Kept** (re-run, same results). `noop.js`: Case 5 after `#c5Skip`, a count and `#c5Lock2`: cues `["gcommit"]`; Session 5 the same: gCase DONE. `run5b.js` "libGov cueleak": lock, proposals shown, second question, push: `gl` DONE. Third reviewer: **kept**; the same three results from `r3/noop.js` (both widths) and `r3/run5b.js` (`r3/out-run5b-1280.txt`). | Record per part whether the learner answered (call 1's `go(ans)`; each proposal placed by the learner), and mark the cue only when every part was answered. `govShow` must not set `placedAll`. |
| P7-S5-03 | 2 | S5 s1 fold "The Gate and the Scorecard": `gShow()` lines 5521 to 5527, `showKey()` lines 5482 to 5496 | **The show path invents the learner's answer.** "Show the key without answering" (and Shift+U) resets the card, places gate B and rule 2, advances four steps and then prints "B + 2 · your pair", "Done: B with 2" and "Your pair shipped no change nobody saw." A learner who had placed one slot loses it. The key should stand beside nothing. | **Kept** (re-run). `run5b.js` "s1G show": key row "B + 2 · your pair"; label "Done: B with 2. Start again to try another pair." Third reviewer: **kept**; `r3/run5b.js` prints the same row and label; `gShow()` and `showKey()` re-read at lines 5521 to 5527 and 5482 to 5496. | On the show path build the table without setting `slot`, write "Key shown without a pair chosen", and leave any placed slot as it was. |
| P7-S5-04 | 2 | S5 s0 bridge (`BRIDGE`, lines 4837 to 4867; `BUSE` line 4836; gap line 4875); `instructor-notes/session-5.md` line 64 (Poll column "none"); `session-5-polls.md` (no bridge poll) | **The bridge named as the reference does not meet instructor answer 2.** Items 1, 3 and 4 offer three options, not four. Wrong-option feedback names the misconception but does not point to where the earlier page teaches it (only 1b mentions "Session 2"); the end line sends a miss to this page's appendices ("comes back in Appendices E8 and E3"). The notes give the bridge no poll line with a decision rule. Session 1's copy (Pass H) has already gone further, so the reference and its first copy now differ. | **Kept, extended.** Page at 390 (`shots/mont/s5-load-s0-m0.png`): options a to c, a to d, a to c, a to c. Notes run sheet row "0 to 5 ... \| none"; `grep -i bridge session-5-polls.md`: no hit. Second reviewer: Session 1 at `8b03e1f` (`BR1`, line 3187): four options on all four items, "Not quite: the key is (b). ... Setup page, section 01.", a strip "used in §05", and `session-1-polls.md` line 37 "## Bridge poll (optional)". Third reviewer: **kept**; options re-counted in `BRIDGE` (3, 4, 3, 3; keys a, c, b, c); `BUSE` and the gap line as quoted; still no bridge poll. Session 1's `BR1` now sits at line 3194 (heads `063bf36` and `d976517`), with the same four-option form. | Bring Session 5 to Session 1's form: a fourth diagnostic option on items 1, 3 and 4; every wrong option ends with the earlier page and section ("Session 1, section 09"); a bridge poll with its rule in the polls file and the run sheet. Or the instructor rules three options acceptable on Session 5 and says so before Passes I to K copy either. |
| P7-S5-05 | 2 | `session-5.md` run sheet line 23 ("72 to 87 \| Break \| 15"), the later rows (87 to 169) and the checkpoints (line 31: minutes 139 and 164); `session-5-teaching-aid.md` item 6 ("Min 72 · break (15)"), items 7 to 12 and page 2's slot starts (87, 100, 113, 126; "Ends at 169") | **Corrected: the page now meets instructor answer 1; its notes do not.** At `8b03e1f` the page's minutes table became "Break · Ten minutes, posted as a clock time · 10" (line 4259). The run sheet and the teaching aid still give the break 15 minutes and time everything after it from 87, so page and notes now disagree and the notes contradict answer 1 ("Break: 10 minutes on every page and every note"). | **Corrected** (second reviewer). First reviewer: the page table also said 15; `git diff 0e5fec9 HEAD -- session-5/index.html` shows only that row changed, to 10. Notes strings as quoted, unchanged since `0e5fec9`. Third reviewer: **kept**; page line 4259 reads 10; `session-5.md` "72 to 87 \| Break \| 15" and the checkpoints at minutes 139 and 164, and teaching aid items 6 ("Min 72 · break (15)") and 7 ("Min 87"), re-read at head. | Break 10 in the run sheet and the teaching aid; block 2 82 to 134, s5 134, s7 139, sE5 144, closing check 159, close 162 to 164, 16 minutes of buffer; slot starts 82, 95, 108, 121; checkpoints 134 and 159. The page needs nothing. |
| P7-S5-06 | 2 | S5 s0 Objective (line 3157); s0 frame bullet "This session's four verbs" (line 3193; the row said 3192); the s0 ring's closing line `ONE` (line 4920, printed by line 5016); `session-5.md` line 9; teaching aid item 2 | **The objective is printed one way and spoken another.** Printed: "... what change you can defend, and which written test will notice when the model under it changes". The four-verbs bullet two panels lower, the spoken objective and the teaching aid end "say what no tool can do" or "say what stays yours". The panel labelled "Session 5's one thing" then lists four verbs. | **Kept** (strings re-read at the lines named). Third reviewer: **kept, extended**. A fifth wording: the panel "Session 5's one thing" ends, once the ring's stops are done, with `ONE` (line 4920): "take any AI workflow, yours or a stranger's, and do four things with it: explain it, break it, improve it, and say what stays yours." So the page itself prints two objectives (the gate one at line 3157, the "stays yours" one at line 5016) and a third ending in the bullet ("say what no tool can do"); the notes speak the bullet's, the teaching aid the ring's. | One objective in all five places (line 3157, line 3193, `ONE` at line 4920, `session-5.md` line 9, teaching aid item 2); the printed one matches what the pass rebuilt the core around (the gate and the scorecard). Let the instructor choose. |
| P7-S5-07 | 2 | S5 Appendix E4, `SENT` (lines 7044 to 7053) and `OPT` (line 7054) | **A defensible second answer.** Sentence 5 ("I changed the readme.txt so the client's name is replaced before the paste, and I rejected any brief with an eight-digit number") is keyed (a) "Understood: that is how I built it". The builder did not build it that way. (c) "My package failed them: it never said" is the literal fit, because the package never said to strip the name. Sentence 2 (a break on a missing line, keyed a) is borderline the same way. Pre-existing (`cadaeee`), not changed by Pass G. | **Kept** (re-read: `SENT[4].a` is 'a' and its own feedback says "The right response is to adopt it", which is not what option (a) says). The E4 lede says "Three things can be true of each sentence". Third reviewer: **kept, extended**: the screen argues for (a) by misquoting the package. Sentence 5's evidence line is `EV5` (line 7033), which is the E9 fix's check text (`S5FIXES`, line 4790), and line 7155 prints it as "**In the package:** readme.txt step 2: before pasting, replace the client's name with [the client] and delete every account number. Reject any brief that contains an eight-digit number." The readme the presenter was handed says at step 2 "Where it says [NOTE], paste the client's case note" (line 4727), shown under "What they were handed" on the same appendix. The page calls the presenter's change part of the package. | Relabel (a) "Understood: they read it right, or improved it". Or rekey sentence 5 as (c): "Package gap, and they fixed it: adopt the fix". Either way, label `EV5` as the presenter's change ("Their change: ...") instead of "In the package:", or print the handed step 2 beside it. |
| P7-S5-08 | 2 | S5 eyebrow chips of s0, sCase, s1, s5, sE5; the minutes table; the run sheet and teaching aid minutes | **Four chips misstate their section** at 200 wpm plus stated task time: s0 6.7 / 5, s5 6.1 / 5 (not named in the handback), sE5 16.4 / 15, sCase 5.8 / 10. The core total is honest (43.3 against 45). | **Kept** (second reviewer, `m.js` at 1280 as loaded, all folds closed, and 390: the same counts word for word). Table (a). Third reviewer: **kept**; `r3/m.js` gives the same counts in all three runs and `r3/xcheck.js` (each section's `innerText`) agrees on s0, sCase, s1 and s5; the chips re-read on the page. | Re-chip s0 7, sCase 7, s1 4, s5 6, s7 5, sE5 16 (still 45), and carry the figures into the minutes table, run sheet and teaching aid. |
| P7-S5-09 | 3 | S5 E7 (`t-s2`, line 3597) and E1 (`t-sE1`, line 3849) | Neither task root has `data-commit` or `data-commit-in`, so the outline lists both as "Reading only" (11 min) though each holds tasks; E1's commit is "Start the clock". | **Kept.** `run5.js`: "ol none 11 min" on every path, both widths. | Mark the E7 lock route and E1's start (or a final lock) as commits. |
| P7-S5-10 | 3 | S5 cues g3 (line 3661, `mark('g3')` line 6006) and ga6 (line 3839, line 5719); E6 memory show (line 5772) | The cue text asks for more than its rule checks. g3 ticks after beat 1, though its text names the copy and the file sort. ga6 ticks on the row lock, though its text adds "place the five memory entries". E6's memory show writes "Key shown." instead of the standard line. | **Kept** (lines re-read; `run5.js` right paths). | Match each text to its rule, or the rule to its text; use the standard show string. |
| P7-S5-11 | 3 | S5 s1 gate builder, `#s1Adv` (line 3472) | The run control is disabled until both slots are filled. The status line next to it names what is missing ("Both slots are empty."), but the reference standard keeps controls live and answers the press. | **Kept.** `run5b.js` "s1G empty". | Keep it enabled; on an incomplete press, write which slot is empty. |
| P7-S5-12 | 3 | S5 bridge show path (line 4899); S5 sCase and Case 5 count feedback (S5 5179, Case 5 2069) | The show path prints "Shown without an answer. Right. That is why ...". An exact count of 1 of 8 is told "Close." | **Kept.** `terms.js` core text: "Shown without an answer. Right. That is why one clean answer proves little ..."; `runc5.js`: "You said 1 of 8. It was 1 of 8. Close." | Drop the leading "Right." on the show path; give g === 1 its own line ("Exactly. ..."). |
| P7-S5-13 | 3 | S5 E7 beat 1 (`t-s2`) and file sort (`s2Pk`), E11 proposals (`libGov`) | Bounce designs: a wrong place bounces, so the key cannot show the learner's misses beside it (only a bounce count). E7's show paths write the learner's results as if the learner had done the work: the file sort's "Done. Before ... After ..." summary and a ✓ line, and beat 1's "Done · all five choices read. Every phrase is placed and both empty slots are checked." | **Kept, extended** (second reviewer adds beat 1: `out-run5-1280.txt` lines 117 to 122, "t-s2 show": status "s2Out: Done · all five choices read ..."). `run5b.js` "s2Pk show", "libGov show". | Keep the bounce, list the first wrong place per item beside the key, and give each show path its own line ("Key shown without an answer"). |
| P7-S5-14 | 3 | 390 px: S5 `#s1Day`, `#s5Guess`, `#s8Tool`, `#s8Self`, `#s5m_*`; Case 5 `#brDay`; E10 `.s6-port`; shared `#caseBtn`; `#ovr` after a press | Range inputs are 6 px boxes (arrow keys work); E10 ports 36 px; Case facts 29 px. Case facts, and the "Every key shown" label after a press, sit over body text at the right edge. The two reference pages differ twice: Session 5 shows the label at exactly 860 px and Case 5 hides it; below 860 px Session 5 shows the label after a press and Case 5 never does. | **Kept, extended.** `audit.js` small-target list (unchanged); `shots/mont/s5-u-s6-m0.png`, `s5-load-sCase-m0.png`. Second reviewer: Case 5 `#ovr` at 390 and 859 after the press, `display:none`; sE5's three 20 px check boxes sit in 41 to 61 px labels and pass. | Give range inputs a 40 px hit box; ports 40 px; pad the column's right edge or move the two fixed controls; one breakpoint and one after-press rule for both pages. |
| P7-S5-15 | 3 | S5 bridge strip (`#bridgeStrip`) at 390 px | "1 Predicts" overflows its cell into the next; the stop labels are 10.75 px monospace and wrap word by word. | **Kept.** `audit.js`: s0 text under 12 px x 5 (the strip); `shots/zoom-s0-strip.png`. | Let the strip wrap to two rows under about 400 px, or shorten the labels. |
| P7-S5-16 | 3 | SVG figures at 390 px: core s7 (13 labels) and sE5 (11), and s0, E3, E4, E7, E9, E1 (31), E10, E11; Case 5 map (in the Case facts viewer) | Text renders under 10 px (P1 F18 and C5-11, still open by the handback's choice). | **Kept.** `audit.js` svgText at 390: s0 2, sE3 5, sE4 3, s2 10, s4 3, sE1 31, s7 13, s6 4, sLib 6, sE5 11. The Case 5 map sits in the case viewer, outside the audited sections; carried from C5-11. Third reviewer: **kept, extended**. The audit counts only text visible at load, so it never saw s1's gate figure (`s1GFig`), which sits in s1's closed fold and is what Poll 2 puts on the shared screen (P7-S5-28). Opened at 390 (`r3/s1gfig2.js`), 16 of its 30 labels render in a box exactly 10 px high, the audit's threshold, at 8.4 px type; seen by eye on the s1 tiles after Shift+U. Measured as type size (font size times the figure's scale, `r3/s1gfig.js`) rather than box height, more labels fall under 10 px than the audit's counts show (s0 13 of 14, s7 44 of 44, sE5 12 of 12); the closing pass should pick one measure. | As P1 F18: the shared figure kit (closing pass). |
| P7-S5-17 | 3 | S5 Shift+U handler (lines 4699 to 4714) | Shift+U opens `.fold` and `.keyhide` only. `#s5Key` stays closed inside `details.s5-more` "What each trial measured", and the lesson's copies of Documents 5A and 5B (`cf-det`) stay closed, while Case 5's Shift+U opens `cf-det`. | **Kept.** `f33.js` closed-details list after the press. | Open `details.s5-more` and `.cf-det` too, as Case 5 does. |
| P7-S5-18 | 3 | S5 calendar data `LIFE` and `OAI`, `AS_OF`; s1, E2, E6, E10 source lines; the s1 "As read on" label | The rows are a hand copy of FACTS with no validator. The four Mythos rows are omitted with no caption. Status words follow `AS_OF`, but the typed "read 7 December 2026" source dates do not, and "As read on" would follow a moved `AS_OF` whether or not the vendor pages were re-read. | **Kept, extended** (second reviewer, `clock.js`: a later browser clock changes nothing; a moved `AS_OF` moves every status and the "As read on" date, not the source lines). Section (c). | Generate the rows from FACTS (or add a verify step comparing them); add "Mythos models not shown"; print the read dates from `AS_OF`, or from the FACTS row's `retrieved`, which is what was actually read. |
| P7-S5-19 | 3 | S5 sCase, line 3287 | "The room, in a live session · type the poll counts for call 1 and call 2" is an instructor control on a served page (CLAUDE.md: no text addressing the instructor). P1 F39 in part. | **Kept** (string). | Word it for any reader ("Counts from a group, if you have them"), or move the tally to the notes. |
| P7-S5-20 | 3 | S5 s0 fold summary, line 3210; s5 effort task hint, line 3922; generated footer, line 4306 (from `SOURCES.md` `src-wolfram` `used_for.session-5`) | "(what you hand in and how the talk runs)": submission wording on a served page (CLAUDE.md; standing rule 7), added in `0e5fec9`. Rated as Session 4's "Upload" row (S4-P7-22). Two more of the same family: "The assigned paper asked 319 knowledge workers ..." (core s5) and the footer's "also the assigned reading sections on the reading card". | **Kept, extended** (second reviewer adds lines 3922 and 4306, seen by eye at 390 and by `grep -i assign`). | "(the package, the talk and the response)"; "The paper asked ..." or "Lee and colleagues asked ..."; "the reading sections on the reading card" in the SOURCES record, then regenerate. |
| P7-S5-21 | 3 | S5 s5 trial rows, lines 7513 to 7514 | "Brynjolfsson, Li and Raymond (2025)", while the s5 source line and SOURCES `src-brynjolfsson` (published 2023) say 2023, NBER Working Paper 31161. | **Kept, extended.** The record's publisher field adds the 2025 journal version "with a revised sample"; the page's figures (5,179 agents, 14%, 34%) are the working paper's, so the year should be the working paper's. | "(2023)" in both rows. |
| P7-S5-22 | 3 | S5 E10 `TOOLS` client-linked "New here", line 7787 | "on personal plans only" against FACTS `claude-personal-finance` (Pro, Max and Ultra; not Free, Team or Enterprise). | **Kept** (FACTS value re-read: "in beta on Pro, Max, and Ultra plans in the US only"; "it isn't available on Free, Team, or Enterprise plans"). | "on paid personal plans". |
| P7-S5-23 | 3 | Case 5 brief feedback, line 1958 | "You expected the kind of notice a custodian gives for a platform change" is an unsourced aside about custodian practice. | **Kept.** `runc5.js` t-brief wrong path prints it; no record. | "You expected more than two months." |
| P7-S5-24 | 3 | S5 READINGS card (generated, lines 4224 to 4230) | "The Wolfram essay and the Lee et al. study above" (line 4228): the Wolfram essay is cited only in Appendix E3's source line, so a core-only reader has nothing "above". | **Kept** (line 4228 re-read). | Change the empty-state text in `docs/next-term/readings.json` or `build-readings.mjs` and regenerate. |
| P7-S5-25 | 3 | S5 E11 lock rule (line 8199) | A typed question that matches no skill (the readout prints "no skill matched") cannot be committed as "none": the lock needs at least one tick. Session 5's s1 has a "None of them" control for the same case. | **Kept.** `empty:function(){return !qNow()\|\|!tick.get().length}`. | Add a "No skill" tick. |
| P7-S5-26 | 3 | S5 s8 reveal bullet, line 3933 | "from doing to stewarding": `designs/P6-session-5.md` lines 889 to 890 drop "stewarding" (say "overseeing"). | **Kept.** The paper's own phrase is "task stewardship" (`src-lee-cognitive` scope), so the only reason is P6's plain-word list. | "from doing to overseeing". |
| P7-S5-27 | 3 | `instructor-notes/session-5-teaching-aid.pdf` and `.htm` | Not re-exported from the rewritten `.md`; they describe the earlier page (the `.md` says so; handback open item 7). | **Kept.** Last commit to both `174690a` (2026-10-13); the `.md` `0e5fec9` (2026-12-10). | Re-export. |
| P7-S5-28 | 2 | `session-5-polls.md` Poll 2 (s1 "opens its second panel, The Gate and the Scorecard") and Poll 4 (s7 "opens its second panel, Rank the Reasons"); `session-5.md` run sheet rows "15 to 20 \| s1 ... \| 5 \| Poll 2" and "144 to 149 \| s7 ... \| 5 \| Poll 4", checkpoint "minute 20"; teaching aid items 4 and 9 | **Two polls run on optional panels the core minutes leave out.** Both panels are closed folds with stated times ("Optional: 3 minutes", "Optional: 2 minutes") outside the 45; the notes script both (Poll 2, then drag gate B and rule 2 and advance four times; Poll 4, then rank and lock). As scripted, s1 runs about 8.6 minutes and s7 about 7.4 against 5 each, the core about 51, and the first presenter starts near minute 21 by page measure (near 25 if sCase runs the 10 minutes the notes' own sCase script gives it) against the minute-20 checkpoint, whose fallback ("cut s1 to its first panel") comes after Poll 2 has already run. | New (second reviewer). `m.js`: s1 fold 363 words and "Optional: 3 minutes", s7 fold 165 words and "Optional: 2 minutes". Poll and run-sheet strings as quoted. Third reviewer: **corrected** (the finding stands, its minute does not): the second reviewer's s0 6.7 + sCase 6.8 + s1 8.6 = 22.1 counted the second call's minute twice ("Do this now: 4 minutes, two calls" already holds it); by measure 6.7 + 5.8 + 8.6 = 21.1. The notes' sCase script runs 1 + 3 + 1 + 2 + 2 + 1 = 10 minutes, which puts the first presenter near minute 25. Poll 2 and Poll 4 strings, the run sheet rows and the checkpoint re-read in `session-5-polls.md` and `session-5.md`. | Either move Poll 2 to s1's core task and Poll 4 to s7's sorter, or count the two panels in the core and cut elsewhere; then reprint the run sheet minutes. Instructor's choice. |
| P7-S5-29 | 3 | S5 s1 gate readout (line 5321, printed when gate A runs); E11 skill description (line 7979); s0 figure `aria-label` (line 4922) and its model-box stamps (`STAMPS`, line 4915) | Words P6 dropped (`designs/P6-session-5.md` lines 889 to 890, "pin, generation (say 'release')") are still on the page: "The pin did not know that."; "on the two newest model generations only"; "labelled with a model generation"; and the s0 ring's model box is stamped "GEN 1" to "GEN ?" (seen at 390). | New. `grep` and `words.js` (rendered text with every key shown: "generations only, scored against a five-check scorecard."). | "The gate did not know that."; "the two newest model releases"; "labelled with a model release"; stamps "RELEASE 1" or "R1" to "R?". |
| P7-S5-30 | 3 | S5 E11 source line (line 4136); `SOURCES.md` `src-anthropic-skills-best-practices` `retrieval_note` | Source dates and notes out of step: E11 says "Claude Code documentation, code.claude.com, opened 4 October 2026", while `src-claude-code-skills` was last fetched in full on 2026-10-27 (`last_retrieved`); and the best-practices record still says "No page cites this record yet", though Appendix E2 cites it (line 3791, footer line 4285). | New. Records as quoted. | "read 27 October 2026" on the page; drop the stale sentence from the record's note. |
| P7-S5-31 | 3 | `cases/case-5.html` lines 968 to 972 and 985, 1444, 1559 to 1566, 2078 to 2120 (Pass L, instructor answer 4) | **Removing `t-flag` touches six places C5-03 does not name** (section (g)): the panel (1559 to 1565) and its cue `gdeliv` (1566), the script with its Shift+U entry (2078 to 2120), the dead CSS (968 to 972, 985), the deliverable chip (8) and the 33-minute header (1444). The task carries about 2.8 measured minutes (panel and cue 163 visible words, plus its stated 2), not 2. | New (second reviewer). `grep` as listed in (g). Third reviewer: **corrected**. The second reviewer counted seven places, the seventh being "two facts that live only in the task's feedback". Neither lives only there: the deliverable's open fold says "The draft runs 190 words as shown here, against the 300 asked." (`cases/case-5.html` line 1606, `details.cf-det ... open` at 1589; the lesson copy at `session-5/index.html` line 3366), and the "ten-statement check" the feedback points to is that open fold, directly above the task. C5-04's fix survives. Measured with `r3/m.js`: deliverable 7.6 to about 4.8, page 31.4 to about 28.6 (the earlier 5.6 and 29.4 subtracted the stated 2 minutes only). `grep` for `t-flag`, `dlvPanel`, `gdeliv`, `cf-you` and `ck6` outside `docs/changes/` finds nothing else on Case 5's side; `scripts/inject-deliverable.mjs` does not copy the panel. | When Pass L removes the task, delete the cue and the CSS with the script, reprint the deliverable chip as 5 and the header as 30 minutes (chips 3, 6, 5, 12, 2, 2; measured 28.6), and keep line 1606's sentence, which now carries the 190-word count alone. |
| P7-S5-32 | 3 | S5 CSS line 946 (`.k{display:inline-block;width:10px;height:10px;...}`, the legend-swatch rule) against `.tg2.k` (lines 2539 to 2540); tags built at 5112, 5271, 5275, 7698, 8210 | **Every "key" tag renders as a 10 px box with its text spilling out of it**, at every width: the sCase key's "reason a", which spills over the line under it; the s1 calendar's "line 1 · stop date" (and 3, 5, 6) and, after a lock, "line N · called"; s5's effort bars "lowest" (all three core); E11's "called". The "no stop date" tags, which lack `.k`, render as proper outlined boxes beside them. | New (second reviewer, by eye at 390: `shots/mont/zoom-s1-tags.png`, `s5-u-s5-m1.png`). Case 5 has no global `.k` rule and is unaffected; Session 4 carries the same rule at its line 985. | Scope the swatch rule to its legend (for example `.lg .k` or `i.k`), or reset `width:auto;height:auto;margin` on `.tg2`. |
| P7-S5-33 | 3 | S5 s1 gate key (lines 5493 to 5494); E8 result lines (`writeOut`, lines 6414 to 6418) | **Sentences run together.** The s1 key prints "... B with 2 failed on none and shipped none.B with 2 is the only row ..." (two inline spans, no space). E8's result prints each broken input's name in bold straight into its why: "... the care-cost sentence removedNo care cost in the note ...", "... is not allowedTwo stories in ...", "... still in itThe name and account number ...". | New (second reviewer, by eye at 390: `s5-u-s1-m2.png`, `s5-u-s3-m0.png`; source as cited). | A space, or ": ", between the two spans in both places. |
| P7-S5-34 | 3 | S5 shared sorter progress line (line 4347, used by s7 and E3); E8 `judgeTile()` and `finish()` (lines 6388 to 6391, 6473; `TAG` line 6259); E9 re-run line (6960); s7 rank fold after the show | **Show paths grade the answer nobody gave.** After "Show the key without answering" (or Shift+U), s7's readout says "8 of 8 placed · 0 right. All placed." above "Key shown without an answer."; E8's tiles say "✗ broke: you missed it" and its caption "Called 0, 0 false alarms, missed 3" beside "Key shown without a prediction"; E9 says "You found 0 of the three in Appendix E8"; the s7 rank marks the untouched start order red and green. Decision 2's show opens the key; it does not score a blank. Same family as P7-S5-03 and P7-S5-13. | New (second reviewer, by eye at 390: `s5-u-s7-m0.png`, `s5-u-s7-m1.png`, `s5-u-s3-m0.png`, `s5-u-s4-m0.png`; source as cited). Third reviewer: **kept, extended** with two more. E1's show (`e1Show()`, lines 7474 to 7489) sets every beat to its planned time and calls `finish('')`, so the readout says "Your eight minutes · Total 8:00 against 8:00 (on the plan) · ON PLAN · Beats: 1 · 1:00 ✓ ... No beat ran over. No beat ran under." (`summary()`, line 7372; `r3/out-run5-1280.txt`, "t-sE1 show"), a talk nobody timed. E3's figure caption (line 6668) reads "10 of 10 placed · 10 right" after the show, while the progress line under it reads "10 of 10 placed · 0 right" (`r3/e3cap.js`, 1280 and 390; seen on the sE3 tiles after Shift+U). | On the show path: "8 shown by the key" in the sorter's progress line; E8's stamps "broke" and "passed" without "you"; no caption tally; drop E9's "You found" line when E8 was shown; leave the rank unmarked; E1 prints "The plan: 8:00" without "Your" or a verdict; E3's caption counts the learner's placements only. |
| P7-S5-35 | 3 | S5 E7 file sort, the placed-file rows (`.s2-pk`, two columns inside each zone) at 390 px | The two narrow columns of each placed row split file names and notes into fragments of three or four letters ("samp / les/ / samp / le- / inpu / t.xl / sx", "was / sampl / e / data"). Nothing overflows (`pkgrid.js`: grid 304 px in a 304 px column), but the row cannot be read. | New (second reviewer, by eye: `s5-u-s2-m1.png`). | Below about 480 px, stack the two columns, or let the name break only at "/" and ".". |
| P7-S5-36 | 3 | S5 core s5, the axis under the reveal: labels built at line 7541; CSS lines 2633 (`.s5ax .axends{display:flex;justify-content:space-between;...padding:2px 102px 0 200px}`) and 2634 (below 640 px, `padding:2px 102px 0 0`); scale `LO=-40, HI=60` (line 7521) and the zero line `.s5ax .axt .z{...left:40%...}` (line 2626) | **The axis labels run together on a phone, and "no change" never sits on the zero line.** At 390 px the three mono labels get a 222 px track and print as one run, "40% slower no change 60% faster", 2 px apart; at 641 px, just above the breakpoint, they are 6 px apart. At every width `space-between` puts "no change" at the middle of the row, while the zero line is drawn at 40% of the track (the scale runs from 40% slower to 60% faster): its centre sits 22 px right of the zero line at 390 and 55 px right at 1280, under the "faster" side. | New (third reviewer). `r3/axis.js` (label boxes at 390, 640, 641, 1280), `r3/axis2.js` (track 33 to 255, zero line 122, "no change" centre 144 at 390; track 539 to 1099, zero 764, label 819 at 1280); seen by eye in `r3/axis-390.png`, `r3/axis-1280.png` and `r3/zoom-s5-axis.png`. | Place each label at its value on the track (the end labels at 0% and 100%, aligned inward; "no change" centred at 40%), or below about 700 px print "-40%", "0" and "+60%"; or drop the middle label and let the zero line carry it. |
| P7-S5-37 | 2 | S5 Appendix E6 (`t-sE6`): `#e6Lock` (line 3812, `data-commit`); the Shift+U entry `REVEALS.push(function(){try{showKey()}catch(e){}})` (line 5729) against the show button's handler (line 5730); shared Shift+U handler (lines 4699 to 4714) | **After Shift+U, E6's row can still be locked beside its open key, and the lock earns the cue and the outline check.** Shift+U runs E6's `REVEALS` entry, which only draws the key: unlike the show button (line 5730), it does not set `locked` and `shownOnly` or disable anything. So "Lock my row" and "Show the key without answering" stay live under the open key; picking the five fields and locking prints "Locked. Your answer cannot change now." and "Your row · N of 5 fields ...", ticks cue ga6 and marks E6 done in the outline. Decision 2: Shift+U is one-way and earns nothing. The reference implementation's kit leaves 13 per-task show buttons enabled after the press as well (they earn nothing); Case 5 leaves none. | New (third reviewer). `r3/e6u.js` at 1280 and 390: after Shift+U `#e6Lock` and `#e6Show` enabled, key visible, cue not done, outline "todo 0/1"; five picks and the lock: "cue DONE ol done 1/1". `r3/ulive.js`: Session 5 has 16 controls live after the press (13 show buttons plus `s4Again`, `e6Lock`, `libSend`), Case 5 none; `r3/upress.js`: pressing each of the other 15 after Shift+U changes no cue and no outline check. | Make E6's `REVEALS` entry run the show button's path (draw the key, disable `#e6Show`, set `locked` and `shownOnly`, `paint()`). In the shared kit, have Shift+U disable every per-task show button and every lock whose key it opened, as Case 5's `wireLock` does, so Passes H to K copy the safe version. Add an outline-test step: Shift+U, then lock E6. |

## Per-task learner run

Paths: E = empty lock, R = right, W = wrong, S = show without answering, P = one further activation after the show.
Run at 1280 x 800 and 390 x 844 (deviceScaleFactor 1), trusted mouse clicks and keyboard only; results identical at both
widths. In every run: no console error or warning, no page error, no storage or cookie, no request beyond Google Fonts,
no horizontal page overflow. "Beside" = the reveal shows the learner's answer next to the key. Scripts `run5.js`,
`run5b.js`, `runc5.js`, `noop.js`; outputs `run5-1280.json`, `run5-390.json`, `run5b-1280.json`, `runc5-*.json`.
Second reviewer: all four re-run against head `959e338`; `out-run5-1280.txt` and `out-run5-390.txt` are byte-identical to
the first reviewer's, the Case 5 runs differ only in timings. Third reviewer (head `063bf36`, `r3/`): `run5.js` and
`run5b.js` at 1280 and `noop.js` at 1280 and 390 reproduce the table; `e6u.js`, `ulive.js` and `upress.js` add the
Shift+U column for E6 (P7-S5-37) and confirm no other control earns after the press; `e3cap.js` adds E3's caption.
`runc5.js` was not re-run (Case 5 unchanged since `0e5fec9`; its rows rest on the second reviewer's run and
`shiftu.js`).

| page | task | E | R | W | S | P | notes |
|---|---|---|---|---|---|---|---|
| S5 | s0 bridge (`t-s0`, core) | n/a (a pick locks) | 4 of 4, g1, check | each wrong option's own line; pick beside key | no cue, no check | **check** (Enter) | three options on items 1, 3, 4 (P7-S5-04) |
| S5 | sCase two calls (core) | names the missing part | gCase, check | specific, both calls | no cue, no check | none | call 1 shown + call 2 locked ticks gCase (P7-S5-02) |
| S5 | s1 stop dates (core) | names it, "None of them" offered | 4 of 4, g2, check | "0 of 4, with 2 false alarms", per line | no cue, no check | none | keys 1, 3, 5, 6 reproduce from FACTS |
| S5 | s1 gate builder (fold) | run control disabled | key table, "your pair" row | key table, "your pair" row | **invents "your pair"** | none | P7-S5-03, P7-S5-11 |
| S5 | E3 sorter | n/a | ga3, check | per item | no cue, no check; caption "10 right" over "0 right" | **check** | empty-bucket click at load earns the check; the caption P7-S5-34 |
| S5 | E4 five calls | n/a | ga4, check | per sentence | no cue, no check | none | sentence 5 key (P7-S5-07) |
| S5 | E7 beat 1 (`t-s2`) | n/a | g3 | partial run, no cue | no cue; status says "Done · all five choices read" | none | "Reading only" (P7-S5-09, P7-S5-13) |
| S5 | E7 file sort | n/a | 8 of 8 | bounces with why | "Key shown without an answer." | none | P7-S5-13 |
| S5 | E8 prediction (`t-s3`) | names it | g4, check | per tile | no cue, no check | none | |
| S5 | E9 fixes (`t-s4`) | n/a | g5, check | per break | no cue, no check | **g5 and check** | `choose()` unguarded |
| S5 | E2 three inputs | names it | ga2, check | set beside all six | no cue, no check | none | |
| S5 | E6 row and memory | names it | ga6, check | per field | no cue, no check | none after the show button; **after Shift+U the lock stays live and earns ga6 and the check** | memory show "Key shown." (P7-S5-10); P7-S5-37 |
| S5 | E1 clock | n/a ("Start the clock") | ga1 | partial run, no cue | no cue; readout "Your eight minutes ... ON PLAN" | none | "Reading only"; the show's readout P7-S5-34 |
| S5 | s5 clock + s8 pick (core) | names it, both | g6, 2 of 2 checks | "N points away", bars | no cue, no check | none | METR and Lee figures reproduce |
| S5 | s7 sorter (core) | n/a | g8, check | per moment | no cue, no check | **check** | empty-bucket click at load earns the check; touch tap and pointer drag both place |
| S5 | s7 ranking (fold) | lock accepts the start order | "you said 1st" per bar | "the top two were ..." | "no order locked" | none | Morningstar order reproduces |
| S5 | E10 wiring (`t-s6`) | n/a | g7 after five, check | bounces with why | no cue, no check | **check** | empty-port click at load earns the check |
| S5 | E11 ticks (`t-sLib`) | names it | check (gl needs four parts) | ticks beside routes | no cue, no check | none | "none" cannot be locked (P7-S5-25) |
| S5 | E11 proposals | n/a | 4 of 4 | bounces with why | key shown | none | shown proposals count toward gl (P7-S5-02) |
| S5 | sE5 votes and done line (core) | "Type one sentence first." | ga5, check | short sentence refused | no cue, no check | **check** (vote) | |
| C5 | brief slider | names it | gbrief | "N days away" | no cue | none | slider 6 px at 390 |
| C5 | two calls (`t-case`) | names it | gcommit | specific | no cue | none | call 1 shown + call 2 locked ticks gcommit |
| C5 | find the instruction (`t-flag`) | names it | gdeliv | specific | no cue | none | removed by Pass L (answer 4); see (g) |
| C5 | cost (`t-cost`) | names it | gbuilt | per amount | no cue | none | $0.15 reproduces (1,150 x $2/M + 390 x $10/M, x 24) |
| C5 | next step (`t-check`) | n/a (a pick locks) | gcheck | B shown beside pick | no cue | none | |
| C5 | your line (`t-next`) | "Type a line first." | gnext | ticks against the firm's lines | no cue | none | |

Keys re-derived (second reviewer, from the page's data and the records): bridge a, c, b, c; sCase step 2, reason a, 1
of 8; s1 lines 1, 3, 5, 6; s5 19% slower against 24% forecast and 20% believed (METR); s8 evaluation 55%, the lowest
of 72, 79, 69, 72, 76, 55 (`src-lee-cognitive` scope); s7 tool 1, 4, 6, 8 and you 2, 3, 5, 7; rank 32, 21, 17, 11, 10, 9
(`src-morningstar-fired` scope, 184 investors); E3's ten items against its five kinds (item 6, an unsupported answer from
a legal tool, is keyed "wrong passage"; "guessed" is arguable but the feedback explains the key); E8 breaks on inputs 2, 4
and 5 and E9's three checkable fixes match them (`S5INPUTS`, `S5FIXES`); E2 holds on the table input (input 6), which
passes on the built-on model and fails on the replacement; E6 date 12 November 2026, both ids, and the five fields;
E10's five pairs (the chat assistant and the plugin keyed to "the plan" with the vendor answer bounced with its why);
Case 5 $0.15. All match the teaching aid's answer line. Only E4 sentence 5 has a defensible second answer (P7-S5-07).

Shift+U on both pages: one-way, label as in (b), ignored in a text field, no cue or check at the press; all keys open
except P7-S5-17. Keyboard: 70 Tab stops on Session 5 and 69 on Case 5, every one with a visible focus ring. Links: no
in-page anchor without a target on either page; the relative links (`../cases/case-5.html`, `../session-5/index.html#sCase`,
`../index.html`, `../changelog/`) resolve; the gold appendix links open their hidden section (F13). Screens looked at, at
390 px: the six core sections at load, E10 after Shift+U, Case 5 brief, deliverable and built (first reviewer); the
second reviewer's tiles are listed under "Screens" below. Each section was also captured at load and after Shift+U
(`shots/`) and checked by the automated audit (clipping, overflow, small text, tap targets).

## Gate (read-only)

Run from the main checkout at head `959e338` with `NODE_PATH=$(npm root -g)`; output `p7-s5c/gate.txt`. Exit 0:
`inject-case --check`, `inject-deliverable --check`, `build-cardsort --check`, `build-appendix --check`,
`build-outline --check`, `build-readings --check`, `build-sources --check`, `build-unsourced --check`,
`case-inventory --report-check`, `facts/build-facts-md --check`, `verify-case`, `verify-sources --check`,
`verify-facts`, `verify-editorial`, `test-editorial-regions`, `test-case-viewer`, `verify-stamps`,
`test_live_console.js`, `docs/next-term/checks.mjs` (incl. "session-5 five workflow steps match cases/case-5.html",
"four reasons (WHY) match", "key (TRUTH/WHYOK) matches (1/a)", "session-5-polls.md holds exactly four polls"),
`docs/design/meridian/test-outline.mjs`, `verify-browser.mjs`. Exit 1, both environmental: `verify-migration.mjs` and
`verify-style.mjs` (run with `LESSON_BUILDER_SKILL` set: "PASS all 78 lesson documents current"), each failing only on
files under `.claude/worktrees/wf_*` (other passes' worktrees inside the main checkout). Em dashes: the only lines added
since `ac034d1` that carry one are the generated SOURCES fence comments, on both pages; the notes add none.
The working tree showed other files modified during this review (Case 1, Session 1 notes, SOURCES and its derived
files: the Case 1 editor's work, timestamped before these runs); this review wrote none of them.

Third reviewer: the same 23 scripts re-run from the main checkout with `NODE_PATH=$(npm root -g)`, output
`p7-s5c/r3/gate.txt`. The run started at head `063bf36` and the Session 1 editor committed `17e3a55` and `d976517`
(Session 1 and `docs/case-fact-inventory.md` only) while it ran; none of the five files under review changed. Exit 0:
every script the second reviewer lists, except `test-editorial-regions`. Exit 1, three:
- `test-editorial-regions.mjs`, T7 only: "session-1: classifier gives 1/41, baseline records 1/43". Re-run alone at `d976517`: the same. Commit `17e3a55` (Pass H) lowered Session 1's body-prose em dashes and records "T7 red by standing rule 11; baseline untouched". Session 1's, not Session 5's; T1 to T6, T8 and T9 pass.
- `verify-migration.mjs`: tests 1 to 3 fail only on files under `.claude/worktrees/wf_*`; 13 passed, among them 1c ("v4 Cole facts purged from the served surface").
- `verify-style.mjs`: without the skill path it stops at "restyle_sweep.py not found". Re-run with `LESSON_BUILDER_SKILL` set (`r3/verify-style.txt`): "PASS all 143 lesson documents current", and the one failure lists 20 files without the style fence, all under `.claude/worktrees/`.

`verify-browser.mjs`: "0 failure(s)", including Case 5's "Shift+U override visibly labelled (#ovr)" and 13b for both
pages. `git status --short` at the end showed only this findings file; later in the review `progress.md`,
`pass-handbacks.md` and `instructor-notes/session-0.1.md` also showed as modified (Pass H's work, committed at
`dbcbbe3`); this review wrote none of them, and at the end only this findings file differs from the head.

## P1 closure

`findings/P1-session-5.md` F01 to F39 and `findings/P1-case-5.md` C5-01 to C5-11, read against the current pages:
- Closed on the page: F01 to F10, F12, F13, F15 to F17, F19 to F38; C5-01, C5-02, C5-04 to C5-08 and C5-10. Two notes: F13 now has gold links that open a hidden appendix section (second reviewer: `#sE6` goes from `display:none` to `block`); F34's label is hidden below 860 px until pressed. **Corrected (third reviewer):** C5-04's fix (190 words) does not live only in the `t-flag` feedback: the deliverable's open fold states it (`cases/case-5.html` line 1606, "The draft runs 190 words as shown here, against the 300 asked.") and so does the lesson's copy (`session-5/index.html` line 3366), so it survives Pass L (P7-S5-31).
- Closed by a FACTS note: C5-09.
- Open by choice: F11 (t3 chips H, record M, as on Session 3; E10's survey chip is the same case); F18 and C5-11 (SVG text, closing pass, P7-S5-16).
- Open by instructor answer: F14 (bridge minutes); F39 (task count, answer 3 keeps one task per section; the room tally is P7-S5-19); C5-03 (answer 4: Pass L removes `t-flag` and rewrites `case-5.html` lines 1776 and 2117 and `session-5.md` line 58).

Second reviewer spot-checked F13, F14, F18, F34, F39, C5-03, C5-04 and C5-11 against the pages; the rest are carried
from the first reviewer's reading, the pages being unchanged since apart from line 4259. Third reviewer re-checked
C5-04 (corrected above), F34 (the label, `shiftu.js`), F18 and C5-11 (P7-S5-16), F39 (line 3287) and C5-03 (lines 1776
and 2117, `session-5.md` line 58) at head `063bf36`.

## Screens

390 x 844 tiles, captured by the second reviewer at head `959e338` (pages unchanged since) in
`/tmp/claude-0/s/941159040808/scratchpad/p7-s5c/shots/mont/` (65 tiles; "load" = as loaded, "u" = after Shift+U,
"m0" to "m2" = successive screens of one section). The second reviewer looked at the tiles cited in P7-S5-14, P7-S5-15
and P7-S5-32 to P7-S5-35. The third reviewer looked at every other Session 5 tile and every Case 5 tile after Shift+U,
plus its own captures:
- Session 5 at load: s1, s5, s7, sE5 (m0, m1) and the appendix menu (apx).
- Session 5 after Shift+U: s0 m0 to m2, s1 m0 and m1, sCase m0 and m1, s2 (E7) m0 and m2, s5 m0, s6 (E10) m1, sE1, sE2 m0 and m1, sE3 m0 and m1, sE4 m0 and m1, sE5 m0 and m1, sE6 m0 and m1, sLib (E11) m0 to m2, s3 (E8) m1, s4 (E9) m1, apx.
- Case 5 after Shift+U: brief, commit m0 and m1, deliverable m0 and m1, built m0 to m2, check, next.
- Own captures in `p7-s5c/r3/`: `zoom-s5-axis.png`, `axis-390.png` and `axis-1280.png` (the s5 axis), `combo-small.png` (the small Session 5 tiles side by side), `combo-c5-checknext.png` (Case 5's last two sections).

Seen, each now a row: Case facts, and the "Every key shown" label on Session 5, sitting over body text at the right
edge (P7-S5-14); Session 5's "line N · stop date", "reason a" and "lowest" tags spilling out of their 10 px boxes, while
Case 5's tags render as proper boxes (P7-S5-32); the bridge strip's crowded stops (P7-S5-15); small SVG labels in every
figure, including s1's gate figure in the fold (P7-S5-16, extended); the s5 axis labels running together (P7-S5-36,
new); E1's show readout "Your eight minutes ... ON PLAN" and E3's caption "10 of 10 placed · 10 right" over a progress
line reading "0 right" (P7-S5-34, extended); the ring's closing line "... and say what stays yours" under an objective
that ends otherwise (P7-S5-06, extended); E4's "In the package:" line for sentence 5 quoting the E9 fix (P7-S5-07,
extended). The sticky Outline bar across the top of some tiles is the capture's artefact (a full-page capture of a
fixed bar), not a page fault. Nothing else seen: no clipped control, no text over text apart from the above, no
overflow, and every reveal table in a marked scroll box.

## Not checked

- Touch drag with real touch events: tap-to-place (touch emulation) and pointer drag were exercised on s7; the other sorters (E3, E7 file sort, E10, E11, the s1 gate) by click-then-place and keyboard only.
- Screen-reader output beyond reading the `aria-label` and `aria-live` text.
- Browsers other than Chromium: only Chromium is installed in this container (`/opt/pw-browsers`).
- Sources online: no page was fetched. Claims were checked against the SOURCES records, FACTS rows, CASE.md and the findings quotes only.
- Polls in Zoom; the teaching aid `.pdf` and `.htm` content (stale by the builder's own note, P7-S5-27).
- Pass L's pending changes to Case 5 and the Session 5 notes.
- Third reviewer: `runc5.js`, `audit.js`, `f33.js` and `clock.js` were not re-run (Case 5 and the Session 5 files are unchanged since `0e5fec9` and `959e338`; their results are carried, and `shiftu.js`, `e6u.js`, `ulive.js` and `upress.js` cover the Shift+U and show paths again). The Case 5 tiles at load were not looked at again by eye (the first reviewer looked at the brief, deliverable and built at load; the after-Shift+U tiles show the same layout with the keys open).
- Session 1 was read from `git show` at heads `063bf36` and `d976517`, not from the working tree, because its editor was changing it during this review; the bridge check (d) rests on those commits.
- The SVG text size: two measures (box height, as the audit uses, and type size) give different counts (P7-S5-16); which one the closing pass should hold to is not settled here.
