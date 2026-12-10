# Session 5 Zoom polls

Four polls, one in each middle core section, each launched before the on-page step it mirrors. Build and test them ahead; students are not co-hosts (co-host status broke the Fall 2026 short-answer poll). Questions under 255 characters, answers under 100. N is about 8, so half is 4. If a poll fails, take the answer in chat on a count of three and apply the same rule. The case commit's second question (why) and its second call (the count out of eight) are the page's own; the count is taken as a chat waterfall. The discussion's two votes are chat waterfalls too, not polls.

## Poll 1
- **Section:** `sCase` (section 01), opens it. **Format:** single choice with a surprising, checkable answer. **Zoom:** Single choice, five answers, anonymous.
- **Question:** A firm's five-step workflow named one model in step 2. On 30 November 2026 the vendor retired that model. Which step stopped first?
- **Options:** 1 Paste the household's figures into the prompt / 2 Run the prompt on the model the skill file names / 3 Draft the one-pager: three headings, bullets under each / 4 Check it: read the draft and make sure it looks right / 5 Save the draft to the client file.
- **Expected:** 2. The step names claude-sonnet-4-5-20250929, deprecated 2026-09-30 and retired 2026-11-30, and Anthropic's page says "Requests to retired models fail." (FACTS:claude-model-ids-and-retirements, H). Steps 3 and 4 break second and quietly (the page's reveal; the Case 5 log, L).
- **Rule:** Type the five counts into the tally boxes under the reveal. If more than half pick 3 or 4, ask one of them what they would have seen on 1 December before revealing: the loud break comes first. If more than half pick 2, reveal at once and give the saved time to the second call (the count out of eight, in chat: the answer is 1 of 8, and 6 of 8 on the old model). Otherwise reveal and move on.

## Poll 2
- **Section:** `s1` (section 02), opens its second panel, The Gate and the Scorecard (a closed panel under the first task; open it on the shared screen). **Format:** multi-select. **Zoom:** Multiple choice, select all, five answers, anonymous.
- **Question:** A skill was tested on one model. Select every line that lets it outlive that model.
- **Options:** A Run only on the model the builder tested on / B Run only on the two newest Sonnet models the vendor still serves; otherwise stop and say which / C Run on whatever model the app picks / D Read the result; if it looks right, ship it / E Score against five named checks; ship at 5 of 5, otherwise hold and name the failed check.
- **Expected:** B and E. A fails once its model is retired and says nothing until then (FACTS:claude-model-ids-and-retirements, H); C runs on a model nothing recorded; D compares the result with memory of the last one. The page's key table: only B with 2 fails on no step and ships no change unseen (the skill and the later models are constructed, L).
- **Rule:** If three or more tick A, C or D, run their pick first and read its row of the key table, then B with 2. If B and E lead, drag them without comment and dwell on the last step, where the gate stops and the scorecard holds.

## Poll 3
- **Section:** `s5` (section 03), opens it, before anyone touches the slider. **Format:** numeric-range prediction. **Zoom:** Single choice, five ranges, anonymous.
- **Question:** In early 2025, experienced developers did their own tasks with and without AI. Afterwards they said AI made them about 20% faster. What did the clock say?
- **Options:** 20% faster or more / 10 to 19% faster / About the same, within 9% either way / 10 to 19% slower / 20% slower or more.
- **Expected:** 10 to 19% slower: with AI the tasks took 19% longer, against a forecast of 24% faster and a belief afterwards of 20% faster (METR, 16 developers, 246 issues; src-metr-2025, M, read in full 2026-12-08). The study is dated: METR says these results no longer reflect current tools, and its follow-up of 24 February 2026 gives ranges that include zero.
- **Rule:** Everyone then locks their own guess on the page. If more than half said faster, read the belief (20% faster) before the clock (19% slower): the room is where the developers were. If more than half said slower, ask one how they knew, then read the date paragraph. Either way land on the gap between belief and clock, not on the direction.

## Poll 4
- **Section:** `s7` (section 04), opens its second panel, Rank the Reasons (a closed panel under the sorter; open it on the shared screen). **Format:** short answer. **Zoom:** Short answer, anonymous.
- **Question:** In a word or a short phrase: what is the most common reason investors give for firing their adviser?
- **Expected:** Quality of the advice and services 32%; then the relationship 21%, cost 17%, returns 11%, handling it alone 10%, communication 9% (Labotka and Lamas, Morningstar, 184 investors who had fired an adviser; src-morningstar-fired, M).
- **Rule:** Read three answers aloud and sort the rest: advice or service, relationship or trust, cost or returns. If more than half are cost or returns, give the rank its two minutes and let the order do the work ("returns is fourth, at 11%"). If more than half are advice or relationship, lock the rank in one minute and give the saved minute to the discussion.
