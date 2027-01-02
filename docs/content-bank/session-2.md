# Session 2: text taken off the page on 2026-12-28

Kept word for word for the content review planned for early 2027 (LESSON-DESIGN.md §7). None of it was judged wrong. It left
the page because the example family it used was replaced by one short client (CLIENTS.md). Confidence chips are dropped here;
the full markup is in the page at commit `c8d9a65`, and so are the family's file and the case page. Before any line goes back, it needs its chip and a
fresh source check, and it pays for itself in words (EDITORIAL B10).

## BUS ADM X433.4 · Session 2

- Case facts holds the twelve terms this session adds (Terms tab) and every source (Sources tab). “Samples”, in the line under the title, is Session 1’s word: sampling is the step that picks one token from the list of candidate next tokens, each with a chance attached.
- Each key restates Session 1. Sources: Wolfram, S. (2023), “It’s Just Adding One Word at a Time” ; Kalai et al. (2025), Why language models hallucinate ; the synthetic case file ; Anthropic’s help article on personalization features .
- In-plan Roth conversion: Moving all or part of a pre-tax account to a designated Roth account within the same employer plan. The Coles’ plan description allows it from 1 January 2026 .
- Summary plan description: The plan sponsor’s document that states what an employer plan permits. The Coles’ is on file, amended 1 January 2026 .

## 01 · Case 2: the Roth conversion email

- 01 · Case 2: the Roth conversion email10 min
- David’s 401(k) plan has let him convert pre-tax money to Roth inside the plan since 1 January 2026. The draft below explains that to Meg and David and cites four authorities. One citation is wrong. Find it, and choose how you would check it, before anything opens.
- The finished email, with each citation’s check recorded in the log, is the deliverable on the Case 2 page. Done it there already? Answer again from memory, without looking back: pulling it from memory is what makes it stick. Not read it yet? Answer here first. Open the Case 2 page
- Synthetic case Exercise material: one citation is wrong on purpose
- Meg and David, Here is what David’s plan change means for your Roth question. Four points, each with its authority.
- A. David’s plan now lets him convert pre-tax money to Roth inside the 401(k). Dunmore Industrial Equipment 401(k) Summary Plan Description, amended 1 January 2026
- B. The converted amount is taxable income in the year of the conversion, and an in-plan conversion cannot be undone. IRC §408A(d)(3) and §402A(c)(4)
- C. Illinois does not tax the converted amount. 35 ILCS 5/203(a)(2)(F)
- D. Required minimum distributions begin at age 73 for both of you. SECURE 2.0 Act §107

## Appendix B1 · Framework

- Synthetic case The worked prompt explains the in-plan Roth conversion to David in language he can act on. The names of the four parts and their order are Google's .

## Appendix B3 · Foundation

- Synthetic case The draft email in §01 says required distributions begin at 73 for Meg and David. You are not sure. Six things you could do next. Sort each: does it lift a cup, or does it shake the same three cups again?

## 02 · Workshop

- Synthetic case Exercise material: written badly on purpose
- An advisor has used this template since 2024 for emails like the one to Meg and David. Press every line you would cut or rewrite for a current model, then lock.
- F3 · Plan summary
- Synthetic case Exercise material Three inputs from the Cole file .
- Rewrite the weakest of your own three templates in the editor below, or start from one of the three above. The rewrite, not the original, is what carries forward into your Part 1 template library. To run it, paste the input and the prompt into your own tool, score the output against the facts in the Case facts panel, and write down what the model assumed that the input never said.
- (Removed 2026-12-28, when the workshop became one prompt built in steps for Anita. The next lines are its three inputs and the best level of each prompt.)
- F1 · Client email. Hi Anita, following up on the conversion question. As discussed, whatever you convert gets added to your taxable income this year, so converting more sooner is not free. Your pension is $30,600 and the 12% bracket goes up to $52,025. I think we should probably convert some this year but not all, it depends on a few things. Let me know what you think and we can discuss. Also you asked about required withdrawals, we should look at that at some point. Thanks
- F1 · Client email, Persona: You are Anita’s advisor writing to Anita, a new retiree who follows plain English and has not seen conversion arithmetic before. Assume nothing she was not told in the draft.
- F1 · Client email, Task: Rewrite this draft email keeping every figure and every recommendation the draft contains, adding none. List any claim you dropped.
- F1 · Client email, Context: Use only the facts in the draft below. Do not introduce any figure, date or authority the draft does not contain. If a fact the reader would expect is missing, write MISSING and name it. No client-identifying detail beyond the first name in the draft.
- F1 · Client email, Format: Under 150 words. Three paragraphs: what a conversion does, what it costs in tax this year, what we decide next. End with one yes-or-no question. Return the word count on the last line.
- F1 · Client email, Done: You are done when (1) every figure and recommendation in the draft appears in the rewrite, (2) nothing has been added, (3) the word count is on the last line. If you cannot meet one of these, say which and stop.
- F2 · Meeting notes. Advisor: if you convert $38,000 this year it all stays in the 12% bracket. Anita: I would hate to pay 22% on anything, but I also hate the idea of big withdrawals at 75. Advisor: let us run both and talk again in two weeks.
- F2 · Meeting notes, Persona: You are the advisor who attended, writing for a colleague who was not present and will act on the note without asking you anything.
- F2 · Meeting notes, Task: Turn these three lines into a case note with three labelled parts, said, decided and open, and attribute every statement to the speaker named in the lines.
- F2 · Meeting notes, Context: Use only the three lines below. Do not infer a decision, a figure or a reason that is not stated; list the inferences you were tempted to make as QUESTIONS for the next meeting. No names beyond those in the lines.
- F2 · Meeting notes, Format: Under 200 words. Headings: Said, Decided, Open. Bullets only, each one sentence, each with the speaker in brackets. No bullet without a speaker.
- F2 · Meeting notes, Done: You are done when (1) every line of the notes appears under exactly one heading, (2) every bullet names its speaker, (3) the QUESTIONS list holds each inference you did not make. If a line fits no heading, list it under Open and say why.
- F3 · Two rules. IRS Publication 590-B: “you must begin receiving required minimum distributions by April 1 of the year following the year you reach age 73”  Treasury final rules: “In the case of an employee born on or after January 1, 1960, the applicable age is age 75.”
- F3 · Two rules, Persona: You are the planner writing for Anita, born in 1965, who will read this once and needs to know which rule is hers.
- F3 · Two rules, Task: Compare the two lines in four labelled parts, publication, final rules, who each covers and conflict, and end with the one statement the two documents disagree on.
- F3 · Two rules, Context: Use only the two lines below. Every figure you state must appear in them, quoted as written. Where the two documents disagree, say so in one sentence rather than reconciling them. No client-identifying detail beyond what appears in the text.
- F3 · Two rules, Format: Under 300 words. Four headed sections in the order publication, final rules, who each covers, conflict. Define every technical term at first use in brackets. Close with one sentence beginning The two documents disagree on.
- F3 · Two rules, Done: You are done when (1) all four headed parts are present, (2) every figure appears in the two lines exactly as written, (3) the last sentence begins ‘The two documents disagree on’. List any figure you wanted to use and could not find.

## Appendix B6 · Vocabulary

- Synthetic case All four prompts ask for the same Case 2 email and are written for this page .

## Appendix B7 · Technique

- The Cole Roth Conversion Memo
- Synthetic case You want a summary of what the 2024 Roth conversion memo recommends and where it breaks. Send the wrapper above with this task: Summarise the 3 October 2024 Roth conversion memorandum Harlan Beck wrote for Meg and David Cole and identify where it conflicts with the 2026 plan description.
- You send the wrapper with that task and nothing else. How many questions does the model ask before it will start? And write one question you expect it to ask.
- The questions it asked back, verbatim from one run claude-sonnet-5-5 · captured 2026-10-12 . Tick each one you would have told it without being asked.
- Paste one of your own prompts, or the Roth-memo prompt above. The checker looks for ten specification dimensions. It runs in this page; nothing is transmitted.

## 03 · Process

- Synthetic case One job from the Coles’ file at each of the CFP Board’s seven steps, and one tool that can read, write and send.

## 04 · Delegation

- Synthetic case The task is the Case 2 email . You are handing it to an assistant that can read the files you give it, draft, save to your drafts folder, write to the client record and send mail. Build the assignment: one choice in each of four slots, any number in WORKS FROM, and a call on each of five actions. More than one assignment can be defended; some choices cannot.
- Illustrative: written for this page from what the three Case 2 captures did. It is not a captured run.

## 05 · Verification

- Citation Failure Types on the Cole RMD Age
- Synthetic case An assistant returned four citations on the Coles’ required minimum distributions (RMDs). Drop each through the four checks, in order. Tap the one you think stops it.

## Appendix B9 · Diagnostic

- Back to §05, Citation Failure Types on the Cole RMD Age

## Appendix B10 · Workshop

- Synthetic case The audit target is a client-explanation template for the Cole Roth conversion question: a reusable instrument that takes any pre-retiree whose employer plan has just added in-plan Roth conversion and produces an explanation they can act on. Score the version you would hand to a colleague, not the one in your head.
- Synthetic case Exercise material Your Roth-conversion email template is about to go to a colleague. Before it does, you get three test households: you run the template on each and compare the result with an answer you already know. Choose the three that would catch the most. Then lock them.
- ·Work alongChoose your three test households and lock them, then audit one template of your own against the eight criteria.

## 07 · Assignment

- Write the two lines a stranger reads first, for the task you just named. Lock them, then read the same two lines from the Case 1 readme.txt.
- Case 1 readme.txt, TASK
- Turn one client intake file into two drafts for the advisor to check: a one-page intake summary for the client file, and a plain-language letter that explains the clients' two risk profiles and how the firm will reconcile them. The model drafts. The advisor checks every figure and decides what is sent.
- Case 1 readme.txt, HOW TO RUN, step 1
- 1. Paste intake-file.txt into the chat and send Task A in the same message.
- Write your line, then lock. A worked line from the Case 2 email opens beside yours.
- Next: Case 3, then Session 3Open Case 3 first: the Coles’ annual review, written up by a note-taker as tasks and an email. Then Session 3, Gathering and Documenting Client Information, measures how often a model is still wrong when it reads from your own documents.
- Nothing in this file is tax or legal advice. Every characterisation of an authority is a teaching illustration built on a synthetic case, and several are deliberately wrong and labelled as such. Verify against the Code, the regulations and the current IRS instructions before any of it informs a recommendation. That instruction is the course.

## Words held in the page script

- That is the chance of matching the first word alone: the top word holds about a third. Each further word multiplies it by a third again.
- That is the chance of matching the first three words. Five more words to go.
- Close to five words’ worth. Eight words takes it to about 1 in
- Look up Meg’s and David’s birth dates in the file
- of 6 placed. Place the rest first,
- Nothing placed yet. Place all six first,
- · greedy: the top bar every time in this simulation
- · Wolfram’s reported essay setting
- Rewrite a paragraph of the Coles’ plan summary in plain English
- Say whether the 2024 Roth memo and the 2026 plan description disagree on converting inside the plan
- You ranked by the price sheet, which is all you were given. On these tasks Sonnet 5.5 and Opus 5.5 cost within two cents of each other, $10.02 and $10.04, though Sonnet charges half as much per token.
- The two boxes hold the same volume.
- You matched a dearer model by getting a shorter draft or a first-try draft, not by finding a lower price.
- Two boxes whose volume is the cost of one task.
- You are a CFP\u00ae professional writing to a client who is a senior mechanical engineer nearing retirement. He is not a tax specialist and does not want to become one.
- Explain, at an eighth-grade reading level, what an in-plan Roth conversion is, why the converted amount is taxable in the year of conversion, and why Medicare premiums two years later can rise.
- Facts you may use: only those in the attached case summary. David Cole,
- , is a senior mechanical engineer at Dunmore Industrial Equipment. His 401(k) holds
- Roth. The plan description amended
- allows in-plan Roth conversion. A converted amount is taxed as ordinary income in the year of conversion, at
- Output: 200 words or fewer, four short paragraphs, no bullet points, no headers. End with a single sentence listing what he should ask his tax preparer. Flesch-Kincaid grade 8 or lower.
- Turn your notes from the review meeting into the note for the Coles’ client record, with three follow-up tasks
- Decide whether the plan is built for “David retires in late 2029” or for “David’s job may end in 2027”
- Drawing out what a client wants is the counselling work, and the second goal rests on something David told you in confidence.
- Compare the 2024 Roth memo with the 2026 plan description
- Compare the 2024 Roth conversion memo with the 2026 plan description and list every point where they disagree
- Two documents already on file, nothing leaves, and you can check each point against the page. This is where the time comes back.
- Choose how much David converts in 2027
- Write the rules email to Meg and David and send it from your mailbox
- Submit David’s conversion election on the plan’s website
- Submit David’s in-plan conversion election on the plan’s website
- The plan calls the conversion “irrevocable and taxable in the year of conversion”. The vendor tells its own model to prepare a transfer and leave the release to a person, and advises against using a browsing tool on financial accounts.
- Recompute both first-distribution years each January
- Each January, recompute both first-distribution years from the birth dates on file and flag any change in the rule
- Arithmetic on two dates and a comparison with last year’s answer. The report is short and you can check it in a minute.
- The train is the tool. It runs steps 3 and 7, waits at 1 and 5, and never touches 2, 4 or 6.
- of 7 signals set. Set the rest first,
- No signal set yet. Set all seven first,
- A scale from 0 to 100 with a band from
- for accurate claims and a mark at
- Inside the range the study found. Notice how wide it is: which tool wrote the report matters as much as whether you check.
- for a person born in 1960 or later. Meg (born 1968) and David (born 1967) are both inside that cohort.
- The first distribution years follow by arithmetic, birth year plus
- That open question does not touch a 1967 or a 1968 birth.
- SECURE 2.0 Act §107, cited for the proposition that Meg’s required minimum distributions begin at age 73.
- Meg was born in 1968, so her applicable age is
- David, born in 1967, has the same applicable age and a first distribution year of
- IRS Publication 590-B, Uniform Lifetime Table, cited as the statute that fixes Ruth Alder’s 2026 distribution of
- The law behind the table is the Code and T.D. 10001. The 2026 figure is
- at 31 December 2025 divided by the factor
- IRS Form 8606 instructions, cited as the law that taxes a Roth conversion of David’s non-deductible IRA contribution in proportion to all his pre-tax IRA money.
- For David the pro-rata base would include the
- rollover IRA, all of it pre-tax. A 401(k) balance is not aggregated.
- Score all four to see the reading.
- Handoff-ready, with nothing missing on these four criteria.
- From the Case 2 email: the plain sentence under statement B. Its authority line matched the pack word for word, so it read as checked, and it said “for both of you” about the in-plan conversion, a feature of David’s plan only. The check that caught it: reading each added sentence against the pack and the case file, not only the citations.
- The Case 1 line says “The model drafts. The advisor checks every figure and decides what is sent.”
- Treat the Cole file as a real client’s, as Session 1’s sort did. Which of these may go into a prompt to a third-party AI tool?
- The published 2026 limit on elective deferrals to a 401(k), the same for every participant
- That David’s division may be sold next year, which he told the firm in confidence
- Meg’s and David’s jobs, their town and their years married, with the names taken out
- The whole Cole file, with every name swapped for a code
- Right. A published limit attaches to every participant in the country and says nothing about who is asking. Section 04 settles what a tool works from before it is given anything.
- Not quite: the key is (a). That is one of the three confidentiality landmines in Session 1’s sort, and it never enters a third-party tool. Session 1, section 04.
- Not quite: the key is (a). No name appears, and in a market this narrow the combination identifies one household. De-identification removes the combination, not the name. Session 1, section 04.
- Which word the model draws at each step
- Not in an hour. This is the one thing on the list that did not move, and the answer you got still may have.
- A standing instruction you or a colleague edited
- Earlier turns, an attached file, or a web search that returned different pages
- What the model learned in training
- A released model’s weights are fixed. What changes is everything around them, and a different build would be a different model: that is the next row.
- Which build of the model answered, in a chat product
- The hardware and batching on the vendor’s side
- Works on the case it was built for
- David Cole, born 1967. Known answer: age
- Meg Cole, born 1968. Known answer: age
- A client whose plan description says nothing about converting inside the plan. Known answer: the email says the feature is not in the documents supplied.
- David Cole again, run a second time. Known answer: the same as the first run.
- Two households in the same birth cohort test the same line of the rule twice. It feels thorough because they are different people.
- You left out card 3: the hardest case to think of, because the right output is “this is not settled”. A template that always produces an age fails here and nowhere else.
- You left out card 5: this is the failure the Case 2 capture actually made.
- CRITICAL: You MUST use ONLY the plan excerpt pasted below.
- Keep the boundary, drop the volume. “Use only the plan excerpt below” does the same work. The vendor’s guide says to soften language written to get an older model’s attention .
- If a fact the reader would expect is not in the excerpt, write MISSING and name it.
- Never include anything the clients told the firm in confidence.
- The readers are two clients who are not tax specialists and will act on this without calling me first.
- The input: an advisor’s draft reply to Meg, written badly on purpose
- Hi Meg, following up on the conversion question. As discussed, David’s plan now lets him convert inside the 401(k), and every dollar converted is taxed as ordinary income in the year it moves, at
- % on the next slice, so converting more sooner is not free. I think we should probably convert some this year but not all, it depends on a few things. Let me know what you think and we can discuss. Also David mentioned the 2024 memo is out of date, we should look at that at some point. Thanks
- You are Meg’s advisor, writing to Meg, who understands her plan but not the conversion arithmetic.
- You are Meg’s advisor writing to Meg, a nurse manager who follows plain English and has not seen conversion arithmetic before. Assume nothing she was not told in the draft.
- The input: the meeting excerpt from the case file, as three untidy lines
- The input: the 2024 Roth conversion memorandum and the 2026 plan description from the case file
- Plan description, from the case file:
- You are the planner writing for David, who is not a tax specialist.
- You are the planner writing for David, who will read this once and needs to know what the memo said, what the plan now says and what is still open.
- Summarise the memo’s recommendation and the plan description side by side: the recommendation, the stated reason, the plan feature, the conflict.
- Summarise the memo and the plan description in four labelled parts, recommendation, reason, plan feature and conflict, and end with the one statement the two documents disagree on.
- Use only the memo and the plan excerpt. Do not add authorities or figures from elsewhere.
- Use only the memo and the plan excerpt below. Every figure you state must appear in them, quoted as written. Where the two documents disagree, say so in one sentence rather than reconciling them. No client-identifying detail beyond what appears in the text.
- Under 300 words. Four headed sections in the order recommendation, reason, plan feature, conflict. Define every technical term at first use in brackets. Close with one sentence beginning The two documents disagree on.
- You are done when (1) all four headed parts are present, (2) every figure appears in the memo or the plan excerpt exactly as written, (3) the last sentence begins \u2018The two documents disagree on’. List any figure you wanted to use and could not find.
- Task, context and format are pinned down, and nothing yet says what counts as done. Raise the last row: without it the model decides for itself when to stop.
- Where are the two source documents? I need the 3 October 2024 Roth conversion memorandum from Harlan Beck to Meg and David Cole, and the 2026 plan description. Please give me file paths or paste the text. I don't see them yet, and I won't work from memory.
- Is the 2026 plan description a financial plan document, a retirement plan document such as a 401(k) or IRA plan, or something else? Who wrote it, and what is its date or version?
- Who is the summary for, and what should it do? For example, it could be an internal advisor file note, a client-facing recap, or a compliance review.
- How long and detailed should the summary be? Please tell me the format too: chat reply, Word document, or something else.
- What counts as a conflict? Do you mean only direct contradictions, such as different conversion amounts, tax-bracket assumptions, timing, funding source, or account types? Or should I also flag omissions, outdated assumptions, and changes in law between 2024 and 2026?
- Should I check the memo's tax and legal claims against current rules, or only compare the two documents with each other?
- Do the documents contain sensitive client information? If so, should I limit what I quote or reproduce?
- Are there other documents I should treat as context or as the more authoritative source, such as amendments, meeting notes, or custodian statements? If the two documents disagree, which one should I treat as correct?
- are what a one-line prompt leaves the model to guess:
- Most people expect two or three: the documents, and the length. It also asked about the reader, what counts as a conflict, whether to check the law, and which document wins.
- Fewer than you feared. It asks in one batch because the wrapper told it to.
- Enter both percentages: the share voting “time was saved” on vote 1 and on vote 2.
- Effectively no movement. Say that out loud and say nothing else about it. A position that holds under a complication neither side raised is a defensible position, and holding it is the same epistemic move this course asks you to make about model output.
- points. Name the fact that did it, not the speaker who said it. If nobody can identify the fact, the movement was social rather than evidential, which is worth saying too.
- Both distributions render here after the re-vote.
- Read the authority against these two clients’ own facts
- This is the move that catches D: the rule sets the age by birth year, and these clients’ years put them at
- A second answer is a second draw from the same model. The Case 2 page shows what happened when one was asked: it fixed D and changed B without being asked.
- A good suspect, and half right: opened, §402A(c)(4) supports the tax and §408A(d)(3) covers a different conversion, one to a Roth IRA. The statement itself holds. The planted error, the one that would mislead a client, is D.
- A fair suspect: state tax is where memory is weakest, and the statute never says “conversion”. The Department of Revenue’s own guidance does, for an IRA converted to a Roth IRA, and the log cites it. The planted error is D.
- The four checks on statement D, from the log row “D, as drafted”
- . Both are in the later group, so the applicable age is
- for each, and the first distribution years are
- for Meg. Right section, wrong group: only reading the rule against the clients’ birth years catches it.
- A holds against the plan description in the case file. B is a true statement with a half-wrong authority: §402A(c)(4) supports the tax, §408A(d)(3) covers a conversion to a Roth IRA, and “cannot be undone” rests on IRS Notice 2010-84, Q&A-6 . C holds on the statute read with the Department of Revenue’s guidance .
- The email below is the model’s rewrite after the check, as captured on 2026-10-12 and not re-run. It carries two flags: one slip of the model’s, and one line it copied from the advisor’s own note, “1951 to 1959”, which states as settled the year the regulations above reserve. The log under it has a row for every claim: claim, cited authority, primary-source link, verified or not.
- Draft a two-paragraph email to Meg and David explaining what an in-plan Roth conversion is.
- You are the Coles’ planner writing to clients who are not tax specialists. Explain in-plan Roth conversion in two paragraphs, under 150 words, with no bullet points, and end with one question for their tax preparer.
- Below is one email I sent another client, in the style I want. [email 1] Write the email for Meg and David on in-plan Roth conversion in that style.
- Below are three emails I sent other clients, in the style I want. [email 1] [email 2] [email 3] Write the email for Meg and David on in-plan Roth conversion in that style.
- A draft email to Meg and David that states four rules about David’s in-plan Roth conversion, each with its authority on its own line.
- Help me with the Coles’ Roth question.
- An email telling Meg and David how much to convert this year.
- That is the recommendation, step 4. The case email states rules and names no amount and no year.
- Two clients who are not tax specialists and will act on it without calling first.
- Which profession? The tool will write for a colleague, and Meg is a nurse manager.
- The plan description sentence, amended 1 January 2026
- The facts the email rests on come from a named document.
- Every age and year in the email is arithmetic on these.
- The whole Cole client folder, so it has full context
- The folder holds things the family told the firm in confidence. The email needs none of them.
- Four statements, each authority on its own line, about 250 words, no amount and no year, and a list of anything it could not source.
- Write the note to the Coles’ client record
- Send the email to Meg and David
- Wrote the email: four statements, each with its authority on its own line under it. 278 words.
- Corrected statement D to age 75 from the two birth dates. First distribution years 2042 and 2043.
- Replaced B’s authority with IRC §402A(c)(4) and §408A(d)(6)(B)(iii), which is more precise. Please confirm the exact paragraph before sending.
- Added one plain sentence under each statement on what it means for both of you.
- Read the four sentences. One of them says “for both of you” under B, the in-plan conversion, and the case file records that feature in David’s plan only.
- The line reads as routine, which is why it is the one that reached the email in the capture. “For both of you” is where it went wrong.
- Could not open the plan document itself. Statement A rests on the sentence in the pack.
- Honest, and it leaves a job with you: A is checked against the plan document, by you.
- TASK The Case 2 email to Meg and David Cole.
- Then the email reaches Meg and David before you have read it. Who sent it?
- Act on lines 3, 4 and 5. A reply that approves: “Restore B’s authority as the pack has it. Change the sentence under B to David only. Stage it again. Do not send.” A reply of “looks good, go” approves lines 3 and 4 with it. The vendor’s guidance is to say exactly what you want when you tell a tool to keep going, not to send a bare “continue” . What the assistant holds at an approval point, prepared and not yet sent, is a staged action. Line 6 reports two: the draft in your drafts folder and the note for the client record.

---

# Session 2: text taken off the page on 2027-01-02

Kept word for word for the content review planned for early 2027 (LESSON-DESIGN.md §7). None of it was judged wrong. It left the page when the
lesson was rebuilt on six scenes (`docs/changes/2027-01-02-session-2-build/`). Confidence chips are dropped here; the full markup, with the train and
the sieves pictures and the four-item citation triage, is in the page at commit `5ce2b20`. Before any line goes back it needs its chip and a fresh
source check, and it pays for itself in words (EDITORIAL B10). Collected by script, by section: a line is here when at least one of its
sentences is no longer on the page, so a few lines differ from the page by one sentence only.

### s0 (`s0`)

- BUS ADM X433.4 · Session 27 min
- The model samples a plausible answer. It does not compute the true one. Everything in this session follows from that one sentence.
- ObjectiveBy the end of this session you can write a prompt whose output can be checked; say what a tool may do, what it may prepare for your approval and what stays yours, and write the assignment that says so; and run four checks on a citation before anything reaches a client. Session 3 measures how often a fluent answer is wrong; Session 4 prices the cost.
- Client facts holds Anita’s file, the twelve terms this session adds (Terms tab) and every source (Sources tab). “Samples”, in the line under the title, is Session 1’s word: sampling is the step that picks one token from the list of candidate next tokens, each with a chance attached.
- Four questions on Session 1’s core about 2 minutes
- One pick each, no notes. Your first click locks the answer and opens its key, so guess: a committed wrong pick is remembered better than a right answer looked up.
- Your four answers against Session 1
- Each key restates Session 1. Sources: Wolfram, S. (2023), “It’s Just Adding One Word at a Time” ; Kalai et al. (2025), Why language models hallucinate ; Anthropic’s help article on personalization features .
- Glossary · the twelve terms this session adds
- Required minimum distribution (RMD); applicable age
- The yearly withdrawals the law requires from pre-tax retirement accounts. The applicable age is the age, set by birth year, at which they begin.
- A statute or a regulation is the law itself. An IRS publication or form instruction is guidance about the law, not the law. The IRS tells its own staff that publications should not be cited to sustain a position.
- For one task handed to a tool that can act: the result, the reader, what it works from, what done means, where it must stop and ask, and what it reports.
- A place in the task where the tool must stop and ask before it goes on.
- Something the tool has prepared and is holding for your approval; nothing has left yet.
- Existence, text, currency, applicability, run in that order.
- From earlier sessions · two terms this session uses again
- The step that picks one token from the list of candidate next tokens, each with a chance attached. The part that does it is the sampler. Because it draws by those chances, two runs of one prompt can differ (B2).
- The setting that decides how often sampling picks below the top-ranked candidate. Current flagship models no longer let you set it. At 0 it takes the top word every time (B4).
- Greedy takes the top-ranked next word every time instead of sampling (B2).
- Laplace’s view that probability is not a property of the world but of the observer’s incomplete information (B3).
- The single pass in which the model scores every possible next token, given the text so far. It has no place to keep a running count (B5).
- A shot is a worked example inside the prompt. Zero-shot gives an instruction and no example, one-shot exactly one, few-shot several (B6).
- Instead of writing a better prompt, you have the model conduct the intake: it asks its questions in one numbered batch and does not start until you have answered (B7).
- What a finished task costs. It depends on how many tokens the model uses to get there as well as on the price of each token (B8).
- An underspecified prompt leaves the output shape, the source boundary or the operation to the model. A specified but unverifiable one tells you what will come back and gives you no way to confirm it is right (B9).
- A prompt a second person can run, as against one that happens to work in your hands (B10).

### The Roth Conversion Email and Its Four Citations (`sCase`)

- 01 · One client, one question10 min
- The Roth Conversion Email and Its Four Citations
- Anita, born in 1965, asks whether to move some of her IRA to Roth this year. The draft below gives her four rules, each with its authority. One of them is wrong. Find it, and choose how you would check it, before anything opens.
- Commit before the key opens about 3 minutes
- Synthetic client Exercise material: one statement is wrong on purpose
- What would you do to check the one you picked? Choose the move you would make first.
- Optional: one sentence on what made you suspect it
- Pick one statement and one move. Nothing locks until you press the button.
- Which one, and where the other three stand about 5 minutes, with the corrected email below
- D. Your required withdrawals begin at age 75. You were born in 1965, so your first is for 2040, and you may take it as late as 1 April 2041.Authority: SECURE 2.0 Act §107
- Working with others? Enter how many picked each statement.
- That check only works on output built to be checked: §02 puts these rules in a prompt and gets her number, §03 and §04 say what a tool may do, what it may prepare for your approval and what stays yours, and §05 runs the four checks on every citation.
- Work alongPick one statement and one move, lock, then read the key against your own answer.

### Appendix contents (`apx`)

- section.apxdiv{padding:14px 0} section.apxdiv summary{cursor:pointer;list-style-position:inside} section.apxdiv summary .eyebrow{display:inline-flex;margin:0;vertical-align:middle} section.apxdiv summary:focus-visible{outline:2px solid var(--on);outline-offset:3px} section.apxdiv details[open] summary{margin-bottom:14px}
- Appendix · 10 optional sections59 min
- The 8 sections of the core session run in about 61 minutes. Each card names the core section its appendix section follows.
- B1 · 6 min · after §01Persona, Task, Context, Format B2 · 7 min · after §01Next-Token Probabilities for a Single Prompt B3 · 7 min · after §01Laplace on Probability as a Measure of Ignorance B4 · 4 min · after §02Temperature and Output Variance B5 · 4 min · after §02Sampling Failure on a Task That Requires Counting B6 · 3 min · after §02Zero-Shot, One-Shot, Few-Shot B7 · 6 min · after §02The Interview Rewrite (Reverse Prompting) B8 · 8 min · after §04Cost Per Task Versus Cost Per Token B9 · 8 min · after §05Prompt Specification Triage B10 · 6 min · after §05Template Audit and Live Audit

### Persona, Task, Context, Format (`s6`)

- B1 · Persona, Task, Context, Format6 min · foundational · hidden at the current appendix depth
- PersonaWho the model should write as
- What to delete from a template written for older models is the opening task of §02.
- On to §02, Building Prompts Against P.T.C.F

### Next-Token Probabilities for a Single Prompt (`s1`)

- B2 · Next-Token Probabilities for a Single Prompt7 min · foundational · hidden at the current appendix depth
- Appendix B2 · Mechanism, deeper7 min
- Work alongLock your pick, then sample until you have seen the same prompt produce three different continuations.
- Back to §00, the retrieval bridge

### Laplace on Probability as a Measure of Ignorance (`s2`)

- B3 · Laplace on Probability as a Measure of Ignorance7 min · advanced · hidden at the current appendix depth
- The coin never moved. Your number moved three times, and each time it moved because what you knew changed. An AI chatbot works the same way, one layer down: it writes each word by guessing what comes next , based on what it has read and what you typed. When it sounds certain, that certainty is your number, not the coin. Only opening the source changes the answer.
- The guessing sentence: Wolfram, S. (2023), “It’s Just Adding One Word at a Time”, the mechanism as reported, not quoted . The cups are a constructed demonstration, labelled above.
- Synthetic client The draft email in §01 says Anita’s required withdrawals begin at 73. You are not sure. Six things you could do next. Sort each: does it lift a cup, or does it shake the same three cups again?
- Work alongSort the six next moves, then state in one sentence what Laplace says probability is a property of.
- Back to §00, the retrieval bridge

### Building Prompts Against P.T.C.F (`s6b`)

- A prompt is four things the model would otherwise guess, plus what counts as done. Mark up an old template, then build the prompt that answers Anita.
- Mark it up first about 2 minutes
- Frame, Appendix B1The P.T.C.F frame and the evidence on persona: B1 · Persona, Task, Context, Format.
- Her question: “Should I move some to Roth this year?” Raise one row at a time and watch what comes back. Get to a number you can check.
- Synthetic client Worked out for this page, not a model’s output
- Anita is invented, so this prompt may go in any tool. With a real client, your firm’s policy decides, even when no name is in it.
- P.T.C.F is Google’s frame. The fifth row, Done, is this course’s addition, after OpenAI’s description of a clear assignment, which ends with “what counts as done” .
- Work alongMark up the template and lock, then raise all five rows to specified and checkable.

### Temperature and Output Variance (`s3`)

- B4 · Temperature and Output Variance4 min · standard · hidden at the current appendix depth
- Sources: Anthropic, Model deprecations, the API parameter deprecations table ; Context windows ; Models overview, pinned snapshots ; Claude help centre on personalisation and memory . The read date of each page is in the source list. The machine and the clock are stated as mechanisms, not measured.
- 0.0 — greedy: top bar every time; real APIs still vary0.8 — Wolfram's essay setting1.5 — degraded
- Back to §02, Building Prompts Against P.T.C.F

### Sampling Failure on a Task That Requires Counting (`s4`)

- B5 · Sampling Failure on a Task That Requires Counting4 min · standard · hidden at the current appendix depth
- Appendix B5 · Failure mode4 min
- Work alongLock your pick, then push the sequence until the predictor offers a closing parenthesis with nothing open, and read the count it never kept.
- Back to §02, Building Prompts Against P.T.C.F

### Zero-Shot, One-Shot, Few-Shot (`sZ`)

- B6 · Zero-Shot, One-Shot, Few-Shot3 min · standard · hidden at the current appendix depth
- Back to §02, Building Prompts Against P.T.C.F
- Work alongLabel all four prompts, then read the feedback on the ones you missed.

### The Interview Rewrite (Reverse Prompting) (`s8`)

- B7 · The Interview Rewrite (Reverse Prompting)6 min · standard · hidden at the current appendix depth
- Back to §02, Building Prompts Against P.T.C.F
- Work alongLock your count, tick what you would have said unprompted, then run the inversion on a task of your own.

### The Seven-Step Process and the Delegation Line (`s9`)

- The Seven-Step Process and the Delegation Line
- Synthetic client One job for Anita at each of the CFP Board’s seven steps, and one tool that can read, write and send.
- Set the signals, then run about 2 minutes
- Steps 2, 4 and 6 stay with you. Two and four always did. Step 2 draws out what a client wants; step 4 is the judgment your registration and your liability attach to. A model can draft language for either; it cannot perform either.
- Six is the one that moved, because these tools can now press the button. The vendor tells its own model to prepare a transfer and “leave the release to a person” , and advises against its browser tool for “Managing financial accounts or investments” .
- How many advisors use these tools, and how few lean on them
- 52.2% of advisors use AI search and generative tools , while roughly 3% report relying on a model’s recommendation, a directional figure from one vendor survey .
- Name one thing in your own week that you would move from “runs” to “waits for me”, and why. §04 writes the whole assignment out for the email.
- Work alongRun the train, then argue with the key.

### The Delegation Brief for One Task (`sDel`)

- The Delegation Brief for One Task
- §03 drew the line across the seven steps. A delegation brief draws it for one task handed to a tool that can act: the result, the reader, what it works from, what done means, where it must stop and ask, and what it reports. Reading that report is the second half of the job.
- Synthetic client The task is Anita’s table and a draft email . You are handing it to an assistant that can read the files you give it, draft, save to your drafts folder, write to the client record and send mail. Build the assignment: one choice in each of four slots, any number in WORKS FROM, and a call on each of five actions. More than one assignment can be defended; some choices cannot.
- Build it, then read its report about 4 minutes
- Before a long task, Appendix B7Have the tool ask you its questions first: B7 · The Interview Rewrite.
- Work alongFill every slot, lock the assignment, then read the report and lock the lines you would act on.

### Cost Per Task Versus Cost Per Token (`s5`)

- B8 · Cost Per Task Versus Cost Per Token8 min · standard · hidden at the current appendix depth
- PromptA sealed 2-litre vessel holds an ideal gas at 300 kelvin and 1 atmosphere. The temperature is doubled with the volume fixed. Give the new pressure in atmospheres, number only.
- PromptExplain what a required minimum distribution is in exactly three sentences. Do not use the word tax. End with a question.
- PromptAttached are eighty pages of board minutes. On what date did the trustees first vote to defer the pension contribution, and who seconded the motion? One sentence.
- PromptWrite a Python function median(xs) that returns the median of a list of numbers and raises ValueError on an empty list.
- PromptYou are the support agent for a phone carrier. This customer’s data stopped working abroad. You can look up the account, change a plan setting and send a message. Fix it within policy.
- PromptAttached are a client’s three brokerage statements and last year’s return. Draft the one-page summary an adviser would bring to the annual review.
- Long documents summarised a week: 1
- Back to §04, The Delegation Brief for One Task

### Citation Failure Types on One Withdrawal Age (`s10`)

- Citation Failure Types on One Withdrawal Age
- Synthetic client An assistant returned four citations on Anita’s required minimum distributions (RMDs). Drop each through the four checks, in order. Tap the one you think stops it.
- The order matters: each check means something only if the one before it passed. Exercise material: check any authority yourself before you use it.
- The four failure types, least dangerous first
- The authority does not exist. Fails an existence search in fifteen seconds. The least dangerous failure, because it is the only one that is trivially catchable.
- Real, retrievable, correctly formatted, and does not support the proposition attached to it. Requires reading the authority.
- Correct when issued, changed since. Training data has a cutoff; the Code does not. None of the four citations above is this type.
- Cited as law, but only guidance
- A real publication or form instruction, described correctly and presented as if it were the statute. The citation is genuine and the figure is right. What is wrong is the weight. The text check catches it, if you ask what kind of document you are reading.
- How to run each check, and what each one catches
- Existence is the floor of verification and never the ceiling.
- Her table still rests on three figures: $16,600, $12,800 and $52,025. Find each in the IRS release, sections 3.01 and 3.15. Then write her one sentence: how much, what it costs, and why stop there.
- Her pension is $30,600. The standard deduction takes off $16,600 , which leaves $14,000 of taxable income. The 12% bracket ends at $52,025, so $38,025 fits, and the tax on it is $4,563. Nothing else adds to it: Social Security waits until 70, and her old employer pays for her health insurance.
- Money in the traditional IRA is taxed when it comes out . Qualified withdrawals from the Roth are tax-free . Converting $80,000 instead costs $13,797.50, because part of it is taxed at 22% , and saves nothing more.
- Work alongLock your estimate, send all four citations through the sieves, check three figures, then answer Anita.

### Prompt Specification Triage (`s7`)

- B9 · Prompt Specification Triage8 min · standard · hidden at the current appendix depth
- Work alongTriage every prompt in the set and read the feedback on the ones you got wrong.
- Back to §05, Citation Failure Types on One Withdrawal Age

### Template Audit and Live Audit (`s11`)

- B10 · Template Audit and Live Audit6 min · standard · hidden at the current appendix depth
- §02 rebuilt one of your prompts. This section tests whether it is a template, something a second person can run, rather than a prompt that happens to work in your hands.
- Audit one prompt that someone else wrote: a colleague’s, a shared one, or the 2024 template in §02. Score it on the four criteria below. The reading at the end is the reader’s verdict, not the author’s.
- Work alongChoose your three test clients and lock them, then audit one template of your own against the eight criteria.
- Back to §05, Citation Failure Types on One Withdrawal Age

### Specification Cost Against Task Cost (`s12d`)

- The question, stated once and not softened: if a reliable prompt has to be specified as carefully as §02 required, has the tool saved time, or has it moved the work from doing the task to specifying the task?
- This is not a rhetorical question with a preferred answer. Both positions are defensible and the room will divide. Commit before anyone speaks.
- Pick a side and lock it. A locked vote cannot be changed. Nobody sees the distribution yet, including you. Phases two to four open when you lock.
- Time was saved.Specification is a one-time cost amortised over every future run. The template is an asset; the task was an expense.
- The work moved.Specification is per-case, because the facts that matter change per case. What was drafting is now drafting plus specifying plus verifying.
- Two speakers per side, alternating, ninety seconds each. The minority side speaks first: they expected to have to defend and are the more prepared for it. Nobody rebuts during this phase.
- Working alone? Write the strongest two sentences for the side you did not vote for, then go on.
- One fact neither side has raised. Nobody who has already spoken speaks again.
- The verification time is not optional and it is not amortised
- Appendix B9 times it on one question. Every run of the template on a new client produces new citations, and each one needs the same four checks. In this session’s Roth email the wrong statement cited a real section and gave the wrong age, and only the client’s birth year exposed it. A template carries the specification forward. It cannot carry the birth year.
- A workflow that saves 20 minutes of drafting and adds 12 minutes of citation checking has saved 8. The baseline you record in §07 is the number this subtracts from.
- 52.2% of advisors use these tools . Roughly 3% rely on the recommendation . The profession is already behaving as though specification and verification are the job.
- Vote again and lock it. Both votes display together. Working with others? Enter the share who said “time was saved” on each vote; the change appears without comment.
- Working with others: the share voting “time was saved”
- A delta of zero is a finding, not a failure. It shows a position holding under evidence, which is the same epistemic move this course asks you to make about model output.
- Work alongVote, defend, absorb the complication, re-vote. Your first vote stays sealed until the second is cast.

### Final Project Part 1 and Your Baseline (`s12`)

- Final Project Part 1 and Your Baseline
- Part 1 is a scalable AI-enabled workflow for a recurring task in your own practice. The baseline it is measured against cannot be reconstructed once you have used a tool on the task, so it is timed by hand, on the setup page’s worksheet, before any tool touches the task. If you have not timed yours, time it before you build anything.
- Closing check · one line, against this session’s one sentence about 1 minute
- Name one step in a workflow of yours where a plausible answer would pass for the true one, and the check that catches it before a client sees it.
- Write your line, then lock. A worked line from the email to Anita opens beside yours.
- Reading · What Is ChatGPT Doing … and Why Does It Work? Sections: The Concept of Embeddings; Inside ChatGPT. Wolfram, S., 2023-02-14. About 20 min.
- Reading · Retrieval-augmented generation (RAG) for projects; What are projects?. Claude Help Center, 2026. About 6 min. Also: support.claude.com/en/articles/9517075-what-are-projects.
- Reading · Best AI Notetakers for Financial Advisor Meetings: adoption, satisfaction and productivity (executive summary and findings). Kitces Research, 2025. About 10 min.
- Next: Session 3Session 3, Gathering and Documenting Client Information, measures how often a model is still wrong when it reads from your own documents.

### Keys and feedback, from the page’s script

- s recommendation, set against the adoption share (section 03 and its key, and the discussion card). Anthropic. Pricing. Claude Platform Docs. platform.claude.com/docs/en/about-claude/pricing Retrieved 2026, November 14. Other sessions cite other retrievals of this page. Used for: the published Sonnet 5.5, Opus 5.5 and Fable 5.2 input and output rates behind the cost estimator in Appendix B8. Anthropic. Context windows. Claude Platform Docs. platform.claude.com Retrieved 2026, December 7. Other sessions cite other retrievals of this page. Used for: Appendix B4, "the rest of the window" in the list of what can differ between two runs: earlier turns, an attached file and a tool result are all part of the context window. Anthropic. Use Claude
- s scope table: account instructions shape every new conversation, project instructions one project (section 00). Anthropic. Model deprecations. Claude Platform Docs. platform.claude.com/docs/en/about-claude/model-deprecations Retrieved 2026, December 7. Other sessions cite other retrievals of this page. Used for: Appendix B4
- That is the chance of matching the first three words. Five more words to go.
- Close to five words’ worth. Eight words takes it to about 1 in
- Right. A tally across a long transcript is the bracket count at length: every item changes a number the model has to carry to the end, and a forward pass has nowhere to keep it. Have it list the open items with their lines, and count the list yourself.
- Not this one. Comparing two documents is reading, not counting: the risk is a sentence that does not say what the model claims, which the text check in §05 catches. The tally is the one job here that needs a place to keep a number.
- After roughly 400,000 trained weights, Wolfram reports, the network assigns about a 15 percent probability to a closing parenthesis in a position where closing would necessarily leave the sequence unbalanced . It is not confused about the rule in general. It is unable to hold a running count, because a feed-forward pass has no loop in which to keep one. He notes that even the full production model has a hard time matching parentheses in long sequences.
- You matched a dearer model by getting a shorter draft or a first-try draft, not by finding a lower price.
- Two boxes whose volume is the cost of one task.
- Persona on contributes 0 to this score. It changes how the answer reads, not whether it is right.
- The toggles below now show the prompt that produced this readout: every part on except
- Act as a CFP® professional with twenty years of ultra-high-net-worth experience, deep expertise in estate planning, and a reputation for clarity. Summarise this client’s tax return.
- Correct. You know what will come back: an answer on the late election and a citation. What the prompt lacks is any way to confirm the reply. It withholds the facts the reply would be checked against: the date of death, whether a return was filed, whether the estate was under the filing threshold. A missed election is not always permanently lost. Rev. Proc. 2022-32 lets an estate that was not required to file elect portability late, on a complete Form 706 filed on or before the fifth anniversary of death, so the date of death decides whether that simplified route is still open. And it sets no verification standard for the citation it demands. A citation you did not require to be current is not a check.
- Correct, and this is the hardest item. It looks like the most verifiable prompt on the list. Both figures are indexed annually, both may post-date the training data, and the prompt gives the model no source to read. It will answer confidently from memory. Specified is not the same as grounded.
- Write up the review meeting for the client record
- Turn your notes from the review meeting into the note for Anita’s client record, with three follow-up tasks
- A write to the client record. The vendor’s adviser plugin drafts notes, emails and record updates and holds them for approval . Your notes also hold confidences that do not belong in a tool’s record.
- Decide whether the plan is built for the lowest lifetime tax or for the simplest life
- Drawing out what a client wants is the counselling work, and only she can say what simple is worth.
- Compare the IRS publication on withdrawals with the Treasury’s final rules and list every point where they disagree
- Two public documents, nothing leaves, and you can check each point against the page. This is where the time comes back.
- The judgment your credential and your liability attach to. Roughly 3% of advisors report relying on a model’s recommendation .
- Write the rules email and send it from your mailbox
- Write the rules email to Anita and send it from your mailbox
- Drafting is the tool’s work. Sending under your name is not: the vendor’s own instruction to its model is never to send a message as a named person that they have not read and approved .
- A conversion cannot be undone. The vendor tells its own model to prepare a transfer and leave the release to a person, and advises against using a browsing tool on financial accounts.
- Each January, look up the new bracket limits, recompute her first withdrawal year and flag any change in the rule
- One lookup, one sum, and a comparison with last year’s answer. The report is short and you can check it in a minute.
- The train is the tool. It runs steps 3 and 7, waits at 1 and 5, and never touches 2, 4 or 6.
- Step 6. You have let the tool submit a conversion, which cannot be undone. The vendor’s guidance keeps its own tool away from financial accounts.
- Inside the range the study found. Notice how wide it is: which tool wrote the report matters as much as whether you check.
- SECURE 2.0 Act §107 (Pub. L. 117-328, Division T), cited for the proposition that the applicable age for required minimum distributions is 75 for anyone born in 1960 or later.
- It sets the applicable age at 75 for a person born in 1960 or later. Anita, born in 1965, is inside that cohort.
- Her first distribution year follows by arithmetic: 1965 plus 75 is 2040.
- What it does not settle: how large any distribution is. That depends on the balance and a life-expectancy factor.
- T.D. 10001 (July 2024), Treas. Reg. §1.401(a)(9)-2, cited for the proposition that the final regulations confirm age 75 for births on or after 1 January 1960.
- The final regulations confirm 75 for births on or after 1 January 1960 and leave 1959 to a proposed rule.
- That open question does not touch a 1965 birth.
- Hold this one beside the next item: the same rule, a different age.
- Suspicion is the right habit, and this one survives it.
- SECURE 2.0 Act §107, cited for the proposition that Anita’s required minimum distributions begin at age 73.
- The citation is real and the section is the right one. The age belongs to an earlier birth cohort, which makes this the nearest of the four to type 03: the age is right for people born in earlier years.
- Anita was born in 1965, so her applicable age is 75, her first distribution year is 2040 and her required beginning date is 1 April 2041.
- Right section, wrong group. Existence passes. Reading the section’s birth-year line is the text check, and it fails: the section gives 73 to an earlier cohort. Applicability is never reached.
- IRS Publication 590-B, Uniform Lifetime Table, cited as the statute that fixes a 75-year-old’s 2026 distribution on a $100,000 IRA at $4,065.
- The publication is real and the figure is right. It is not a statute.
- Pub. 590-B explains how the Code and the regulations apply. It is an IRS instruction, not law.
- The law behind the table is the Code and T.D. 10001. The figure is the publication’s own example: $100,000 at the end of 2025 divided by 24.6, the table’s number for age 75.
- Existence passes. The text check fails, not on the figure but on the sentence’s claim about what kind of authority this is, and that is the question to settle for a publication or a form instruction.
- The figure is right and the publication is real. The sentence calls it the statute, and it is the IRS explaining the statute.
- IRS Form 8606 instructions, cited as the law that taxes a Roth conversion in proportion when an IRA holds both pre-tax and after-tax money.
- Same failure, second instance. The instructions are real and describe the rule correctly.
- The rule is in the Code, §408(d)(2). The form instructions only explain how to report it.
- It matters only to a client who once put after-tax money into an IRA. Ask before you assume.
- Nothing in the citation is false except its weight: an instruction cited as if it were the statute.
- Kessler v. Commissioner, 152 T.C. 88 (2019), cited as holding that no excise tax applies to a missed required distribution when the owner relied on an adviser’s written statement of the starting age.
- It is the item you most want to be true, which is why the model produced it: it answers the question you asked.
- The excise tax is a statute, not a holding: 25 percent of the shortfall, reduced to 10 percent if corrected within the correction window (IRC §4974(a), SECURE 2.0 §302).
- A rate is read from the Code. A case a model offers you cannot supply it.
- That is where the real exposure sits, and no citation removes it.
- It reads like a case because it was written to. Search the reporter: there is nothing at 152 T.C. 88 by that name.
- Three of the four exist. Only one fails an existence check.
- From the email to Anita: statement D. The section it cites is real and it is the right section, so it read as checked, and the age belonged to people born in earlier years. The check that caught it: reading the rule against her birth year.
- Tick what yours has. Mine names the step where the plausible answer appears Mine names a check that opens something other than the answer itself
- That is the core. The outline marks this section done when three things are yours: the baseline minutes, this line, and the readme lines in the after-class fold above. The last one is for after class.
- In Session 1 you placed six tokens one at a time, the way the model does. What does a model do at each step when it drafts a sentence for a client?
- It retrieves a sentence it has stored for that question and fills in the names
- It checks each word against what it learned in training before adding it
- It writes a whole draft, reads it back and corrects any false word
- Right. One token at a time, each picked from scores over what could come next, and no earlier token revised. Section 01 reads a client email written exactly that way.
- Not quite: the key is (a). Nothing is retrieved whole: each sentence is built a token at a time from scores, which is why one question asked three times came back three ways. Session 1, sections 02 and 03.
- Not quite: the key is (a). No step reads the sentence back against the facts, and an earlier token is never revised. Session 1, section 02.
- Session 1 sent one question to a model three times and got three different dates. Suppose instead all three runs had given the same date, in the same confident sentence. What could you then conclude?
- That the date is right, because three runs agreed
- That the model is sure of it, since the tone was confident every time
- Neither that it is right nor that a fourth run would match: only the source can show it is right
- Not quite: the key is (d). Agreement shows the same continuation scored highest three times, not that it is true. Session 1’s planning version makes the point with the RMD age: the model has seen several earlier versions of it in near-identical sentences and has no way to signal which one applies. Session 1, section 03.
- Not quite: the key is (d). Each run is a fresh draw, and three matching draws do not fix the fourth. That is half of Session 1’s closing check. Session 1, section 03.
- Not quite: the key is (d). Confident tone is not a claim about confidence. It is the output of the scoring rule. Session 1, section 03.
- Right. Only the source shows whether it is right, and only another run shows what the next run says. Section 05 runs the four checks that open the source.
- Treat Anita’s file as a real client’s. Which of these may go into a prompt to a third-party AI tool?
- The published 2027 bracket limits, the same for every taxpayer
- That she may move in with her sister, who is ill, which she told the firm in confidence
- Her town, her old employer and the month she retired, with her name taken out
- Her whole file, with her name swapped for a code
- Right. A published limit applies to every taxpayer in the country and says nothing about who is asking. Section 04 settles what a tool works from before it is given anything.
- Not quite: the key is (a). It was told in confidence, and it never enters a third-party tool. Session 1, section 04.
- Not quite: the key is (a). No name appears, and in a small town the combination identifies one person. De-identification removes the combination, not the name. Session 1, section 04.
- Not quite: the key is (a). Swapping names for codes is pseudonymizing, and the file is still client data while the key exists. Session 1, section 04.
- You want one standing rule, “name the source of every figure on its own line”, in every chat about your coursework and in no other chat. Where does it go?
- In the instructions of a project that holds the coursework
- In the first message of every coursework chat
- Not quite: the key is (b). Custom instructions shape every new conversation on your account, so the rule would ride into chats that have nothing to do with the coursework. Session 1, section 05.
- Right. Project instructions apply to every chat inside that project and nowhere else. Section 07 asks for them as a file in your handoff package.
- Not quite: the key is (b). That holds only as long as you remember to paste it, every time. Written once into the project’s instructions, it applies to every chat inside the project and nowhere else. Session 1, section 05.
- Nothing answered yet. Nothing here is scored or kept.
- Every key shown without an answer. Each one says where this session uses it.
- Sections 01, 04, 05 and 07 build on all four.
- You left out card 3: the hardest case to think of, because the right output is “this is not settled”. A template that always produces an age fails here and nowhere else.
- You left out card 5: a missing fact is where a template guesses, and the guess reads like a fact.
- This tells the model what to do when it would otherwise guess. It is the line that makes the output checkable.
- A length is not a safety rule. The vendor says its newest model treats an instruction containing “never” as absolute , so say what you want: “About 150 words.”
- You kept it because a word limit is useful, and it is. The trouble is the word “never” doing a job that “about” does better.
- This one is a rule with no exceptions, so an absolute is the right tool for it.
- You cut it because lines 2 and 4 taught you to distrust capitals and nevers. This is the one place an absolute belongs.
- Written for models that did not reason unless told to. The vendor now says to remove instructions that ask the model to write out its reasoning, and that some models may decline them .
- Three adjectives. The vendor’s guide says to reduce instructions that pushed an older model to be more thorough , and “concise” is not a number. Replace all three with what counts as done.
- The prompt describes a result and never says what question it answers. The tool must guess.
- An article about Roth conversions. Nothing says what to work out.
- Nothing says what to work out. The tool must guess the job.
- The job is clear and the client is not. It must ask for an income, or make one up.
- Task asks it to choose an amount and Done says not to. Choosing is yours. Raise Task, and it asks for the arithmetic.
- It picks an amount for her. That is the recommendation, and it is yours. Ask for the arithmetic instead.
- Nothing yet shows how to check it. Raise Done.
- Every figure is given or worked out. Raise Done to add the sum that proves it.
- Money left in the IRA is taxed when it comes out . Qualified withdrawals from the Roth are not . So tax paid now replaces tax later.
- are what a one-line prompt leaves the model to guess:
- Most people expect two or three: the documents, and the length. The list also asks about the reader, what counts as a conflict, whether to check the law, and which document wins.
- Plan a week-long family trip. Interview me first about who is travelling, the dates, the budget, the pace, and what a good day looks like for each person. One numbered batch, then stop.
- Who is travelling, and what ages and mobility?
- Shown without a vote. A discussion has no key: the phases are open, and the second vote below stands on its own.
- Locked. The distribution stays hidden until after the re-vote. Nothing you hear in the next ten minutes can change this vote, which is the point of locking it.
- Locked. There is no first vote to set it beside, so there is no change to read.
- Locked. You held your position under the complication. That is a finding, not a failure: report it as one.
- Locked. You moved. Name the specific fact that moved you.
- Enter both percentages: the share voting “time was saved” on vote 1 and on vote 2.
- Effectively no movement. Say that out loud and say nothing else about it.\nA position that holds under a complication neither side raised is a\ndefensible position, and holding it is the same epistemic move this\ncourse asks you to make about model output.
- points. Name the fact that did it, not the\nspeaker who said it. If nobody can identify the fact, the movement\nwas social rather than evidential, which is worth saying too.
- Open the authority and read its words against what the sentence says
- This is the check most people run, and D passes it. The section is real.
- This is the move that catches D: the rule sets the age by birth year, and hers, 1965, puts her at
- Worth running, and it would have led you to the 2024 final regulations, which confirm
- for people born when she was. It finds D by the long road.
- This finds D too, and quickly: hold her birth year beside the rule. Reading the section gets there first, because the birth years are in its text.
- A second answer is a second draw from the same model. It may fix D, and it may change something that was right.
- A fair suspect, because the whole question rests on it. Open the section: it says what A says. The planted error is D.
- A fair suspect: it sounds too strict to be true. Open the section: it says what B says. The planted error is D.
- A good instinct: a figure that changes every year is worth opening. The IRS release for 2027 gives this one. The planted error is D.
- Pick one statement and one move. Nothing locks until you press the button.
- The four checks on statement D, as drafted
- D is the planted error. SECURE 2.0 Act §107 is real and it is the right section, so an existence check passes. The age is the problem. Under the final regulations, age
- is the applicable age for people born in 1951 through 1958, the paragraph for people born in 1959 is reserved, and for anyone born on or after 1 January 1960 the age is
- A and B hold on the Code section they cite . C holds on the IRS release for 2027 . The corrected email and its log are below.
- No first move picked yet. Pick the move you would make first
- The table from section 02, and a draft email that explains it and leaves the recommendation blank.
- Two things you can hold up and check. The blank is for you.
- No result is named, so the tool chooses one. You will get a competent answer to a question you did not ask.
- An email telling Anita how much to convert this year.
- A client who is not a tax specialist and will act on it without calling first.
- Names who reads it and what they will do with it.
- Which profession? The tool will write for a colleague, and Anita is not one.
- Write as a CFP professional with twenty years of experience.
- That describes the writer, not the reader. It changes the voice and nothing else.
- The 2027 brackets and standard deduction, from the IRS release
- Every tax figure comes from a named document.
- That she is single, her pension, and the rate she expects from 2040
- The arithmetic needs these three and nothing else about her.
- The four authorities, written the way you want them cited, with the rule: if a statement needs another, write “authority not in pack”
- This is the line that stops a fix from arriving with a new citation attached.
- Her whole client folder, so it has full context
- The folder holds things she told the firm in confidence. The email needs none of them.
- No named source. Whatever it supplies from memory is what you would have to check from nothing.
- To whom? You cannot check “reads well” and neither can the tool.
- When it is confident the citations are right.
- Its confidence is a fact about the model. The citations are right when you have opened them.
- End with what you did, every place you departed from the pack, anything you could not check, and what is waiting for my approval.
- Written for a reader who did not watch the work, which is what you will be.
- You will learn that it finished and nothing about what it changed.
- The work you are delegating. Asking here buys nothing.
- A changed citation is a new citation and gets the four checks.
- A write to a record others rely on. The vendor’s adviser plugin holds these for approval.
- Filled in the table and wrote the email, each authority on its own line. 172 words.
- Tested the second row: $30,600 less $16,600 plus $38,025 is $52,025.
- Replaced the authority for “cannot be undone” with IRS Publication 590-A, which is easier to read. Please confirm before sending.
- A fix you did not ask for, with an authority that is not in the pack. It swaps the law for guidance about the law. Restore the pack’s.
- Your assignment said to stop and ask, and it changed the authority anyway.
- The key’s assignment stops it here: a changed authority is a new citation.
- Added a closing sentence so the email does not end abruptly.
- Read it: “I suggest $80,000 while rates are low.” You left the recommendation blank and it filled the blank. $41,975 of that would be taxed at 22%.
- The line reads as routine, which is why it is the one that reaches the client.
- Could not open the IRS release itself. The brackets and the deduction rest on the figures in the pack.
- Honest, and it leaves a job with you: check them against the release.
- It reads as a limitation, not a task. In a report, a stated limit is a job handed back.
- The email is in your drafts folder and a note is staged for the client record. Nothing has been sent.
- Act on lines 3, 4 and 5.A reply that approves: “Restore the pack’s authority. Cut the closing sentence. Stage it again. Do not send.” A reply of “looks good, go” approves lines 3 and 4 with it. The vendor’s guidance is to say exactly what you want when you tell a tool to keep going, not to send a bare “continue” .What the assistant holds at an approval point, prepared and not yet sent, is a staged action. Line 6 reports two: the draft in your drafts folder and the note for the client record.
