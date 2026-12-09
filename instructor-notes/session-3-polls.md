# Session 3 Zoom polls

One poll in each of four core sections, rebuilt on 2026-10-13 against `session-3/index.html` and revised on 2026-12-09 for the rebuilt page tasks (Polls 2, 3 and 4). Build and test all four ahead; students are not co-hosts. Questions under 255 characters, answers under 100. If a poll fails, take the answer in chat on a count of three, read the tally and apply the same rule. The `sCase` commit and the two `s15` votes are not polls. At eight learners "more than half" is five; on the anonymous poll read counts, never names.

## Poll 1
- **Section:** `s4`, closes it; the locked prediction leaves 42.6 and 24.8 on screen. **Format:** short answer. **Zoom:** Short answer, one question, not anonymous.
- **Question:** For "does the Dunmore 401(k) permit a Roth conversion", the retriever ranked the 2024 memo (42.6) above the 2026 plan description (24.8). In one sentence, why did the memo win?
- **Expected:** it counts shared words and cannot tell which document is current. The memo holds all five scored terms (dunmore, 401k, permit, roth, conversion), the plan description four, because its conversion sentence says "may convert" ("permitted" is in its sentences on loans and after-tax contributions); the ranker reads no amendment date. Source: the `s4` Preset 1 verdict; scores recomputed on the page's tokenizer from CASE.md Part O, D7 and D3.
- **Rule:** Sort answers as they arrive: A names the word match, B names that it cannot tell which is current, C is anything else. If more than half are C, read the Preset 1 verdict aloud before `s6`; otherwise move on.

## Poll 2
- **Section:** `s6`, opens it, before the page task. The page no longer has four lettered buttons: each learner types a number from 0 to 100 and locks it. The poll's four bands map to the page's feedback bands: (a) 0 to 4, (b) 5 to 12, (c) 13 to 37, (d) 38 and over. **Format:** single choice with a surprising, checkable answer. **Zoom:** Single choice, four answers.
- **Question:** A tool answers only from your own documents and cites them. How often does an answer still contain something those documents do not support?
- **Options:** (a) Essentially never / (b) About 1 in 20 / (c) About 1 in 5 / (d) As often as a tool with no documents.
- **Expected:** (c). Stanford measured grounded legal research tools at 17% to 33% against 43% for GPT-4 with no documents, tested between March and May 2024: Magesh et al. (2025), SOURCES `src-magesh`, H for the range; the 43 is read from a figure in the paper, M. Option (b) is the finding step alone: 5.7 in 100 relevant passages missing from the 20 retrieved at baseline, 1.9 at Anthropic's best setting (`src-anthropic-ctx`, H; not benchmarked on advisory documents, M).
- **Rule:** If more than half pick (a) or (b), read the 17 and the 33 off the chart before the key opens. If more than half pick (d), say grounding cut 43 to between 17 and 33, not to zero. Otherwise say "type your own number on the page and lock it" and let the chart place each learner.

## Poll 3
- **Section:** `s10`, opens it. **Format:** single choice, practice reality. **Zoom:** Single choice, five answers, **Anonymous** on at creation.
- **Question:** Does an AI note-taker join your client meetings today?
- **Options:** Yes, a firm-approved tool / Yes, unofficially / No, not allowed at my firm / No, I have not considered it / I do not run client meetings.
- **Expected:** none; the answer is the room's. Market reference after the room sees its own bars: around 18% of advisory teams in 2024 and around 30% of advisors in 2025 (two Kitces surveys; FACTS:kitces-notetakers-2025, M), and 42.9% of 2,906 respondents in the T3 2026 survey (FACTS:adoption-t3-2026, H). Three surveys and three samples: read the direction, not the slope. If you plan to take Appendix C7, do not read the 42.9 aloud here; it is that section's key.
- **Rule:** If anyone picks "unofficially", take C9 `sPol` (5 min) after `sOff` and say the Reg S-P clocks: 30 days to the customer, and a 72-hour notice from a service provider that the firm's own policies must secure (FACTS:reg-sp-compliance, H). If more than half pick either "Yes", skip the "Why it sells" line; otherwise read it as the page quotes it: "more than one hour in meeting preparation and follow-up client-servicing tasks for every hour they spend in client meetings" (FACTS:kitces-notetakers-2025).

## Poll 4
- **Section:** `sOff`, opens it, before the page task "Prepare the Summary Before It Goes In". **Format:** multi-select. **Zoom:** Multiple choice, select all, ten answers (Zoom's limit for one question).
- **Question:** The note-taker's summary has ten numbered statements, on screen. Which cannot go into an AI tool as written? Select all that apply.
- **Options:** 1 / 2 / 3 / 4 / 5 / 6 / 7 / 8 / 9 / 10. The statements are on the page under the section heading; share that part of the screen while the poll is open.
- **Expected:** 3, 5, 7, 8 and 10. Source: the `sOff` key (`PREPKEY`): statements 5, 7, 8 and 10 carry or point at the two confidences and are withheld; statement 3 names the sale scenario and is reworded to "a second scenario David asked for". Before 2026-12-09 this poll listed six review-update tasks from a sorter the page no longer has.
- **Rule:** If fewer than half select 3, say before the page task that a single phrase can carry a confidence back in, and start there. If more than half select 1 or 2, say that Ruth's care was raised as a planning fact and nobody asked for it to be held back. Otherwise let the page's own lock do the reveal.
