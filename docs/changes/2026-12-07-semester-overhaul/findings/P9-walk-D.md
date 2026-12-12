# P9 walk D: self-paced learner walkthrough of Case 5 and Session 5

Reviewer: independent walkthrough (workflow step P9-walk-D), read-only against commit 0bd0dad
(worktree at a scratch path; that commit carries Session 5 and Case 5 from fix pass L, not yet
merged, not reviewed and not gated). Session 4 read as it stands at the MAIN checkout HEAD.
Persona: practising CFP at a wealth-management firm, strong on planning and regulation, has used a
chatbot a few times but never at work, taking the course self-paced without the instructor, on a
laptop (1280x800) and then a phone (390x844). Has done the setup page, Sessions 1 to 4 and Cases 1
to 4 before these pages.

Pages walked, in order: cases/case-5.html, session-5/index.html. Hand-offs checked: Session 4 to
Session 5, Case 5 to Session 5, Session 5 to the end of the course (closing, final project, next
steps, hub card for Session 5 at the MAIN checkout).

Status: COMPLETE (2026-12-12). 16 findings: 5 at severity 2, 11 at severity 3, none at severity 1.

## Summary

Both pages work for a learner alone at both widths. Neither shows a console error or writes to
storage, and neither requests anything beyond Google Fonts or overflows at 1280 or 390. Every "Show
the key without answering" path earns nothing, Shift+U is one-way on both, and the P7 fixes that
matter most to a learner alone hold (walk notes below; no regression found).

The end of the course does not hold for someone without a class. Part 2 of the final project needs
a classmate's package, an audience and the builder, and nothing on Session 5 says what a learner
alone does instead or next (WD-01).

The two pages also teach opposite model gates (WD-02). Session 5's objective promises four abilities
while its core practises one and its closing check tests one (WD-03). Case 5's second call asks a
question its own key contradicts under the literal reading (WD-04). Case 5's household-file note
lacks the PEDAGOGY 1.13 frame (WD-05). The eleven severity 3 items are a broken promise between the
pages, wording stronger than its record, feedback, citations, a hint, run-together sentences, a sort
key, a pointer ring, "next generation", an unused reading, and a term used before it is defined.

Measured minutes:
- Case 5: about 33, or 31 without the household fold, against 29 printed and the 30-minute
  case-page ceiling.
- Session 5 core, alone: about 41, or about 46 with the gate builder Case 5 promises, against 45
  printed.

## Findings

### WD-01 · severity 2 · Session 5 opening section, Part 2 fold; the readings card and page end; hub Session 5 card · owner L and instructor (S for the hub line)

- Where:
  - `session-5/index.html` `#s0` Part 2 fold, line 3251.
  - "This session's four verbs", line 3232.
  - The READINGS card, line 4266, the last thing before the footer (line 4273).
  - Hub at MAIN HEAD (`git show HEAD:index.html`), the Session 5 card at about line 1399.
- What: the course's last task cannot be done alone as written, and nothing says what to do instead.
  - Part 2 reads: "you run the handoff package (the folder a builder gives a stranger ...) that a
    classmate built, improve it, and give an 8-minute talk ... The builder then has 2 minutes to
    respond, and then there are 3 minutes of questions."
  - Session 2 tells the builder "Someone else runs it in Part 2 with nothing but these files" (MAIN
    line 3775). So the learner alone has neither a stranger's package to run nor a stranger for
    their own.
  - "Working alone" appears 0 times on Session 5 and Case 5. Session 4 has it twice (MAIN 4023 and
    4460) and Session 2 once (2584).
  - After the closing check the page ends on "Nothing is assigned after the last session. The
    Wolfram essay and the Lee et al. study, both in the Sources list below, are the ones to keep."
  - The hub card ("The meeting also holds the final project talks; the appendix has you explain,
    break and improve a stranger's workflow") is accurate, and it offers no route either.
  - The learner finishes the core not knowing whether the course is done or what to do with Part 2.
    CO-22 (who can do a cold run) is related but different.
- Evidence:
  - The quoted lines.
  - `grep -c "Working alone"`: 0 on both pages, 2 on Session 4 at MAIN.
  - The appendix already holds the material for a solo route. Appendix E1, line 3881 and after:
    "Talk through the meeting-prep brief from Appendices E7 to E9, or your own", with an 8-minute
    clock. E7 to E9 hold that package.
- Fix:
  - Add a solo line under the Part 2 fold, in Session 4's style: "Working alone: take the meeting-prep
    brief package in Appendices E7 to E9 as the stranger's package (or swap packages with a
    colleague), write changes.txt for it, and give the 8-minute talk aloud against Appendix E1's
    clock."
  - Add one line after the closing check: "On your own, next: run your Part 1 package cold again
    after a week, add a model gate and a re-test date, and note the floor date of the model it runs
    on."
  - Use no due-date or submission language.
  - The hub card can then carry half a sentence pointing to the solo line.

### WD-02 · severity 2 · Case 5 section 4 MODEL block and section 6 key, against the Session 5 section 02 gate builder · owner L and instructor

- Where:
  - `cases/case-5.html`:
    - line 1613 ("a MODEL block ... names the one allowed model and tells the runner to stop on any
      other");
    - the MODEL block, lines 1620 to 1624 ("Allowed: claude-sonnet-5-5 / Any other model id: stop,
      and say which ids are allowed. / Not retired before 28 September 2027. Re-test before
      then.");
    - line 1764 ("one change at a time").
  - `session-5/index.html`:
    - fold `#s1Fold`, gate options lines 3492 to 3493 (A "Run only on Claude Sonnet 4.5, the model
      the builder tested on"; B "Run only on the two newest Sonnet models the vendor still
      serves");
    - the bullet at line 3523 ("stop if it is not one of the two newest");
    - `RULE` lines 5367 to 5372 and `STEPS` lines 5374 to 5379;
    - readouts lines 5393 to 5396;
    - the verdict, lines 5515 to 5520;
    - the glossary row "Model gate", line 3263.
- What: the two pages teach opposite gates, and a learner who brings Case 5's lesson into Session 5
  has no option that matches it.
  - Case 5's right answer lists the one tested id, stops on any other, and sets a re-test date
    before the floor.
  - Session 5's A pins without a re-test date. With rule 2 it reads "3 of 4 steps failed outright,
    with no message in the skill ... Try B with 2".
  - The key is B, a rule rather than a list. On 12 October 2026 it already admits Sonnet 5
    (`newest:'Sonnet 5.5 and Sonnet 5'`), which nobody tested. At step 3 it "keeps running while you
    test the next one".
  - The verdict calls B "a gate that names what is allowed", which describes Case 5's block, not B.
  - Session 5's own glossary defines a model gate as one that "says which models may run it, and
    tells the runner to stop on any other", which is Case 5's shape.
  - A planner writing the improved/ folder for Part 2 cannot tell which gate to write.
- Evidence:
  - Walk: gate A with rule 2 gave "3 of 4 steps failed outright"; gate B with rule 1 gave "1 change
    shipped that nobody saw".
  - Case 5's section 6 with the dated MODEL line scored 3 of 3.
- Fix: the instructor chooses.
  - If Case 5's shape is the course's: B becomes "Run only on the model ids listed here (tested:
    Sonnet 5.5). On any other, stop and say which ids are allowed. Re-test before the earliest
    retirement date listed." A stays the pin with no date, and the bullet at 3523 changes to match.
  - If "two newest" is the course's: say so in Case 5 sections 4 and 6, and say on both pages why an
    untested newest model may run (because the scorecard holds anything that fails).

### WD-03 · severity 2 · Session 5 objective and closing check · owner L (the instructor chooses the direction)

- Where:
  - `session-5/index.html` objective, line 3196.
  - The four verbs, line 3232.
  - `ONE`, line 4988.
  - The closing check in `#sE5`, "You Are Done With the Core When", lines 4231 and after.
- What: the objective promises four abilities on "any AI workflow": "explain what it is made of, break
  it on purpose, improve it in a way you can defend, and say what stays yours." The core practises
  only the fourth (section 04 sort, section 05 discussion).
  - Explain, break and improve are practised only in Appendices E7, E8 and E9 and in "each talk in
    this session" (line 3232). A learner alone reaches neither through the core.
  - No core instruction sends the learner to E7 to E9:
    - the core's links go to E6 (line 3412), E2 (3533) and E10 (4052);
    - E7 is named once, in a glossary row (3275);
    - E7 to E9 otherwise appear only as the bridge ring's "Used here" links (lines 4975 to 4978).
  - The closing check asks for one sentence, "what do you do for a client that the tool does not?",
    which tests the fourth verb only.
  - PEDAGOGY 9.1 asks for one objective and a closing check at its tier, and 3.13 puts both in core.
  - P7-S5-06 was resolved for consistency of wording, and Pass L chose the four-verb version, so the
    gap is new in this form.
- Evidence:
  - A grep of the six core sections (#s0, #sCase, #s1, #s5, #s7, #sE5) for `href` and "Appendix E".
  - The walk with Core only on: the outline shows the six core rows only, "18 of 45 core min" part
    way.
- Fix: either of these.
  - Narrow the objective to what the core does, for example "...say which step of a workflow breaks
    first when its model changes, how you would know, and what stays yours".
  - Or give each of the three verbs a core line with its link (for example after section 01's calls:
    "Explain, break and improve a stranger's package: Appendices E7, E8 and E9"), and add a second
    closing-check box that asks for one change the learner would defend in a package.

### WD-04 · severity 2 · Case 5 section 2, call 2, and its copy in Session 5 section 01 · owner L

- Where:
  - `cases/case-5.html` line 1522, and `session-5/index.html` line 3320.
  - Against Case 5 line 1629, step 3 as the learner sees it before the call: "Draft the one-pager:
    three headings, plain English, bullets under each."
  - Against the versions table, line 1707, v1: "No title and no sub-headings: exactly three
    headings, with bullets under each."
  - Against line 1753: "The workflow never said 'one level of bullets', because the old model never
    needed telling; the rule existed only in the old model's habits".
- What: "Of the eight drafts from the replacement, how many came back in the layout the prompt asked
  for?" has two readings.
  - Read literally, the prompt asked for three headings with bullets under each. Nested bullets are
    bullets under each, and log row 2 says every figure was right and says nothing of titles. So 8
    of 8 complied.
  - The key, 1 of 8, is log row 2's "pass all five checks", and those checks were written after the
    swap.
  - A planner who reads the prompt as written and answers 8 is told "7 away" and "Most people sit
    here, because the figures were perfect", which is not their reason. The same feedback then
    concedes their reading: "The layout rule lived in the old model's habits, not in the prompt."
  - The wording undercuts the case's main lesson: the rule was never in the prompt.
- Evidence:
  - The quoted lines.
  - The feedback branches at Session 5 script line 5245 and Case 5 script line 2061 (the same text).
  - Log row 2, line 1570: "Bullets nested a second level in 7 of 8 drafts, and in none of 8 on the
    old id ... 1 of 8 drafts pass all five checks."
- Fix:
  - Reword the question on Case 5 and regenerate the Session 5 copy: "Of the eight drafts from the
    replacement, how many kept their bullets at one level, with none nested? (On the old model,
    none of eight nested.)"
  - The feedback's last sentence then lands as the lesson.

### WD-05 · severity 2 · Case 5 section 4, the household-file fold · owner L (the instructor reads the wording)

- Where: `cases/case-5.html`:
  - line 1657, the fold's lead paragraph;
  - fold summary, line 1656;
  - the Copy blocks at lines 1645 ("Standing instruction · goes in the Project instructions") and
    1659 ("Household file · pasted first, in the same message as the task").
- What: the page shows a workflow to copy whose household file goes into the tool, and its only
  data-handling sentence is "With a real household the names and the town come out too, as Session 4
  practices." That makes removing names the gate.
  - PEDAGOGY 1.13 asks for the frame wherever client NPI is touched:
    - firm policy governs first;
    - Reg S-P service-provider oversight applies;
    - student-facing text says a pseudonymized file keeps a key and so is still client data.
  - None of the three is on the page.
  - This is the Case 5 instance of WA-03 (Case 1) and WB-13 (Case 3). CO-05 covers Session 5's
    "de-identified", not this line.
- Evidence:
  - The quoted line.
  - Case 5 has no "Regulation S-P", "policy" or "pseudonym" in its text (grep, prose lines after
    1430).
- Fix: replace the last sentence with the frame, chipped from FACTS `ai-policy-requirement` and
  `reg-sp-compliance` as Case 1's RW1 fix does: "With a real household, your firm's written policy
  decides first whether this tool and plan may see client data at all, and the firm's oversight of
  its service providers under Regulation S-P applies. If it may, the names and the town come out and
  the key stays at the firm, as Session 4 practices; a pseudonymized file is still client data."

### WD-06 · severity 3 · Case 5 section 6 promise, against Session 5 section 02 · owner L

- Where:
  - `cases/case-5.html` line 1796.
  - `session-5/index.html` section 02 lede, line 3452: "Then build the two lines that let a skill
    outlive the model it was written on."
  - The fold summary, line 3482: "Then, if there is time: build the gate and the scorecard".
  - Line 3484: "Optional: 3 minutes".
  - The section 05 recap fold: "Session 5, the handoff. Write it so a stranger can run it cold, give
    it a model gate and a scorecard".
- What: Case 5 says "The lesson opens on this same question and then builds the two lines that let a
  skill outlive the model it was written on: a gate on which models may run it, and a score a draft
  must reach before it ships."
  - Session 5 builds the two lines only in a closed fold marked optional and "if there is time".
    The fold sits outside section 02's 4-minute chip and the 45 core minutes.
  - Yet the lede says "Then build", and the recap names the gate and scorecard as the session's
    habit.
  - A learner who reads the core and opens folds only when told never builds them.
  - "This same question" comes right after Case 5 section 5's "What Goes in the Next Row?", so it
    reads as that question. Session 5 opens with recall questions and then Case 5's two calls. (The
    link that skips the recall questions is WC-01's class.)
- Evidence: the walk at 1280 with Core only on.
  - Section 02 is 374 words at load and 956 after the tick task.
  - The fold adds 390 words, and the builder takes about 4 to 5 minutes.
  - Section 02 measures about 6.3 minutes without the builder and about 11 with it.
- Fix: either of these.
  - Make the builder core (an open fold, "Do this now: 3 minutes") and re-chip section 02.
  - Or reword Case 5 line 1796 to "Session 5 opens with recall questions and these two calls. Its
    section 02 reads the vendors' calendars, and an optional builder there adds the two lines that
    let a skill outlive its model", and the section 02 lede to "If there is time, build the two
    lines ...".

### WD-07 · severity 3 · Case 5 Document 5B and section 5 option D; Session 5 section 01 "Since then" · owner L

- Where:
  - `cases/case-5.html` line 1576: "After 30 November 2026 the old id cannot be asked again, so row 1
    is the only record of what it did."
  - Check option D feedback, line 2165: "That model was retired on 30 November 2026 and requests to
    it fail H. There is nothing to go back to".
  - `session-5/index.html`, the generated "Since then" list, script lines 5255 to 5258 under line
    3410: "Claude Sonnet 4.5: retired 30 November 2026. Requests to it fail. Row 1 of the log is the
    only record of what it did H."
  - The DELIVERABLE copy of 5B.
- What: the record the chips name limits the retirement to Anthropic's own platforms, and records the
  model as still served elsewhere. The pages say flatly that it cannot be asked again and that there
  is nothing to go back to.
  - FACTS `claude-model-ids-and-retirements` value: "retired 2026-11-30 on Anthropic-operated
    platforms, where requests to it now return an error".
  - Its notes, and those of `claude-model-lifecycle-table-2026-12`, quote the page: "This model was
    retired on Anthropic-operated platforms on November 30, 2026. It is available as a deprecated
    model on Amazon Bedrock".
  - For a firm that reaches Claude through a cloud provider, the calendar is the provider's. That is
    the planner's practical reason to care about the qualifier.
- Evidence: worktree FACTS.json lines 191, 208 and 1285.
- Fix:
  - Qualify the claim where it first appears on each page: "retired on Anthropic's own platforms,
    where requests to it fail; a cloud provider may serve it longer, on its own calendar".
  - 5B: "the old id cannot be asked again where the firm runs it".
  - Option D: "There is nothing to go back to on the firm's platform".

### WD-08 · severity 3 · Case 5 section 1 notice guess and section 4 cost guess · owner L

- Where: `cases/case-5.html` script lines 1949 to 1952 (notice) and 2117 to 2119 (cost).
- What: under-guesses are called right with no reason.
  - Every notice guess at or below 61 days falls through to "About right". So 7 days reads "It was
    61: 54 away. About right.", and 0 days the same.
  - Cost guesses of 1 cent and 5 cents read "Right." against a fifteen-cent fee.
  - The feedback contradicts the gap it prints one clause earlier.
- Evidence: the walk.
  - Notice: 30 days gave "31 away. About right."; 45 gave "16 away. About right."; 7 gave "54 away.
    About right."
  - Cost: 1 cent gave "about one fifteenth of the fee. Right."; 5 cents gave "about a third of the
    fee. Right."; $1.50 gave "Right order of thinking, still high."
- Fix: band the feedback by distance and direction.
  - Notice: within 10 days, "About right". Below that: "You expected less warning than the firm got.
    The vendor's floor is about two months: Anthropic gives at least 60 days."
  - Cost below the fee: "Lower than it was, and the point stands: at fifteen cents a test, fees are
    never the reason to read one draft and call it tested."

### WD-09 · severity 3 · Case 5 section 3 check fold and section 4 household fold; the Session 5 copy · owner L

- Where:
  - `cases/case-5.html` check fold, lines 1584 to 1594 ("Part F.1", "Parts D.1, D.4", "Parts D.3,
    C.4", "Part F.2", "Parts F.1, F.2", "Part C.1", "Parts F.1, F.4", "Part C.4").
  - Fold summary, line 1656: "Parts C, D and F of the synthetic Cole file".
  - The pack `#prePack`, lines 1660 to 1690.
  - `session-5/index.html` DELIVERABLE fence, lines 3331 to 3409.
- What: the citations use CASE.md's part letters, but the one file the page lets the learner open
  letters its sections A WHEN THE PAYCHECKS STOP, B SOCIAL SECURITY, C ACCOUNTS, D MORTGAGE, and E
  THE CONVERSION WINDOW AND REQUIRED DISTRIBUTIONS.
  - A planner checking "2026 wages ... Parts D.1, D.4" opens D and finds the mortgage. The wages are
    under A, line 1665.
  - "Mortgage ... Part C.4" points at accounts.
  - Six of the ten rows cite a Part F that the pack does not have.
  - The Case facts panel carries no part letters either.
  - This is the WA-02 (Case 1) and WC-08 (Case 4) class.
- Evidence: the pack headings at lines 1662, 1669, 1675, 1683 and 1686.
- Fix:
  - Cite the pack's sections ("pack A", "pack B and A") or the Case facts headings.
  - Change the fold summary to "The household file: what this workflow reads from the Cole case
    file".
  - Regenerate the Session 5 copy.

### WD-10 · severity 3 · Case 5 section 2, the line under call 1 · owner L

- Where: `cases/case-5.html` line 1529. It sits after `#c5Reveal` (opened at line 1514) and is
  visible at load. It is not on Session 5.
- What: "Compare your reason with the reasons above, not just your pick. Two of the four reasons are
  true of the steps that break second, and a true reason for the wrong step is the usual way to lose
  this one." Read before the lock, it tells the learner that two of the four reasons are true but
  belong to steps 3 and 4. That halves the reason pick before any key exists on the page. This is the
  Case 5 instance of WC-09 (Case 4) and the WA-08 class.
- Fix: move the line inside `#c5Reveal`, after the table it refers to.

### WD-11 · severity 3 · Session 5 section 04 sort, item 4 · owner L

- Where: `session-5/index.html` `ITEMS`, line 8458.
- What: "Explain what an in-plan Roth conversion does, in plain words" is keyed to "1 · A tool can
  draft it", and its why says "A first draft of an explanation is a drafting task; the explaining is
  still yours."
  - A planner who puts it under "Only you" is marked wrong by a reason that agrees with them:
    explaining to the client is theirs.
  - The other tool items name the drafting in the item ("Draft the agenda", "Draft the recap
    email").
- Evidence: the walk. Item 4 placed under Only you was marked wrong with: "Belongs under '1 · A tool
  can draft it'. A first draft of an explanation is a drafting task; the explaining is still yours."
- Fix: "Draft a plain-words explanation of what an in-plan Roth conversion does, for the meeting pack"
  (short label "Draft the explanation").

### WD-12 · severity 3 · Session 5 section 03 readouts · owner L

- Where:
  - `session-5/index.html` `#s5Out` (line 3945), built at lines 7659 to 7660.
  - `#s8Out` (line 3969), built at lines 7820 and 7823.
  - CSS line 627 (`.mpanel .kw{color:var(--muted)}`). `display:block` is set only for `#s0Out`,
    `#sE2`, `#sLib` and `#sE6` (lines 696, 1299, 2156, 2468).
- What: each sentence is its own inline span with no space between, so a chip or figure runs into the
  next sentence:
  - "...after doing the work M.You are where the developers were";
  - "M.Cautious, and still the wrong sign";
  - "H.A natural pick, since facts feel like work";
  - "The lowest is judging the result, 55%.The low bar is the adviser's job description".
  P7-S5-33 fixed this class on section 02 and E8, and section 03 was not named there.
- Evidence: screenshots in `shots2/`: `s5-A-1280-3s5.png`, `s5-A-1280-3s8.png`, `s5-B-390-3s5.png` and
  `s5-B-390-3s8.png`.
- Fix: `#s5Out .kw,#s8Out .kw{display:block}` (or the same on `.mpanel .kw`), or join the spans with a
  space.

### WD-13 · severity 3 · Case 5 section 4 "which model" lines · owner L

- Where: `cases/case-5.html`:
  - line 1726: "the same tier (the vendor's size and price class ...), the next generation";
  - line 1764: "Which model. Same tier, next generation, one change at a time."
- What: Sonnet 5.5 is not the next generation after Sonnet 4.5.
  - FACTS `claude-model-lifecycle-table-2026-12` lists Sonnet 4.6 and Sonnet 5 between them.
  - Session 5 names Sonnet 5 itself (the builder's "Sonnet 5.5 and Sonnet 5").
  - P6 replaced "generation" with "release" on Session 5, and P7-S5-29 enforced it there. Case 5 was
    not in that sweep.
  - A planner who later reads the vendor's table sees two releases skipped, and doubts the "one
    change at a time" argument the line is making.
- Fix:
  - Line 1726: "the same tier, and the replacement Anthropic names for it".
  - Line 1764: "Same tier, the named replacement, one change at a time."

### WD-14 · severity 3 · Session 4 "Reading for Session 5" card, against Session 5 · owner K and instructor

- Where:
  - `session-4/index.html` at MAIN HEAD (`git show HEAD:`), lines 5185 to 5188.
  - `session-5/index.html` READINGS, line 4266.
  - Appendix E3's source line (about line 3570), the only Wolfram use on Session 5.
- What: Session 4 assigns about 25 minutes of Wolfram "for Session 5": "What Really Lets ChatGPT
  Work?; Semantic Grammar and the Power of Computational Language; So ... What Is ChatGPT Doing, and
  Why Does It Work?"
  - Session 5's core never uses those sections.
  - Its appendix cites a different one: the temperature passage in "It's Just Adding One Word at a
    Time".
  - Its last card calls the essay "one to keep".
  - The Lee et al. reading on the same card is used (section 03).
  - A learner alone spends 25 minutes preparing for something no page asks about.
- Fix: either of these.
  - Drop the Wolfram item from Session 4's card (the card becomes one item, about 30 minutes).
  - Or give the assigned sections one line of use in Session 5's core, for example in section 05's
    recap of why the habits outlast the model.

### WD-15 · severity 3 · Session 5 opening section, the frame ring against the bridge strip · owner L

- Where: `session-5/index.html`:
  - `STOPS`, lines 4975 to 4979 (the `use:` pairs);
  - the ring readout, line 5081 ("Used here: ...");
  - the bridge strip `BSEC=['01','01','02','01']`, line 4892, and its readout, line 4924 ("used in
    §01", "§02").
- What: just after the strip tells the learner where each question is used ("used in §01" or "§02"),
  the ring's "Used here" lists only appendix sections:
  - stop 1: E8, E3;
  - stop 2: E7, E9;
  - stop 3: E10, E3;
  - stop 4: E8, E10.
  Each link turns Core only off and leaves the core. A learner alone following the frame on its first
  screen is sent out of the 45 minutes, and the page's two maps of the same four stops disagree.
- Fix: lead each stop's list with its core section ("§01 Case 5" or "§02 The tools change"), then "and
  in the appendix: ...".

### WD-16 · severity 3 · Case 5 section 3 stamp and log, defined only in section 4 · owner L

- Where:
  - `cases/case-5.html` Document 5A stamp, line 1547 ("prompt sha256 a8d11455f8e1").
  - Log rows, lines 1569 to 1572 ("prompt v1 (sha256 ed6b3b827faf)").
  - Line 1613 ("the prompt's hash").
  - Defined only at line 1642: "the first twelve characters of its sha256, a fingerprint computed
    from the exact text, so that a prompt changed by one character gets a different one".
  - Session 5's copy (lines 3353 and 3377 to 3380) carries the same strings and no definition.
- What: a planner meets "sha256" three times in the deliverable before the page says what it is.
  For this persona it reads as noise, and it is noise in the one place where it matters: what the
  filed draft is tied to.
- Fix: gloss it at first use in the 5B log, for example in row 1: "prompt v1 (fingerprint ed6b3b827faf:
  the first twelve characters of the prompt's sha256; one changed character changes it)". Then
  regenerate the Session 5 copy.

## Walk notes: what was run and what held

- Versions:
  - Pages at 0bd0dad, which equals Pass L ea06101.
  - The pass-L tip 1ce99ca differs on these two pages only in Case 5's CSS scroll-line text and the
    stamp date (2026-12-12), so every finding above holds there.
  - Session 4, Session 2 and the hub were read at MAIN HEAD, which moved from 13a47c4 to c1ec17e
    during the walk. Only session-1 changed between them (the Pass RW2 merge).
  - The Session 1 anchors the bridge leans on are unchanged: section 02's selection step, and section
    03's "The Same Question, Asked Three Times" with the Kalai DD-MM prompt.
- Browser:
  - Headless Chromium at 1280x800, then 390x844, with file:// URLs into the worktree.
  - Scripts are in `/tmp/claude-0/s/941159040808/scratchpad/walk-D/js2/` (measure.js, c5walk.js,
    s5walk.js, facts.js, s1words.js, e5scale.js, showpaths.js, c5show.js).
  - Outputs are in `out2/`, screenshots in `shots2/`.
- Both pages:
  - 0 console errors and nothing written to storage.
  - External requests only to Google Fonts.
  - No page overflow at 1280 or 390. The 913 px log table and the SVGs sit in their own scrollers.
- Show paths:
  - Every "Show the key without answering" on both pages earns nothing.
  - Case 5: all six.
  - Session 5:
    - the bridge;
    - section 01 (call 1 skipped, then call 2 answered: gCase stays off);
    - section 02;
    - both section 03 tasks;
    - section 04 ("8 shown by the key");
    - section 05.
  - Shift+U is one-way on both pages and labelled "Every key shown".
- P7 and P10 fixes checked as a learner alone, all holding:
  - P7-S5-01, 02, 03 and 34: the show paths.
  - P7-S5-12: "Exactly." for 1 of 8.
  - P7-S5-14: in Session 5's core only the three section 05 checkboxes are under 40 px. Case 5 has
    one 87x16 link, and `#brDay` is 40 px.
  - P7-S5-15: the bridge strip is legible at 390.
  - P7-S5-19: "Counts from a group, if you have them".
  - P7-S5-21: "(2023)" at lines 4005, 7624 and 7625.
  - P7-S5-23: the custodian aside is gone.
  - P7-S5-24: "both in the Sources list below".
  - P7-S5-26: "from doing to overseeing".
  - P7-S5-33: section 02's key is spaced (section 03 is WD-12).
  - P7-S5-36: the axis reads -40%, 0, +60% at 390.
  - CO-04: Case 5's tabs wrap at 390 on the branch.
  - No regression was found.
- Accounts and tools: no core step on either page needs an account, a paid plan or a key. Case 5's
  Copy buttons are optional, and no task asks the learner to run the prompts. "Project instructions"
  was taught in Sessions 1 and 2.
- Checked and not a finding:
  - Records match the page:
    - Dell'Acqua "19% less likely" matches the record's quoted abstract.
    - The METR figures (16 developers, 246 tasks, 19% slower, 24% forecast, 20% believed) and Lee
      et al. (319 workers, 936 examples, bars 72, 79, 69, 72, 76 and 55) match SOURCES.
    - "Anthropic promises at least 60 days" fits the record ("gives at least 60 days' notice").
    - Session 5's core carries no legal or regulatory sentence. Reg S-P is in E10 and the footer
      only.
  - Terms: "deprecated" and "retired" are defined in Case 5's brief before use, and "floor date" in
    section 02's fold.
  - No leaks:
    - section 05's scale labels are hidden before the vote;
    - section 03's trial fold sits inside the post-lock reveal;
    - the "Since then" list is generated from FACTS against the as-of date.
  - The E6 link from section 01 turns Core only off, and E6's back link returns to section 02.

## Minutes as a learner

The convention is P7's: words read at 200 a minute, plus the stated task times. The persona reads
every word of the core, opens folds only where the page says to, and times each section.

Case 5. The header reads "29 minutes, then Session 5"; the chips are 3, 6, 5, 11, 2 and 2.

| Section | Words at load | Words after the walk | Measured min | Chip |
|---|---|---|---|---|
| 1 Brief | 464 | 560 | 3.3 | 3 |
| 2 Your call | 352 | 902 | 6.5 | 6 |
| 3 Deliverable | 1,010 | 1,010 | 5.1 | 5 |
| 4 How it was built | 2,112 | 2,516 (372 in the household fold) | 13.1 (11.2 without the fold) | 11 |
| 5 Check | 145 | 237 | 2.2 | 2 |
| 6 Continue | 147 | 251 | 2.8 | 2 |
| Total | 4,230 | 5,476 | about 33 (about 31 without the fold) | 29 |

That is 27.4 minutes of reading and about 5.5 minutes of tasks. The page runs 2 to 4 minutes over
its header, and at or over PEDAGOGY §4's 30-minute ceiling for a case page. The household fold is
the swing (question 6).

Session 5 core. The page prints 45; the chips are 7, 7, 4, 6, 5 and 16; Core only is on at load.

| Section | Words at load | Words after the walk | Measured min | Chip |
|---|---|---|---|---|
| Opening section (#s0) | 603 | 1,261 (Part 2 fold 194) | 8.4 | 7 |
| 01 Case 5 | 362 | 1,085 | 6.9 | 7 |
| 02 The tools change | 374 | 956 (1,329 with the builder fold) | 6.3 (about 11 with the builder) | 4 |
| 03 Measure it | 389 | 961 | 5.8 | 6 |
| 04 What stays human | 389 | 918 | 6.6 | 5 |
| 05 Discussion | 321 | 754 | 6.8 alone | 16 |
| Total | 2,438 (plus 186 in SVG) | | about 41 (about 46 with the section 02 builder) | 45 |

The total holds for a learner alone only because section 05's 16 minutes are a room's. Section 02
runs about 2 minutes over its chip even before the builder. These optional folds are off the clock:
- section 03 "time one task", 203 words;
- section 04 rank, 193;
- section 05 "Five sessions", 179;
- the glossary, 262.

## Continuity

- Session 4 to Session 5: holds.
  - Session 4's closing pointer at MAIN HEAD (line 5203, "Next: Session 5, Final Project and Advisor
    Use Case Deep Dive. It opens with recall questions on the sessions so far, then Case 5: the
    one-pager that has to survive a model change.") matches Session 5's title, its bridge and
    section 01.
  - The four bridge items rest on Sessions 1 to 4 core as they stand at MAIN HEAD.
  - Two gaps:
    - the pointer does not name the Case 5 page (walk C's question 2);
    - Session 4's "Reading for Session 5" assigns Wolfram sections that Session 5 never uses (WD-14).
- Case 5 to Session 5: partly holds.
  - The two calls, their keys and the generated deliverable copy match.
  - Session 5 assumes what Case 5 sets up: SKILL.md, the MODEL block, the five checks and the 61
    days.
  - It breaks in four places:
    - the "builds the two lines" promise is kept only by an optional fold (WD-06);
    - the two pages teach opposite gates (WD-02);
    - "this same question" points at the wrong question (WD-06);
    - the Continue link goes to #sCase and skips the bridge (WC-01's class, which the instructor
      decides for all five case pages).
- Session 5 to the end of the course: does not hold for a learner alone.
  - The hub card at MAIN HEAD is accurate to the page.
  - Part 2 needs a classmate, an audience and the builder, with no solo line.
  - The four verbs are done "in each talk" (line 3232), which a learner alone does not attend.
  - After the closing check and the readings card, nothing says what comes next (WD-01, WD-03).

## Instructor questions

1. Which model gate does the course teach: Case 5's (list the tested id, stop on any other, re-test
   before the floor date), or the Session 5 builder's key ("the two newest the vendor still serves")?
   The other page then changes (WD-02).
2. Narrow Session 5's objective to what the core practises, or bring explain, break and improve into
   the core and the closing check (WD-03)?
3. What does a self-paced learner do for Part 2, and may Session 5 say so in a "Working alone" line,
   for example with the meeting-prep brief package in Appendices E7 to E9 and E1's clock (WD-01)?
4. Keep the three Wolfram sections on Session 4's "Reading for Session 5" card, drop them, or give
   them a use on Session 5 (WD-14)?
5. Should "requests to it fail" carry "on Anthropic's own platforms", given that a firm may reach
   Claude through a cloud provider that still serves the model (WD-07)?
6. Is about 31 to 33 minutes acceptable for Case 5 against the 20 to 30 minute rule, or should the
   household fold come off the clock or off the page?
7. The data-handling sentence in WD-05 needs the instructor's read, as WA-03 and WB-13 did.

## Not checked

- Appendix sections E1 to E11 in depth. E6 was opened through the section 01 link; the openings of E1
  and E7 were read only for the WD-01 fix.
- Instructor notes, the polls file and the teaching aid.
- Screen-reader behaviour beyond the aria-label strings read in code.
- Print.
- Widths between 390 and 1280.
- The repository gate (verify-*, test-*, build-* --check), because this was a read-only walk.
- The live external sources. Only the SOURCES.md and FACTS.json records were compared.
- The Case facts Map tab.
- The pass-L tip 1ce99ca, compared by diff only.
- Session 5 and Case 5 as they stand at MAIN HEAD (pre-Pass-L). The findings are against the branch
  state that will merge.

## Resume note

Resumed 2026-12-12 by a second reviewer after the first stopped at a usage limit (the file held only
the header above).
- The worktree was re-created detached at 0bd0dad ("HEAD is now at 0bd0dad WIP Pass L ...").
- 0bd0dad changes only `pass-L-progress.md` over ea06101, so the two pages are Pass L's ea06101
  state.
- Pass L branched from 959e338, so the worktree's Session 4 and hub are older than main. Both were
  read from the MAIN checkout with `git show HEAD:` (main HEAD 13a47c4, later c1ec17e).
- Scratch: `/tmp/claude-0/s/941159040808/scratchpad/walk-D/`.

Later in the walk:
- Main moved to c1ec17e. Only session-1 changed, and its section anchors held.
- overhaul/pass-L moved to 1ce99ca, with the same page text on these two pages apart from the two
  lines named under walk notes.
- At the end of the walk the pass-L tip was 8e1f5b4 (hand-back and progress rows only). Its two
  pages are unchanged from 1ce99ca (`git diff --stat 1ce99ca overhaul/pass-L` on both pages is
  empty), so every finding holds at the tip.
- The worktree was removed at the end.
