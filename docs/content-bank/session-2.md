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
