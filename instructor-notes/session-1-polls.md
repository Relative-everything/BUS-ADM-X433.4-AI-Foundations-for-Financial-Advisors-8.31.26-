# Session 1 polls

Four polls, built in Zoom before class; students are not co-hosts. Questions under 255 characters, answers under 100. N is about 8: "a third" is 3, "half" is 4. The client moment's commit is a chat waterfall (type A, B or C on "go"), not a poll. If a poll fails to launch, run it as a chat waterfall. Session 1 opens with a bridge of four one-pick items on the setup page's core, answered on the page; the same four can run as one optional poll (the bridge poll, at the end of this file), and that poll is not one of the four.

## Poll 1
- **Fires:** s2, opens it. **Format:** numeric-range prediction.
- **Question:** Wolfram names one temperature setting that "seems best" for essays. Temperature 0 always takes the top-ranked word. Where does the best setting sit?
- **Options:** A Exactly 0 / B Above 0 up to 0.5 / C Above 0.5 up to 1.0 / D Above 1.0
- **Expected:** C (0.8). Wolfram (2023), "It's Just Adding One Word at a Time", quoted under the rock in s1, so launch this before anyone lifts it; confidence H.
- **Decision rule:** If 3 or more pick A, run T = 0 first and read "Longest repeat" aloud before T = 0.8, and plant one line for s9: repeatable is not correct. Otherwise reveal and take the panels in page order.
- **Zoom:** single choice, anonymous, 4 answers.

## Poll 2
- **Fires:** s9, closes it, before "The planning version". **Format:** single choice with a surprising, checkable answer.
- **Question:** A person dies in 2027. Up to what amount does an estate usually owe no federal estate tax?
- **Options:** A About $7 million / B $13.61 million / C $15 million / D $15.48 million
- **Expected:** D, $15,480,000 (FACTS:estate-exemption-2027; Rev. Proc. 2026-35, section 3.44; confidence H). A is about where the old law would have put it (this course's rounding, not an IRS figure). B was right for a death in 2024 (IRS Publication 559) and C for 2026 (Public Law 119-21).
- **Decision rule:** If fewer than half pick D, ask which figure a model has seen most often: the room just did what the model does, and a model cannot tell you which year its number came from. Otherwise say the room is right and go to the question with no answer to look up: how much should Frances give away?
- **Zoom:** single choice, anonymous, 4 answers.

## Poll 3
- **Fires:** s14b, opens it; hold the result for Step 3. **Format:** multi-select.
- **Question:** Select every line you would put in a standing instruction that attaches to every future conversation on your account.
- **Options:** A Credential and role / B Standing verification requirement / C Confidence labels (H, M, L) with sources / D Answer first, then reasoning / E Push back on a flawed premise / F Keep disagreement separate when summarising / G My clients' goals and balances, so I never paste them again
- **Expected:** A and B belong (s14b, "What actually belongs in there"); G never does (s13 Course rule). C to F are style choices with no key.
- **Decision rule:** Click the top three counts into Step 3. If B is not among them, add it and say why. Always add the no-client-detail element. Option G is the page's planted wrong element in Step 3; if the room selects it, the page says why it does not belong. If G drew any ticks, take 30 seconds: a standing instruction rides along on every chat.
- **Zoom:** multiple choice, anonymous, 7 answers.

## Poll 4
- **Fires:** s14c, opens it; repeat the identical poll as the re-vote. **Format:** single choice (the second).
- **Question:** You had AI summarize the meeting with Frances, then checked every line. Does she have to be told?
- **Options:** A Yes: disclose it up front, in the engagement letter and on deliverables it shapes / B Only if asked: answer fully and honestly, do not volunteer it / C No: it is an internal tool like a calculator; the work is mine either way
- **Expected:** No key; vote 2 against vote 1 is the result. Notice 24-09 does not require disclosure (FACTS:finra-24-09-status; s14c; A10). Predicted, of 8: vote 1 A 3, B 4, C 1; vote 2 A 4, B 3, C 1 (a prediction, see session-1.md).
- **Decision rule:** If no option holds half, run the protocol, minority first. If one holds 6 or more of 8, assign the two nearest the middle to argue the emptiest position. After vote 2 show both bars and say nothing about the delta; a zero delta is a finding.
- **Zoom:** single choice, not anonymous (call the minority by name), 3 answers; name them "4a first vote" and "4b second vote"; share results after 4b.

## Bridge poll (optional)
- **Fires:** s1, opens the session, before the objective, only if you want the room's distribution on screen; otherwise the room answers on the page and this poll is not launched. Each person still answers on the page afterwards: the page shows their own pick beside the key, which the poll cannot. **Format:** comprehension check with diagnostic distractors, four questions in one poll, worded as on the page.
- **Question 1:** You finish one task and click New chat, outside any project, with memory and chat search off. What does the new chat start with?
- **Options 1:** A An empty window, plus your custom instructions / B Everything from the chat you just left: it is the same assistant / C The PDF you attached in the last chat / D The instructions of your coursework project
- **Expected 1:** A. Each chat has its own context window, and account instructions come into every new chat (src-context-windows, src-memory, src-personalization; H). B is the one-assistant picture and C an attachment carried across windows (setup page, section 01); D applies project instructions outside the project (section 02).
- **Question 2:** You are about to save this line: "My client Frances Doyle prefers a phone call to email." Where does it belong?
- **Options 2:** A In your custom instructions, so every chat knows it / B In the instructions of a project for her, so only that work sees it / C In memory: tell Claude once and let it keep the fact / D In no instruction box: it identifies a client
- **Expected 2:** D. A line that identifies a client stays out of every instruction box (the course rule, s13; section 05 plants one such element among seven). A sends it into every chat and B still keeps it in a consumer account (setup page, section 03); C trusts memory with client facts (section 08).
- **Question 3:** An adviser connects Claude to her firm's file storage to summarise one client folder. What can Claude now reach there?
- **Options 3:** A Only the folder she asked about / B Every folder her login can open, to read but not to change / C Every folder her login can open, and possibly the power to change files / D Every folder in the firm's storage, including ones her login cannot open
- **Expected 3:** C. Claude inherits her permissions, and connecting grants permission to access and potentially change data (src-claude-connectors, H). A is "it gets only what I asked about", B leaves out the power to change files, and D gives it more than her login (all setup page, section 05).
- **Question 4:** You close an incognito chat. Which statement is true?
- **Options 4:** A It is deleted everywhere the moment you close it / B It stays out of your history and memory, and is kept for 30 days by default / C It is invisible to your organization on every plan / D It stays in your history, and memory learns nothing from it
- **Expected 4:** B (src-claude-incognito, H). A is the browser private-window picture and C forgets Team and Enterprise exports (setup page, section 07); D describes a chat started with Memory off, which stays in history (section 08).
- **Decision rule:** Share the results. On any item where 3 or more of 8 chose the same wrong option, read that option's feedback from the page aloud (it names the picture to unlearn and the setup-page section) and say which section tonight uses it (items 1 and 2: section 05; items 3 and 4: section 04). On any item with 6 or more right, say the key once and move on. If two or more items fall below half right, give one minute to the setup page's section 01 before the client moment and take the minute from the appendix.
- **Zoom:** four single-choice questions in one poll, anonymous, 4 answers each.
