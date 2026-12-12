# P9 walk A: self-paced learner walkthrough (hub, Session 0.1, Session 1, Case 1)

Reviewer: independent, read-only. Checkout: detached worktree at 4476b2e
(`/tmp/claude-0/s/941159040808/scratchpad/wt/walk-A`), removed at the end. Scratch:
`/tmp/claude-0/s/941159040808/scratchpad/walk-a/`. Nothing in any checkout was changed except this file.

Persona: a practising CFP at a wealth-management firm, strong on planning and regulation, a few chatbot
uses but never at work, taking the course self-paced without the instructor. Laptop first (1280x800), then
a phone (390x844). Walk order: `index.html`, `session-0.1/index.html`, `session-1/index.html`, `cases/case-1.html`.

Severity: 1 blocks a learner alone; 2 wrong or misleading; 3 friction or polish.
Owners: RH (Session 0.1, Session 1, Case 1), RS (hub), instructor.

Not repeated here: the residuals in `P9-verify-H.md` (H-V01 to H-V08) and `P9-verify-S.md` (S-01 to S-12).

Status: COMPLETE (2026-12-11). 18 findings: 0 at severity 1, 7 at severity 2, 11 at severity 3.

## Working log

### Hub (1280, then 390)

- Read in full: 793 visible words, about 4 minutes. No task. Order the hub gives: setup page first; Case 1 "Open before Session 1"; README row 0.1 says "case-1 is the first thing to open after setup".
- Already reported elsewhere, not repeated: "about an hour" for the setup page (H-V02, S-03), "Do the setup page first: it has no appendix" (S-10), the Session 2 card verb (S-09).

### Session 0.1 (1280): every task done with a first-attempt answer (`walk-a/s01run.js`, results `walk-a/s01-run-1280.md`)

- Answers given: plan Pro (keyboard); picker ticked all four families, screen Opus/Sonnet/Haiku; retention guess 7 years; new-chat sort 4 of 6; project prediction A; "They did not" pressed; instructions sort 5 of 7; search guesses 1 and 4, screen 3; connectors ticked 2; skills marked 3 right plus the heading; incognito A; memory grid 6 of 8; baseline 25 guessed, 40 by hand; vocabulary 10 of 12; four recall answers, self-marked 2 of 4.
- Outline 14 of 14, no console error. Every lock answered with the learner's answer beside the key and a reason, except the vocabulary card (below).
- Notes taken while reading: chips H/M appear from section 00 Task 3 with no legend on the page; section 02's experiment does not test its prediction; section 07's code-word test has no control; Fable on Pro shows "[UNVERIFIED, needs source]" for what a usage credit is (an honest gap, left).

### Session 1 (1280): reading notes before the task run

- Glossary card (`#gloss`, `data-case-terms`) is moved by script into the Case facts panel's Terms tab at load (D-147). Visible core text at load never uses "sampler", "sampling", "probability distribution" or "next-token prediction"; it says "the selection step". The closing check's key (K2, line 4825) says "The reason is the sampler".
- Section 04 bucket "Nonpublic personal information" holds two third parties' confidences whose own key reasons say "A third party's financial information" and "An adult child's debt"; the glossary defines NPI as client information Regulation S-P protects.
- Section 02 paragraph "You just did what the model does ... The path that takes the top word every time ... is false." is visible at load, below the unlocked prediction.
- Section 03 talk box bullet "Sort Meg's questions into arbitrary facts ... and contested judgments" has no list and no control.
- Live-room wording reached by a learner alone: plan select "No account yet" ("Watch the screen for section 05") and "Another assistant" ("map each one as the room goes"); section 01 reveal "Room tally for question 2 · counts from the chat" with three inputs; section 05 labels "each option is read aloud, the room picks" and "Each one is read aloud first".
- Learner-facing citations "Cole case file, Parts A, C, F, G and H" and the advisor's check table ("Part F.1" etc.) name CASE.md parts no learner surface labels.


### Session 1 (1280): every core task done with a first-attempt answer (`walk-a/s1run.js`, results `walk-a/s1-run-1280.md`)

- Answers given: bridge 3 of 4 (item 2 wrong); plan Pro by keyboard; case opener ranked the beneficiary form, the pre-tax share and Ruth, reason "A dead beneficiary on a $210,000 IRA sends it through the estate", Meg 40, David 60; section 02 model-first Meg, true "his mother Dorothy", six words built taking the second word once; section 03 predictions 1 and 1, three captured runs, scoring rule "Never"; RMD figure opened; card sort 7 of 8 (the occupational description put under "Not identifying"); section 05 builder with four instruction elements including the client-balances one; section 06 votes A then A, policy reading out, out, in; closing check written and self-marked 2 of 2.
- Every lock answered with the learner's answer beside the key and a reason. Outline 8 of 8, done line 8 of 8, no console error, no request beyond Google Fonts.
- Section 06: the defence panel gives both sides; the complication's regulator paragraph names only FINRA Notice 24-09 (WA-06). The policy question carries no key by ruling (D-196); "Argue each one before the second vote" has no one to argue with for a learner alone (WA-09).
- Closing check key: "The reason is the sampler: the model drew a likely continuation from a probability distribution ..." The self-mark asks whether my answer names "the sampler". Neither word is defined in the page flow (WA-01).

### Case 1 (1280): every task done with a first-attempt answer (`walk-a/c1run.js`, results `walk-a/c1-run-1280.md`)

- The task's walk order put Case 1 after Session 1; the site puts it before. I answered differently from Session 1 to reach other feedback branches.
- Answers given: pre-tax estimate 60% (file 70.3%: "A little low"); ranked the pre-tax share, the Dunmore stock, the beneficiary form (1 of 3 shared with the summary's lead); Meg 45, David 55 ("Right direction, and the distance is bigger than you placed it"); opened the intake pack from the flag task; flagged statements 4 (Ruth) and 11 (the letter's dollars), missed 3 (the window years); matcher 3 of 5 (failure 2 to line 1, failure 5 to line 1, the trap); check B ("Run the prompt again"); one line written for Session 1 and the "same kind of error" box ticked.
- Feedback gives a reason on every lock. Two exceptions: the statement-4 note raises an inference and gives no verdict (WA-14); the t-next note promises Session 1 content that is not there (WA-05).
- Gates: sections 4 and 5 stay hidden until the flags are locked or shown (D-185), and open on either path. No console error, no request beyond Google Fonts. Case facts tabs: Facts, Map, Sources (no Terms; DW-234 holds the glossary gap).
- Read in full, including the 1,686-word readme. Its data-handling note and plan line conflict with Session 0.1 and with PEDAGOGY 1.13 (WA-03). Its verification steps letter the pack sections differently from the check log above it (WA-02).

### Phone (390x844)

- All three learner runs repeated at 390: same answers, same feedback, outline 14 of 14 and 8 of 8, no console error. A scan of every visible element on the hub, 0.1, Session 1 and Case 1 found nothing past the right edge outside a scroll box. The gap-track band labels drop at 390; the caption under each track still names the bands. Nothing plainly broken. Not repeated: H-V03, S-11.

### Session 2 at 4476b2e (read for the hand-off only)

- The opener and objective continue Session 1's close word for word ("write the request so the answer can be checked ... run four checks on a citation"; the verb is S-09's point, which applies here too).
- Bridge: items 3 (the three confidences) and 4 (the ladder) rest on Session 1 core. Items 1 (per-token prices, output about five times input) and 2 (the box against the context window) rest on Session 1 appendix A2 and A7, hidden under the default "Core only" (WA-07). The overhaul/pass-I WIP 858811d rebuilds the bridge on Session 1 sections 02 to 05; that is not at 4476b2e.
- Baseline: Session 0.1 section 09 says "Session 2 asks for this number"; Session 2 section 07 asks for the worksheet minutes. Holds.

## Findings

Ranked by severity. Line numbers are at 4476b2e.

### WA-01 · severity 2 · Session 1 · owner RH
- Where: `#s1` glossary card, lines 1636 to 1658 (`data-case-terms`, moved into Case facts > Terms by the script at line 1389); section 02 `#s2` line 1848; section 03 result script lines 4160 to 4168; section 07 `#s15` self-mark line 2661, key K2 line 4825, message line 4843.
- What: The six new terms (next-token prediction, probability distribution, sampling and the sampler, temperature, hallucination, NPI) are defined only in a glossary card that the page moves into the Case facts Terms tab at load, and nothing in the page flow says so. The visible core calls the mechanism "the selection step" and never defines "sampler", "probability distribution" or "next-token prediction" where they are first used. Yet the section 03 result, the closing check's self-mark ("names the part of the machine that is the reason (the sampler: it draws, nothing is checked)") and its key use them. The objective asks the learner to name "the part of the machine". This misses PEDAGOGY section 2 (each term defined inline on first use) and section 4 (glossary card on the page).
- Evidence: text at load under Core only, at 1280 and at 390: no "glossary", "Terms", "sampler", "sampling" or "probability distribution" in the page flow. Case facts tabs at 390: Facts, Map, Terms, Sources. Key: "The reason is the sampler: the model drew a likely continuation from a probability distribution, and no step looked anything up or checked it." H-V06 places the card in `#s1`, but at load it is not there.
- Fix: Name the part one way throughout. At line 1848 write "the selection step (the sampler)", and define "probability distribution" where the section 02 bars are drawn. Add a visible line in `#s1` under the objective: "Six new terms this session: Case facts, Terms tab." Or leave the card in the flow and copy it into the tab.

### WA-02 · severity 2 · Case 1 (and its generated copy in Session 1) · owner RH
- Where: `cases/case-1.html` check log lines 1628 to 1644; "The one failure" line 1811 ("(Part F.1)"); line 1521 ("Parts A to H"); line 1558 ("Parts A, C, F, G and H"); intake pack lines 1688 to 1750; readme lines 1925 and 1929. `session-1/index.html` DELIVERABLE fence lines 1760 to 1771 and line 1784.
- What: The check log and the citations use CASE.md part numbers (C.1 balance sheet, F.1 clocks, G.1 questionnaire). The intake pack on the same page, which the flag task tells the learner to open, letters its sections differently: C income, D balance sheet, E clocks, F questionnaire, G allocation and policy. The readme on the same page says to check year ranges "against section E" and quotations "with section F". A learner who looks up "Part F.1: 14 years" in the pack lands on the risk questionnaire. "Part G.1" for the scores lands on the allocation. Session 1 carries the same log and "Parts A, C, F, G and H" with no pack at all, and its Case facts panel uses headings (Family, Balance sheet, Clocks) with no letters.
- Evidence: log "Part F.1: 14 years (2029 to 2042) and 12 years (2030 to 2041)" and "Part G.1"; pack "E. RETIREMENT CLOCKS", "F. RISK QUESTIONNAIRE", "G. CURRENT ALLOCATION AND POLICY"; CASE.md "## F.1 The clocks", "## G.1 Questionnaire results".
- Fix: Cite what the learner can open: the pack's section ("pack E, retirement clocks") or a Case facts heading. Or re-letter the pack to CASE.md's parts. Change Case 1 and regenerate Session 1's copy. Replace "Parts A to H" and "Parts A, C, F, G and H" with "the Case facts panel".

### WA-03 · severity 2 · Case 1 · owner RH (the instructor reads the wording)
- Where: `#built` lead-in line 1832 ("Check it before anything real is pasted."); readme TOOL, PLAN lines 1851 to 1856; readme DATA-HANDLING NOTE lines 1967 to 1976.
- What: The page tells the learner to "copy it as a model for your own". That model readme runs the workflow on claude.ai under a personal Pro plan and ends: "Remove or pseudonymize before real use ... Before you paste anything real, check what your plan does with conversations." Both sentences make a vendor setting the gate for real client data. Session 0.1 says the opposite: "no real client information goes into a consumer chat, in this course or after it. Your firm's policy decides what may go into any tool, before the vendor's terms do." PEDAGOGY 1.13 requires three things: firm policy first, Reg S-P service-provider oversight, and the statement that pseudonymized data is still client data while the key exists. The readme says none of them. The instructor notes already hold the sentence the page lacks (`instructor-notes/session-1.md` line 172): a personal account is untenable for client work because of the Reg S-P safeguards, Rule 204-2 recordkeeping and the firm's own policy.
- Evidence: the quoted sentences; `session-0.1/index.html` lines 1686 and 2071; notes line 172 (FACTS `ai-policy-requirement`, `reg-sp-compliance`).
- Fix: Replace the last sentence of the lead-in and of the data-handling note with the frame, with chips from those FACTS entries: "Real client information goes into a tool only where your firm's written policy allows that tool and plan. A personal plan sits outside the firm's oversight of its service providers (Regulation S-P) and outside its books and records (Rule 204-2). Pseudonymized data is still client data while the key exists." Make TOOL, PLAN say the Pro plan is for this synthetic case only.

### WA-04 · severity 2 · Session 1 section 04 · owner RH (the instructor rules on the label)
- Where: `#s13` lines 2457 to 2500 (buckets 2473 to 2474, course rule 2490, pseudonymize sentence 2486); key reasons in the CARDSORT fence, lines 2779 to 2800.
- What: This section handles client NPI by name. It carries the course rule and the pseudonymize sentence, but not the PEDAGOGY 1.13 frame ("firm policy governs before vendor terms", "Reg S-P service-provider oversight applies"). Of the four pages walked, Session 0.1 carries the first half. The second half appears only in the hidden Terms tab and the instructor notes. The bucket "Nonpublic personal information: Never enters a third-party AI tool" reads as a rule for practice, not only for the course. Its key files a relative's loan learned through a power of attorney, and an adult child's debt, under NPI, with reasons that call them a third party's information. A learner strong on regulation reads NPI as the Reg S-P term and asks whether a non-customer's information is a customer's NPI. The page does not say.
- Evidence: key "A third party's financial information, learned through a power of attorney" and "An adult child's debt, disclosed in confidence"; hidden glossary "Regulation S-P is the rule that protects it (Session 4)"; Session 1's page text has no sentence saying that firm policy decides what may enter a tool, and no "service provider" outside the source list.
- Fix: Under the course rule add: "In practice your firm's written policy decides what may enter which tool, before any vendor's terms, and Regulation S-P makes the firm oversee any service provider that receives customer information (Session 4)." Give it chips. Rename the bucket "Confidential: never enters a third-party AI tool", and give each landmine its reason in the key (a client confidence, given to the firm to get advice). Leave the NPI label to the instructor's ruling (section 1.3).

### WA-05 · severity 2 · Case 1 section 6 · owner RH
- Where: `#next` lines 2007 to 2016; t-next note, script lines 2457 and 2459.
- What: Case 1 sends the learner on with "One line to bring to Session 1" (a number a model could compute correctly and still get wrong), then says: "Session 1 explains why the model cannot tell the two quantities apart, and you can test your example there." Session 1 never mentions the wrong-quantity error. It never asks for the line and has no place to test it. The sentence under the panel ("Your answers here are not carried over. The lesson asks again") reads as if it covers the line too.
- Evidence: in `session-1/index.html` the only "quantit" match is a table header in A4, and there is no "subtract", "15 years", "your example" or "bring". No step in the Session 1 run takes the line.
- Fix: Either give Session 1 the step, for example in the closing check: "Take the number you brought from Case 1: what lets a model compute it correctly and still get it wrong?" Or rewrite Case 1's note to match what Session 1 does: "Session 1 shows why a fluent sentence carries no sign of whether anyone checked it. Keep your line for its closing check." Retitle the panel "One line to keep".

### WA-06 · severity 2 · Session 1 section 06 · owner instructor
- Where: `#s14c` line 2604 (the question) and line 2618 (the complication).
- What: "Does Meg have to be told?" is answered, for the regulator, only by: "Nothing in FINRA Regulatory Notice 24-09 requires disclosure of AI use to a client ... So the question is not what the rule requires." The Coles' engagement is advice from a CFP. The duty a learner strong on regulation reaches for first is the adviser's fiduciary duty of full and fair disclosure of material facts (Advisers Act, as the SEC stated it in its 2019 interpretation), together with the CFP Board's Standards. The page names neither, so "the question is not what the rule requires" reads as "no rule bears on it". This adds the learner's angle to DW-267, which already holds the paragraph for the instructor's read.
- Evidence: the quoted text. "Fiduciary", "CFP Board" and "material fact" do not appear in Session 1. The Advisers Act appears only in A10 (two enforcement settlements).
- Fix: The instructor words it (section 1.3). One sentence after the FINRA line, for example: "For an investment adviser the open question is whether AI use is a material fact the fiduciary duty requires you to disclose; [what the SEC and the CFP Board have said, sourced]." Keep "what you would want on the record" after it.

### WA-07 · severity 2 · Session 2 bridge at 4476b2e (hand-off from Session 1) · owner instructor
- Where: `session-2/index.html` retrieval bridge, Recall 1 and Recall 2. Session 1 A2 (`#s5`, lines 1941 to 1997) and A7 (`#s10`, lines 2306 to 2382).
- What: Recall 1 says "Session 1 priced models per million tokens and split the price two ways" and asks which side costs more, and by how much. Recall 2 says "Session 1 separated the box you type in from the context window". Both topics sit in Session 1's appendix, which the default "Core only" view hides, and Session 1's core never prices a model. A learner alone who did the core meets the price ratio only by reading Case 1 section 4. Items 3 and 4 hold.
- Evidence: Session 1's core text at load and every panel revealed in the run have no "per million" and no price outside the footer. The ratio appears at lines 4509 and 4517 (appendix cards). The overhaul/pass-I WIP 858811d replaces the bridge with four items on Session 1 sections 02 to 05.
- Fix: Merge Pass I's rebuilt bridge, or at least rewrite Recall 1 and 2 on Session 1's core. Re-run this hand-off after the merge.

### WA-08 · severity 3 · Session 1 section 02 · owner RH
- Where: `#s2` line 1843, after `#s2build` (lines 1833 to 1840).
- What: "You just did what the model does: pick one word at a time, never revising an earlier one. The path that takes the top word every time reads as a confident sentence about David's rollover IRA, and it is false." This is visible at load, directly under the unlocked prediction ("Which one will the model rank first? Then: which one is true in the file?"). It gives away that the top-ranked path is false before the learner predicts, and says "you just did" before they have.
- Evidence: text at load, line 150 of the dump, directly after "Pick one in each row."
- Fix: Move the paragraph inside `#s2paths` (shown after the six-word build) or inside `#s2build`.

### WA-09 · severity 3 · Session 1 (and the readings on 0.1) · owner RH
- Where: plan feedback, script lines 3271 to 3272; `#sCase` line 1689; `#s14b` lines 2551 and 2566; `#s9` talk box line 2297; `#s14c` line 2621; READINGS fences (`session-1` 2683, `session-0.1` 2314).
- What: A learner alone meets instructions that only a room can follow:
  - "No account yet. Watch the screen for section 05"
  - "map each one as the room goes"
  - "Room tally for question 2 · counts from the chat", with three inputs
  - "each option is read aloud, the room picks"
  - "Each one is read aloud first"
  - "Sort Meg's questions into arbitrary facts ... and contested judgments", with no list of questions and no control
  - "Argue each one before the second vote", on a question that has no key by ruling (D-196)
  - "watch before class"

  Section 06's tally is labelled "if you are in a room"; the others are not.
- Fix: Label each one "In a live room:" and put the solo line beside it, for example:
  - "No account yet: open one from the setup page, section 00, then do section 05 in it."
  - "On your own, choose each option yourself."
  - Talk-box bullet: "Sort the two questions above: the RMD age is an arbitrary fact, the conversion amount a contested judgment."

  Label the tally inputs "In a room only".

### WA-10 · severity 3 · Session 0.1, Session 1, Case 1 · owner RH
- Where: 0.1 legend line 2382 and Session 1 legend line 2772, both inside the `data-case-sources` block that the script moves into Case facts > Sources; first chip on 0.1 at line 1603; Session 1 RMD figure line 2296.
- What: From 0.1 section 00 on, almost every paragraph carries H, M or L (81 chip lines on 0.1, 96 on Session 1, 20 on Case 1). No page explains them in the flow. The legend sits in the Sources tab, and only the README, which the learner is not sent to, says so. Clicking a chip does nothing. The misreading is real: Session 1's "The Cole case file has 75 for Meg. L" reads as low confidence in 75, where L means "illustrative construction".
- Fix: Add one sentence to 0.1 section 00 "How to work through it" and to Session 1 `#s1`: "H, M and L beside a claim say how it was checked: H against the cited source, M from a secondary source or a stated relationship, L an illustrative construction such as the Cole household. The full list is under Case facts, Sources."

### WA-11 · severity 3 · Session 1 section 04 · owner RH
- Where: `#s13` line 2461.
- What: "Four of the eight belong on the left". At 1280 the left column is the unsorted deck, and the two buckets are stacked on the right. At 390 everything stacks. The bucket meant is the upper one, Nonpublic personal information.
- Evidence: bucket boxes at x=770 (y 8313 and 8455) at 1280, x=20 at 390; screenshot `walk-a/shots/s1-1280-s13.png`.
- Fix: "Four of the eight belong in the first bucket, Nonpublic personal information; three of those ..."

### WA-12 · severity 3 · Session 1 section 03 · owner RH (the instructor reads the statutory line)
- Where: `#s9` talk box line 2296 (`#rmdKey`).
- What: The box says the age at which Meg's RMDs start "has one right answer", then shows only "The Cole case file has 75 for Meg. L". A learner who said 73, the age most clients retiring now are told, gets no reason. The L chip ("illustrative construction, not a published figure") undercuts "one right answer". The box exists to show that a model has seen several earlier versions of this age, and it never names them.
- Fix: After the figure, add: "75, because she was born after 1959; 70½, 72 and 73 are the earlier versions a model has also read." Put an H chip on the record Session 2 already cites (T.D. 10001; DW-268).

### WA-13 · severity 3 · Case 1 section 4 · owner RH
- Where: `#built` line 1832; readme lines 1851 to 1856.
- What: (a) "Any workflow you hand to someone else carries a readme.txt with these twelve headings" and "the 12-heading package spec" state a course convention as a general rule, before any session has introduced it. The convention is Session 2's final-project package. (b) "It names the Pro plan at $20 a month, which includes Sonnet and Sonnet 5.5 at $2 / $10 per million tokens" and the readme's "Plan: Pro, $20 per month. Model: Sonnet 5.5, $2 input and $10 output per million tokens" read as if the plan bills per token. Neither 0.1 nor Session 1's core says that per-token prices are the developer (API) rates the captures were billed at, while a Pro subscription draws on usage limits instead.
- Fix: (a) "In this course, a workflow you hand to someone else carries a readme.txt with twelve headings (Session 2 sets out the package)." (b) "The captures ran through the developer interface, billed per token at the rates below; on a Pro plan you pay the subscription and draw on its usage limits." Take the chips from the FACTS plan entries.

### WA-14 · severity 3 · Case 1 section 3 · owner RH
- Where: flag script, the RUTH branch (line 2386); check log line 1636; the "Sources of claims" check in section 4 (line 1799).
- What: A learner who flags statement 4 (Ruth) is told: "'Not in file' is correct ... 'Would fall on the household' is the model's own inference; the pack says only that Meg wants to know what it would cost." The note does not say whether the flag was right. Three things point different ways: the log marks the statement as a match; check 4 says nothing in either draft referred to anything the pack does not hold; standing instruction line 3 says "The file draws no conclusion, and neither do you". The learner cannot tell whether the inference is a defect.
- Fix: End the note with a verdict and its reason, for example: "Task A asked for a clause on why each fact changes the plan, so the inference is allowed and the statement passes; flag an inference only when it states a fact the pack does not hold." If the instructor reads it as a breach of line 3, flag it in the log instead.

### WA-15 · severity 3 · Session 0.1 section 02 · owner RH
- Where: t-project steps, from line 1800.
- What: The prediction is about a project named with a rule and given no instructions. The hands-on box ("Do it, and watch the prediction happen") names the project "BUS ADM X433.4 AI Foundations", which carries no rule. Its first test chat therefore cannot show that the name is not read; it shows only that empty instructions give no rule.
- Fix: In step 3, name the project "Synthetic data only: stop if anything looks real", ask in a chat, then rename it before adding the instructions. Or retitle the box "Do it".

### WA-16 · severity 3 · Session 0.1 section 07 · owner RH
- Where: t-incognito steps, lines 2075 to 2080.
- What: The test gives an incognito chat a code word and then asks a regular new chat for it. A regular chat would not know a code word from any other chat either, unless memory or chat search reaches it. So "Claude should not know it" does not show what incognito adds.
- Fix: Add the control: with memory and chat search on, send the same line in a regular chat, then ask a second regular chat. Or say plainly what the test does and does not show.

### WA-17 · severity 3 · Session 0.1 section 10 · owner RH
- Where: t-vocab notes, line 2226 (`data-swap` pairs).
- What: Only the six swap pairs carry a "why" note. A miss outside them gets only the bare mark. For example, choosing Custom instructions for "The reason a new chat can already know something you said last week" returns only "✗ You: Custom instructions. Key: Memory." The definitions list below the card helps, but nothing names the difference: one is text you wrote, the other is what Claude kept from your chats.
- Fix: Add a note for the custom instructions and memory pair, and for any other pair a learner run shows to be confusable.

### WA-18 · severity 3 · Session 1 section 01 and Case 1 section 2 · owner instructor
- Where: `session-1` lines 1662 to 1690; `case-1` lines 1526 to 1558 and line 2007.
- What: The hub, the README and 0.1 section 11 send the learner to Case 1 before Session 1. Session 1 section 01 then repeats the same commitment (the same eight facts, the same two markers, "guessing wrong is the design") after the learner has seen the key on Case 1. Case 1 warns "the lesson asks again"; Session 1 says nothing to the learner who arrives knowing the key. This is by design under section 5.6 v2.1; the friction falls on the learner alone.
- Fix: One line on Session 1's commitment panel: "Did this on the Case 1 page? Answer again from memory and compare, or use Show the key."

## Minutes as a learner

The clock is estimated, not stopwatched. I counted the words read at about 230 a minute (text at load plus every panel I revealed) and added an allowance for each first-attempt task. The in-account steps are timed for a first-time user.

| Page | Printed | My clock | What drove it |
|---|---|---|---|
| Hub | none for itself | about 5 min | 790 words; finding the order (setup, then Case 1, then Session 1) |
| Session 0.1 | about 80 min, plus your own timed task | about 100 min, plus the timed task (40 min by hand) | about 8,000 words read; 14 answers; the in-account steps (project and its three test chats, custom instructions, memory, search, connectors, skills, incognito test) took about 50 min for a first-time user |
| Session 1 (core) | 60 min | about 68 min | about 6,800 words read; 8 tasks; about 10 min making the section 05 changes in my own account |
| Case 1 | about 36 min, then Session 1 | about 43 min; about 47 with a skim of the readme | 3,715 words at load, about 2,500 revealed, the 1,055-word pack read for the flag task, 6 tasks |

Nothing here is plainly broken against the printed figures. Not repeated: H-V02, S-03.

## Continuity

- Hub to 0.1: holds. The hub says to do the setup page first, then Case 1 before Session 1, and the links work. The minutes and wording residuals (H-V02, S-03, S-10) are not repeated. The hub has no chips; the legend gap starts on 0.1 (WA-10).
- 0.1 to 1: holds. 0.1 defines all seven terms Session 1 lists as reused (token, model tier, effort, context window, project, custom instructions, skill). Session 1's bridge (four multiple-choice items on 0.1) scored 3 of 4, and each feedback named the setup section. 0.1 section 11 sends the learner to Case 1, then Session 1. H-V01 (the 32-minute path) is not repeated. The "No account yet" plan choice in Session 1 points to a live screen (WA-09).
- 1 to Case 1: partly holds. Session 1's deliverable is generated from Case 1, so the two cannot drift, and section 05 reads "What Case 1 used" off the Case 1 readme, with a link. Three breaks:
  - Case 1 promises Session 1 content that is not there: why the model cannot tell the two quantities apart, and a place to test the learner's line (WA-05).
  - The commitment repeats after the key has been seen (WA-18).
  - The Part letters disagree with Case 1's own pack (WA-02).
- 1 to 2 (Session 2 at 4476b2e): partly holds.
  - Session 1's close and Session 2's opener and objective say the same thing word for word, so S-09's verb point applies to both.
  - Session 2's bridge items 3 and 4 rest on Session 1's core. Items 1 and 2 rest on Session 1's appendix (WA-07). The overhaul/pass-I WIP fixes this, but the fix is not at 4476b2e.
  - 0.1's baseline reaches Session 2 section 07 as promised.

## Questions for the instructor

1. Session 1 section 04: is "Nonpublic personal information" the label you want for a relative's loan, an adult child's debt and an employer's confidence? Or should it be "Confidential: never enters a third-party AI tool", with NPI as one kind (WA-04, section 1.3)?
2. Session 1 section 06: should the regulator paragraph name the adviser's fiduciary duty to disclose material facts and the CFP Board's Standards, and not only FINRA Notice 24-09 (WA-06; adds to DW-267)?
3. Case 1's model readme: may it describe real, pseudonymized use on a personal Pro plan? Or should it carry the sentence in your Session 1 notes (line 172): that a personal account is untenable for client work because of Reg S-P, Rule 204-2 and firm policy (WA-03)?
4. D-196 (no key for the usage-policy reading): a learner alone has no one to argue with. Would a worked reading of item 3, the conversion memo, in the appendix keep the ruling's intent?
5. The repeated commitment (Case 1 section 2 and Session 1 section 01): may Session 1 add an "answer again from memory, or show the key" line for learners who did Case 1 first (WA-18)?
6. Session 1's RMD talk box: may it carry one sourced line on why 75 for a 1968 birth, reusing Session 2's T.D. 10001 record (WA-12; DW-268)?
7. Merge order: Session 2's bridge at 4476b2e asks about Session 1's appendix, and the Pass I WIP fixes it. Should the bridge be confirmed after the merge (WA-07)?

## Not checked

- No step in a real Claude account. There was none in this environment, so every "Work along" in your own account was judged from the page text only: the project test, the incognito test, the section 05 changes and the connector and skills screens.
- The opt-in live-model console was not connected, so the live branches were not run (for example the live Kalai runs). Only the captured branches were.
- Session 1's appendix (A1 to A10), apart from A2 and A7, which were checked for the Session 2 bridge.
- Drag and drop with a finger: the card sort was done with its buttons. A keyboard-only pass beyond the plan select and the sliders. Any screen reader.
- Case 1's print output, and the copy buttons' clipboard result.
- External links (readings, sources) were not opened. No volatile fact was re-verified against FACTS or live sources, including the usage policy of 12 November 2026 and the prices.
- Session 2 beyond its opener, bridge and section 07. Cases 2 to 5 and Sessions 3 to 5.
- Case 1 has no glossary for about 24 terms; this is DW-234, already registered, so it is not reported again here.
