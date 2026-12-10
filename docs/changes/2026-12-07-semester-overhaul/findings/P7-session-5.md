# P7 independent review: Session 5 and Case 5 (Pass G)

Read-only, 2026-12-10, branch `claude/semester-repo-overhaul-o2jcxo`, pages as committed in `0e5fec9` (unchanged since;
head `2f03120`). Pages: `session-5/index.html`, `cases/case-5.html`, `instructor-notes/session-5*.md`. Built by Pass G
(`progress.md`, `pass-handbacks.md` "Pass G"). Read against `agent-brief-P8.md` including the instructor answers of
2026-12-10 (commit `24b316b`). Scripts and dumps: `/tmp/claude-0/s/941159040808/scratchpad/p7-s5b/` (the earlier
reviewer's scripts in `p7-s5/` were reused where sound). Severity: 1 blocks a class, 2 wrong or misleading, 3 polish.

## Summary

1. Counts: **0 at severity 1, 8 at severity 2, 19 at severity 3.** Nothing blocks the class; both pages load clean at 1280 and 390 px (no console or page error, no storage, no request beyond Google Fonts, no page-level overflow).
2. The control standard holds at the moment of every lock and every show, but **the reference implementation leaks outline checks** (P7-S5-01): one click on an empty bucket or port earns a check at load, and after Show or Shift+U one more click earns it on six tasks (and cue g5 on E9). Three multi-part cues also count a part the learner only showed (P7-S5-02). Passes H to L copy this code (standing rule 2), so fix it here first.
3. The core re-measures at **43.3 minutes** (43.6 with SVG labels; the builder's 43.8 reproduces), but four chips misstate their section (s0 6.7 / 5, s5 6.1 / 5, sE5 16.4 / 15, sCase 5.8 / 10): re-chip s0 7, sCase 7, s1 4, s5 6, s7 5, sE5 16 (P7-S5-08). No core fold hides anything a timed task needs.
4. The page and its notes disagree with two instructor answers of 2026-12-10: the break is 15, not 10 (P7-S5-05), and the bridge named as the reference has three options on three of its four items, no pointers to the earlier pages and no poll line (P7-S5-04). The objective is printed one way and spoken another (P7-S5-06).
5. Keys reproduce from CASE, FACTS and SOURCES (calendar rows, bridge, s1, s5, s7, Case 5 cost and counts) except Appendix E4 sentence 5, whose option label contradicts its key (P7-S5-07); the s1 gate's show path calls the key's pair "your pair" (P7-S5-03). Checks (c) to (f): calendar rows match FACTS; the four bridge items rest on Sessions 1 to 4's cores; the three handoff paragraphs agree and are clean; the Regulation S-P sentence matches `src-regsp` and Session 4. Of the P1 findings, all are closed except F11, F14, F18, F39, C5-03 and C5-11, each held open by choice or by an instructor answer.

## (a) Minutes, re-measured in Chromium

Method (P8 Decision 1, "the reviewers' way"): headless Chromium, 1280 x 800, page as loaded (tier bar "+ Standard"
and "Core only"); every top-level section; words counted only in text nodes that are rendered and not inside a closed
`details` (a closed fold's summary line is counted), before any lock; screen-reader-only text excluded; SVG labels
counted separately; minutes = words / 200 + every stated task time visible at load. Forcing every `details` closed gives
identical counts (no core fold is open at load). Script `m.js`, output `m-session_5_index_html-1280-core.json`.

| section | chip | words visible | SVG words | stated task min | measured | words in closed folds | words hidden until a lock |
|---|---|---|---|---|---|---|---|
| s0 (objective + bridge) | 5 | 530 | 0 | 4 | **6.7** | 744 | 186 |
| sCase | 10 | 358 | 0 | 4 (+1: "Second call: 1 minute" appears after lock 1) | **5.8** (6.8 with call 2) | 765 | 321 |
| s1 | 5 | 366 | 0 | 2 | **3.8** | 363 | 126 |
| s5 | 5 | 420 | 0 | 4 (2 + 2) | **6.1** | 184 | 390 |
| s7 | 5 | 327 | 47 | 3 | **4.6** (4.9 with SVG) | 165 | 58 |
| sE5 | 15 | 460 | 13 | 14 (12 + 2) | **16.3** (16.4 with SVG) | 0 | 218 |
| **core** | **45** | | | | **43.3** (43.6 with SVG; 44.6 with call 2) | | |

The builder's 43.8 reproduces to within 0.5 minute, and its s0, sCase and sE5 figures match exactly. But **s5 also
measures over its chip (6.1 against 5)**; the handback names only s0 and sE5. About 25 of s0's 530 words are page chrome
that sits inside s0 (the course line, the three total tiles, the tier bar); without them s0 is 6.6.

Appendix (Core only off, "+ Advanced"): E3 8.3 / 8, E4 6.7 / 7, E7 10.7 / 11, E8 4.9 / 5, E9 6.7 / 7, E2 7.3 / 7,
E6 9.7 / 10, E1 10.9 / 11, E10 6.8 / 7, E11 10.0 / 10 (with SVG labels). Sum 82.0 against the printed 83: every
appendix chip is within half a minute of its measure. Case 5 (no `.do` lines; stated times read from the gold labels:
1, 4 incl. call 2, 2, 1, 1, 1): brief 3.3 / 3, commit 5.7 / 6, deliverable 7.6 / 8, built 11.4 / 12, check 1.7 / 2,
next 1.7 / 2; total 31.4 against the printed 33.

Folds. No core fold hides anything a learner needs for a timed task: the bridge items are self-contained; sCase's two
calls need only the five steps and the count prompt (the documents 5A and 5B in the closed DELIVERABLE fold come after
both calls); s1's six lines carry their own ids; s5's two tasks carry their own data; s7's sorter is complete without
the ranking fold; sE5 has no fold. What the folds hold is optional (the gate builder, the own-task timer, the ranking)
or reference (the Coles in two lines, Part 2, the glossary). One judgment remains for the instructor: s0's "Part 2" fold
is how the final talk runs, in the session where the talk happens.

Re-chipping recommended (keeps 45, every chip within 0.7 of its measure): **s0 5 to 7, sCase 10 to 7, s1 5 to 4, s5 5
to 6, s7 stays 5, sE5 15 to 16**. If the bridge is held to PEDAGOGY 4's "7 min" row instead of its stated 4, s0 measures
about 9.7 and the core cannot stay at 45 without a cut elsewhere (instructor question). The named discussion's own
stated time is 12 minutes (the 2-minute done line is the closing check), under PEDAGOGY 4's 15 to 20; measured with the
case text that opens after the first vote it is about 14.6.

## (b) to (f), in brief

**(b) Control standard (agent-brief-P8.md Decision 2; P7-cohesion e.3).** Bullet by bullet, both pages, every task (17
task roots and their second steps on Session 5, six tasks on Case 5):
- One lock behaviour on an incomplete answer: met. Every lock is live and an empty press writes a status line naming what is missing and the other button. Wording is one family ("Lock both", "Lock my ticks / guess / pick / count / three / row / prediction / order", "Lock and compare"). Exceptions, both severity 3: E1's commit is "Start the clock", and the s1 gate builder's "Advance the model" stays disabled until both slots are filled (P7-S5-09, P7-S5-11).
- Show control on every task, opening the key for good: present everywhere: 24 show controls across Session 5's task roots and their second steps, and one on each Case 5 task; both buttons disable on the show. At the moment of the show nothing is earned. Afterwards: **not met** (P7-S5-01, P7-S5-02), and the s1 gate's show invents a pair (P7-S5-03).
- Shift+U one-way with a label: met on both pages. Label "Shift+U: show every key", then "Every key shown"; a second press changes nothing; ignored in a text field; no cue or check at the press. The label is visible from 860 px up on Session 5 (hidden at 859 and 390 before the press, as e.3 accepts) and above 860 px on Case 5 (hidden at exactly 860, a one-pixel difference between the two reference pages). After a press below 860 px it appears bottom-right over body text, stacked above Case facts (P7-S5-14). After the press a click can still earn a check (P7-S5-01).
- Commit through any on-page route earns its check, and nothing calls `.click()` on a commit control: met. The only scripted clicks are E11's Enter key pressing Send after the lock (line 8227; Send is not a commit control) and Case 5's case-facts opener (line 1971). Keyboard routes (slider arrows, Enter on buttons) earn their checks.
- No reveal table hides a column in an unmarked scroll box at 390 px: met. Every overflowing box carries "Wider than the screen" and `tabindex="0"` (cf-lw, s1GFig, s3Fig, s4Flow, s6Fig, libFig, e5Fig; Case 5's log and prompt blocks). The generated case-viewer tab strip scrolls unmarked, but it is navigation, not a table.
- Tap targets 40 px on pick rows and mini buttons: met for pick rows and buttons. Below 40 px: the range inputs (6 px boxes), E10's SVG ports (36 px) and the shared Case facts button (29 px) (P7-S5-14).

**(c) Retirement calendar.** Every `LIFE` row matches `claude-model-lifecycle-table-2026-12`, and the three `OAI` groups
match `openai-api-deprecations-early-2027`, including dates, ids and the undated `claude-opus-4-5` covered by the Opus
4.5 notice (deprecated 2026-11-23, retires 2027-01-22: 60 days, as s1 says; Sonnet 4.5 61). The rows are a hand copy
inside the page with no validator, and the four Mythos rows are left off with no caption saying so (P7-S5-18). Opened
after a listed date passes (11 December 2026, 14 January, 22 January or 26 February 2027), the page still prints
"as of 7 December 2026" and the future tense for that row until `AS_OF` is moved; it is not wrong, because every status
names its date, but it is stale in the room unless the week-before step is done (handback open item 8). The typed
"read 7 December 2026" in the s1, E2, E6 and E10 source lines does not follow `AS_OF`.

**(d) Bridge rests on the earlier cores.** Pass: item 1 on Session 1's core (s9, sampling), item 2 on Session 2's
core (s6b, the four parts and "Context"), item 3 on Session 3's core (s6, the 2024 memo against the amended plan,
line 1921), item 4 on Session 4's core (s7, the record). Each key is the answer that page gives today.

**(e) Grading, due-date, submission and LMS wording.** The three handoff paragraphs (Session 2 line 2593, Session 4
line 5140, Session 5 line 3595) carry the same reworded sentence and are clean. Case 5 is clean. Left on Session 5: the
s0 fold summary "(what you hand in and how the talk runs)" (line 3210, added in `0e5fec9`) and the instructor-facing
room-tally label (line 3287) (P7-S5-19, P7-S5-20). "Nothing is assigned after the last session" in the generated
readings card negates assignment and is left alone.

**(f) Regulatory sentences.** E10's note-taker card: "Regulation S-P puts the duty to oversee a service provider on the
firm, and this lesson treats an AI vendor under contract as one" (M, applied). It matches `src-regsp`'s scope (written
policies and procedures for oversight of service providers, 248.30(a)(5)(i)) and the sentence Session 4 carries. No
72-hour quotation appears on Session 5, Case 5 or the Session 5 notes, so the early-closing FACTS value
`reg-sp-compliance` is not quoted here. No FINRA sentence is on either page. The footer marks `src-regsp` H while the
chip says "M, applied", the course's convention for an applied reading.

## Findings

| id | sev | where | what | evidence | proposed fix |
|---|---|---|---|---|---|
| P7-S5-01 | 2 | `session-5/index.html`: generated OUTLINE fence `hit()` (lines 8840 to 8937); the `data-commit-in` holders s0 (3159), sE3 (3509), s4/E9 (3710), s7 (3979), s6/E10 (4030), sE5 (4147); E9 `choose()` (around 6950, `mark('g5')` line 6972) | **The outline check is earned without a commit.** (1) At load, one click on an empty bucket or port with nothing in hand marks the section done: s7 (core), E3, E10 (destination chip or port). (2) After "Show the key without answering", or after Shift+U, one further activation earns the check on every `data-commit-in` task except E4: the s0 bridge (Enter on an `aria-disabled` option), s7, E3, E10, sE5 (mouse), and E9 (mouse), where the click also ticks cue g5. This breaks Decision 2's "earns no outline check" for the show and for Shift+U. Handback item 5 says a shown key earns nothing; `test-outline.mjs` passes because it tests only `data-commit` locks. Standing rule 2 makes Passes H to L copy this. | `noop.js`: "s7 bucket, no moment in hand: outline done 1/1, 0 of 8 placed"; same for E3 and both E10 routes. `run5.js` post-show probe, identical at 1280 and 390: s0, sE3, s7, s6, sE5 to "ol done 1/1"; s4 "cue DONE ol done 1/1"; sE4 stays "todo". | In the outline generator (`scripts/build-outline.mjs`, then regenerate every page): skip targets that are `:disabled` or `[aria-disabled="true"]`, and ignore `data-commit-in` activations while the holder carries `data-empty`. In the page kit: keep `data-empty` on a sorter's holder until its first placement lands; set it for good in the show path and in Shift+U. Guard E9 `choose()` with its shown or locked state. Add two outline-test steps: click an empty bucket; click after the show. |
| P7-S5-02 | 2 | S5 `sCase` (`mark('gCase')` line 5183); Case 5 `t-case` (`lk2` line 2060, gate `gcommit`); S5 E11 `gate()` (around line 8151) with `govShow` (line 8305) | **A work-along cue counts a part the learner only showed.** gCase and Case 5's gcommit ("Lock a step and a reason, then lock a count out of eight") tick when call 1 was opened with "Show the key without answering" and only call 2 was locked. E11's `gl` ("... and place all four proposals") ticks after the proposals were placed by their show control, once the learner locks, sends a second question and pushes. Decision 2: a shown key earns no work-along cue. | `noop.js`: Case 5 after `#c5Skip`, a count and `#c5Lock2`: cues `["gcommit"]`; Session 5 the same: gCase DONE. `run5b.js` "libGov cueleak": lock, proposals shown, second question, push: `gl` DONE. | Record per part whether the learner answered (call 1's `go(ans)`; each proposal placed by the learner), and mark the cue only when every part was answered. `govShow` must not set `placedAll`. |
| P7-S5-03 | 2 | S5 s1 fold "The Gate and the Scorecard": `gShow()` lines 5521 to 5527, `showKey()` lines 5482 to 5496 | **The show path invents the learner's answer.** "Show the key without answering" (and Shift+U) resets the card, places gate B and rule 2, advances four steps and then prints "B + 2 · your pair", "Done: B with 2" and "Your pair shipped no change nobody saw." A learner who had placed one slot loses it. The key should stand beside nothing. | `run5b.js` "s1G show": key row "B + 2 · your pair"; label "Done: B with 2. Start again to try another pair." | On the show path build the table without setting `slot`, write "Key shown without a pair chosen", and leave any placed slot as it was. |
| P7-S5-04 | 2 | S5 s0 bridge (`BRIDGE`, lines 4837 to 4867; `BUSE` line 4836; gap line 4875); `instructor-notes/session-5.md` line 64 (Poll column "none"); `session-5-polls.md` | **The bridge named as the reference does not meet instructor answer 2.** Items 1, 3 and 4 offer three options, not four. Wrong-option feedback names the misconception but does not point to where the earlier page teaches it (only 1b mentions "Session 2"); the end line sends a miss to this page's appendices ("comes back in Appendices E8 and E3"). The notes give the bridge no poll line with a decision rule. The editor is building the Session 0.1 and 1 bridges from this one now. | Page at 390 (`shots/mont/s5-load-s0-m0.png`): options a to c, a to d, a to c, a to c. Notes run sheet row "0 to 5 ... \| none". | Add a fourth diagnostic option to items 1, 3 and 4; end each wrong option's feedback with the earlier page and section ("Session 1, section 09"); add a bridge poll line and rule to the polls file and the run sheet. Or the instructor rules that three options is acceptable, and the brief says so before Passes H to L copy it. |
| P7-S5-05 | 2 | S5 minutes table, lines 4259 to 4260 ("Break ... 15", "Reserve ... 15"); `session-5.md` run sheet line 23 ("72 to 87 \| Break \| 15") and checkpoints line 31; `session-5-teaching-aid.md` item 6 ("Min 72 · break (15)") | **Break is 15 against instructor answer 1** ("Break: 10 minutes on every page and every note"). | Strings as quoted. | Break 10 on the page table, the run sheet and the teaching aid. Give the 5 minutes to the reserve (20) or the buffer, and shift block 2 and every later row and checkpoint by 5. |
| P7-S5-06 | 2 | S5 s0 Objective (line 3157); s0 frame bullet "This session's four verbs" (line 3192); `session-5.md` line 9; teaching aid item 2 | **The objective is printed one way and spoken another.** Printed: "... what change you can defend, and which written test will notice when the model under it changes". The four-verbs bullet two panels lower, the spoken objective and the teaching aid end "say what no tool can do" or "say what stays yours". The panel labelled "Session 5's one thing" then lists four verbs. | Strings as quoted. | One objective in all four places; the printed one matches what the pass rebuilt the core around (the gate and the scorecard). Let the instructor choose. |
| P7-S5-07 | 2 | S5 Appendix E4, `SENT` (lines 7044 to 7053) and `OPT` (line 7054) | **A defensible second answer.** Sentence 5 ("I changed the readme.txt so the client's name is replaced before the paste, and I rejected any brief with an eight-digit number") is keyed (a) "Understood: that is how I built it". The builder did not build it that way. (c) "My package failed them: it never said" is the literal fit, because the package never said to strip the name. Sentence 2 (a break on a missing line, keyed a) is borderline the same way. Pre-existing (`cadaeee`), not changed by Pass G. | Option labels and keys as quoted; the E4 lede says "Three things can be true of each sentence". | Relabel (a) "Understood: they read it right, or improved it". Or rekey sentence 5 as (c): "Package gap, and they fixed it: adopt the fix". |
| P7-S5-08 | 2 | S5 eyebrow chips of s0, sCase, s1, s5, sE5; the minutes table; the run sheet and teaching aid minutes | **Four chips misstate their section** at 200 wpm plus stated task time: s0 6.7 / 5, s5 6.1 / 5 (not named in the handback), sE5 16.4 / 15, sCase 5.8 / 10. The core total is honest (43.3 against 45). | Table (a); `m.js` output. | Re-chip s0 7, sCase 7, s1 4, s5 6, s7 5, sE5 16 (still 45), and carry the figures into the minutes table, run sheet and teaching aid. |
| P7-S5-09 | 3 | S5 E7 (`t-s2`, line 3597) and E1 (`t-sE1`, line 3849) | Neither task root has `data-commit` or `data-commit-in`, so the outline lists both as "Reading only" (11 min) though each holds tasks; E1's commit is "Start the clock". | `run5.js`: "ol none 11 min" on every path. | Mark the E7 lock route and E1's start (or a final lock) as commits. |
| P7-S5-10 | 3 | S5 cues g3 (line 3661, `mark('g3')` line 6006) and ga6 (line 3839, line 5719); E6 memory show (line 5772) | The cue text asks for more than its rule checks. g3 ticks after beat 1, though its text names the copy and the file sort. ga6 ticks on the row lock, though its text adds "place the five memory entries". E6's memory show writes "Key shown." instead of the standard line. | `run5.js` right paths; cue texts as quoted. | Match each text to its rule, or the rule to its text; use the standard show string. |
| P7-S5-11 | 3 | S5 s1 gate builder, `#s1Adv` (line 3472) | The run control is disabled until both slots are filled. The status line next to it names what is missing ("Both slots are empty."), but the reference standard keeps controls live and answers the press. | `run5b.js` "s1G empty". | Keep it enabled; on an incomplete press, write which slot is empty. |
| P7-S5-12 | 3 | S5 bridge show path (line 4899); S5 sCase and Case 5 count feedback (S5 5179, Case 5 2069) | The show path prints "Shown without an answer. Right. That is why ...". An exact count of 1 of 8 is told "Close." | Strings at the lines named. | Drop the leading "Right." on the show path; give g === 1 its own line ("Exactly. ..."). |
| P7-S5-13 | 3 | S5 E7 file sort (`s2Pk`), E11 proposals (`libGov`) | Bounce designs: a wrong place bounces, so the key cannot show the learner's misses beside it (only a bounce count). E7's show path writes the learner's "Done. Before ... After ..." summary and a ✓ line as if the files were placed. | `run5b.js` "s2Pk show", "libGov show". | Keep the bounce, list the first wrong place per item beside the key, and give the show path its own summary. |
| P7-S5-14 | 3 | 390 px: S5 `#s1Day`, `#s5Guess`, `#s8Tool`, `#s8Self`, `#s5m_*`; Case 5 `#brDay`; E10 `.s6-port`; shared `#caseBtn`; `#ovr` after a press | Range inputs are 6 px boxes (arrow keys work); E10 ports 36 px; Case facts 29 px. Case facts, and the "Every key shown" label after a press, sit over body text at the right edge. Session 5 shows the label at exactly 860 px; Case 5 hides it. | `audit.js` small-target list; `shots/mont/s5-u-s6-m0.png`, `s5-load-sCase-m0.png`. | Give range inputs a 40 px hit box; ports 40 px; pad the column's right edge or move the two fixed controls; one breakpoint for both pages. |
| P7-S5-15 | 3 | S5 bridge strip (`#bridgeStrip`) at 390 px | "1 Predicts" overflows its cell into the next; the stop labels are 10.75 px monospace and wrap word by word. | `shots/zoom-s0-strip.png`. | Let the strip wrap to two rows under about 400 px, or shorten the labels. |
| P7-S5-16 | 3 | SVG figures at 390 px: core s7 (13 labels) and sE5 (11), and s0, E3, E4, E7, E9, E1 (31), E10, E11; Case 5 map | Text renders under 10 px (P1 F18 and C5-11, still open by the handback's choice). | `audit.js` svgText; screenshots. | As P1 F18: the shared figure kit (closing pass). |
| P7-S5-17 | 3 | S5 Shift+U handler (lines 4699 to 4714) | Shift+U opens `.fold` and `.keyhide` only. `#s5Key` stays closed inside `details.s5-more` "What each trial measured", and the lesson's copies of Documents 5A and 5B (`cf-det`) stay closed, while Case 5's Shift+U opens `cf-det`. | `f33.js` closed-details list after the press. | Open `details.s5-more` and `.cf-det` too, as Case 5 does. |
| P7-S5-18 | 3 | S5 calendar data `LIFE` and `OAI`, `AS_OF`; s1, E2, E6, E10 source lines | The rows are a hand copy of FACTS with no validator. The four Mythos rows are omitted with no caption. Status words are fixed to `AS_OF`, but the typed "read 7 December 2026" source dates are not. | Section (c). | Generate the rows from FACTS (or add a verify step comparing them); add "Mythos models not shown"; print the read dates from `AS_OF`. |
| P7-S5-19 | 3 | S5 sCase, line 3287 | "The room, in a live session · type the poll counts for call 1 and call 2" is an instructor control on a served page (CLAUDE.md: no text addressing the instructor). P1 F39 in part. | String. | Word it for any reader ("Counts from a group, if you have them"), or move the tally to the notes. |
| P7-S5-20 | 3 | S5 s0 fold summary, line 3210 | "(what you hand in and how the talk runs)": submission wording on a served page (CLAUDE.md; standing rule 7), added in `0e5fec9`. Rated as Session 4's "Upload" row (S4-P7-22). | String. | "(the package, the talk and the response)". |
| P7-S5-21 | 3 | S5 s5 trial rows, lines 7513 to 7514 | "Brynjolfsson, Li and Raymond (2025)", while the s5 source line and SOURCES `src-brynjolfsson` (published 2023) say 2023, NBER Working Paper 31161. | Strings. | "(2023)" in both rows. |
| P7-S5-22 | 3 | S5 E10 `TOOLS` client-linked "New here", line 7787 | "on personal plans only" against FACTS `claude-personal-finance` (Pro, Max and Ultra; not Free, Team or Enterprise). | FACTS value. | "on paid personal plans". |
| P7-S5-23 | 3 | Case 5 brief feedback, line 1958 | "You expected the kind of notice a custodian gives for a platform change" is an unsourced aside about custodian practice. | String; no record. | "You expected more than two months." |
| P7-S5-24 | 3 | S5 READINGS card (generated, lines 4224 to 4230) | "The Wolfram essay and the Lee et al. study above": the Wolfram essay is cited only in Appendix E3's source line, so a core-only reader has nothing "above". | Grep. | Change the empty-state text in `docs/next-term/readings.json` or `build-readings.mjs` and regenerate. |
| P7-S5-25 | 3 | S5 E11 lock rule (around line 8199) | A typed question that matches no skill (the readout prints "no skill matched") cannot be committed as "none": the lock needs at least one tick. Session 5's s1 has a "None of them" control for the same case. | `empty:function(){return !qNow()\|\|!tick.get().length}`. | Add a "No skill" tick. |
| P7-S5-26 | 3 | S5 s8 reveal bullet, line 3933 | "from doing to stewarding": P6-session-5 line 890 says to write "overseeing". | String. | "from doing to overseeing". |
| P7-S5-27 | 3 | `instructor-notes/session-5-teaching-aid.pdf` and `.htm` | Not re-exported from the rewritten `.md`; they describe the earlier page (the `.md` says so; handback open item 7). | File dates 7 Dec. | Re-export. |

## Per-task learner run

Paths: E = empty lock, R = right, W = wrong, S = show without answering, P = one further activation after the show.
Run at 1280 x 800 and 390 x 844 (deviceScaleFactor 1), trusted mouse clicks and keyboard only; results identical at both
widths. In every run: no console error or warning, no page error, no storage or cookie, no request beyond Google Fonts,
no horizontal page overflow. "Beside" = the reveal shows the learner's answer next to the key. Scripts `run5.js`,
`run5b.js`, `runc5.js`, `noop.js`; outputs `run5-1280.json`, `run5-390.json`, `run5b-1280.json`, `runc5-*.json`.

| page | task | E | R | W | S | P | notes |
|---|---|---|---|---|---|---|---|
| S5 | s0 bridge (`t-s0`, core) | n/a (a pick locks) | 4 of 4, g1, check | each wrong option's own line; pick beside key | no cue, no check | **check** (Enter) | three options on items 1, 3, 4 (P7-S5-04) |
| S5 | sCase two calls (core) | names the missing part | gCase, check | specific, both calls | no cue, no check | none | call 1 shown + call 2 locked ticks gCase (P7-S5-02) |
| S5 | s1 stop dates (core) | names it, "None of them" offered | 4 of 4, g2, check | "0 of 4, with 2 false alarms", per line | no cue, no check | none | keys 1, 3, 5, 6 reproduce from FACTS |
| S5 | s1 gate builder (fold) | run control disabled | key table, "your pair" row | key table, "your pair" row | **invents "your pair"** | none | P7-S5-03, P7-S5-11 |
| S5 | E3 sorter | n/a | ga3, check | per item | no cue, no check | **check** | empty-bucket click at load earns the check |
| S5 | E4 five calls | n/a | ga4, check | per sentence | no cue, no check | none | sentence 5 key (P7-S5-07) |
| S5 | E7 beat 1 (`t-s2`) | n/a | g3 | partial run, no cue | no cue | none | "Reading only" (P7-S5-09) |
| S5 | E7 file sort | n/a | 8 of 8 | bounces with why | "Key shown without an answer." | none | P7-S5-13 |
| S5 | E8 prediction (`t-s3`) | names it | g4, check | per tile | no cue, no check | none | |
| S5 | E9 fixes (`t-s4`) | n/a | g5, check | per break | no cue, no check | **g5 and check** | `choose()` unguarded |
| S5 | E2 three inputs | names it | ga2, check | set beside all six | no cue, no check | none | |
| S5 | E6 row and memory | names it | ga6, check | per field | no cue, no check | none | memory show "Key shown." (P7-S5-10) |
| S5 | E1 clock | n/a ("Start the clock") | ga1 | partial run, no cue | no cue | none | "Reading only" |
| S5 | s5 clock + s8 pick (core) | names it, both | g6, 2 of 2 checks | "N points away", bars | no cue, no check | none | METR and Lee figures reproduce |
| S5 | s7 sorter (core) | n/a | g8, check | per moment | no cue, no check | **check** | empty-bucket click at load earns the check |
| S5 | s7 ranking (fold) | lock accepts the start order | "you said 1st" per bar | "the top two were ..." | "no order locked" | none | Morningstar order reproduces |
| S5 | E10 wiring (`t-s6`) | n/a | g7 after five, check | bounces with why | no cue, no check | **check** | empty-port click at load earns the check |
| S5 | E11 ticks (`t-sLib`) | names it | check (gl needs four parts) | ticks beside routes | no cue, no check | none | "none" cannot be locked (P7-S5-25) |
| S5 | E11 proposals | n/a | 4 of 4 | bounces with why | key shown | none | shown proposals count toward gl (P7-S5-02) |
| S5 | sE5 votes and done line (core) | "Type one sentence first." | ga5, check | short sentence refused | no cue, no check | **check** (vote) | |
| C5 | brief slider | names it | gbrief | "N days away" | no cue | none | slider 6 px at 390 |
| C5 | two calls (`t-case`) | names it | gcommit | specific | no cue | none | call 1 shown + call 2 locked ticks gcommit |
| C5 | find the instruction (`t-flag`) | names it | gdeliv | specific | no cue | none | removed by Pass L (answer 4) |
| C5 | cost (`t-cost`) | names it | gbuilt | per amount | no cue | none | $0.15 reproduces (1,150 x $2/M + 390 x $10/M, x 24) |
| C5 | next step (`t-check`) | n/a (a pick locks) | gcheck | B shown beside pick | no cue | none | |
| C5 | your line (`t-next`) | "Type a line first." | gnext | ticks against the firm's lines | no cue | none | |

Shift+U on both pages: one-way, label as in (b), ignored in a text field, no cue or check at the press; all keys open
except P7-S5-17. Keyboard: 70 Tab stops on Session 5 and 69 on Case 5, every one with a visible focus ring. Screens
looked at, at 390 px: the six core sections at load, E10 after Shift+U, Case 5 brief, deliverable and built. Each
section was also captured at load and after Shift+U (`shots/`) and checked by the automated audit (clipping, overflow,
small text, tap targets).

## P1 closure

`findings/P1-session-5.md` F01 to F39 and `findings/P1-case-5.md` C5-01 to C5-11, read against the current pages:
- Closed on the page: F01 to F10, F12, F13, F15 to F17, F19 to F38; C5-01, C5-02, C5-04 to C5-08 and C5-10. Two notes: F13 now has gold links that open a hidden appendix section; F34's label is hidden below 860 px until pressed.
- Closed by a FACTS note: C5-09.
- Open by choice: F11 (t3 chips H, record M, as on Session 3); F18 and C5-11 (SVG text, closing pass, P7-S5-16).
- Open by instructor answer: F14 (bridge minutes); F39 (task count, answer 3 keeps one task per section; the room tally is P7-S5-19); C5-03 (answer 4: Pass L removes `t-flag` and rewrites `case-5.html` lines 1776 and 2117 and `session-5.md` line 58).

## Not checked

- Touch input: drags were exercised as click-then-place and keyboard, not with finger or mouse drag on every sorter.
- Screen-reader output beyond reading the `aria-label` and `aria-live` text.
- Browsers other than Chromium.
- Sources online: no page was fetched. Claims were checked against the SOURCES records, FACTS rows, CASE.md and the findings quotes only.
- Polls in Zoom; the teaching aid `.pdf` and `.htm` content (stale by the builder's own note).
- The full pre-push gate: not run. `docs/design/meridian/test-outline.mjs` was run: every Session 5 step passes. It does not test sorters, empty-bucket clicks or clicks after a show.
- Thirty-odd of the 390 px tiles were checked only by the automated audit, not by eye (listed under the run table).
- Pass L's pending changes to Case 5 and the Session 5 notes.
