# Session 3: text taken off the page on 2026-12-28

Kept word for word for the content review planned for early 2027 (LESSON-DESIGN.md §7). None of it was judged wrong. It left
the page because the example family it used was replaced by one short client (CLIENTS.md). Confidence chips are dropped here;
the full markup is in the page at commit `c8d9a65`, and so are the family's file and the case page. Before any line goes back, it needs its chip and a
fresh source check, and it pays for itself in words (EDITORIAL B10).

## Synthetic case, classroom anchor only

- Synthetic case, classroom anchor only
- The Cole Household

## BUS ADM X433.4 · Session 3

- The file. The Coles, in the case section next. Their whole file is behind Case facts, top right; this page quotes what it needs. Case facts also holds this session’s terms (Terms tab).

## 01 · Case 3: the annual review as CRM tasks and a follow-up email

- 01 · Case 3: the annual review as CRM tasks and a follow-up email10 min
- The Annual Review: CRM Tasks and the Follow-Up Email
- Meg and David Cole, 58 and 59, have just finished their annual review, and a note-taker, a tool that records a meeting and writes it up, recorded it. The advisor now owes them a follow-up email and owes the CRM (the client relationship management system, the firm's record of each client) a list of tasks, each pointing to the transcript line it came from. Log them yourself first, from the six turns below.
- Synthetic meeting excerpt, six turns: the advisor with Meg and David Cole, no real client data
- Done the case page already? Answer again from memory, without looking back. Pulling it from memory is what makes it stick, and your answer can change.
- If you wrote this list on the Case 3 page, write it again from memory. The second time is retrieval, and the question under the box is new.
- Before you lock: the advisor pastes the transcript into the tool with three words of turn 5, “the sale scenario”, held back. If those three words went in, which action item would the tool write differently?
- Mark each row against your list. “Same call” means the same type (task, open question, note, or kept out), and the same owner and date where a turn gives them. If your list leaves out a row that was kept out, that is the same call. The extraction column is the model’s task list on the Case 3 page, run on these six turns after the advisor kept the confidences out of the tool; the last column reads it against the turn it came from.
- My listTurnWhat the turn holdsThe extractionRead against the turn
- 2 Ruth's care team says she may need the assisted living wing within a year, about three thousand a month more. Filed as a changed fact. No task, no owner, no date. Matches. The turn reports a change and nobody agrees to act on it. A task here would carry an owner and a date that are yours, not the transcript's.
- 2 Emma's debt: “We are deciding whether to pay it off before she starts work in August.” Confidential: said in the meeting, withheld from the prompt. Kept out of the tool by design. The confidence never entered the prompt, so there is nothing to match. Kept out. The advisor withheld these sentences before pasting, so the model never saw them and its list has no row for them. For Meg and David it is an open question, not a task for the firm, and it stays out of the task list, the email and any tool.
- 4, 5 “I want to re-run the conversion analysis on that basis”: the 2026 plan description against the 2024 memo. David agrees in turn 5. Task: owner the Advisor, date not given, turns 4 and 5 cited. Matches. The Advisor proposes it in turn 4, so the owner is the Advisor. No turn gives a date. The plan conflict is why the task exists.
- 4, 5 The beneficiary form on David's rollover IRA: asked for in turn 4, “I will pull the current form this week” in turn 5. Filed twice. The task has David, this week, but adds “and get it to the advisor”. A second row files the 2009 copy as a changed fact and cites “I had no idea” to turn 4. Differs. Owner and date are right. David agreed to pull the form, not to hand it over. “I had no idea” is in turn 5, not turn 4, and the 2009 copy was on file before the meeting, so nothing changed.
- 5 “Re-run the Roth numbers, but with the sale scenario in it.” The sale is David's confidence from turn 3, said in the meeting and withheld from the prompt. The re-run task reads “and not just the 2029 plan” and names no second scenario. Differs: incomplete. The words naming the scenario were withheld from the tool, so it cannot say what else to run. The advisor adds it by hand, at David's request. The reason stays in the file, not in the task.
- 6 Ryan's 529 at five hundred a month, college in 2029, and whether the Illinois deduction changes if they put in more. Two open-question rows. Owner not given, date not given. Matches. Two questions in one turn. Meg asked, so she does not own the answer, and nobody has agreed to give it. The extraction does not read the asker as the owner.
- Sources and notesThe six turns come from the case file. The six rows are written for this lesson . The extraction they compare is the model’s task list on the Case 3 page, and each verdict is the one that page’s check log gives. Synthetic; no real client.
- ·Work alongWrite your list, answer the question, lock, mark the six rows, and read the two rows where the extraction differs and the one row that was kept out of the tool.

## Appendix C1 · Mechanism, the full picture

- Back to the core section this follows: the annual review
- Ten documents from the Cole file. The page’s ranker scores how alike any two are by the words they share. Click the two you think it scores as most alike, then lock. There are 45 possible pairs.
- This ranker counts shared words. A real embedding index is looser: it would also treat “permit” and “permitted” as neighbours, which pulls these two documents closer still.
- The Cole hazard. The documents use near-identical language and differ in one condition each. Retrieval runs the same nearest-neighbour test on them.
- Terms from the Cole file, placed by the company they keep. Drag the space to turn it, or focus it and use the arrow keys. Four pairs are marked: try to find an angle that separates them. Then flatten it and choose any term on the map: its three nearest neighbours light up with measured distances.
- Sources and notes, 2 sourcesWolfram, S. (2023), “The Concept of Embeddings” and “Meaning Space and Semantic Laws of Motion”: 768 and 12,288, alligator and crocodile . The definition is Session 1’s, appendix A3. Map coordinates assigned for this lesson ; the distances on them are exact. The pair scores are computed on this page from the ten Cole documents .

## 02 · Grounding, mechanically

- The ranker below counts shared words, weighted so rare words count more, and scores 0 to 100. The Cole set is ten documents with one passage from each.
- David is deciding whether to convert inside his 401(k). The assistant is asked: “Does the Dunmore 401(k) permit a Roth conversion?” Click the passage that should answer it, then the passage you think the ranker will put first. They can be the same.
- Change the question so the 2026 plan description ranks first. Type, press Rank, read the margin. Three tries are counted; keep going as long as you like.
- A better index would match “permit” to “may convert”, and both passages would still sit at the top. What tells them apart?
- Ten synthetic passages from the course case; none states law . The ranking arithmetic runs in the page source. The dates are the ones printed in the passages .

## 03 · What grounding fixes

- In the Cole file. The question in section 02: fully cited, quotes the 2024 memo correctly, wrong. The memo says the Dunmore plan does not permit in-plan Roth conversion, which was true when it was written; the plan description amended 1 January 2026 says it does. No error message. Only a person who knows the plan changed catches it.
- Sources and notes, 3 sourcesAnthropic (19 Sep 2024), Contextual Retrieval in AI Systems: the share of relevant passages missing from the 20 retrieved was 5.7% at baseline and 1.9% at the best setting tested ; benchmarked on codebases, fiction and papers, not advisory documents . Magesh et al. (2025), Journal of Empirical Legal Studies, 22(2), 216 to 242: Lexis+ AI above 17%, Westlaw AI-Assisted Research about 33%, GPT-4 43%; 202 queries run between March and May 2024 . The Cole example is synthetic .

## Appendix C3 · Prep

- From Last Year’s Notes, Predict This Year’s Meeting
- These are the only notes the new firm inherited. Tick the areas you would prepare questions on for the Coles’ first annual review, working from these notes alone. Then lock.
- Sources and notesThe areas follow the Session 3 syllabus item on the client’s personal and financial circumstances; the prompt is written for this lesson . Which area each turn of the meeting touches is a reading of the Cole transcript made for this lesson .

## Appendix C4 · Two ways to teach it your file

- The Beneficiary Form Is Replaced on Tuesday
- A hypothetical week; the replacement beneficiary form is not in the Cole file (the form on file is dated 11 May 2009)

## Appendix C5 · The workflow

- Five stages of the Coles’ review. Suppose the check at a stage is skipped. Under each stage, choose who is first to notice the mistake. Then lock all five.

## 04 · The note-taker

- Two plain requests put these seven faults in the notes. You get three filters. Fit them, then open the tap.
- What the plain requests did (captured, Case 3)
- Turned David's “this week” into “Fri 10/16”, using the machine's clock.
- Wrote two tasks nobody agreed to: “529 adequacy review for Ryan” and “Model cost of mother's possible assisted-living move”.
- Promised to “confirm the change in writing with the plan administrator”.
- Asked for a reply “by [date, e.g., October 23]” and proposed a 45-minute meeting.
- Answered Meg's tax question from general knowledge.
- Told the clients it was keeping “sensitive family details” out of software tools, and added drafting notes about the withheld passages.
- Then, if there is time: the four stages on the Cole annual review (nothing scored; open each stage on the six turns)
- To open: the four stages on the Cole annual review
- Synthetic meeting excerpt: the advisor with Meg and David Cole at their annual review, no real client data
- Sources and notes, 4 sourcesKitces.com (17 March 2025), Best AI Notetakers For Financial Advisor Meetings: the preparation-and-follow-up ratio, quoted . Kitces.com (27 August 2025), The Risks Of AI Meeting Notetakers: the 18% . Kitces AdvisorTech column (3 August 2026): around 30% of advisors by 2025 . The seven failures are from the two first-request captures on the Case 3 page (claude-sonnet-5-5, 2026-10-12) and the five rules are that page's standing instruction; which rule answers which failure is a reading written for this lesson . The excerpt, the stage outputs and the heading instruction are written for this lesson .

## 05 · In the files you already use

- The annual review lives in three files: a letter, a cash-flow sheet and a deck. Hand the assistant the source, ask in plain words for the change, read what comes back. The tool matters less than three rules.
- Paste into Claude and send. If you have no Claude, or the run stalls, open the captured output under prompt 1 and read that instead; it was run on the file copy, so it shows what the preparation prevents.
- Below is the summary of a client review meeting. Draft the follow-up letter to the clients from it, under 200 words.
- Copy the letter prompt with the prepared copyCaptured output, run on the file copy
- Copy the task prompt with the prepared copyCaptured output, run on the file copy
- Below is the summary of a client review meeting. Draft the agenda for the next meeting with these clients.
- Sources and notes, 2 sourcesThe three prompts, the summary and its prepared copy are written for this lesson . The summary is section 04's categorisation output. The two captured outputs are claude-sonnet-5-5's answers to prompts 1 and 2, captured 2026-10-12 through the Claude Code CLI and shown verbatim ; they were run on the file copy, and prompt 1 then carried the line “Leave out the CONSTRAINTS line: it goes in the file, not the letter.” They have not been run again on the prepared copy. claude-sonnet-5-5 is a current model id .

## Appendix C8 · Obligation

- Confidentiality. The Cole file holds something David’s employer told him in confidence and something Emma asked her parents not to tell Ryan or her grandmother. A vendor’s system is a disclosure to everyone with access: where the file lives, who opens it, how long it is kept, whether it trains a model. CFP Board’s Standard A.9 lets you share client information with people serving the client “when necessary to perform those services”, and asks for “reasonable steps to protect the security” of it . So these are contract terms, not preferences.

## Appendix C10 · Documentation

- Six lines for the Cole file. Place each where it belongs: click a line, then a bucket, and the answer appears under the bucket.
- ·Work alongPlace the six lines. Then run the prompt on the last meeting you wrote up, or on the Cole review with the section 04 summary as your memory of it.

## 06 · Discussion

- Check less. A citation reads as completed work, so a busy professional stops there. Section 03 supplied evidence for this side; section 02 supplied evidence for the other, where reading the top passage against David's question about his plan is what exposed the 2024 memo as superseded by the 2026 plan description.

## 07 · Close

- 1. The owner and the date on “pull the beneficiary form”.
- 2. Whether David's plan allows in-plan Roth conversion today.
- 3. How much the Coles should convert, and in which years.
- Next: Case 4, then Session 4Open Case 4 first: the Coles’ file with its names swapped for codes, a vendor decision and a breach clock. Then Session 4, Compliance, Security and Responsible Use, puts a price on one wrong answer.
- No client data. The Cole household and every document, transcript and figure attributed to them are synthetic and exist only as a classroom anchor. Nothing in this document is legal, tax or compliance advice, and no tax or legal conclusion is asserted anywhere in it. Figures that move (model prices, capability benchmarks, regulatory dates) carry an as-of date where they appear. Verify every benchmark, price and compliance date against the primary source before relying on it outside this classroom.

## Words held in the page script

- Click an item, then the bucket it belongs in.
- 4. A plan memo in the Coles’ file exists, and the passage a draft quotes from it says what the draft says. Of Session 2’s four checks, which comes next?
- Applicability: does it reach the Coles’ facts?
- Not quite: (c). Existence is settled once the memo is open in front of you, and a second copy is no newer than the first. Session 2: existence is “the floor of verification and never the ceiling”.
- Right. Existence, text, currency, applicability, in that order, each worth running only if the one before it passed. This session turns on the third: a real memo, quoted accurately, that a later document replaced.
- Keys shown without a pick. Each item’s feedback names the part it comes from.
- The fourth, currency, is the check the Cole file is about to test.
- The extraction matches the transcript on three rows (1, 3 and 6), leaves one confidence out of the tool by design (row 2), and differs on two: the beneficiary form, filed twice, cited to the wrong turn and handed to the advisor when David never agreed (row 4), and a second scenario the tool was never shown (row 5). Neither shows unless someone opens the turn the row cites. That is the source-line check.
- Held back, the task reads “not just the 2029 plan” and names no second scenario (row 5 below), so the advisor adds “a second scenario David asked for” by hand.
- Yes: the Roth re-run. With the three words in, the re-run task would name its second scenario, and the tool would learn of the sale David confided in turn 3.
- The Roth re-run, not the form. The three words come later in turn 5, in David’s request to re-run the numbers “with the sale scenario in it”. Put back, they would name a second scenario in the re-run task, and the tool would learn of the sale David confided in turn 3.
- Three words are enough. They name the sale, so the Roth re-run task would name its second scenario, and the tool would learn of the sale David confided in turn 3.
- The Roth re-run. Put back, the three words would name a second scenario in that task, and the tool would learn of the sale David confided in turn 3.
- The action item the three words would change: the key is filled.
- You cannot say who else can read the Cole meeting.
- Answer both questions first, or use the other button to see the key without answering.
- The 2009 form (D4) names Dorothy Cole as primary beneficiary and no contingent. Primary and contingent differ by one word, a question about who inherits matches both, and nothing in the passage says she has died. A retriever cannot tell them apart from language.
- a month and assisted living at a
- base plus care-level charges sit in one residency agreement (D6) and share its vocabulary. A question about what Ruth’s care costs matches both, and a retriever cannot tell which one is meant.
- Wolfram’s own example. Two different animals, placed together because people write about them the same way.
- Terms from the Cole documents, 3 of 12,288 dimensions
- primary / contingent beneficiary
- Illustrative meaning space: terms from the Cole documents, two dimensions
- in-plan Roth conversion / IRA Roth conversion
- primary beneficiary / contingent beneficiary
- the 2009 beneficiary form / the 2011 will
- Different actors. In the 2011 powers of attorney the successor agent on David’s is Dorothy Cole, who died in 2021, and on Meg’s it is Ruth Alder. Retrieval collapses them because they appear in identical sentence frames.
- \u2713 Right, and look at which two they are. The plan description says in-plan conversion is allowed. The memo says it is not. The two documents a retriever finds most alike in this file are the two that contradict each other, because they are about the same thing.
- A sensible pick: both say who gets what when someone dies. The ranker puts them at
- ). They share a subject and almost no words. The top pair is
- : same plan, same transaction, opposite answers.
- : the 2026 plan description and the 2024 memo it replaces. They share a plan name, an account type and a transaction, and they give opposite answers.
- Sounding alike is the signal. Being the right one is what you needed. Section 02 asks this ranker a question about that plan.
- Six more pairs that sound alike: five from this file, one from Wolfram
- does the dunmore 401k permit a roth conversion
- Does the Dunmore 401(k) permit a Roth conversion?
- The top passage is the October 2024 memo (D7). It is real, correctly found and correctly quoted, and it was true when written: it says the Dunmore plan does not permit in-plan Roth conversion. It no longer describes the plan. The summary plan description amended 1 January 2026 (D3) says participants may convert, and it ranks second at 24.8 against the memo’s 42.6, a margin of 41.9% that looks safe and is not. Nothing on screen says the memo is superseded: the ranker matched “dunmore”, “401k”, “roth” and “conversion” in both passages, found “permit” only in the memo (the plan description grants the conversion with “may convert”), and has no idea what an amendment date is. The right document was not missing. It was one place down, and an assistant that answers from the top passage never reads it.
- is in plan roth conversion available
- Is in-plan Roth conversion available?
- What does assisted living cost?
- a month plus care level charges assessed after evaluation, and no passage gives the total. Uniqueness in the documents, not the quality of the model, made this question safe.
- what is the beneficiary designation
- What is the beneficiary designation?
- Right passage first: the 2009 designation form (D4, 41.7), with the 529 statement (D8, 6.2) and the review notes (D1, 5.5) far behind because they share only the word “beneficiary”. Note what the answer will not say. D4 names Dorothy Cole, mother, as primary beneficiary, 100 percent, with no contingent. No passage says she has died, so an assistant grounded in this set reports a living beneficiary. D4 does say the account is payable to the owner’s estate if no named beneficiary survives him, and nothing in the set says whether that has already happened.
- The plan description, D3, governs: it was amended on
- You called both. The plan description governs and the memo wins,
- Right document, and the ranker disagrees: the memo scores
- Right document. The ranker puts the 2024 memo first,
- A fair choice on its face: the memo is the only document whose whole subject is the Roth conversion, and the ranker agrees with you,
- . It was written on 3 October 2024. The plan description was amended on
- and says the opposite. The memo was true when written.
- The 2025 review notes mention that the conversion was deferred, and say nothing about what the plan allows. They rank third, at
- . The plan’s own description, D3, is the document that can answer this.
- against this question. The governing document is D3, the plan description as amended on
- Your pick for first place was right: the memo.
- Pick one passage in each row first, or use the other button to see the key without answering.
- Does the Dunmore 401(k) permit a Roth conversion now?
- Does the Dunmore 401(k) currently permit a Roth conversion?
- Does the Dunmore 401(k) permit a Roth conversion in 2026?
- Is Roth conversion permitted in the Dunmore 401(k)?
- Does the Dunmore summary plan description allow Roth conversion?
- ), because the memo itself says “now”.
- What works is naming the plan document:
- A word from the plan’s own text only just works:
- %, under the 12% line, and for the wrong reason: “permitted” is in the plan’s sentences about loans and after-tax contributions, not in the one about conversion.
- From above: the memo (D7) and the plan description (D3) are the two farthest from the corner, and the memo is ahead. This is everything the ranker knows.
- as the floor the plan description ranks first
- . The floor also removed the 2009 beneficiary form, which is old and was never replaced. Old is not the same as out of date: only a person who knows the file can mark that.
- The 2024 memo is still first. The floor has dropped the 2009 beneficiary form and the 2011 will, and neither has been replaced.
- Measured: 17 to 33. Legal research tools sold as hallucination-free, tested between March and May 2024. A model with no documents scored 43, so grounding helps. It does not finish the job.
- Measured: 17 to 33. Near zero is what the product pages said, and it is what “answers only from your documents” sounds like. Even the finding step alone, before the model reads anything, left about 2 in 100 relevant passages out of the 20 it retrieved at its best setting.
- Measured: 17 to 33. Your number is about what the finding step alone misses at a baseline setting, 5.7 in 100. Add the reading step, where the model has the right passage and still writes something it does not say, and the rate climbs.
- Measured: 17 to 33, and you are inside or beside the range. Legal research tools sold as hallucination-free, tested between March and May 2024.
- Measured: 17 to 33. Your number is about what a model with no documents scored, 43. Grounding cut that to between 17 and 33. It helps. It does not finish the job.
- Solid: 17 answers unsupported at best. Hatched: up to 33 at worst.
- Pull the line or type a whole number from 0 to 100 first, or use the other button to see the key without answering.
- On Tuesday David files a new beneficiary form for the rollover IRA and the 2009 form is replaced in the file. Which assistant gives the new beneficiary on Wednesday with no engineering work?
- A grounded assistant that reads the file each time
- A model fine-tuned on the firm’s documents
- A general model answering from what it was trained on
- Correct. Replace the form in the file and the next answer reads the replacement, and it can point at the page it came from. Anthropic’s September 2024 guidance: under about 200,000 tokens, roughly 500 pages, put the whole file in the prompt rather than use a retrieval tool. The Cole set is ten documents.
- No. The old name stays inside the model until it is retrained, which is a project, not an edit. And when it answers, it cannot cite the document the name came from, because the name is no longer in a document.
- No. It was never given the form at all, old or new. Anything it says about the beneficiary is a guess dressed as an answer, and the only way to find out is after it reaches David.
- Reads the Cole file and drafts the agenda: what changed since last year, what is still open, what to ask.
- The draft agenda is not read against the file.
- Read the draft against the file. In section 02 the retriever put the 2024 memo first for a question about David’s plan, and that memo is superseded by the 2026 plan description.
- Capture: you open the review on the wrong plan assumption, and it is now in the transcript in your voice.
- Follow-up: the recap email repeats it to Meg and David.
- Log: the record carries a plan rule that was true in 2024.
- Visible at follow-up, to David, who knows his own plan changed in January. Your client is the detector.
- Records and transcribes the meeting. Nothing else.
- The recording starts four minutes late.
- Consent is given and the recording is running before anyone says anything that matters. Start it four minutes late in the Cole review and Meg’s two items, her mother’s care and Emma’s debt, are never captured.
- Summarise: whatever was said before the recording started is not in the transcript, and an absence produces no error.
- Follow-up: the recap looks complete and clean.
- Log: the file shows a review in which nothing changed.
- Never visible. Nothing in the chain compares what was said to what was captured.
- Pulls decisions, action items and open questions out of the transcript.
- The summary is not read against the transcript.
- Read the summary against the transcript before it goes anywhere. A tool that files David’s “I will pull the current form this week” as an aside drops the beneficiary-form action item.
- Follow-up: the form never reaches the client’s task list.
- Log: no task is created and nobody owns the beneficiary form.
- Next prep: the next agenda is built from the log, so the request is gone for good.
- Never visible, and it compounds: each cycle rebuilds prep from the thinner log.
- Drafts the recap email and the task list from the summary.
- An amount the meeting left open goes out stated as decided.
- Every fact in the recap is stated the way it was said: asserted, decided, or still open. A draft that states a conversion amount as decided, when the meeting only agreed to re-run the numbers, has turned an open item into advice.
- Client: David reads a settled amount and may ask his plan administrator to process it.
- Log: the email is filed as the record of what was advised.
- Visible at once, to the client, who may act on it before you notice. The wrong detector.
- The note records what was done and not why.
- The note says why, not only what: which alternatives you considered and why this one. A note that records “re-run the analysis” and nothing about the
- conversion the 2024 memo advised, which was considered and set aside, has no basis in it.
- Nothing breaks. Every later meeting runs normally.
- Examination: the file shows a recommendation with no documented basis, and the reasoning is years old.
- Visible only at examination, when the reasoning cannot be rebuilt.
- Someone does: David knows his own plan changed in January.
- Much sooner, and by the wrong person: the client reads a settled amount and may act on it.
- Long before any examination: the follow-up reaches David, who knows his own plan changed in January.
- Someone does, at once: the client reads the email and may act on the amount.
- Choose one for each of the five stages first, or use the other button to see the key without answering.
- First meeting with a new client
- Annual review with an existing client
- Recurring meeting you write up afterwards
- recurring meeting that is written up afterwards
- You are helping a financial planner prepare for
- Draft a questionnaire covering:
- For each area, list the questions to ask in the meeting and the documents to request beforehand.
- Before you draft, ask me up to five questions about the meeting that would change the list.
- Format: one heading per area, the questions as a numbered list, the documents as a checklist.
- the plan, the rollover IRA, the 529
- “the group life and the health plan”
- “Combined retirement and brokerage balances about 2.3 million”
- “Beneficiary forms not reviewed this year”
- \u2713 All eight came up, in six turns. The notes alone would have given you five. The other three arrived through the advisor’s first question, “anything that has changed since January?”
- You prepared for what the notes told you to expect, which is what a careful reader does. The meeting raised all eight. The three the notes could not predict (employment, liabilities, insurance) arrived in turns 2 and 3, and they are where both confidences sat.
- The meeting raised all eight areas in six turns. The notes point at five of them. The three they could not predict (employment, liabilities, insurance) arrived in turns 2 and 3, and they are where both confidences sat.
- One row is arguable. The notes say the Roth conversion was “deferred again to a year with lower income”. That is the reason for a deferral, not a record of what the Coles earn or of David’s job, so this lesson files income and employment as not in the notes. David’s job came up in turn 3.
- The new name, with the passage.
- Emma does not want Ryan or her grandmother told of her debt. David’s news stays in the file and in no tool.
- Kept: turns 2 to 6. They carry the facts that changed, the plan conflict, both action items and the open questions. Dropped as conversational: turn 1, the Advisor’s opening question. In a tool with no standing instruction, the one below that tells it what to keep, the clause that marks a confidence goes too: “She does not want Ryan or her grandmother to know” in turn 2, and “And one from me that stays in this room” in turn 3. They read as personal colour, and the facts around them stay in the record without them. Turn 3 is the one the file most needs: it is his employer’s confidential information.
- The kept sentences are sorted under headings. With the instruction below in place the headings are yours and the two confidences survive under Constraints. A tool with no instruction picks its own headings and keeps what it thinks matters.
- Add no figure, date, rule, advice or answer that the transcript does not hold. Answer none of the clients’ questions.
- a promise to the plan administrator
- talked about the withheld passages
- Three is the budget. Lift one out to change it.
- Without rule 3 the tool talks about the passages you removed, to the client.
- Rules 1 and 4 read like the same rule. They are not: rule 4 lists what may not be added, and a promise to contact the plan administrator is not on its list.
- Rule 5 is the one this evidence lets you drop: rules 2 and 4 already forbid a date the transcript does not give. The filed instruction keeps it anyway. A wrong date in a CRM looks like diligence.
- The instruction as filed on the Case 3 page, all five
- Meg’s mother’s care team says she may need assisted living within a year, about $3,000 a month more than she pays now.
- Meg’s first answer says exactly this.
- of credit card debt and does not want Ryan or her grandmother to know.
- David has been offered a package and will retire in 2027.
- Planted error. He said he may be offered a package and that it could move his date up two years. A possibility became a fact, and a date he never gave became a decision.
- David will pull the current rollover IRA beneficiary form this week.
- David’s own answer, an action item with an owner and a date.
- The advisor recommended converting the rollover IRA this year.
- Planted error. The advisor said only that the conversion analysis would be re-run on the in-plan basis. A recommendation appears nowhere in the transcript: a plausible conclusion that was never said.
- David wants the Roth numbers re-run with the sale scenario in it, not just the 2029 plan.
- His words: a request, and the scenario he wants added to it.
- This one got past you, and it is the dangerous kind: every word is close to something David said. “May be offered” became “has been offered”, and “could move my date up two years” became a retirement year.
- This one got past you. It sounds like the natural next step, and no turn says it: the advisor said the analysis would be re-run.
- Both planted errors are plausible, short and confident. That is what a summariser’s mistakes look like, and why the check is against the transcript and not against your memory of the meeting.
- the 529 for Client A and B’s son
- , with the sale scenario included
- , for the 2029 plan and for a second scenario David asked for
- No, cutting the confidences is enough
- Statement 3 is the one most people pass. “The sale scenario” is David’s confidence in three words. The advisor’s version reads “for the 2029 plan and for a second scenario David asked for”: the task survives, the reason stays in the file.
- Statement 10 is the rule about the secrets, and it names both. A line that says “David’s news stays in no tool” has just put David’s news in the tool.
- Statement 5 looks like an ordinary open question. It is Emma’s debt again, with a decision attached.
- is one of the two confidences from turns 2 and 3, stated outright.
- You flagged statement 6. A reasonable instinct: it is about Meg’s mother. The advisor let it through, because Meg raised it as a planning fact and nobody asked for it to be held back. What the filed list refused to do was turn it into a task.
- On the names: cutting the confidences protects those two facts. It does not make the rest anonymous: a household can be recognised from its facts with no name on it, which is the Session 1 point about the Coles. Codes, with the key kept at the firm and out of anything you paste, are the floor, and your firm’s policy may set it higher. Here the names are invented, so the prepared copy shows the codes to show the habit.
- Five statements cannot go in as written: 3, 5, 7, 8 and 10. Statements 5, 7, 8 and 10 are withheld. Statement 3 keeps its task and loses “the sale scenario”, which is David’s confidence in three words. With a real client the names are swapped for codes as well, with the key kept at the firm and out of anything you paste: pseudonymized, not anonymized.
- Withholding has a cost. The tool cannot carry what it was never shown, so the second scenario is yours to add back by hand.
- The section 04 summary is the file copy. It holds two confidences and a line that says who must not be told, so it is not what goes into a tool. What goes in is a prepared copy, below: the confidences withheld and marked, the names swapped for codes, and the key to the codes kept at the firm, out of anything you paste. That is pseudonymizing, not anonymizing: the key exists, and your firm’s policy decides whether even this copy may leave.
- Answer the question about names first (flagging no statement is allowed), or use the other button to see the key without answering.
- Thank you for meeting with us for your annual review. No decisions were made at the meeting.
- Some facts have changed. Meg's mother's care team says she may need the assisted living wing within a year, at about $3,000 a month more than she pays now. The new summary plan description allows in-plan Roth conversion as of January, though the 2024 memo said it was not possible.
- Two questions remain open. Meg asked whether Ryan's 529, at $500 a month, is enough if college is 2029, and whether the Illinois deduction changes if more goes in. That has not been answered. Whether to pay off Emma's credit card debt of about $14,000 before she starts work in August is still under discussion.
- 1. "Thank you for meeting…": the meeting itself (no summary line).
- 2. "No decisions were made": DECISIONS: none.
- 3. "Two action items came out of it": ACTION ITEMS.
- 5. "The conversion analysis is to be re-run… No date": ACTION ITEMS, second item (no date given).
- 6. "Some facts have changed": FACTS THAT CHANGED.
- 7. "Meg's mother's care team…": FACTS THAT CHANGED, first item.
- 8. "The new summary plan description…": FACTS THAT CHANGED, last item.
- 9. "Two questions remain open": OPEN QUESTIONS.
- 11. "That has not been answered": the same item.
- - I left out David's division sale and possible package, and the "sale scenario" part of the conversion action item. The constraint says that news stays in the file and in no tool, and the letter is a document that could travel.
- - I kept the Emma debt question because Meg and David are the ones discussing it. If the letter might be seen by Ryan or Meg's mother, cut that sentence.
- - The summary doesn't say who owns the conversion re-run. The letter leaves the owner unnamed rather than guessing.
- Two things to catch, both caused by pasting the file copy. First, Emma’s debt is in a letter that could travel: the tool was shown the confidence and had to decide for itself, and its own note says to cut the sentence if Ryan or Meg’s mother might see it. Second, the re-run task is now incomplete: the tool dropped “the sale scenario” because a line told it to, and nothing in the letter says a second scenario exists. On the prepared copy neither choice is the tool’s to make. No commitment was added, and the only sentence with no summary line behind it is the thank-you.
- | 1 | Action item | Pull the current beneficiary form for David's rollover IRA. The copy on file is from 2009 and names his mother. | David | This week | ACTION ITEMS |
- | 2 | Action item | Re-run the conversion analysis on the in-plan basis, with the sale scenario included. | Not given. The Advisor proposed it and David added the scenario, but neither is named as owner. | Not given | ACTION ITEMS |
- | 3 | Open question | Is Ryan's 529, at $500 a month, enough if college is 2029? | Meg (the summary lists Meg with this item and says "not answered".) | Not given | OPEN QUESTIONS |
- | 4 | Open question | Does the Illinois deduction change if more goes into the 529? | Meg (same note as row 3.) | Not given | OPEN QUESTIONS |
- | 5 | Open question | Should Emma's debt be paid off before she starts work in August? Status: under discussion. | Meg and David | Not given. The summary only mentions "before she starts work in August". | OPEN QUESTIONS |
- - The summary lists no decisions.
- - Rows 3 and 4 come from one sentence in the summary. I split them because they are two separate questions.
- - Row 5 involves Emma's debt, which the constraints say Ryan and her grandmother must not be told about. Keep this table out of anything they will see.
- Five rows, and five cells that begin “Not given”: the owner on row 2 and the date on rows 2 to 5. It did not invent a date.
- , run on the file copy of the summary
- and on the earlier wording of prompt 1
- Copied, prompt and prepared copy together.
- Select the prompt and the summary and copy them by hand.
- 42.9. You expected little movement. The 2025 figure from the first survey’s publisher was already about 30.
- 42.9. You expected growth and it ran ahead of you. Between a 2024 survey and a 2026 one, more than double.
- 42.9. Close. Now the part that is harder to guess, below.
- 42.9. Not yet a majority of that sample.
- A meeting transcript with every name, company name and figure removed. It still describes a nurse manager at a Naperville-area hospital system and a senior mechanical engineer at a material-handling manufacturer, married 29 years, with a daughter graduating in 2027 and a mother in a Wheaton senior community, where the husband’s employer is considering selling his division.
- This lesson’s answer, and the hardest of the four. Every identifier is gone and the record is still one household: a hospital nurse manager and an engineer at a manufacturer, married 29 years, a daughter graduating in 2027 and a mother in a Wheaton community is a set of one, and the fact disclosed is the one David’s employer told him in confidence.
- The common answer, and arguable: strip enough and no household is left. This lesson reads it as never, because by then the note no longer describes the meeting. Remove the two industries and it is still a nurse manager and a senior engineer married 29 years, with a mother in a Wheaton senior community and a daughter graduating in 2027. Uniqueness lives in the combination, not in any one field.
- No. Missing names are not anonymity when the facts describe one household, and the fact being disclosed is the one David’s employer told him in confidence.
- . David authorised the Roth re-run."
- Correct. The authorisation is legitimate record content. The SSN fragment and the date of birth are the credentials used to impersonate the client, and they would now sit in a vendor log.
- Meg: my mother’s care team says she may need the assisted living wing within a year.
- A fact, in the client’s words, with its status. This is the record of circumstances.
- David will pull the current beneficiary form for the rollover IRA this week.
- A commitment from the client. An action item with an owner and a date, both in his words.
- We recommended re-running the conversion on the in-plan basis rather than converting
- David seems worried about the sale and probably wants to retire in 2027.
- Emma does not want Ryan or her grandmother to know about her debt.
- A third party’s stated position, relayed by Meg. It belongs in the file, and in no tool, because you will be asked later why the recap left it out.
- An alternative considered and the decision about it, with its status. Basis, and the kind of line that only exists if written on the day.
- If you voted "check more": a citation converts an unfalsifiable claim into a falsifiable one. Before grounding you could only assess plausibility. Now you can open the document. That is what section 02 showed: opening the top passage put a date on the memo,
- , and a reader who knew the plan had been amended since could see it was out of date.
- The complicationEvery failure you saw in this session was fully cited. The number on screen: in section 02 the 2024 memo ranked first,
- for the 2026 plan description, a margin of
- % that looks safe, and adding “now” to the question made it worse. The memo advised converting
- on the premise that the Dunmore plan does not permit in-plan conversion, and that premise ended on
- . It was retrieved accurately and quoted accurately, and the one document that is current, the 2026 plan description, ranked second and was never the passage the model answered from. Not one of those failures would have been caught by opening the citation and confirming the passage says what the model said it says, which is step two of Session 2’s verification order (the bridge’s fourth question). Checking the citation harder would not have helped. What catches it is step three, still current, and no citation carries the date of the document that replaced it. Only knowing which document should have been there would help.
- The owner and the date on “pull the beneficiary form”
- Whether David’s plan allows in-plan Roth conversion today
- How much the Coles should convert, and in which years
- Turn 5 gives both, in David’s words. If a line gives it, the tool can be checked against the line.
- Yes. The plan description, amended
- . Remember section 02: the tool may hand you the 2024 memo instead, so “a document in the file” means the right one.
- Turn 4 reports it, in the advisor’s voice. The thing to open is the plan description itself. And remember section 02: the tool may hand you the 2024 memo instead, so “a document in the file” means the right one.
- There is a document: the plan description, amended
- A document in the file: the plan description, amended
- . The tool may hand you the 2024 memo instead, so it has to be the right document.
- No turn and no document holds the answer. Turns 4 and 5 ask for a re-run. The decision is a judgement, and its basis is something you write.
