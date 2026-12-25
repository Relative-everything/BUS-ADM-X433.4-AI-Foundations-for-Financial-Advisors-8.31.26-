# Session 2 Zoom polls

Four polls, each launched before the on-page step it mirrors. Build and test all four ahead; students are not co-hosts. Questions under 255 characters, answers under 100. N is about 8: "a third" is 3, "half" is 4. If a poll fails, take the answer in chat on a count of three, read the tally aloud and apply the same rule. The Case 2 commit (`sCase`) and the two `s12d` votes are chat waterfalls, not polls. Session 2 opens with a bridge of four one-pick items on Session 1's core, answered on the page; the same four can run as one optional poll (the bridge poll, at the end of this file), and that poll is not one of the four.

## Poll 1
- **Section:** `s6b`, opens it. **Format:** ranking. **Zoom:** Rank Order, four items.
- **Question:** Rank the four parts of a prompt by how much each changes whether the answer is correct, most to least.
- **Options:** Persona (who it writes as) / Task (the one operation) / Context (the facts and the source boundary) / Format (shape, length, structure).
- **Expected:** Persona last: 162 roles, four model families, 2,410 factual questions, no accuracy gain (Zheng and colleagues 2024; SOURCES `src-zheng-persona`, H). Context first, Task and Format between, is the course's order in the Appendix B1 table: a position, not a measurement.
- **Rule:** If more than half rank Persona first or second, read the Zheng result in one breath and run the builder with Persona left at Absent. Otherwise reveal and move on.

## Poll 2
- **Section:** `s9`, opens it, before the train runs. **Format:** multi-select. **Zoom:** Multiple choice, select all, seven answers.
- **Question:** Which steps of the seven-step planning process stay with the planner? A model may draft words for them but cannot perform them. Select all that apply.
- **Options:** 1 Understand the client's circumstances / 2 Identify and select goals / 3 Analyze the current course and alternatives / 4 Develop the recommendations / 5 Present the recommendations / 6 Implement the recommendations / 7 Monitor and update.
- **Expected:** Steps 2, 4 and 6, the page's key for the seven Cole tasks (3 and 7: the tool does it and you read its report; 1 and 5: the tool prepares and you approve before anything leaves). It is the lesson's position and the sorter invites argument. The reliance figure in the key for step 4 is from SOURCES `src-advisor360-2026` (M).
- **Rule:** If fewer than half select step 4, read the page's reason for it (credential, registration and liability attach to it) before the sorter opens. If more than half also pick step 1 or 5, say the key sorts both as prepared by the tool and approved by you, and hold that argument for the sorter. If fewer than half pick step 6, read the plan's own word for the election, irrevocable, before the sorter opens. Otherwise reveal and move on.

## Poll 3
- **Section:** `s10`, after the on-page estimate and before the four sieves. **Format:** numeric-range prediction. **Zoom:** Single choice, four answers.
- **Question:** Four citations came back when an AI assistant was asked what authority sets the age at which Meg and David must start required distributions. How many would you have accepted as authority as written?
- **Options:** 0 / 1 / 2 / 3 or 4.
- **Expected:** 1. Item 1 (T.D. 10001) is sound; item 2 is the right section, wrong cohort; item 3 is an IRS publication cited as a statute; item 4 does not exist. Source: the `s10` key; CASE.md Part F.1, F.4 and F.6. The page showed six items until 2026-12-09.
- **Rule:** If more than half pick 2 or more, run the triage and call on a "3 or 4" voter for the item they trusted first. If more than half pick 0, reveal 1 and say that rejecting a sound authority costs time too. Otherwise reveal and move on.

## Poll 4
- **Section:** `s12d`, opens Phase one, ahead of the sealed vote. **Format:** single choice, the advisor-fee poll. **Zoom:** Single choice, four answers.
- **Question:** A household with $2,446,000 to invest takes 30 hours of planner time a year. Which pay arrangement pays the planner the most per hour worked?
- **Options:** A. $300 an hour / B. 1% of assets, $24,460 a year / C. A flat $12,000 annual retainer / D. About the same: it averages out.
- **Expected:** B, about $815 an hour against $300 (A) and $400 (C). With 6 hours saved, B rises to about $1,019, C to $500, and A stays at $300 an hour on $1,800 less revenue. The 1%, $300 and $12,000 are hypotheticals; $2,446,000 is the Coles' investable total (CASE.md Part C.1). No FACTS record covers fee models; the answer rests on the stated inputs.
- **Rule:** If more than half pick B, thirty seconds on the arithmetic, then the vote. If more than a third pick A or D, divide $24,460 by 30 on the board and ask who keeps the six hours under each arrangement. If one option passes three quarters, cap the fee exchange at three minutes.
- **Provenance:** Reused from Fall 2026 (Session 2, the compensation poll, one of the term's two best openers) in subject and form. The Fall wording was not saved and it had no reveal; the room agreed within a minute. This version adds the reveal and the cap.

## Bridge poll (optional)
- **Fires:** `s0`, after the objective, only if you want the room's distribution on screen; otherwise the room answers on the page and this poll is not launched. Each person still answers on the page afterwards: the page shows their own pick beside the key and names the section tonight that uses it, which the poll cannot. **Format:** comprehension check with diagnostic distractors, four questions in one poll, worded as on the page except option 1A, shortened to fit Zoom's 100-character limit.
- **Question 1:** In Session 1 you placed six tokens one at a time, the way the model does. What does a model do at each step when it drafts a sentence for a client?
- **Options 1:** A It scores the possible next tokens and one is picked; nothing already written is revised / B It retrieves a sentence it has stored for that question and fills in the names / C It checks each word against what it learned in training before adding it / D It writes a whole draft, reads it back and corrects any false word
- **Expected 1:** A. One token at a time, each picked from scores over what could come next, and no earlier token revised (SOURCES `src-wolfram`, H). B is the stored-answer picture (Session 1, sections 02 and 03), C takes probable for true and D imagines a read-back step (both Session 1, section 02).
- **Question 2:** Session 1 sent one question to a model three times and got three different dates. Suppose instead all three runs had given the same date, in the same confident sentence. What could you then conclude?
- **Options 2:** A That the date is right, because three runs agreed / B That a fourth run would give the same date / C That the model is sure of it, since the tone was confident every time / D Neither that it is right nor that a fourth run would match: only the source can show it is right
- **Expected 2:** D. Only the source shows whether it is right, and only another run shows what the next run says (SOURCES `src-kalai`, H). A takes agreement for truth, B takes three draws to fix the fourth, and C reads the tone as confidence: "Confident tone is not a claim about confidence. It is the output of the scoring rule." (all Session 1, section 03).
- **Question 3:** Treat the Cole file as a real client’s, as Session 1’s sort did. Which of these may go into a prompt to a third-party AI tool?
- **Options 3:** A The published 2026 limit on elective deferrals to a 401(k), the same for every participant / B That David’s division may be sold next year, which he told the firm in confidence / C Meg’s and David’s jobs, their town and their years married, with the names taken out / D The whole Cole file, with every name swapped for a code
- **Expected 3:** A. A published limit attaches to every participant and says nothing about who is asking (the synthetic case file, L). B is one of the three confidentiality landmines in Session 1's sort, C is the combination that still identifies one household ("De-identification removes the combination, not the name.") and D is pseudonymizing, still client data while the key exists (all Session 1, section 04).
- **Question 4:** You want one standing rule, “name the source of every figure on its own line”, in every chat about your coursework and in no other chat. Where does it go?
- **Options 4:** A In your custom instructions / B In the instructions of a project that holds the coursework / C In the style selector of each chat / D In the first message of every coursework chat
- **Expected 4:** B. Project instructions apply to every chat inside that project and nowhere else (SOURCES `src-personalization`, H). A rides into every chat on the account, C is chosen per conversation and sets how replies are written, and D holds only while you remember to paste it (all Session 1, section 05).
- **Decision rule:** Share the results. On any item where 3 or more of 8 chose the same wrong option, read that option's feedback from the page aloud (it names the picture to unlearn and the Session 1 section) and say which section tonight uses it (item 1: section 01, the case opener; item 2: section 05, citations; item 3: section 04, the delegation brief; item 4: section 07, the final project). On any item with 6 or more right, say the key once and move on. If two or more items fall below half right, say the session's one sentence under the title ("The model samples a plausible answer. It does not compute the true one.") and give one minute to Session 1's three runs (section 03) before the case opener; take the minute from the appendix.
- **Zoom:** four single-choice questions in one poll, anonymous, 4 answers each.
