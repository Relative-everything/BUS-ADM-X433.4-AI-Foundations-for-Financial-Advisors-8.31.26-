# Pass L hand-back: fix pass for Session 5 and Case 5

Branch `overhaul/pass-L`, from `959e338`; page work ends at `1ce99ca`, these records in the commit after it.
Nothing pushed. Six editors worked the branch in turn, five of them stopped by a usage limit; the worktree
moves (`wf_5d60ff2f-96e-3`, stale, then `wf_1e9b5b06-e2f-2`, `wf_e523d3cb-f9c-2`, `wf_98de2fd7-384-1`,
`wf_59eca46d-09b-1` and `wf_687ae35f-73c-1`) are recorded in `passes/pass-L-progress.md`. Each WIP commit
(c3473ee, 164e474, 0bd0dad, 1ce99ca) was reviewed by the next editor and kept as committed.

Gate at the head (records only on top of `1ce99ca`), full run with `verify-browser`: every script exits 0.
`verify-browser` 0 failures; `test-outline` 97 PASS, 0 FAIL, with the four Session 5 steps this pass added;
`test-editorial-regions` 9 passed, T7 green (session-5 classifier 1 literal / 2 entity, equal to the recorded
baseline); `docs/next-term/checks.mjs` 0 failures, with the three Session 5 calendar checks; `verify-stamps`
0 stale.

## Findings fixed

`findings/P7-session-5.md` (main checkout), all 37 rows: severity 2 P7-S5-01 (the page half, see Left), 02,
03, 04, 05, 06, 07, 08, 28 and 37; severity 3 P7-S5-09 to 27 and 29 to 36. None was skipped as not
reproducing: the review's second reviewer re-verified every row against `959e338`, and the third, with the
five files unchanged since that head, added 36 and 37. By commit:

- `20a68d2`, Case 5: 31 (the flag task, its lock, reveal, cue `gdeliv`, Shift+U entry and CSS), 02 and 12 on
  Case 5, 23, 14 on Case 5 (label from 860 px up, 40 px phone targets).
- `a62945d`: 01, 02 and 12 on the lesson, 03, 07, 09, 10 (g3, ga6), 11, 13, 17, 19, 25, 29 (the gate
  readout), 33, 34 and 37.
- `45eeb15`: 04, 29 (the ring's stamps and label, E11's "two newest model releases").
- `164e474`: 06 on the page, 08, 14, 15, 16, 18, 20, 21, 22, 26, 30, 32, 35 and 36.
- `9db8262`: 08 (each core chip at or above its measure), 10 (g1).
- `9072f30`: 05, 06 in the notes, 08 in the notes, 27 and 28.
- `42b12bd`: 24; residuals of 14 (E10 ports) and 15 (strip labels).
- `e884aaa`: residuals of 16 (measured from each label's screen transform) and 35.

`findings/P7-cohesion.md`, rows naming these pages: C-02 (Case 5's tier table names Fable 5.2, the top tier,
`9db8262`); C-13 (`164e474`); E-02 and E-06 (one-way Shift+U, "Shift+U: show every key" then "Every key
shown", the label from 860 px up on both pages); the bridge in the old form (`45eeb15`); B-07 and F-07's
Session 5 half (MCP is named in the glossary's Appendix terms, Pass G, present at the head); G-02 and G-03 on
these two pages (D1). Already settled by Pass G at `959e338` and confirmed: C-06 ("a conversation you delete
leaves back-end storage within 30 days") and the back links (ten "Back to section" lines on the appendix
sections).

P6 shared items (`designs/P6-hub-and-shared.md`): D1, the footer links on both pages (`a62945d`, `20a68d2`);
D6, every Session 5 figure with text reads 9 px or more at 390 px, each wide one in its marked scroll box
(`164e474`, `e884aaa`).

Instructor answers: 1, break 10 (the page's row from Pass H's `8b03e1f`, the run sheet and teaching aid from
`9072f30`); 2, the bridge (`45eeb15`) and its poll (`9072f30`); 3, no task merged or removed beyond answer 4's;
4, Case 5 (`20a68d2`) and the notes (`9072f30`). Pass G's page-level open items 3 (chips) and 4 (one discussion
figure), its "Expected until Pass G" rows and the bridge on the earlier cores (Cross-pass, below).

Found during the pass and fixed (not review rows): the discussion's second vote group was visible and
clickable at load, because a grid rule overrode `hidden` (`9db8262`); the Shift+U label printed
(`9db8262`); E1's clock row ran 3 to 22 px past the page between 561 and 620 px (`e884aaa`); a file placed in
E7's package stayed a tab stop (`e884aaa`); at 390 px the "Back to section" links were 15 px tall and Case 5's
"Back to the course hub" 26 px, and Case 5's six tabs hid two in an unmarked sideways scroll (`ea06101`);
Case 5's scroll-box line said "scroll this table sideways" (`1ce99ca`).

Left:
- P7-S5-01, the generator half. The row also asks `scripts/build-outline.mjs` to skip `:disabled` and
  `[aria-disabled="true"]` targets. The generator is not among the shared files this pass may change and it
  rewrites every lesson's OUTLINE fence; the page half is in (holders carry `data-empty` from the state before
  the click, set for good on the show path and Shift+U, and E9's `choose()` is guarded), and no post-show or
  post-Shift+U probe earns a check. Proposed register row.
- P7-S5-16, the Case 5 map in the Case facts viewer: the case-map generator's (P6 Part B, the shared pass).
- A drag finished with a finger fires no click, so it earns no outline check; tap-to-place and a mouse drop
  do (recorded by `a62945d`). Proposed register row.
- Two sets of phone targets under 40 px, both in generated parts shared by every page and so outside this
  pass: the outline drawer's links (31 px, the Meridian sheet in the STYLE fence) and the Case facts viewer's
  "Open in a new tab", "Close" and tab controls (28 and 33 px, the CASE block). Found by the closing learner
  run; proposed register rows.
- Instructor-owned, not touched: E7's third slot, source grades, captures.
- E-07, the top-bar label form, is the instructor's to rule (P6 D1); open item 2.

## Judgment calls

1. Objective (P7-S5-06 leaves the choice to the instructor). At `959e338` four of the five places (the
   four-verbs bullet, the ring's closing line, the spoken line in the notes, the teaching aid's item 2) already
   said explain, break, improve and "say what stays yours" or "say what no tool can do"; only the printed
   objective said "which written test will notice when the model under it changes". All five now read
   "explain what it is made of, break it on purpose, improve it in a way you can defend, and say what stays
   yours". The gate and the scorecard, which the printed wording matched, sit in a closed panel outside the 45
   core minutes since Pass G, and the core's last two sections are what stays human. Open item 1.
2. Core chips (Decision 1, Pass G open item 3): the review's figures, s0 7, sCase 7, s1 4, s5 6, s7 5, sE5 16,
   each at or above its measure (6.97, 5.8, 3.8, 5.9, 4.6, 15.5), total held at 45; the core measures 42.7
   minutes (43.0 with SVG text). To bring s0 and sE5 under their chips without raising the total: the bridge
   hint, the g1 cue and the s5 lede are shorter, the baseline line moved into s5's clock reveal, and "Five
   sessions, one workflow" is in a closed panel labelled by what it holds. sCase keeps about a minute over its
   measure for the two calls and the case discussion.
3. Appendix and Case 5 chips are the measure rounded to the nearest minute, as Pass G printed them, so Case 5's
   "how it was built" reads 11 against 11.46 and the header is the chips' sum, 29 (measured 28.8). The review
   predicted 30 with "built" at 12; the C-02 tier row and the measure at the head give 11.
4. Polls 2 and 4 (P7-S5-28): moved onto the core tasks (section 02's six lines, section 04's sorter), the
   review's first option, so no poll waits on a closed panel and the core stays 45. Each poll's rule now speaks
   to the task it fires on.
5. Discussion (Pass G open item 4): 12 minutes on the page and the run sheet. The run sheet's sE5 row is 16
   (the discussion, then the closing check), and the night ends at minute 161 with 19 minutes of buffer.
6. Bridge (instructor answer 2): four items, four options each, one per earlier session, each on that
   session's core (Cross-pass). The first click locks an item, its options go dead and the pick stays beside
   the key; a keyboard press moves focus to the next open item; the show path settles every open item with the
   key and no pick, earns no cue and no outline check, and counts as "shown by the key". Keys point to where
   this session uses the idea (items 1, 2 and 4 to section 01, item 3 to section 02). The bridge poll carries
   the same four items with a decision rule (3 or more of 8 on one wrong option: read its feedback aloud).
7. Case 5 (instructor answer 4): `#preTask` is byte-identical to `959e338`. The 190-word sentence stays in
   the deliverable's open fold (P7-S5-31). The check log and the "form of address" bullet say the advisor read
   the draft and accepted it as written in the third person although the task asked for "you"; the bullet adds
   that none of the five checks tests the form of address, so the call is the advisor's, made on reading. The
   lesson's copy is regenerated from the case page.
8. P7-S5-07: the relabel, not the rekey. E4's option (a) reads "Understood: they read it right, or improved
   it", sentence 5 stays keyed (a), and its evidence line is labelled "Their change".
9. Shift+U label (P7-S5-14, standing rule 2): shown from 860 px up and hidden below, before and after a press,
   one rule on both pages; never printed. Pass H's pages use other breakpoints (Sessions 0.1 and 1 hide it at
   720 px and below, Case 1 at 860 px and below); standing rule 2 names Session 5's form as the reference, so
   those pages are the ones to align. Proposed register row.
10. Phone targets: range inputs and Case facts are 40 px high under 640 px; E10's figure is at least 690 px
    wide under 600 px, so its ports measure 41 px at 390 px; the discussion's 20 px checkboxes sit inside 41
    and 61 px labels; Case 5's 10 px `.seg` is a timeline bar, not a control.
11. D6: each figure that rendered a label under 9 px at 390 px has a minimum width that keeps its smallest
    label at 9 px, inside a box with the scroll line, `tabindex="0"` and the region role. No figure was
    redrawn.
12. P7-S5-18: the calendar rows stay a copy in the page, held to FACTS by three checks in
    `docs/next-term/checks.mjs` (`AS_OF` against both records' `retrieved`, every `LIFE` row against the
    lifecycle table with the Mythos rows named as left off, the three `OAI` groups against the shutdown list)
    rather than generated, since no generator owns the page script.
13. P7-S5-24: the sentence is the empty-state card in `scripts/build-readings.mjs`, which only Session 5's s6
    card renders. One line changed there and the READINGS fence was regenerated. The script is not on the
    task's list of shared files; no other branch has touched it.
14. Case 5's scroll line (`1ce99ca`) is "Wider than the screen: scroll sideways", Pass G's string (its
    judgment call 9) as Sessions 0.1, 1 and 5 print it. Case 4 on the integration branch (at `13a47c4`, and at
    `c1ec17e`, its head when these records were written) prints the old Case 5 string. Proposed register row.
15. Pass H alignment: the control strings on Sessions 0.1 and 1 and Case 1 at `13a47c4` and `c1ec17e`
    ("Show the key without answering", "Shift+U: show every key", "Every key shown", "Not quite: the key is")
    match these two pages; the break row is Pass H's. Differences left: the label breakpoint (call 9) and the
    Terms tab (Session 5's glossary has no `data-case-terms`; at `c1ec17e` Sessions 1 to 4 carry one and Session
    0.1 does not, and P6 D7 named Sessions 3 and 4 only). Proposed register rows.
16. Not edited: the live-console fences, every file on the task's never-edit list, `index.html`. FACTS,
    `readings.json`, `verify-browser.mjs` and `build-appendix.mjs` were not changed.

## Legal, tax and regulatory sentences changed (for instructor review)

None. Appendix E10's Regulation S-P sentence is Pass G's and unchanged; the review's check (f) found it agrees
with `src-regsp`, the corrected FACTS value and Session 4. No tax sentence changed; Case 5's statements on
distributions and Social Security are untouched. Two vendor sentences changed, both to recorded text:
- E10, the client-linked tool: "on personal plans only" is now "on paid personal plans only" (P7-S5-22).
  Relied on: FACTS `claude-personal-finance`, "This feature is in beta on Pro, Max, and Ultra plans in the US
  only"; "it isn't available on Free, Team, or Enterprise plans."
- Case 5's tier table names Fable 5.2, the top tier, with its rates from the record the table already reads
  (`src-pricing`, used_for.case-5 updated), and the price sentence follows (C-02).

## Open items (instructor questions)

1. Objective: is "explain what it is made of, break it on purpose, improve it in a way you can defend, and say
   what stays yours" the wording you want in all five places? If you prefer "which written test will notice
   when the model under it changes", the bullet, the ring's line, the notes and the teaching aid change with
   it.
2. Top bar (P7-cohesion E-07, P6 D1): should all six lessons carry one left label, "BUS ADM X433.4 · Session
   N", linked to the hub? Session 5 keeps the generated outline bar, as Sessions 3 and 4 do.
3. E7's third slot ("done") in the design was not built (Pass G open item 9, instructor-owned): build it, or
   drop it from the design?
4. Source grades (Pass G open item 6, instructor-owned): raise `src-metr-2025`, `src-cfp-psychology`,
   `src-kitces-aisearch` and the t3 survey record to H, and the chips on every page with them?
5. A second vendor's client-linked assistant (Pass G open item 5): add a SOURCES and FACTS record for the
   ChatGPT tool so E10 names two vendors, or keep one?
6. Captures (need the API key): the next Case 5 capture uses a task version 4 without "Address them as
   'you'" (the coordinator's week-before item under answer 4). Until then the page records the acceptance; is
   anything else to change when the new capture lands?

## Proposed register rows

- Outline generator: skip `:disabled` and `[aria-disabled="true"]` targets in `hit()`
  (`scripts/build-outline.mjs`), then regenerate every lesson's OUTLINE fence (P7-S5-01, the generator half;
  the page half is in). MINOR.
- A touch drag that completes a sorter placement earns no outline check (no click follows a touch drag);
  tap-to-place and a mouse drop earn it. The sorter kit on Session 5 and the outline generator, together.
  MINOR.
- Session 5's glossary (`#gloss`) has no `data-case-terms`, so its Case facts panel has no Terms tab;
  Sessions 1 to 4 have one (P6 D7's rule). `session-5/index.html`. MINOR.
- Shift+U label breakpoint: Sessions 0.1 and 1 hide it at 720 px and below, Case 1 at 860 px and below;
  the reference (standing rule 2) is Session 5 and Case 5, shown from 860 px up. COSMETIC.
- Case 4's scroll-box line reads "Wider than the screen: scroll this table sideways"; the standard is
  "Wider than the screen: scroll sideways" (Pass G judgment call 9). `cases/case-4.html`. COSMETIC.
- The Case 5 map in the Case facts viewer at 390 px (P7-S5-16's remaining part, F18, C5-11), if the case-map
  change at natural size does not already cover it. MINOR.
- The outline drawer's links are 31 px tall at 390 px on all six lessons (`#outline a`, padding 6 px, from
  `docs/design/meridian/assets/typography.css` line 82 through the STYLE fence), under the 40 px tap target the
  lesson controls now meet; raise them under 640 px in the Meridian sheet and re-sweep. Measured on Session 5
  at `1ce99ca`; the rule is byte-identical on the other five lessons. MINOR.
- The Case facts viewer's own controls are under 40 px at 390 px: "Open in a new tab" and "Close" 28 px tall,
  the Facts, Map and Sources tabs 33 px (measured on Session 5 and Case 5 at `1ce99ca`). They sit inside the
  CASE block that `scripts/inject-case.mjs` writes, byte-identical on all twelve pages that carry it (the hub,
  six lessons, five cases), so the fix is in the generator, then a re-inject. MINOR.
- Pass G's other open items (the four sources no build could open, the week-before calendar move) stand as
  registered from Pass G's hand-back; this pass did not change them.

## Proposed term-start checklist items

- Week before Session 5: read both vendor calendars, update FACTS `claude-model-lifecycle-table-2026-12` and
  `openai-api-deprecations-early-2027`, then move `AS_OF` on the page to the same date; `checks.mjs` now fails
  if `AS_OF` and either record's `retrieved` date disagree, or if a `LIFE` or `OAI` row differs from FACTS.
  The Opus 4.5 retirement (22 January 2027) and three OpenAI shutdown dates fall in the term.
- Week before Session 5: if the run sheet changed, re-export `session-5-teaching-aid.pdf` and `.htm` from the
  `.md` (they match at `9072f30`).
- Week before Session 5: build and test the optional bridge poll with the four page items (four options
  each, under Zoom's limits), as the polls file says for the other four.

## Minutes (Decision 1 measure)

Visible words outside closed details at load, at 200 words a minute, plus stated task minutes, headless
Chromium; 1280 and 390 px give the same figures. Chip / measured (with SVG text where it differs).

| Session 5 | before (`959e338`) | after (head) |
|---|---|---|
| s0, Final Project and Advisor Use Case Deep Dive (bridge) | 5 / 6.7 | 7 / 7.0 (6.97) |
| sCase, The One-Pager That Has to Survive a Model Change | 10 / 5.8 | 7 / 5.8 |
| s1, The Model Your Workflow Runs On Will Retire | 5 / 3.8 | 4 / 3.8 |
| s5, Felt Faster Is Not Faster | 5 / 6.1 | 6 / 5.9 |
| s7, The Cole Meeting: Eight Moments | 5 / 4.6 (4.9) | 5 / 4.6 (4.9) |
| sE5, the discussion | 15 / 16.3 (16.4) | 16 / 15.5 |
| Core | 45 / 43.3 (43.6) | 45 / 42.7 (43.0) |
| Appendix: E3 8 / 8.2 (8.3), E4 7 / 6.5 (6.7), E7 11 / 10.3 (10.7), E8 5 / 4.5 (4.9), E9 7 / 6.2 (6.7), E2 7 / 7.3, E6 10 / 9.7, E1 11 / 10.7 (10.9), E10 7 / 6.5 (6.8), E11 10 / 9.6 (10.0) | 83 / 79.5 (82.0) | unchanged |

| Case 5 | before | after |
|---|---|---|
| The brief | 3 / 3.3 | 3 / 3.3 |
| The commitment | 6 / 5.7 | 6 / 5.7 |
| The deliverable | 8 / 7.6 | 5 / 4.9 |
| How it was built | 12 / 11.4 | 11 / 11.5 |
| The check | 2 / 1.7 | 2 / 1.7 |
| Continue | 2 / 1.7 | 2 / 1.7 |
| Header | 33 / 31.4 | 29 / 28.8 |

Printed totals: Session 5 core 7 + 7 + 4 + 6 + 5 + 16 = 45; appendix 8 + 7 + 11 + 5 + 7 + 7 + 10 + 11 + 7 + 10
= 83; the minutes table prints break 10, reserve 15 and "Core 45 + appendix 83" = 128. Run sheet: core 45,
presentations 104 (minutes 18 to 70 and 80 to 132), break 10 at minute 70, the night ends at 161 with 19
minutes of buffer; teaching aid checkpoints 18, 70, 132 and 156. Case 5 header "29 minutes, then Session 5"
(chips 3, 6, 5, 11, 2, 2). The hub prints no minutes for Session 5 or Case 5.

## Cross-pass

- Bridge anchors, each core at `959e338` and unchanged (same section id, number, heading and core tier) at the
  tips of `overhaul/pass-RW1` and `pass-RW2` (Session 1), `pass-I` and `pass-RI` (Session 2), `pass-J` and
  `pass-RJ` (Session 3), `pass-K` and `pass-RK` (Session 4) and the integration branch at `13a47c4` and at
  `c1ec17e` (its head when these records were written, with RW1 and RW2 merged), re-checked before the closing
  commit:
  1. Session 1, `s9`, "03 The Same Question, Asked Three Times": "The sampler drew from a distribution over
     plausible dates and no step checked anything." Key (a). Option (d)'s feedback also names `s2`, "02
     Candidate Rankings and the Selection Step", for the selection step.
  2. Session 2, `s6b`, "02 Building Prompts Against P.T.C.F": "A prompt is four things the model would
     otherwise guess, plus a statement of what counts as done" (on `pass-I` and `pass-RI`: "plus what counts
     as done"), with the rows Persona, Task, Context and Format. Key (c), Context.
  3. Session 3, `s6`, "03 What Grounding Fixes, and What It Does Not": "Only a person who knows the plan
     changed catches it." Key (b).
  4. Session 4, `s7`, "04 The Record an Examiner Can Re-Check": the record's slots PROMPT AS SENT, MODEL AND
     SETTING, SOURCE, QUOTED, WHO DECIDED and WHEN. Key (c).
- Bridge impact: none. Session 5 is the last session; no page's bridge rests on it.
- Opening: unchanged. "Final Project and Advisor Use Case Deep Dive", the bridge "Four Sessions, Four
  Questions", then Case 5, "The One-Pager That Has to Survive a Model Change". Session 4's closing pointer on
  `pass-K` and `pass-RK` ("It opens with recall questions on the sessions so far, then Case 5: the one-pager
  that has to survive a model change.") matches.
- Closing pointer: none; the page ends with "Reading after the course" ("Nothing is assigned after the last
  session.").
- For the integrator: `scripts/build-readings.mjs` changed in one line (call 13); the READINGS fence on
  Session 5 is its output. The closing commit changes no page, so anything read at `1ce99ca` (the hub card
  for Session 5) still holds. While these records were written, this editor looked at the main checkout's
  `findings/P10-cohesion.md`, a later review that is not an input of this pass and was still being written:
  its rows on these pages were not taken up here and are the integrator's to route.

## Learner run

At `1ce99ca` (the closing commit changes no page), headless Chromium at 1280 by 800 and 390 by 844. Session 5:
the 16 tasks on the right, wrong and show-without-answering paths and the nine locks pressed empty (57 runs a
width) and 15 sub-task paths (the gate builder, E7's file sort, the s7 rank, E11's proposals); Case 5: the
five tasks on load, right, wrong and show, the four that have a lock also pressed empty, call 1 shown with
call 2 locked, and Shift+U (26 runs a width). That is 98 runs a width, 196 in all, plus the full multi-part
paths (E7, E10, E11, the discussion) and the Shift+U probes. The results match the fifth editor's run, recorded
in the row for `0bd0dad`, apart from the order of font requests. No console or page error; storage and
cookies empty; no request beyond Google Fonts; 0 px page overflow; every sideways box marked, focusable and a
region; every reveal only after its lock, with the learner's answer beside the key; no cue and no outline
check on any show path, after a show, or after Shift+U (the two controls still live after Shift+U, E9's "Run
it again" and E11's send, earn nothing); every cue on the page (g1 to g8, gCase, ga1 to ga6, gl) earned on a
completed path, right or wrong, while a path the learner abandons (E1 reset after one beat, the discussion
with a one-word sentence) earns the outline check and no cue.
Shift+U label shown at 1280, 861 and 860 px and hidden at 859 and 390 px, before and after a press; Shift+U
typed in a text field does nothing. Tap targets at 390 px: every control is 40 px or more apart from the
collapsed placed E7 files (0 px, out of the tab order), the discussion's 20 px checkboxes (inside 41 and 61 px
labels) and Case 5's timeline bar (not a control). Links in the page body: the five inside a sentence on
Session 5 (such as "Appendix E6" in section 02) and the footer's "Last updated" line (two links on Session 5,
one on Case 5) are the height of their text line, 15 to 20 px, which the target rule exempts; every link on a
line of its own is 40 px. Outside the page body, in generated parts shared by every page: the outline drawer's
links measure 31 px (the Meridian sheet's `#outline a`, in the STYLE fence), and in the Case facts viewer (the
CASE block) "Open in a new tab" and "Close" are 28 px tall and the Facts, Map and Sources tabs 33 px (proposed
register rows). Keyboard, every fold open: Tab reaches every visible enabled control on both pages at both
widths (Session 5 310 at 1280 and 324 at 390; Case 5 56 and 58), each with a visible focus mark (E10's ten
ports mark focus with a 3 px stroke).

## Changelog paragraph

**Session 5 and Case 5 now work like the rest of the course.** The session opens with four multiple-choice
questions, one on each earlier session; a wrong pick says which idea it mistook and where that session
teaches it. Every task takes your answer before it shows the key, says what is still missing if you lock too
early, and has a "Show the key without answering" button that opens the key without counting the section as
done; Shift+U shows every key at once and for good, and nothing you only looked at counts as done. The
objective reads one way everywhere: explain what a workflow is made of, break it on purpose, improve it in a
way you can defend, and say what stays yours. The core's minutes are re-measured and still add up to 45, the
break is 10 minutes, and the figures, tabs and controls are easier to use on a phone. Case 5 no longer asks
you to find the instruction the draft does not follow: the advisor read the draft, which names Meg and David
in the third person although the task asked for "you", and accepted it, and the case now says so. The file
takes about 29 minutes.
