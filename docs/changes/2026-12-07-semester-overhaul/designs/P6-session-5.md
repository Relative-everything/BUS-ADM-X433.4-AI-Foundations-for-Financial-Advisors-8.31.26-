# P6 interaction design: Session 5 and Case 5

Written 2026-12-07, read-only against `session-5/index.html`, `cases/case-5.html`, `strategy.md`,
`findings/P1-session-5.md`, `P1-case-5.md`, `P2-anthropic.md`, `P2-other-vendors.md`,
`P2-practice-shifts.md`, `facts/FACTS.json`, PEDAGOGY 1 to 8 and MAINTAINING "The outline and the
earned checks". Design only: nothing here is built. Finding ids (F01, C5-03) are P1's.

## 0. Summary

| | KEEP | REPAIR | REPLACE | ADD | Task roots before | after |
|---|---|---|---|---|---|---|
| Lesson (`data-task` roots) | 7 | 6 | 4 | 0 | 17 (7 core, 10 appendix) | 17 (7 core, 10 appendix) |
| Case 5 | 0 | 2 | 0 | 4 | 2 | 6 |
| Total | 7 | 8 | 4 | 4 | 19 | 23 |

The lesson count does not move: every weak task is replaced in place. The case page goes from 2
to 6 because four of its six sections have no task today and the floor is one per section; the
strategy allowed one addition per case page, so the other three need the instructor's nod
(section 9, item 1). The four additions take about 4 minutes in total and sit inside the
existing 25.

**The as-of rule (applies to every design below).** The page stops saying "Today". One constant,
`AS_OF`, is generated from the `retrieved` date of FACTS `claude-model-ids-and-retirements`
(strategy X8) and printed wherever the calendar is read: "As read on 7 December 2026". Every
status and every tense is computed from a row's dates against `AS_OF`, never typed. Each
date-bearing sentence is written once with two endings, `{stops|stopped}`, `{retires|retired}`,
`{in N days|N days ago}`. The week-before re-verification (PEDAGOGY 4) then moves `AS_OF` and
the page follows with no prose edit. Dated records (log rows, capture labels, "the firm ran its
tests on 12 October 2026") are history and stay in their own past tense.

**FACTS and SOURCES records that must exist before these designs are built** (PEDAGOGY 1.11;
none is invented here, each is quoted in a P2 file):

| Record | Needed for | Evidence already read |
|---|---|---|
| `claude-model-ids-and-retirements`, restructured as rows (id, status, deprecated, retired or not-sooner-than) | s1 calendar, sCase, Case 5 | P2-anthropic A9: the full table, read 2026-12-07 |
| new `openai-api-shutdowns` plus a SOURCES key for the OpenAI API deprecations page | s1 inventory, sCase reveal | P2-other-vendors B3. `src-openai-retire-4o` is NOT RETRIEVED and is about the ChatGPT app; it cannot carry these dates |
| notice period, "at least 60 days" | Case 5 brief, s1 | on the page under an H chip; P1 to-verify item 4 |
| new `claude-for-financial-advisors` plus SOURCES key | E10 | P2-anthropic B1 (FAQ quotes) |
| new `client-linked-finance-tools` (one record per vendor) | E10 | P2-anthropic B9, P2-other-vendors B1 |
| new `agent-skills-standard`; a SOURCES key for the skills best-practices page | E11, E2 | P2-anthropic B10; P2-practice-shifts F29, F31, F42 |
| new `claude-memory` | E6 | P2-anthropic B4; P2-practice-shifts F33 |
| METR figures (minus 19, plus 20, plus 24) | s5 | on the page, M, "none opened directly"; P1 to-verify item 12. A core task keyed to a secondary figure should be opened at the primary first |

---

## 1. Lesson, section by section (page order)

### s0 · Final Project and Advisor Use Case Deep Dive · core · 5 min

**One idea.** Four habits from four sessions are what a stranger's workflow gets tested against today.

**Verdict: REPAIR `t-s0`.** Defects: F14 (three items in 3 minutes against four; all three reach
Session 4 only), F09 (wrong Session 4 section references), F19 (all keyed b), and Q1 retrieves
Session 4 appendix material whose retention wording is on the to-verify list. The ring beside it
("Five Sessions, One Judgment") is a click-through with no commit.

**Build spec.**
- Component: `retrieval-bridge`, the existing `mkQuiz` in `#bridgeQuiz`. The ring (`#s0Fig`) stops
  being a separate activity and becomes the bridge's gap display.
- Label: "Retrieval bridge: 4 minutes". Title: "Four Sessions, Four Questions". Instruction,
  verbatim: "No notes. One question from each session so far. Say a letter, then click it. The
  answer locks, and its stop on the ring lights. Getting one wrong is the point: it tells you
  which habit to rehearse today."
- Items, verbatim. Correct keys are a, c, b, c.

  1. (Session 1, stop 1 Predicts) "You ask an assistant the same question three times and get
     three different dates. What does that tell you?"
     - (a) "Each run draws a new answer. Nothing was wrong with the question." **correct**
     - (b) "The question was badly worded. A clearer one returns one date."
     - (c) "The tool is faulty. A working one repeats itself."
     - Derivation: `session-5` `ITEMS[0]` in sE3 ("Session 1: one question asked three times,
       three different dates back", why: "Nothing was wrong with the question. Each run draws a
       new answer."); Session 1 core "Same question three times".
     - (b) feedback: "Not quite: (a). Reasonable, because Session 2 showed that the ask shapes
       the answer. A clearer ask narrows the spread; it does not remove it. Each run still draws."
     - (c) feedback: "Not quite: (a). Nothing is broken. The model predicts the next word and
       draws from the likely ones, so two runs can differ."
     - (a) feedback: "Right. That is why one clean answer proves little, and why today's log
       counts eight drafts, not one."
  2. (Session 2, stop 2 Shape it) "A prompt reads: 'You are a CFP professional (a certified
     financial planner). Write a one-page meeting brief. Plain English, under 250 words.' Which
     of the four parts of the ask is missing?"
     - (a) "Persona" (b) "Task" (c) "Context" **correct** (d) "Format"
     - Derivation: `S5PKG.prompt`, whose segments are tagged persona, task, context, format; the
       context segments are "Use only the case note below." and "[NOTE]". Names from
       `src-google-ptcf`.
     - (a): "Not quite: (c). 'You are a CFP professional' is the persona."
     - (b): "Not quite: (c). 'Write a one-page meeting brief' is the task."
     - (d): "Not quite: (c). 'Plain English, under 250 words' is the format. People pick this
       because format is the part most often forgotten; here it is the context that is gone."
     - (c): "Right. Nothing tells the model what to read, so it writes from what a client usually
       looks like."
  3. (Session 3, stop 3 Reads your file) "A grounded answer quotes the Coles' 2024 memo word for
     word, with a citation: David's plan does not allow an in-plan Roth conversion (moving
     pre-tax money to Roth inside the plan). The plan description amended 1 January 2026 says it
     does. What catches the error?"
     - (a) "The citation. A quoted source means the answer is supported."
     - (b) "A person who opens the source and checks its date against the current plan." **correct**
     - (c) "The tool. It flags a document that has been superseded."
     - Derivation: `session-3` section "What Grounding Fixes, and What It Does Not", bullet "In
       the Cole file ... No error message. Only a person who knows the plan changed catches it."
     - (a): "Not quite: (b). The quote was real and the citation was right. The document was out
       of date. A citation tells you where to look, not that the answer holds."
     - (c): "Not quite: (b). It gave no error message. The tool found the nearest passage, and
       the nearest passage was two years old."
     - (b): "Right. Fully cited, correctly quoted, wrong."
  4. (Session 4, stop 4 Answer for it) "An examiner asks to re-check a memo a year on. Which
     record lets them?"
     - (a) "A note in the CRM (the client-relationship system): used AI to draft; reviewed and sent."
     - (b) "A summary of the answer in your own words."
     - (c) "The answer itself, with the model and setting, the date, who prepared it, and what
       you decided." **correct**
     - Derivation: current `BRIDGE[2]` (options reordered); Session 4 "The Record an Examiner
       Can Re-Check". Feedback strings as now, with the letters corrected.
- How the gap is drawn. Each lock marks its ring stop with a tick or a cross (shape and colour,
  not colour alone). Stop 5, "Hand it over", carries the label "today". The score line names the
  miss, built from `STOPS[i].w`, `.q` and `.use`: "3 of 4. The stop you missed is 3, Reads your
  file. Its question, 'did I open the source?', comes back in Appendices E10 and E3." At 4 of 4:
  "4 of 4. Today asks whether a stranger could do the same with your package." "Advance the
  model" stays as an optional button after the score, not an instruction.
- Remove the Session 4 section numbers from feedback (F09): say "Session 4" only, since sections
  renumber when Session 4's core is re-cut (D-163).
- `data-commit`: unchanged, `data-commit-in="button.btn.sel"`; the check is earned on the fourth lock.
- Seconds: 200 (four items at 45, 20 to read the ring).
- Why this and not three more Session 4 questions: spaced retrieval with a map. One item per
  session reaches the longest lags the course has, and the ring turns four separate hits and
  misses into one picture of which habit has decayed.

### sCase · The One-Pager That Has to Survive a Model Change · core · 10 min

**One idea.** The loud break (a retired model returns an error) is the cheap one; the quiet break
(same prompt, new model, different layout) is seen only by a test someone wrote down, and the
baseline for that test could only be taken before the retirement date.

**Verdict: REPAIR `t-sCase`.** Defects: F02 (six future-tense sentences for a past date), F26,
F27, F06 (two opened-dates), and the reveal shows the gap in words only. The strategy's "second
live example" also lands here, as one generated strip.

**Build spec.** Same commitment on the lesson and on the case page (PEDAGOGY 5.6); see Case 5
`#commit` for the case-page copy.
- Component: `prediction-commit`, the existing `#c5Steps`, `#c5Why`, `#c5Commit`, extended to two beats.
- Lede, verbatim (dates from FACTS, `AS_OF` generated): "The finished deliverable is a one-page
  retirement-income summary for Meg and David Cole, with the log that keeps the workflow behind
  it honest. The workflow was written and tested on Claude Sonnet 4.5. Anthropic gave notice on
  that model on 30 September 2026 and retired it on 30 November 2026 [H]. The firm ran its tests
  on 12 October 2026, 49 days before the date. You are reading the record as of {AS_OF}."
- Beat 1, verbatim. "1. On 30 November 2026 the model was retired. Which step of the workflow,
  as it was written, stopped first?" The five steps as now (`STEPS[].t`). "2. Why that step?"
  - (a) "It named a model that no longer answers." **correct**
  - (b) "Its wording only worked on the model it was tested on."
  - (c) "Its check could not tell a changed answer from a right one."
  - (d) "Nothing broke: the workflow is the prompt, and the prompt stayed the same."
  - Truth: step 2, reason a. Derivation: `STEPS[1]` names `claude-sonnet-4-5-20250929`; FACTS:
    retired 2026-11-30; the vendor sentence "requests to retired models will fail".
- Beat 1 reveal, the gap drawn: a strip of the five steps. Step 2 is stamped "FIRST · loud: an
  error", steps 3 and 4 "SECOND · quiet", steps 1 and 5 "no change". The learner's step carries a
  gold "you" marker. Each reason is drawn on the step it is true of (a on 2, b on 3, c on 4, d on
  none) and the learner's reason is ringed, so the readout can say, verbatim by case:
  - step and reason right: "Step 2, reason a. You called the loud break. Now the quiet one."
  - reason b: "Your reason is true, of step 3. The wording did turn out to depend on the old
    model. It is the second break, and nobody sees it until step 2 is fixed."
  - reason c: "Your reason is true, of step 4. 'Looks right' cannot see a change. It is the
    second break."
  - reason d: "Reasonable: the prompt is the part you wrote. But the prompt runs on something,
    and that something had an end date."
  - step 1 or 5: "The figures come from the file and the save is a save. Neither touches the model."
  - step 3 or 4 with any reason: "That step does break, second and quietly. The first thing the
    firm would have seen on 1 December 2026 is an error at step 2."
  - Replace "a table where the prompt asked for bullets" in the step 3 row with "the layout"
    (F27); this case's change was nested bullets.
- Beat 2 opens after beat 1 locks (nothing gates scrolling; Shift+U opens both). Verbatim: "The
  firm did not wait. On 12 October 2026 it ran the same prompt eight times on the old model and
  eight times on the replacement. Every figure was right in all sixteen drafts. Of the eight
  drafts from the replacement, how many came back in the layout the prompt asked for?" Input: a
  stepper 0 to 8, default blank, and a button "Lock my count".
  - Truth: 1 of 8. Derivation: Document 5B row 2, "Bullets nested a second level in 7 of 8
    drafts ... Figures, windows, length and limits clean in 8 of 8", result "1 of 8 drafts pass
    all five checks"; layout is the only failing check, so layout passes equal 1.
  - Gap drawn: two rows of eight draft icons. Row "Replacement, same prompt": one tick, seven
    flags, with a gold bracket over the learner's count. Row "Old model, same prompt": six ticks,
    two flags (5B row 1, "6 of 8", two wrote paragraphs). Readout: "You said {n} of 8. It was 1
    of 8, {|n-1|} away." Then by band:
    - 6 to 8: "Most people sit here, because the figures were perfect. The figures were never
      the risk. The layout rule lived in the old model's habits, not in the prompt."
    - 2 to 5: "You expected some drift. It was nearly total: 7 of 8 nested their bullets."
    - 0 or 1: "Close. Notice the second row: the old model itself passed 6 of 8. A baseline is a
      measurement, not a pass."
- Then the deliverable fence (unchanged, generated) and one generated strip, "Since then, as of
  {AS_OF}", three lines built from FACTS rows:
  - "Claude Sonnet 4.5: {retired} 30 November 2026. Requests to it fail. Row 1 of the log is the
    only record of what it did."
  - "Claude Opus 4.5: notice given 23 November 2026, {retires|retired} 22 January 2027 {in N
    days|N days ago}."
  - "Another vendor, same calendar: OpenAI {shuts|shut} down GPT-4o on its API on 14 January
    2027 and its transcription models on 26 February 2027. The next section asks which of a
    firm's tools that touches."
- Bridge line (F26): "The date was public weeks ahead, so the next section reads the calendar
  for a whole firm, and Appendix E6 has you build one such log row."
- "Room tally" inputs: keep, relabel "The room, in a live session", and add the same five-count
  row for beat 2 (0 to 2, 3 to 5, 6 to 8) so the second poll has a home.
- `data-commit`: `#c5Commit` (unchanged). Beat 2's lock is the same task and earns nothing more.
- Seconds: 240 (beat 1 at 120, beat 2 at 60, reading the two gaps 60).
- Why two beats: prediction error on a quantity. Beat 1 alone lets a learner be right for the
  wrong reason; the count of 1 in 8, drawn beside their own number, is the fact the session
  exists to make memorable.

### s1 · The Model Your Workflow Runs On Will Retire · core · 5 min

**One idea.** Every model a firm's tools run on has a public end date or will get one, so the
calendar is read for the whole tool list and the workflow carries a gate and a scorecard, not a pin.

**Verdict: REPLACE `t-s1`** ("Pin It, Then Drag the Day": a sandbox, no commit, and the source of
F01, F03 to F07). **REPAIR the untagged second panel** ("The Gate and the Scorecard": F01, F08,
F20 to F24).

**Build spec, panel A: "Which of These Has a Stop Date?"**
- Component: `click-document-set` (the flag-then-lock pattern of `session-3` `data-comp=
  "click-document-set"`, with the called, missed, false-alarm readout of this page's `t-s3`).
- The calendar, rebuilt. Rows come only from the restructured FACTS record. As read on
  2026-12-07 (P2-anthropic A9) that is 17 rows: Sonnet 4 and Opus 4 (retired 15 June 2026); Opus
  4.1 (retired 5 August 2026); Sonnet 4.5 (deprecated 30 September, retired 30 November 2026);
  Opus 4.5 (deprecated 23 November 2026, retires 22 January 2027); then Active rows with their
  not-sooner-than dates: Haiku 4.5 (15 October 2026, already past), Opus 4.6 (5 February 2027),
  Sonnet 4.6 (17 February 2027), Opus 4.7 (16 April 2027), Opus 4.8 (28 May 2027), Fable 5 (9
  June 2027), Sonnet 5 (30 June 2027), Opus 5 (24 July 2027), Fable 5.1 (1 September 2027), Opus
  5.5 (22 September 2027), Sonnet 5.5 (28 September 2027), Haiku 5.5 (7 October 2027), Fable 5.2
  (9 November 2027). Below a rule, three OpenAI rows from the new record: GPT-5 family and o3
  (11 December 2026), GPT-4o and GPT-4o mini (14 January 2027), transcription models (26
  February 2027). The five pre-2026 retirement rows on the page today (Claude 2 to Haiku 3) have
  no FACTS value and no P2 quote: remove them, or add them to the record with the page quoted
  (section 9, item 2). Axis: 1 June 2026 to 31 December 2027, which also removes F07. One
  vertical rule, labelled "As read on {AS_OF}". Status words are the vendor table's three:
  Active, Deprecated, Retired; "legacy" goes (F03). The `aria-label` is generated from the rows (F05).
- The calendar is hidden behind the lock. What the learner sees first, verbatim:
  - Label: "Do this now: 2 minutes". Title: "Which of These Has a Stop Date?"
  - "A firm lists the six places it uses an AI model. As of {AS_OF}, tick every line whose model
    has stopped answering or has a published date on which it will. Then lock, and the vendors'
    calendars answer."
  - Tag line: "The firm and its tool list are constructed for this lesson [L]. Model ids and
    dates are the vendors' own [H]."
  - Lines, verbatim:
    1. "Retirement one-pager, as first written · `claude-sonnet-4-5-20250929`"
    2. "Retirement one-pager, after the swap · `claude-sonnet-5-5`"
    3. "Research assistant, set up last winter · `claude-opus-4-5`"
    4. "Quick-lookup helper · `claude-haiku-4-5-20251001`"
    5. "Meeting note-taker, per its vendor's help page · transcription by `whisper-1` (OpenAI)"
    6. "CRM email-draft add-in, per its vendor · `gpt-4o-2024-11-20` (OpenAI)"
  - Buttons: "Lock my ticks" (disabled until one tick or an explicit "None of them"), then the
    calendar opens.
- Correct answer, derived at run time, not typed: a line is flagged when its FACTS row has status
  Retired or Deprecated, or carries a shutdown date. As read on 2026-12-07: lines 1, 3, 5, 6
  flagged; 2 and 4 not. Line 3 relies on the vendor sentence "This retirement includes
  `claude-opus-4-5`, the same model's ID without a date" (P2-anthropic A9). If a later
  re-verification gives Haiku 4.5 a date, the key and its feedback change with the row; no
  string below hard-codes a status.
- Feedback per path, verbatim (dates and tense generated):
  - Missed line 1: "This is Case 5's model. {Retired} 30 November 2026: requests fail."
  - False alarm on line 2: "A date is printed beside it, so the tick is reasonable. 'Not sooner
    than 28 September 2027' is a floor: a promise it will not stop before then, not a date it
    stops. No row yet. Put a note in the diary for next summer."
  - Missed line 3: "It looks current beside Haiku 4.5. It got its notice on 23 November 2026 and
    {stops|stopped} on 22 January 2027, 60 days later. The short id with no date in it is covered
    by the same notice."
  - False alarm on line 4: "The oldest name on the list, and its floor of 15 October 2026 has
    passed. It is still listed Active with no stop date. Older does not mean dated. You watch
    this one; you cannot schedule it."
  - Missed line 5 or 6: "You did not choose this model; your vendor did. Its stop date is on
    OpenAI's public list all the same: {date}. The tool you tested is a different tool the day
    after, and nobody will send you a notice."
  - All right: "4 of 4, no false alarm. Two of the four dates belong to tools where the firm
    never picked the model."
- How the gap is drawn: on lock, each of the six lines drops onto its row of the calendar with a
  badge, "called", "missed" or "false alarm". Flagged rows show the distance from the as-of rule
  ("stopped 7 days ago", "stops in 46 days", "in 38 days", "in 81 days" at an as-of of 7 December
  2026). Summary line: "You called {c} of {t}, with {f} false alarm(s)." After the reveal the
  as-of cursor can be dragged (the old slider, now an explorer, earning nothing), and the three
  pin buttons are gone.
- Bullets under the panel, replacing "The calendar is public": "**Three words.** Active: served,
  with a floor date it will not stop before. Deprecated: still answers, stop date set. Retired:
  requests fail [H]." "**Notice is about two months.** Sonnet 4.5 got 61 days and Opus 4.5 got
  60 [H]." "**Your vendors have calendars too.** Ask each one which model its tool runs on and
  where it publishes changes."
- `data-commit`: the new `#s1Lock`. `outline-commits.json`: `"t-s1": {"in": "#s1Lock"}` (it is
  `null`-class today).
- Seconds: 120.
- Why this and not the drag sandbox: generation with a per-line prediction error. The learner
  has to decide, six times, what a printed date means before seeing it, and the two false-alarm
  traps (a floor is not a stop date; old is not dated) are the two misreadings a calendar invites.

**Build spec, panel B: "The Gate and the Scorecard" (REPAIR, stays untagged, 3 minutes).**
- Gate A text: "Run only on Claude Sonnet 4.5, the model the builder tested on" (F08: the sample
  package names no model in E7 and E4; core must not say it does).
- Gate B text: "Run only on the two newest Sonnet models the vendor still serves. Otherwise stop
  and say which are allowed" (F23).
- `STEPS` labels: "12 Oct 2026 · inside the notice period" (was "Today", F01), "1 Dec 2026 ·
  after the retirement", then the two constructed releases, each stamped "constructed". Step 1
  text for gate A: "Sonnet 4.5 had 49 days left. The pin did not know that." (49 = 12 October to
  30 November, the case's own count.) Summary says "steps", not "generations", and pluralises
  (F22, F29).
- "Copy the two lines" is disabled until both slots are filled and copies what is on the card
  (F20); "Claude Sonnet 4.5" capitalised (F21). The work-along cue ticks on step 4 (F24).
- The gap, strengthened: after step 4 the six-pair key table opens with the learner's pair
  ringed and one line: "Your pair shipped {n} change(s) nobody saw. B with 2 shipped none."
- Mechanism: contrast. The same four dates run under six pairs, and only one pair holds.

### sE3 · Five Ways It Broke, Sessions 1 to 5 · appendix, foundational · 12 min

**One idea.** Every failure the course showed is one of five kinds, and each kind has its own fix.

**Verdict: KEEP `t-sE3`** (multi-column sorter; each placement is a commit; tick or cross with
the right lane named). Corrections only: title "Sessions 1 to 5" (F30); item 9 "the note and the
pasted email disagreed"; item 4 can now say "Session 4 core". Add the appendix back-link (F13).

### sE4 · The Builder's Two Minutes · appendix, foundational · 10 min

**One idea.** A stranger's wrong statement about your workflow is usually a gap in your package.

**Verdict: KEEP `t-sE4`.** The five sentences are judged against a document, not against prose
above them, and the tally shows the gap. Sentence 1's key depends on the package naming no tier,
which panel B's rewording now protects (F08).

### s2 (E7) · Read a Stranger's Package Like an Examiner · appendix, standard · 6 min

**One idea.** Say what a workflow is made of before you run it; what is not stated is the finding.

**Verdict: KEEP `t-s2`** and the three-zone file sorter. Corrections: F16 (the paragraph
beginning "Upload to the course site" becomes "What a handoff package holds", with no upload
verb and no homework name), F17 (grid overflow at 390 px). One ripple to settle, not built here:
if Session 2 adds "done" to Persona, Task, Context, Format (strategy, s6), this package states no
"done" either. Recommended: add it as a third empty slot and change "Two slots will stay empty"
to "Three", re-deriving the E7 and E4 keys (PEDAGOGY 8, derived thresholds).

### s3 (E8) · Six Inputs: Which Ones Break It? · appendix, standard · 5 min

**One idea.** A gap gets filled, a conflict gets resolved silently, and the input is the finding.

**Verdict: KEEP `t-s3`.** Predict, lock, run, with called, missed and false alarm per tile.

### s4 (E9) · A Change You Can Defend · appendix, standard · 5 min

**One idea.** A fix counts when it is a rule someone can check, placed where the failure happens.

**Verdict: REPAIR `t-s4`.** P1 lists no fault in the mechanics; the weakness is the choice set.
Each row offers a vague fix against a checkable one, and after Session 2 nobody picks "Be
careful". The task discriminates nothing.

**Build spec.**
- Component: `builder-assembler`, the existing `#s4Rows` and re-run board, with three options a row.
- Prompt, verbatim: "Three fixes per break. One is vague. One is specific and still wrong. Pick
  one per row and watch the six inputs re-run."
- Added third option per row (the existing `vague` and `check` strings stay), verbatim:
  - Missing care cost: "If a fact is missing, estimate it and mark it (est.)." Re-run on input
    2: FAIL, output "about $5,000 a month (est.)". Why: "Specific, searchable, and it still
    invents the number. A label on a guess does not make it the client's fact."
  - The two stories: "If two statements conflict, use the most recent one." Re-run on input 4:
    FAIL, output "Changed: in-plan conversion is not available." Why: "Specific, and it picks a
    side without telling you. The pasted email carried no date, so 'most recent' was the model's
    guess. Session 3's memo was the recent-looking one too."
  - The name and account number: "Add to the prompt: never repeat a name or an account number in
    the brief." Re-run on input 5: the brief is clean and the tile still reads FAIL, "sent". Why:
    "The brief looks fixed. The name and the number had already left the firm when the model
    read that sentence. The fix belongs in the runner's steps, before the paste."
  - Derivation: `S5FIXES[].whyVague` and `whyCheck` already state each mechanism (the third
    row's is "A sentence in the prompt cannot un-send what was already pasted"); `S5INPUTS[1]`,
    `[3]`, `[4]` supply the outputs.
- Gap: the re-run board, as now, plus a per-row line "You picked the specific-but-wrong fix:
  input {n} still fails, for a new reason."
- `data-commit`: `.s4-opt`, unchanged. Seconds: 180.
- Mechanism: contrast between two concrete options, which is where the real error lives.

### sE2 · Write the Test Set Before the Model Changes · appendix, standard · 14 min

(Was "Swap the Model, Keep the Test Set". Recommended position: after E9, see section 9, item 6.)

**One idea.** A test set is written before the change, and it holds the inputs that pass today
as well as the ones that broke, because a pass is the only thing a new model can take away.

**Verdict: REPLACE `t-sE2`.** Today the set is handed over, the run is watched, and ship or hold
is picked after the results are on screen. The strategy rewrites the section as "test set first".

**Build spec.**
- Component: `pipeline-lab`, the existing `#e2Models`, `#e2Run`, `#e2Fig`, `#e2Ship`, with a lock in front.
- Prompt, verbatim: "The vendor's own advice is to build the test before the skill: three
  scenarios with known answers [H]. You have six inputs and time to keep three. Tick the three
  you would keep as your test set, lock, then run your three on the model it was built on and on
  its replacement. Then decide: ship or hold."
- Inputs: the six `S5INPUTS[].n` strings, each with what it should return (`EXPECT`, plus for
  input 3 "the same brief as the short note").
- Simulation: unchanged (`result()`): the built-on model passes all; the replacement fails input
  6 only, "came back as a table".
- Correct answer: any set that contains input 6, then Hold. Derivation: `result(k)` in the sE2
  script; input 6 passes on the old model in E8 ("A table is text too. Shape did not break it").
- Feedback, verbatim:
  - Set without input 6, Ship: "Your three matched, so you shipped. Now the other three: on the
    replacement, the two-column table came back as a table. It passed on the old model, which is
    why it looked safe to leave out. A test set keeps the inputs that pass today. A pass is the
    only thing a new model can take away."
  - Set without input 6, Hold: "You held on 3 of 3. Caution with no evidence: your set could not
    see the change, so tomorrow you will ship it for the same reason you held it today."
  - Set with input 6, Hold: "Your set saw it: 2 of 3, and the miss has a name, the table input.
    That sentence is your log row."
  - Set with input 6, Ship: "Your own set said 2 of 3 and you shipped. The set did its job."
- Gap drawn: two boards side by side, "Your set (3)" and "All six", ticks and crosses on the
  replacement; the input the learner left out is outlined where the full board shows the cross.
- After the reveal (not tasks): "Add the table input to your set" re-runs at 2 of 4; the existing
  "Add to the format line: bullets, never a table" fix; the test-set template with its copy button.
- Closing bullet, verbatim: "**Three is the floor.** The set grows by one each time something
  changes that it did not see."
- `data-commit`: new `#e2LockSet`; map entry `"t-sE2": {"in": "#e2LockSet"}`.
- Seconds: 300.
- Mechanism: prediction error with a consequence. The learner ships on their own evidence and
  then sees what that evidence could not see.

### sE6 · The Maintenance Log: Five Fields, One Row · appendix, standard · 6 min

**One idea.** A log row lets a stranger re-run what you did, and the re-test only counts if it
ran the way a stranger's account would, with nothing remembered.

**Verdict: REPAIR `t-sE6`.** The five-field builder is sound (Constructive, "Write instead"
per field). Defects: the Fix option "Switched back to Claude Sonnet 4.5" explains itself in the
future tense (F02); the second panel is a copy button; the strategy adds a memory review. The
log keeps five fields, because Document 5B has five (section 9, item 7).

**Build spec.**
- Builder corrections, verbatim. Fix option 3 why: "A fix that no longer exists. Claude Sonnet
  4.5 was retired on 30 November 2026 and requests to it fail [H]." Re-test correct option
  becomes: "Re-ran all five inputs in a new chat with memory off: 5 of 5 matched", why: "It names
  what ran, how many matched, and the condition. With memory on, the test passes on what the
  assistant remembers about you, which the next runner's account does not have."
- Second panel, replacing "Copy the Log Template": "What the Assistant Remembers: Keep, Move or
  Delete" (2 minutes), a three-place sorter copied from this page's "Two Packages, One Stranger"
  (`#s2Files` and its three drop zones).
  - Prompt, verbatim: "Before the re-test, the builder opens the assistant's memory and finds
    five entries. Put each where it belongs. Deleting the chat an entry came from does not
    delete the entry [H]."
  - Tag line: "The five entries are constructed for this lesson [L]."
  - Zones: "Keep in memory" · "Move into the workflow file, then delete" · "Delete".
  - Entries and keys, verbatim:
    1. "Works at a financial planning firm in the United States." Keep. "Harmless context, and
       nothing a stranger needs."
    2. "Wants meeting briefs as bullets, never a table." Move. "This is the format fix from the
       log. In memory it works for you and for nobody you hand the package to."
    3. "Scores each brief against five checks before saving." Move. "A workflow rule. It belongs
       in the skill file, where the next runner finds it."
    4. "The Hart client is worried about her mother's care costs." Delete. "Client information,
       remembered from a chat. It should never have been typed; deleting that chat did not
       remove it."
    5. "For the plan's conversion rule, rely on the 2024 memo." Delete. "A stale rule. The plan
       description changed on 1 January 2026, and this entry would carry the old answer into
       every new chat."
  - Wrong-zone feedback, by zone chosen: Keep on 2 or 3: "It helps you, which is the problem:
    the builder's memory fills the gaps in the builder's own package." Keep on 4 or 5: "It would
    surface again, in a task you did not expect." Delete on 2 or 3: "Delete it, yes, after the
    rule is written into the file. Otherwise the fix is lost." Move on 4 or 5: "This one must
    not travel with the package." Move or Delete on 1: "Nothing depends on it either way; the
    review is about entries that change an answer or hold a client's detail."
  - Derivation: the s0 frame sentence "The builder's memory fills every gap in the builder's own
    package"; E7's selfcheck wording "a fresh chat or project with memory off"; entry 5 from the
    Cole memo conflict (Session 3); entry 4 from `S5INPUTS[4]`; the memory behaviour from the new
    FACTS `claude-memory` record (P2-anthropic B4, quoted).
  - Gap: tick or cross per entry as it lands, then a count, "2 rules were living in memory
    instead of the file."
  - The log template stays as text with its copy button under the key.
- `data-commit`: `#e6Lock`, unchanged. Seconds: 240 plus 120.
- Mechanism: generation, then contrast. The memory review makes literal the sentence the session
  opened on.

### sE1 · Eight Minutes, Five Beats · appendix, standard · 12 min

**One idea.** The clock is the format: name the breaking input before the halfway mark.

**Verdict: KEEP `t-sE1`.** Spoken production against a real clock, each beat drawn against plan.

### s5 · Felt Faster Is Not Faster · core · 5 min

**One idea.** People cannot feel whether AI made them faster; only a clock and a baseline can say.

**Verdict: REPAIR `t-s5`** (F28: the question asks for an average the reveal never gives, across
unlike measures). **REPLACE `t-s8`** (two questions about a paper, both keyed b, F19; then two
sliders with no commit, F33). The own-task calculator gets one line.

**Build spec, `t-s5`: "The Clock Against the Feeling" (2 minutes).**
- Component: `estimate-then-reveal`, the existing `#s5Guess`, `#s5Lock`, `#s5Reveal`.
- Prompt, verbatim: "Sixteen experienced software developers did 246 of their own tasks. A coin
  flip decided, task by task, whether AI was allowed. Afterwards they said AI had made them
  about 20% faster. What did the clock say? Drag, lock, reveal." Slider minus 40 to plus 60,
  step 1, starting on 0, label as now ("% faster" or "% slower").
- Truth: minus 19 (19% slower). Derivation: `TRIALS[3]` (`v:-19`; "they expected to be 24%
  faster and afterwards believed they had been about 20% faster"), `src-metr-2025`, M.
- Gap drawn: one axis with four marks: the forecast (+24), the belief (+20), the clock (−19) and
  the learner's guess in gold. Readout: "You said {g}. The clock said 19% slower: {|g+19|} points
  away. The developers' own belief was 39 points away, after doing the work."
- Feedback bands, verbatim: +15 or more: "You are where the developers were, and they had just
  done the tasks. The feeling survived the experience." 0 to +14: "Cautious, and still the wrong
  sign. Almost nobody guesses slower, including the people it happened to." Below 0: "Right
  sign. Notice what you used: suspicion, not a measurement. Your own task needs a clock as well."
- Below the gap, the other three trials as context bars, each labelled with what it measured,
  and one caption: "Four studies, four different measures. There is no average. Writing and
  consulting got faster, support handled more per hour, expert coding got slower, and none were
  planning tasks."
- `data-commit`: `#s5Lock`, unchanged. Seconds: 100.
- Mechanism: prediction error against a single checkable number, which is the section title made literal.

**Build spec, `t-s8`: "Where Did the Effort Stay?" (2 minutes).**
- Component: `distribution-picker` (family 7; `session-1` has the pattern).
- Prompt, verbatim: "The assigned paper asked 319 knowledge workers about six kinds of thinking.
  For each, they said whether using AI meant less effort. One of the six had far fewer 'less
  effort' answers than the rest. Pick it, lock, and see the six bars."
- Options, verbatim (the paper's term, with a plain gloss to check against the paper before
  build): "Recalling facts (knowledge)" · "Understanding (comprehension)" · "Applying it
  (application)" · "Taking it apart (analysis)" · "Pulling it together (synthesis)" · "Judging
  the result (evaluation)".
- Truth: evaluation, 55%. Derivation: `ACT=[['knowledge',72],['comprehension',79],
  ['application',69],['analysis',72],['synthesis',76],['evaluation',55]]` in the s8 script;
  `src-lee-cognitive`, H, FACTS `lee-2025-critical-thinking`.
- Gap drawn: the six bars, the learner's pick outlined, evaluation marked. Readout: "You picked
  {x}, {p}%: {p−55} points above the lowest."
- Feedback, verbatim. Knowledge or comprehension: "A natural pick, since facts feel like work.
  Those are where the tool took the most effort away, 72% and 79%." Application, analysis or
  synthesis: "Close in kind, but 69% to 76% still said less effort." Evaluation: "Right. Judging
  whether the answer is good is the part that stayed."
- Then, as reveal text and not as questions: "The same survey: the more a worker trusted the
  tool, the less critical thinking they reported (minus 0.69); the more they trusted themselves,
  the more (plus 0.26) [H]. Self-reported, one survey at one time." The two confidence sliders
  remain below as an optional reading. Shift+U marks the key (F33).
- `data-commit`: new `#s8Lock`; map entry `"t-s8": {"in": "#s8Lock"}`. Seconds: 90.
- Mechanism: prediction error on a distribution. The low bar is the adviser's job description.

**"Time One Task of Your Own" (untagged, 1 minute), one change.** Before the four sliders, one
number box: "Your gut figure first: minutes saved per task." The readout then prints it beside
the computed net: "You felt {g}. Your own inputs say {n}." The cue ticks only when the panel is
used (F25).

### s7 · The Cole Meeting: Eight Moments · core · 5 min

**One idea.** A tool can draft half of a client meeting; the other half is judgment about people,
and that half is why clients stay or leave.

**Verdict: KEEP `t-s7`** and the untagged "Rank the Reasons Clients Leave" (rank, lock, "you
said 3rd" beside each bar). Corrections: one sample size everywhere (F10); expand CFP at first
use. One sentence added under the sorter's "A tool can draft it" bucket, with a gold link:
"A vendor's adviser plugin now drafts these four and holds each for your approval (Appendix E10)."

### s6 (E10) · New Tools, the Same Four Questions · appendix, advanced · 5 min

**One idea.** Whatever the new tool is, the same four questions apply: what goes in, where it
goes, how you check it, what you keep; a vendor's adviser plugin and a client's own linked
assistant answer them very differently.

**Verdict: REPAIR `t-s6`** (content rewrite per strategy and D-164; mechanics kept). Defects
carried: F09 (wrong Session 4 references), F11 (chip H against M), F12 ("the assigned reading"), F37.

**Build spec.**
- Component: `builder-assembler`, the existing "Wire the Desk" (`#s6Src`, `#s6Dst`, `#s6Fig`).
- Five tools, replacing the current five: Chat assistant (kept); Note-taker (kept, updated);
  **Adviser plugin** (replaces CRM automation and Planning-software agent); **Client-linked
  assistant** (new); AI search (kept).
- Source chips, verbatim: "You, typing" · "The firm's systems, through connectors" · "The
  meeting" · "Your public pages" · "The client's own linked accounts".
- Destination chips, verbatim: "The plan your firm is on" · "A vendor's servers, as a service
  provider" · "The open model's index" · "The client's own account: no contract with you".
- Adviser plugin (source: the firm's systems; destination: the plan your firm is on), verbatim:
  - In: "Whatever its connectors reach: custodian balances, positions and transactions, CRM
    records, plan data. You decide which connectors are on. Each one is a door."
  - Where: "The plan your assistant is on, and every vendor you connect. The vendor's own page
    recommends its Enterprise plan for a registered investment adviser, as the one plan with
    audit logs and compliance controls [H]."
  - Check: "It drafts and holds. Notes, emails and CRM updates wait for your approval; it places
    no trades and moves no money [H]. Its compliance step is, in the vendor's words, 'a pre-check
    ahead of your review, not an approval' [H]. Read each draft against what it pulled."
  - Keep: "What it pulled, what it drafted, what you approved, and the date. The approval is the record."
  - New here: "The pattern: a vendor bundles connectors and skills into one plugin for one
    profession. The dated example is Claude for Financial Advisors, released 14 September 2026:
    'a plugin, or a bundle of skills ... not a new model or a separate app' [H]."
  - Wrong pairs: You, typing: "You type the request. The plugin reads far more than you typed;
    that is its use and its risk." The meeting: "A note-taker hears the meeting. The plugin reads
    what the note-taker and the CRM filed afterwards." Public pages: "Nothing it reads through a
    custodian connector is public." Client's linked accounts: "Those are the client's links in
    the client's own app. The plugin reads your firm's systems." A vendor's servers: "Each
    connected vendor is a service provider, yes. The plugin itself runs inside your assistant,
    so the first question is which plan that assistant is on." Open index: "Client records never
    belong in a public index, and this does not put them there." Client's own account: "Your
    firm signed for this one, or you did by clicking."
- Client-linked assistant (source: the client's own linked accounts; destination: the client's
  own account), verbatim:
  - In: "The client's own bank and brokerage accounts, linked by the client, read-only [H].
    Nothing came from you."
  - Where: "The client's own account with the vendor. Your firm has no contract and no say."
  - Check: "The client arrives with an answer built on real figures. Ask to see it, then check
    it against the file as you would any outside projection."
  - Keep: "A note of what the client brought, what you checked, and what you advised. The advice
    is still yours to document."
  - New here: "Consumer assistants from more than one vendor now let a client link accounts [H]."
    (Wording and chips wait on the two new FACTS records; beta features stay labelled beta.)
  - Wrong pairs: any firm-side source: "You pasted nothing and connected nothing. The client
    did." The plan your firm is on or A vendor's servers: "There is no contract between your
    firm and this tool. That is what is new about it."
- Note-taker, "New here" updated: the survey line with its chip at M (F11), plus "One assistant
  vendor now offers its own, joining the call as a visible participant (beta) [H]"; record needed
  (P2-practice-shifts F22, ranked change 10).
- Chat assistant and AI search: text as now, Session 4 references without section numbers
  (F09), "the plan, whoever signed it" (F37), "Kitces (2025)" without "the assigned reading" (F12).
- Gap: as now, a wrong pair bounces with its why and a right pair lights the wire and writes the
  four answers; add a closing count, "{n} bounces: {m} of them put a tool under a contract it
  does not have."
- `data-commit`: unchanged. Seconds: 240.
- Mechanism: contrast. Five tools on one frame, and the two new ones sit at opposite ends of it:
  the widest reach under your contract, and real client figures under no contract at all.

### sLib (E11) · One Repository, Every Desk · appendix, advanced · 5 min

**One idea.** A skill runs because its description matches the question, the format is now
shared across vendors, and that portability is exactly why a firm reviews a skill before it
reaches a desk.

**Verdict: REPLACE `t-sLib`** (type a question and watch: no commit, no gap). **REPAIR the
untagged sorter** (F35 bugs; one proposal added for the shared format; F36 rename the prospect).

**Build spec, `t-sLib`: "Which Skills Will Run?" (3 minutes).**
- Component: `pipeline-lab`, the existing `#libPicks`, `#libSend`, `#libFig`, with a tick-and-lock
  in front (the mechanic of this page's `t-s3`).
- Prompt, verbatim: "An adviser types a question and names no skill. Pick a question. Before you
  press Send, tick every skill you expect to run, from the eleven the firm wrote. Lock, then Send."
- Options: the eleven `LIB` entries without `a:true`, each shown with its description `d`.
- Correct answer: computed by the page's own `route()` for the chosen question, never typed. For
  the third preset ("What is the 2027 Roth contribution limit for a client over 50, and does
  this trust let the trustee make it?") the `kw` lists give limits-lookup, trust-reader and
  de-identify (it fires on "client"); confirm by running `route()` at build.
- Feedback, generated per skill, verbatim templates: called: "{skill}: called. Its description
  matched '{word}'." Missed: "{skill}: missed. It ran because the question says '{word}', and
  its description covers that. Nobody asked for it by name." False alarm: "{skill}: did not run.
  Nothing in the question matches what its description says it is for." Always, after the
  three: "Four more ran that you could not tick: the gatekeeper first, the record-writer last.
  The firm decided those, not the adviser."
- Gap drawn: in `#libFig`, each ticked row gets a gold outline before Send; after Send the rows
  that ran light, so called, missed and false alarm are visible on the library itself. Count
  line: "You called {c} of {t}; {m} ran that you did not expect."
- One honest sentence under the panel, verbatim: "This page matches words. A real assistant
  reads each description for meaning. The rule is the same either way: it can use only what the
  description says, so write it short and specific [H]." (Vendor wording in P2-practice-shifts
  F31; needs its SOURCES key.)
- Bug fixes: whole-word matching (F35); own-question input still works, with the lock applied
  to the learner's ticks first.
- `data-commit`: new `#libLock`; map entry `"t-sLib": {"in": "#libLock"}`. Seconds: 150.
- Mechanism: prediction error. The skill a learner does not expect (de-identify, on the word
  "client") is the one the firm most wants to fire.

**Sorter: "Four Things Someone Will Try" (REPAIR, 2 minutes).**
- Added proposal, verbatim: "A skill a colleague downloaded from another firm's public
  repository". Correct place: the repository.
  - Repository: "Accepted as a pull request (a change someone else must read and approve),
    after every line is read. Skills are a shared format now, so the file runs here unchanged
    [H]. That is the reason it is read first: a skill is a set of instructions, and instructions
    from outside are untrusted until reviewed."
  - A desk: "It would run; the format is shared across vendors [H]. Nobody would have read it. A
    downloaded skill is a stranger's instructions with your client file in reach."
  - The policy: "The policy says where a desk may install from. It does not read a skill.
    Reading it is the pull request's job."
- Proposals 2 and 3 accept one place each (P1: "accept two of three places"); a new skill is
  appended to the figure, not written over trust-reader (F35). Prospect renamed (F36).
- Source line: replace "One vendor's form of the pattern" with "The folder-and-description
  format is a shared standard, given to the Agentic AI Foundation on 22 October 2026 [H]; the
  repository and policy mechanics shown are one vendor's."
- Mechanism: contrast across four proposals, with the new one tying portability to review.

### sE5 · Discussion · core · 15 min

**One idea.** The relationship and the analysis may be one pan: what the client experiences as
advice quality includes how it was explained and whether it was theirs.

**Verdict: KEEP `t-sE5`** (first vote locks, both votes drawn on one axis). Correction: F10. The
closing-check panel under it is a list with nothing to produce; see section 6, item 2, for the
one-line version that replaces it without adding a task root.

---

## 2. Case 5, section by section

The case page has no outline, so "commit target" below names the control and no map entry.

### `brief` · The Coles, and the Workflow Behind Their One-Pager · 3 min

**One idea.** The one-pager is redrafted whenever the Coles' numbers move, and the model under
it runs on a calendar nobody at the firm set.

**Verdict: ADD** (no task today). Text repairs alongside: C5-01 tense; C5-06 ("with an AI model
at steps 2 and 3"); C5-10, one clause each for SKILL.md, model id, and the pair deprecated
(still answers, stop date set) and retired (requests fail).

**Build spec.**
- Component: `estimate-then-reveal` (copy `session-5` `#s5Guess` with its lock).
- Placement: after paragraph 2, which is reworded so it gives the first date and not the second:
  "... written and tested on the model `claude-sonnet-4-5-20250929`. On 30 September 2026
  Anthropic announced that the model would be retired."
- Prompt, verbatim: "How many days' notice did the firm get? Drag to your guess and lock it.
  Guessing wrong is the design." Slider 0 to 365 days, step 1, no default mark.
- Truth: 61 days. Derivation: FACTS deprecated 2026-09-30, retired 2026-11-30; 31 + 30 = 61.
- Gap drawn: one bar from 0 to 365 with three marks: the learner's guess, 61 (the notice), and
  12 (the day the firm ran its tests, 30 September to 12 October), with "49 days left" bracketed
  between 12 and 61. Readout: "You said {g} days. It was 61: {|g−61|} away."
- Feedback, verbatim. Over 120: "You expected the kind of notice a custodian gives for a
  platform change. It was two months." 62 to 120: "Close, and still generous." 60 or under:
  "About right. Now look at day 12: that is when this firm ran its tests, with 49 days to spare.
  The rest of this file is what those 49 days bought."
- Commit target: `#brLock`. Seconds: 60.
- Mechanism: prediction error on a quantity, which turns "the date is public" into "the window is short".

### `commit` · Predict the First Break · 7 min

**One idea.** As sCase.

**Verdict: REPAIR `t-case`.** C5-02 (skip opens the reveal without locking, so a learner can
read the answer and then commit it), C5-01 tense, C5-08 one opened-date.

**Build spec.** The two-beat commitment specified under sCase, word for word, so the lesson and
the case page cannot drift. Case-page specifics:
- The skip handler sets `locked=true`, calls `paint()`, and the message reads "Opened without
  committing." (the Case 3 pattern). Skip opens both beats.
- Beat 2 (the count out of eight) must sit in this section and not in section 4, because
  Document 5B in section 3 prints "1 of 8" (section 9, item 3).
- Source line: one date, generated from FACTS `retrieved`; "first opened 12 October 2026" may
  stay as the capture's date.
- Commit target: `#c5Commit`. Seconds: 240.

### `deliverable` · The One-Pager and the Log · 5 min

**One idea.** Eight of eight drafts passed five checks, and the filed draft still ignores an
instruction, because no check was written for it.

**Verdict: ADD** (no task today). This uses C5-03 as the task instead of hiding it, and it needs
the instructor's decision on C5-03 first (section 9, item 4). C5-04: the word count is stated as
190 (or "194 in the raw reply").

**Build spec.**
- Component: `click-document-set` (flag one line of a document; `cases/case-4.html` `#commit`
  has the hotspot pattern on this site).
- Placement: inside `#deliverable`, after Document 5A and before Document 5B, in a panel that is
  not an `article.doc` or a `details.cf-det`, so `inject-deliverable.mjs` does not copy it into
  the lesson (the script's header lists what it copies).
- Prompt, verbatim: "The task gave the model seven instructions about form. The draft above
  passed all five checks, and it breaks one of the seven. Read Document 5A again, click the
  instruction it does not follow, and lock."
- The seven, verbatim from `#preTask`:
  1. "in plain English for two people who are not finance specialists"
  2. "Address them as "you"." **the one**
  3. "No more than 300 words."
  4. "exactly three headings, with bullets under each"
  5. "Every bullet starts at the left margin: no nested bullets"
  6. "Say that the amounts are synthetic estimates in 2026 dollars."
  7. "End with one sentence, not a heading, saying that this page decides nothing about when to
     claim, how much to convert or how much to spend."
- Truth: 2. Derivation: Document 5A contains no "you" or "your" and writes "Meg's last planned
  paycheck", "David's is late 2029" (P1 C5-03, read in full); checks 1 to 5 in SKILL.md test
  figures, layout, length, limits, dates.
- Feedback, verbatim:
  - 1: "Arguable. 'By tax character' is not plain to everyone, and a person has to judge that.
    But one instruction is broken outright."
  - 3: "190 words on this page's count. Check 3 counts them."
  - 4: "Three headings, bullets under each. Check 2 counts them."
  - 5: "Flat in this draft. This is the rule rows 2 to 4 of the log fought for, and check 2 now tests it."
  - 6: "The first bullet under the second heading says so, and the advisor's ten-statement check lists it."
  - 7: "The last line says exactly that."
  - 2: "Right. The task said 'you'; the draft says 'Meg's' and 'David's' from start to finish."
- Gap drawn: on lock, Document 5A highlights every "Meg" and "David" used where "you" was asked,
  and a sixth row appears under the five checks in dashed outline: "6. Form of address: never
  written." Closing line, verbatim: "Five checks, 8 of 8, and one instruction nobody tested.
  A rule that is not in the checks is a rule nobody runs. Sending it back or accepting the third
  person for a file copy is the advisor's call, and either way it earns a row."
- Commit target: `#dlvLock`. Seconds: 90.
- Mechanism: generation by search, then self-explanation. The learner finds the page's own
  lesson in the page's own document.

### `built` · The Workflow, the Prompts, the Checks and the Failure · 6 min

**One idea.** One clean draft proves little; eight drafts through five written checks is the
test, and it costs almost nothing but attention.

**Verdict: ADD** (no task today; four copy buttons). Text repairs: C5-05 ("Three things changed
... and step 5 now files the model id, the date and the prompt's hash"), C5-07 ("about a cent or
less on the tiers listed"), C5-01 in "Where the human decides" ("the advisor set the swap and
the re-test before 30 November 2026").

**Build spec.**
- Component: `estimate-then-reveal`, placed above "The model, and why", before the cost table.
- Prompt, verbatim: "Getting from 1 of 8 to 8 of 8 took 24 drafts on the replacement model.
  What did those 24 drafts cost in model fees? Pick a point on the scale and lock."
- Input: a nine-stop log scale: 1 cent, 5 cents, 15 cents, 50 cents, $1.50, $5, $15, $50, $150.
- Truth: 15 cents. Derivation: the section's own text, "The 24 drafts on the replacement in the
  log came to about $0.15"; P1 recomputed 24 × $0.0062 = $0.149; rates from FACTS
  `claude-api-price-sonnet-5-5`.
- Gap drawn: the log scale with the learner's stop and the true stop marked; readout "You said
  {g}: {ratio} times the fee."
- Feedback, verbatim. $5 or more: "A fair guess if testing sounds like a project. The fee was
  fifteen cents. What the test cost was an hour of someone reading sixteen pages against five
  checks." 50 cents or $1.50: "Right order of thinking, still high." 1 to 15 cents: "Right.
  So fees are never the reason to read one draft and call it tested."
- Commit target: `#bltLock`. Seconds: 60.
- Mechanism: prediction error that removes an objection before the learner raises it.

### `check` · What Goes in the Next Row? · 3 min

**One idea.** A failed fix earns a stronger fix, its exact words, and a full re-run.

**Verdict: REPAIR `t-check`.** C5-01: option D's reason is now wrong in substance. The key sits
at C on both Case 4 and Case 5 (P1-case-4 C4-06).

**Build spec.** Component unchanged (`commit-first-mcq`). Order becomes: A drop the layout check;
B write a stronger fix (correct); C file the one-pager now; D go back. Option D, verbatim: "Go
back to `claude-sonnet-4-5-20250929`, which nested no bullets in the eight baseline drafts."
Feedback: "It nested none, which makes this tempting. That model was retired on 30 November
2026 and requests to it fail [H]. There is nothing to go back to; before the date it would have
been a delay, not a fix." Feedback for a wrong pick ends "The next row is B." Commit target: the
option buttons. Seconds: 60.

### `next` · On to Session 5 · 1 min

**One idea.** The learner leaves with one line for a workflow of their own.

**Verdict: ADD** (no task today).

**Build spec.**
- Component: `commit-first-checklist` (`session-0.1` has the pattern): write first, then tick
  against a model answer.
- Prompt, verbatim: "Before you go: think of one AI workflow you use. Type the one line you
  would add to its notes tonight. Nothing you type is saved or sent." One text input and a
  button, "Show the firm's two lines" (disabled while the box is empty).
- Reveal: the MODEL block from `#preSkill`, verbatim ("Allowed: claude-sonnet-5-5 / Any other
  model id: stop, and say which ids are allowed. / Not retired before 28 September 2027. Re-test
  before then."), then three ticks for the learner to set against their own line: "Names a model
  by its id" · "Names a date" · "Names a test to run before that date".
- Gap: "Your line has {n} of 3. Missing: {list}." At 0 of 3 with text entered: "Most first
  lines say 'check it still works'. The firm's line says on what, by when, against which test."
- Commit target: the reveal button, counted only when the input holds text (the `needs` rule).
  Seconds: 45.
- Mechanism: generation and self-explanation, carried to the learner's own practice.

---

## 3. Component-type sequence

Page order, tagged roots: s0 `retrieval-bridge` → sCase `prediction-commit` → s1
`click-document-set` → sE3 `multi-column-sorter` → sE4 `commit-first-mcq` → sE2 `pipeline-lab` →
sE6 `builder-assembler` → s2 `click-map-explorer` → s3 `prediction-commit` → s4
`builder-assembler` → sE1 `timed-ritual` → s5 `estimate-then-reveal` (and `distribution-picker`)
→ s7 `two-bucket-sorter` → s6 `builder-assembler` → sLib `pipeline-lab` → sE5 `sealed-vote-debate`.

- Twelve distinct types; no adjacent repeat at any appendix depth (checked for core only,
  foundational, standard and advanced: each is a subsequence of the list above).
- Core only: bridge, prediction-commit, click-document-set, estimate-then-reveal,
  two-bucket-sorter, sealed-vote-debate: six types in six sections, seven tasks.
- With the recommended appendix order (sE3, sE4, s2, s3, s4, sE2, sE6, sE1): click-map,
  prediction-commit, builder, pipeline-lab, builder, timed-ritual: still no adjacent repeat.
- Case 5: estimate, prediction-commit, click-document-set, estimate, commit-first-mcq,
  commit-first-checklist.

## 4. Retrieval bridge and spiral

| Item | Reaches back to | Ring stop it lights | Key |
|---|---|---|---|
| Same question, three dates | Session 1, "Same question three times" (core) | 1 Predicts | a |
| Which part of the ask is missing | Session 2, Persona, Task, Context, Format (core) | 2 Shape it | c |
| Quoted correctly, cited, wrong | Session 3, "What Grounding Fixes" (core) | 3 Reads your file | b |
| The record an examiner can re-check | Session 4, "The Record an Examiner Can Re-Check" (core) | 4 Answer for it | c |

PEDAGOGY 3.4 says Sessions 3 onward reach back two sessions; this reaches back four, one item
each, because the last session's own frame is the five-stop ring. The more literal reading (two
items from Session 4, two from Session 3) drops items 1 and 2 and keeps "job and town" from the
current bridge. Either way the parameter mismatch needs a line in PEDAGOGY 4 or DECISIONS: four
items in 4 minutes, not 7, inside a 45-minute core (F14).

**Spiral sentence** (one sentence on the s0 frame, read aloud): "Session 1 showed why an answer
can be wrong, Session 3 how often a grounded one still is, Session 4 what an unchecked one costs
you; today asks who notices when the model itself changes, and the answer is the test you wrote
down." This adds a fourth rung to the ladder in PEDAGOGY 3.6, and the register says the
mechanistic spine retires at Session 4. If the instructor holds to that, the alternative is:
"The ladder ended last session at what an error costs; today hands the whole ladder to a stranger."

## 5. Terms after the rewrite (cap about 12)

Core glossary card, twelve, each defined at first use: deprecated; retired; not-sooner-than
date; model id; model gate; scorecard (five named checks); baseline; test set; maintenance log;
handoff package; cold run; frontier (inside and outside the model's reach).

To an appendix glossary row, defined where used: readme.txt and selfcheck.txt (E7); memory entry
(E6); connector, plugin, approval hold (E10); open model's index (E10); skill description,
repository, pull request, marketplace, managed settings, allow-list (E11).

Dropped or replaced by plain words: legacy model, current lineup, pin, generation (say
"release"), cross-sectional (say "one survey at one time"), stewarding (say "overseeing").
Not new, so expanded and not counted: CRM, CFP, in-plan Roth conversion, model tier, service
provider, SKILL.md. HSA and 529 sit inside a captured document that cannot be edited; gloss them
in the case page's legend line.

Case 5 page: deprecated, retired, model id, SKILL.md, sha256 ("a fingerprint of the exact
prompt text"), tier, tax character: seven, under the cap; it needs the card (strategy X7).

## 6. Three things that help a learner finish this page alone

1. **Progress the page already tracks, said in one place.** The outline earns a check per
   committed task and carries a core-time meter, and `#paceOut` sits at the top of s0. Print the
   same count there: "{n} of 7 core tasks done". Fix the cues that tick on the wrong event (F24,
   F25) and the outline credit that disagrees with the page (strategy X4), because a progress
   mark that lies is worse than none. Add the gold links and back-links (F13) so a learner who
   opens an appendix section can get back to where they were.
2. **A plain "you are done when".** The closing-check panel in sE5 lists four questions and asks
   for nothing. Make it the done line: "You are done with the core when the six core rows in the
   outline show a check and you have typed one sentence below: what do you do for a client that
   the tool does not?" One text box, nothing stored, then three self-ticks under a reveal ("names
   a judgment, not a task" · "says what you check" · "a client would understand it"). This is the
   discussion's stated output ("the sentence you can now say to a client") and it replaces a
   passive panel, so the task-root count does not change.
3. **An honest time estimate, generated.** Section eyebrows say 5 minutes where the panels'
   own "Do this now" labels already sum to 5 before any reading (s0: 3 + 2; s1: 2 + 3; s5: 2 + 2
   + 1), and sE5's 15 minutes is a live discussion that takes a lone reader about 5. Generate two
   figures in `#paceOut` from the panel labels, not by hand: "In class: 45 minutes. Alone: about
   35, plus the two Case 5 documents if you have not read them." Each appendix card already
   prints its minutes; keep those and add the depth word so a lone reader can stop at
   foundational without feeling unfinished.

## 7. Ripples outside the two pages

- `instructor-notes/session-5-polls.md`: Poll 1's wording is in the future tense (F02); Poll 3
  is the four-trial average (15.0), which this design retires in favour of the METR number; a
  beat-2 count poll (numeric range) is available for the format rotation.
- `docs/design/meridian/outline-commits.json`: new targets for `t-s1`, `t-sE2`, `t-s8`, `t-sLib`.
- FACTS note on `claude-model-ids-and-retirements` ("every captured output naming Sonnet 4.5
  must be re-run") cannot be met for the Case 5 baseline rows; except dated baseline records
  and log the decision (C5-09).
- FACTS `applies_to`: add `session-5` to `claude-consumer-retention` and `adoption-t3-2026` (F38).

## 8. What I am least sure of

- The METR, Dell'Acqua, Noy and Brynjolfsson figures are M and were not opened at the primary;
  the s5 task keys a core answer to one of them.
- The plain glosses for the six kinds of thinking in `t-s8` are mine; check them against the paper.
- I did not run the page; the `route()` result for the sLib preset and the sE2 `result()`
  behaviour are read from source, not observed.
- Seconds are estimates for a learner new to the tools, not measurements.

## 9. Where the strategy looks wrong or incomplete for this session

1. **One added task per case page is not enough to meet the floor.** Case 5 has four sections
   with no task (`brief`, `deliverable`, `built`, `next`; P1-case-5 inventory). Meeting "every
   section" takes four additions. If only one is allowed, make it the `deliverable` flag task.
2. **"All 22 rows sourced or removed" removes more than it should.** FACTS holds seven of the
   calendar's dates; P2-anthropic A9 quotes seventeen. The five pre-2026 retirement rows have no
   quote in either. Stripping them leaves a calendar with three retired rows, which undersells
   how routine retirement is. Better: extend the FACTS record with those rows quoted from the
   page, then draw them. Also, "legacy" is not a status in the vendor's table (Haiku 4.5 is
   "Active"); the legend should use the table's three words.
3. **"Predict the failure caught" cannot live in "how it was built" on Case 5.** Section 3 comes
   first (PEDAGOGY 5.6 order) and its Document 5B prints the failure and the counts. The
   prediction has to sit in `commit`, which is where beat 2 puts it; `built` gets the cost estimate.
4. **C5-03 is better taught than patched.** The strategy lists "a task instruction the
   deliverable does not follow" as a defect. The capture cannot be edited, and the page's whole
   argument is that an unwritten check goes unrun. Making the learner find it is stronger than a
   footnote. It needs the instructor's ruling on what the advisor does next, and a "Where the
   human decides" bullet to match.
5. **The second live example belongs in s1, with one line in sCase.** The strategy puts the
   OpenAI retirements in the case opener. sCase's 10 minutes are full, and the dates (14 January
   and 26 February 2027) may be past by the time Session 5 is taught, so they must be generated
   against `AS_OF` and are better met as lines of a firm's tool list than as prose. The existing
   `src-openai-retire-4o` cannot support them.
6. **Appendix order.** E2 tests the package as improved in E9, five sections later (F32).
   "Test set first" makes this worse unless the maintenance pair moves: recommended order E3, E4,
   E7, E8, E9, E2, E6, E1.
7. **"The log gains a memory review" should not mean a sixth field.** Document 5B and the case
   brief fix the row at five fields. The design puts memory in the re-test condition and in a
   separate review, and leaves the row alone.
8. **Task count.** The page has 17 roots against a band of 13 to 15 (F39) and the strategy is
   silent. This design holds 17. The cheapest route to 16 is to make `t-s5` and `t-s8` one root
   with two beats; getting to 15 means untagging E1, which is a rehearsal clock more than a task.
   Record the exception or choose.
9. **The adviser-plugin pattern sits at advanced depth.** D-164 puts it in E10, the section
   fewest learners open. The one-line gold link from s7 (specified above) is the minimum that
   makes the approved pattern visible in core.
