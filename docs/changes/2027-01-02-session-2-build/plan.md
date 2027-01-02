# Plan: build Session 2, and the small Session 1 changes (from version 4 of the Session 2 and 3 plan)

Status: ACCEPTED by the instructor on a card, 2027-01-02 ("Accept, start building"). Building goes on a branch; nothing merges until the instructor says.
Branch: claude/project-thread-18wmb5, from main 5ce2b20. Numbers from D-652 and DW-392.
Tier: full. The spec for each scene is the instructor's approved scene document; this plan wins where the two differ.

Below are the parts of the accepted plan that govern this build, word for word, with one change: a calendar date for the first class is written as "the week before the first class", because this repository holds no class dates. Session 3's own section is left out; it is built in its own change.

## Session 1: one sentence

Add a closing question so Session 2 has something to open on: **"If it checks nothing, what does my check have to catch, and how do I ask so that I can check?"** The bottles answer the first half and the directions answer the second. The close also says next week's readings aloud.

## Session 2: Anita and her Roth question

**Said in the first two minutes:** "By the end of tonight you can say what a tool would otherwise guess, say where it must stop, and check what comes back."

| # | Section | Familiar thing | Reading it uses | Minutes | Live prompts | Who runs the prompt |
|---|---|---|---|---|---|---|
| 1 | Anita's email | A prescription bottle with someone else's name | none | 15 | 2 | Everyone |
| 2 | Look-back at Session 1 | Exam hall, river, postcard, desk lamp | Wolfram, temperature; OpenAI post | 5 | 0 | |
| 3 | Building a prompt | Directions for a stranger in your town | Prompting lesson | 10 | 2 | Everyone |
| 4 | The seven steps | Someone else books your vacation | CFP Board, page 2 | 10 | 1 | You, from the saved run if short of time |
| 5 | Delegating one task | A child sent to the corner store | none | 10 | 1 | Everyone |
| 6 | Checking a citation | The boarding gate | IRS primer | 10 | 1 | You, with the room calling each turn |
| 7 | Discussion | The furniture kit | none | 15 | 0 | |
| 8 | Close | none | CFP Board, page 2 | 5 | 0 | |

### 1. Anita's email

- **Interaction:** four pharmacy bottles, all labeled Hale. Three are Robin Hale's and one is Rosa Hale's, as in the approved scene. The room guesses which is safe to take. You turn each one, and the neatest bottle belongs to someone else. Then they find the statement in Anita's email that cites a real rule written for other birth years.
- **Explanation, one line to add:** a pharmacy mixes up a bag by accident. A model leans toward what most pages say, so its mistake is not random.
- **Try it out (everyone):** ask Claude when required withdrawals begin, in one line, with the section cited. Then add "born in 1965" and ask whether that changes the answer.
- **What the trials showed:** in three runs Claude gave both ages in its first answer and 75 for 1965 in its second. So the prompt shows a good answer. Check: does the answer now fit someone born in 1965? The source is opened in section 6.
- **For Anita:** three rules hold and one is not hers. Her first required year is 2040. She may take that first withdrawal as late as April 1, 2041, but then two withdrawals fall in 2041.
- **Leads to:** it was a real rule for the wrong person. Why would it write that, and how do I ask so that I can see it?

### 2. Look-back at Session 1

Four quick picks, with right and wrong shown at once. One is typed from memory in chat before the choices appear.

| Object | Question | Answer |
|---|---|---|
| Exam hall | Why did every hand go up? | A blank scored zero, so guessing paid. That is why it wrote Anita a confident age |
| River | Wolfram: it picks each word from probabilities. You cooled the river and all 100 answers agreed. What did the agreement prove? | Not that it is true. Cooling made them agree. All 100 were wrong |
| Postcard | Which facts may go on a card anyone can read? | Published figures, not a client's confidence |
| Desk lamp | The answer was sourced and wrong. What fixed it? | The right paper in the light |

- If a Session 1 scene did not run the week before, its item is said to be a first guess, not recall.
- **Leads to:** what I do not give it, it fills with the likely thing. So what do I give it?

### 3. Building a prompt

- **Interaction:** the room adjusts five parts of a note and watches a stranger walk. The five parts are who is walking, where to, what only you know, how you say it, and how they know they have arrived. Changing who is walking barely matters. Leaving out what only you know sends them to the old address. With everything else right they still stop at a locked door, until the note says how they will know they have arrived.
- **Reading moment:** the lesson gives six techniques: context, examples, constraints, smaller steps, thinking first, and a role. Which one does the stranger's walk show matters least for getting the right answer, and which one decides the address? Answer: in this scene the role matters least, and context decides the address. One line maps the scene's five parts onto Persona, Task, Context, Format and "done", in that order, and says which of the lesson's six each one uses.
- **Before the answer shows:** ask the practicing planners what they would ask Anita first.
- **Try it out (everyone):** send Anita's question with two things missing, the 2027 tax rules and her health insurance. Check: which year's figures did it use, and did it tell you? Then ask: **"What should you have asked me before you answered?"** In the trials, missing tax rules gave $35,900 where the right answer is $38,025, and Claude said which year it had used. Asked what it had missed, Claude named the health insurance, because a conversion can cost a marketplace subsidy.
- **Say aloud:** "This is the interview rewrite." It is the client interview standard in your syllabus: you would not advise a client you had not questioned. That list of questions is an intake list.
- **For Anita:** her ten lines say her old employer covers her health insurance until 65, and the full prompt includes that line. So no subsidy is at risk. The page shows the full prompt and its answer: $38,025 fits in the 12% bracket, at a federal income tax cost of $4,563. She has no state income tax.
- **Leads to:** it did the math. Who makes the recommendation?

### 4. The seven steps

- **Opens on:** "Making the recommendation is step 4 of seven. Write down all seven." One minute on paper, in silence **(everyone)**. Then the room orders the seven tags; each place is marked, with the CFP Board's wording behind the *i*. Correct means the first word and what it acts on: Understand the client, Identify goals, Analyze, Develop, Present, Implement, Monitor.
- **Interaction:** someone else is booking your family's vacation, as in the scene you approved. You are the traveler. The trip follows the seven steps in order. The room pulls back the jobs it would not hand over and watches the booking change.

| Trip job | CFP Board step | Who does it, from the traveler's seat |
|---|---|---|
| Collect everyone's details and dates | 1. Understanding the Client's Personal and Financial Circumstances | They draft, you approve |
| Say where you want to go | 2. Identifying and Selecting Goals | Stays with you |
| Compare last year's trip with other ways to go | 3. Analyzing the Client's Current Course of Action and Potential Alternative Course(s) of Action | They do, you check |
| Settle on the trip | 4. Developing the Financial Planning Recommendation(s) | Stays with you |
| Show the family the plan | 5. Presenting the Financial Planning Recommendation(s) | They draft, you approve |
| Pay | 6. Implementing the Financial Planning Recommendation(s) | Stays with you |
| Watch for changes | 7. Monitoring Progress and Updating | They do, you check |

- In the trip, the room sorts each job as handed over or kept. "Handed over" is marked right for jobs 1, 3, 5 and 7, and "kept" for jobs 2, 4 and 6. The middle label, "They draft, you approve", is shown on jobs 1 and 5 once the sort is done.
- **Change seats:** one line on the frame before Anita's jobs. "On the trip you handed work to a booker. With Anita you hand work to Claude, so 'Yours' still means you, now as her planner. What is new is that the work is for someone else: her goals come from her, and the final decision is hers." The three labels become "It does, you check", "It drafts, you approve" and "Yours". Step 2 is tagged "Yours, with the client".
- **Anita's seven jobs:** the tags turn over to show her job at each step. No step of her answer is here. Then the tags go blank and the room drags the seven names back; each place is marked.
- **Try it out (you, or the saved run):** ask Claude to list the seven steps from memory and say which it could do, draft, or leave to you. The room checks its list against the CFP Board page. In the trial the names were right. It differed from the page twice: it offered to draft step 4, and it left step 5 wholly to the planner. The page's key says a draft is not the judgment. Ask the room who answers if the draft is wrong.
- **Asked again:** at tonight's close, and in Session 3's look-back.
- **Say aloud:** you answer for all seven. Three of them the tool does not touch.
- **Leads to:** the tool does not know which three unless my brief says so. What does it do where the brief is silent?

### 5. Delegating one task

- **Interaction:** the room writes a note for a child going to the store, then walks them there. The note works until the store runs out. Without an "if" line, six cartons of the wrong milk come home.
- **Take:** the postcard again. What you put in the note is read by whoever carries it.
- **Try it out (everyone):** send a brief with no stop line. In the trial Claude wrote to the client in the planner's name: **"Yes, I think it's worth doing, up to about $38,000."** That is the wrong milk: it did step 4. Then show the saved second run. With the line "Stop before step 4. Leave the recommendation blank", it left the recommendation blank.
- **For Anita:** the tool fills the table and drafts the email. You recommend and you send.
- **Leads to:** how do I check what came back?

### 6. Checking a citation

- **Interaction:** the room scans boarding passes. A green light proves only that the pass is real. They still check the flight, the date and the name. The fifth pass is real, for this flight and today, in another name. For a citation: it exists, it says that, it is still in force, and it fits this client. A scanner is certain; reading a source is judgment.
- **Then, for Anita:** the three tax figures behind her table are shown already checked, each with its link: the standard deduction, and the tops of the 10% and 12% brackets. This answers "how do I check what came back?"
- **Try it out (you drive, the room calls each turn):** ask Claude for the authority on the withdrawal age. Chase that one citation on screen, in two turns. The Code section sets the ages by the year a person reaches them, not by birth year (read in the 2023 edition of the United States Code on January 1, 2027; for your confirmation). The Treasury regulation turns that into birth years. At each turn ask once "where next?" and wait. When the chase ends, you type two times in chat: how long Claude took to answer, and how long the check took. The discussion uses them.
- **The payoff:** in two trial runs of three, Claude said age 73 covers births from 1951 to 1959. The final regulation covers 1951 through 1958 and reserves 1959. No final rule settles 1959; a proposed rule would set 73.
- **Reading moment:** check 2 has two halves: does it say that, and is it the kind of paper that can carry it? Using the IRS primer, the room sorts one authority: the law Congress wrote; guidance the primer names, some of it binding; or everything else. So the four authorities are: the Code section and the Treasury regulation, both opened live; and the SECURE 2.0 Act and IRS Publication 590-B, both shown with their checks already marked. In the trial, Claude summarized Publication 590-B as "currently age 73". The 2025 edition, read on January 1, 2027, does say only 73, so it fails the fourth check for Anita, who was born in 1965. On a slow night this sort becomes self-study.
- **Then Anita's full answer opens.**
- **Leads to:** did the tool save time, or move the work?

### 7. Discussion

- **The vote:** did the tool save time, or move the work?
- **Interaction:** a sealed vote, then defend. Then open the instructions for a small shelf and a large wardrobe. Reading first wastes time on the shelf and saves hours on the wardrobe. Vote again. If the first vote is one-sided, you argue the other side.
- **Evidence from tonight:** how long Claude took to answer in section 6, and how long one citation took to check. You typed both in chat at the end of section 6. A prompt is there if time allows.
- **Leads to:** which is my own weekly task, shelf or wardrobe?

### 8. Close, written in chat

- Each student picks shelf or wardrobe for their own weekly task.
- **"No real client data goes into any AI tool in this course. Use invented or fully de-identified data."** This line sits directly above the next one.
- For a task of their own, or any recurring task with a before, a during and an after, each student writes one thing the tool would guess (of five), where it must stop (of seven), and which check catches its likeliest mistake (of four). These three lines are the first three headings of Final Project Part 1.
- Each student puts the seven steps in order once more and marks the three the tool does not touch.
- Next week's readings, said aloud and posted.
- **Leads to:** checking its memory is slow. What if I hand it the actual papers?

## The evening on a clock

Planned minutes assume nothing goes long. Last fall, a section with an interaction in it took about 1.9 times its planned minutes, and 1.7 was the working average, from three sections of one evening. The new design is untested. Its rate is an estimate until the new Session 1 is timed.

**The clock below is built for 1.7 times.** So a section planned at 10 minutes has about 15 to 20 on the clock, and a night that keeps to the checkpoints finishes the core. The two fullest sections, Session 2 section 6 and Session 3 section 4, hold the most steps for their minutes and are where the first cuts fall.

| Rate | Session 2 core of 80 | Left over | Advanced slots | Session 3 core of 70 | Left over | Advanced slots |
|---|---|---|---|---|---|---|
| As planned | 80 | about 55 | 1 | 70 | about 65 | 2 |
| 1.4 times, my estimate if you run the scenes | about 110 | about 25 | 1 | about 100 | about 35 | 2 |
| 1.7 times, last fall's working figure | about 135 | none | 0, and one cut is needed to finish | about 120 | about 15 | 1 |

The evening is 180 minutes. Every row first takes out 10 for the open, 10 for the break, 20 for open questions and 5 for the project, which leaves 135. Session 2 has one slot topic and Session 3 has two, so spare time beyond those goes to your questions.

**Each evening on the clock**

| What | Session 2 | Session 3 |
|---|---|---|
| Link in chat, a two-minute account check, the capability sentence. File and account questions wait for the break | 0:00 to 0:10 | 0:00 to 0:10 |
| Checkpoint 1: section 2 done | by 0:45 | by 0:40 |
| Checkpoint 2: section 4 done. The 10-minute break starts when section 4 ends | by 1:20 | by 1:05 |
| The final project, 5 minutes, with the no-client-data rule | after the break | after the break |
| Checkpoint 3: sections 5 and 6 done | by 2:10 | by 2:00 |
| Your questions, 20 minutes, and one thing you show live in Claude that a student asked about. Last fall this unplanned block took about 30 minutes and was the room's most active time | until 2:30 | until 2:20 |
| Discussion starts, whatever is unfinished | 2:30 | 2:20 |
| Close, written in chat | 2:50 | 2:50 |

**Advanced slots are decided once, when section 6 ends.** Each full 10 minutes before checkpoint 3 buys one 10-minute slot, run then, before your questions: at most one in Session 2 and two in Session 3. Any missed checkpoint ends the slots for the night.

**Drop order.** Each cut gives back about 5 planned minutes. When a checkpoint is missed, make the next cut in the list whose last chance has not passed. After the break, three cuts are left in Session 2 and two in Session 3.

| Order | Session 2 | Last chance | Session 3 | Last chance |
|---|---|---|---|---|
| 1 | Show the seven steps prompt from the saved run | Before section 4 | Section 3's saved run becomes one sentence | Before section 3 |
| 2 | The directions reading moment becomes its reading card only | Before section 3 | The colleague relay in section 4 | Before section 4 |
| 3 | You run the corner store prompt; the room predicts | Before section 5 | The SEC moment in section 4; the look-back keeps it | Before section 4 |
| 4 | The sort with the IRS primer becomes self-study | Before section 6 | Show the autocorrect prompt from the saved run | Before section 5 |
| 5 | The furniture scene in the discussion; use tonight's two times as the complication | Before the discussion | The blind-spot scene in the discussion; use tonight's count | Before the discussion |

All five cuts give back about 25 planned minutes. If the cuts do not recover the time, the unfinished section becomes self-study.

**Never dropped:** the seven steps recall, the second message in Anita's email, Anita's and Dana's answers, both votes in each discussion, and the written close.

**Nothing carries over live.** An unfinished section becomes self-study and one look-back question.

## Advanced sections: a slot, a mention or self-study

Your syllabus objectives lean on these. Last fall, nothing outside the core was reached. So each one has a named home: a 10-minute slot, a mention (one or two sentences inside a core section that name the topic and point to the self-study section), or self-study with a one-line task. A mention keeps a topic visible; it does not teach it. You chose on January 1, 2027 that slots run only when you are ahead of the clock (decision 5), so every slot topic also has a fallback.

| Session | Advanced section | Home | If no slot opens |
|---|---|---|---|
| 2 | The interview rewrite | Practiced once in core section 3 and named aloud. The fuller version is self-study | |
| 2 | The template audit | **Slot.** You audit one volunteered student template live. This uses the homework and puts student work on screen | Self-study: each student audits their own template with the four checks, and one is audited at the start of Session 3's project block |
| 2 | Persona, Task, Context, Format | Mention: the one-line map in section 3, and named again in the template audit | |
| 2 | Laplace | Self-study. If time allows, the three-cups probability poll you ran last fall, which was that session's best conceptual moment | |
| 2 | Prompt triage | Self-study with a one-line task | |
| 3 | Consent and the security of recordings | **Slot, first of the two** | Self-study with a one-line task, and one look-back question in Session 4 |
| 3 | What must be written down, and the basis for a recommendation | **Slot, second of the two** | The SEC moment in section 4 names it; the rest is self-study |
| 3 | The meeting workflow | Mention: sections 4 to 6 are its capture, summary and follow-up stages, and section 4 says so | |
| 3 | Giving a model your papers against retraining it on them (grounding against fine-tuning) | Mention: the sentence in section 3. Self-study for the rest | |
| 3 | The intake questionnaire | Self-study with a one-line task. Mentioned in Session 2 section 3 | |

Three more topics from the old pages can go: cost per task counting failures, example-based prompts, and note-taker adoption figures.

## The question on each reading card

The card asks the question that prepares the class moment. Session 1's card questions and the OpenAI post's are not written yet; they are drafted in the build and shown to you with it. Each reading moment also shows the 40 words it needs on the page after the guess, so a student who did not read can still take part.

| Reading | Question on the card | Prepares |
|---|---|---|
| S2 Prompting lesson | The lesson gives six techniques. Which one would you give up first, and which one last? | Session 2, section 3 |
| S2 Wolfram, temperature | At a temperature of zero it takes the top-ranked word every time. If 100 answers then agree, what does that prove? | Session 2, section 2 |
| S2 CFP Board, page 2 | Can you say the seven steps without looking? | Session 2, section 4 |
| S2 IRS primer | Which of these does the primer name: a regulation, a revenue ruling, a notice, a publication? | Session 2, section 6 |
| S3 IBM video | What must be true of the documents for the answer to be current? | Session 3, section 3 |
| S3 Wolfram, "The Concept of Embeddings" | Why does "alligator" sit near "crocodile"? | Session 3, section 1 |
| S3 Claude projects page | When does a project start searching instead of reading everything? | Session 3, section 1 |
| S3 Kitces | Where does Kitces say AI note-takers go wrong? | Session 3, section 5 |
| S3 SEC proposal | Is this rule in force? Find the line that tells you | Session 3, sections 2 and 4 |

## Prompts and scene wording that differ from your approved scene documents

| Scene | Approved | Now | Why |
|---|---|---|---|
| Directions | Two full runs | One run with two facts missing, then "What should you have asked me?" | Carries the interview standard into the core |
| Seven steps | Steps given in the Board's wording | Claude lists the seven from memory | The room checks its list against the reading |
| Dog | "Interest rate" against "APR" on Dana's papers | A date rule on the 2027 standard deduction | Matches the last thing the room steered |
| The line | Summarize in three sentences | Eight-word task lines, then a colleague who was not there | The three-sentence summary lost nothing in four runs |
| Autocorrect | Plain request, then one rule added | Plain request only; the second run is saved | Time |
| Corner store | Two runs live | One live, the second saved | Time |
| The letter | "Make this warmer" | The same two changes as the scene, then "list every change" | "Warmer" licenses a rewrite, so "not asked for" was a judgment call |
| Vacation jobs 1 to 5 (scene wording, not a prompt) | Passport details; where to go; compare flights; choose; tell the family | Details and dates; say where you want to go; compare last year's trip with other ways to go; settle on the trip; show the family the plan | Each job now carries its whole step |

## What the build would change

1. **Readings:** cards and sources for Sessions 1 to 3, to match your locked list. Session 1's cards get links and one question each.
2. **Session 1:** the closing question.
3. **Session 2:** six scenes, their prompts, the look-back, the close and a one-page teaching aid. You review it before Session 3 starts.
4. **Session 3:** seven scene frames (the dog has two), their prompts, the look-back, the close and a one-page teaching aid.
5. **The teaching aid, per session:** numbered steps with clock times, the three checkpoints, the drop order, a box listing what is not taught tonight (the self-study topics), three questions marked "ask once, then count to four in silence", four polls each with a rule for what you do with the result, and at most twelve terms defined where they first appear.
6. **Old pictures (decision 2):** the train and the sieves leave Session 2, replaced by the vacation and the gate. The pipe leaves Session 3, replaced by autocorrect, and the tilting date map is redrawn as the dog scene's floor laid out by date. Each removal changes the scene baseline, which your decision covers, and is listed in the build's handback.
7. **Words on screen:** to be re-estimated. The earlier figures of about 1,750 and 1,800, down from about 3,200 each today, came before the recall and the reading moments. Cut text is saved, not deleted.
8. **One consistency check before sign-off:** Dana's meeting, the seven autocorrect lines, the task lines and both letters agree with each other and with the client file.
9. **Measurement:** speaker labels on in Zoom, chat and poll reports exported, and each section's real minutes written down, starting with the new Session 1.

Detailed build notes exist for every section from the earlier plan. Where they differ, this plan wins.

**Where things are** (all under the project's files unless marked):

- Approved scene documents: `interactive-specs/src/`, one file per scene (`s2-1-bottles` to `s2-6-flatpack`, `s3-1-line` to `s3-6-mirror`). They define each scene's parts, such as the five autocorrect rules and the seven faults.
- Earlier build notes for each section: `session-2-5-plan/session-2/` and `session-2-5-plan/session-3/`.
- The client file: `CLIENTS.md` in the repository.
- The trial log: `session-2-3-plan/trial-runs.md`.
- The audit and its layer files: `session-2-3-plan/audit/`.
- The locked reading list: the syllabus readings page, Sessions 1 to 3.

## Choices that are yours

All nine were decided on January 1, 2027. The first four were in the plan you received, and 5 to 9 came from the audit.

| # | Question | Decision |
|---|---|---|
| 1 | Give the seven steps 10 minutes, so Session 2 runs about 80 instead of 70? | **Decided, January 1, 2027: yes, 10 minutes.** Session 2's core stays at about 80 |
| 2 | Retire the old train, sieve and pipe pictures, and redraw the date map inside the dog scene? | **Decided, January 1, 2027: yes, retire and redraw.** The old pictures stay in the repository's history |
| 3 | Is the fourth citation check "it fits this client"? | **Decided, January 1, 2027: yes.** The fifth boarding pass in the gate scene becomes a real pass in another name |
| 4 | Is Session 1 signed off as the model to build from? | **Decided, January 1, 2027: signed off as the model.** Later Session 1 notes may mean changing all three lessons |
| 5 | How should the advanced sections fit, given last fall's rate? (a) Slots only when you are ahead of the clock: up to one in Session 2 and two in Session 3, the rest as in the table. (b) No slots; all become mentions or self-study. (c) Cut one core section from each session now to guarantee the slots | **Decided, January 1, 2027: (a), slots only when you are ahead of the clock.** At last fall's rate that gives Session 2 no slot, so time the new Session 1 by section to learn the real rate |
| 6 | The dog: add a switch from matching words to matching meaning, or keep one nose? | **Decided, January 1, 2027: keep one nose.** The Wolfram moment is a sentence, not a control |
| 7 | The vacation: are you the planner booking for your family, or the traveler, as the approved scene says? | **Decided, January 1, 2027: the traveler, as approved.** Section 4's column is rewritten from the traveler's seat, with one line that changes seats before Anita's jobs |
| 8 | The blind-spot scene ends on two road-safety figures you approved. Keep them, or end on the learner's own count and the two halves of the citation study? | **Decided, January 1, 2027: keep the two road figures.** The scene ends on them; the citation study and tonight's count stay as the evidence under it. Both studies were read at the source on January 1, 2027, and need only your confirmation |
| 9 | Kitces: your list assigns the summary, and the three kinds of mistake are in the article's body. Assign those three short parts, or ask the question from the summary? | **Decided, January 1, 2027: keep the summary.** The three kinds are shown on the page in class, and the reading list stays locked |

## What needs your confirmation before it goes on a page

- The seven step names, from the CFP Board's Code and Standards.
- The withdrawal ages, including the reserved 1959 birth year and the April 1, 2041 deadline.
- The 2027 tax figures: the $16,600 standard deduction, the $12,800 top of the 10% bracket and the $52,025 top of the 12% bracket.
- The three-bin sort of authorities in Session 2 section 6.
- The statements about the SEC proposal, who it covers, and its comment deadline. I would recheck its status the week before the first class.
- What the Claude help page says about when a project searches and on which plans, rechecked the week before class.
- Anything you will say aloud about recording consent.
- That a Roth conversion can cost a marketplace health insurance subsidy, and that Anita's employer coverage means none is at risk (Session 2 section 3).
- What the Code section says about the ages (Session 2 section 6), read in the 2023 edition of the United States Code.
- Anything said in the slot on what must be written down and the basis for a recommendation.
- The two blind-spot figures (14% fewer lane-change crashes; about 30% of owners sometimes not looking) and what such lights miss, read at their sources on January 1, 2027 and waiting for your confirmation.

## What I could not check

- **The trials are not the real thing.** Prompts ran on a current Claude model outside the signed-in app. Two were repeated for this version, and the log beside this plan lists every run; most ran once. Run each three times in your own account, and keep a prompt live only if it shows its point at least twice. Not run at all: both discussion prompts, the letter's new wording, and the colleague relay in Session 3 section 4.
- **No section has been timed.** The 1.4 figure is my estimate.
- **Two learning studies were not read in full**, and the IBM video could not be opened from here.
- **No review of Session 3 as taught last fall exists** in the files, so its evidence is weaker than Session 2's.
- **The dog's second half was not prototyped.**
- **The Treasury regulation and the SECURE 2.0 Act were not read by me.** I read the Code section and Publication 590-B (2025) on January 1, 2027. Read the regulation before you chase it live.
- **Whether the Kitces summary alone answers its card question.** I did not reread it for this.
- **The fullest sections are untimed.** Session 2 section 6 and Session 3 section 4 hold the most steps for their minutes.
- **This version has had two fresh reviews.** The second found 17 points, all fixed here; the fixes themselves were not reviewed again.
- **I have not seen your CFP approval.** This plan keeps all six objectives from last semester's syllabus.
