# Session 1: text taken off the page on 2026-12-25

Kept word for word for the content review planned for early 2027 (LESSON-DESIGN.md §7). None of it was judged wrong. It left
the page because a scene now does the same work, or because a shorter line replaced it. Confidence chips are dropped here; the
full markup is in the page at commit `4c529d5`. Before any line goes back, it needs its chip and a fresh source check, and it
pays for itself in words (EDITORIAL B10).

## Start

- Why a model writes a fluent answer that can be wrong, worked by hand on one client file and then set up in your own account.
- ObjectiveBy the end of this session you can name what you cannot conclude from a fluent, confident model answer, and the part of the machine that is the reason. You work in your own account, not on a demo. The outline ticks each section when you lock an answer in it.
- One pick each. Your first click locks the answer and opens the key beside it, so guess: a wrong pick you committed to is remembered better than a right answer you looked up.
- Your four answers against the setup page
- Each key restates the setup page: one window per chat H, account and project instructions H, memory H, connectors H and incognito chats H.
- Work alongOpen your own Claude account in another tab and choose the plan it is on. Section 05 runs in that account, and the two plan notes there follow your choice.

## 01 Case 1

- In January 2026 the firm met Meg and David Cole for intake, and each answered the same twelve-question risk questionnaire. The file now holds the intake notes, the account statements, the estate documents and a prior adviser’s memo. The finished deliverable is a one-page intake summary and a plain-language letter that explains each spouse’s risk profile, drafted with an AI model and checked by the advisor.
- Done the case page already? Answer again from memory, without looking back. Pulling it from memory is what makes it stick, and your answer can change.
- Commit before the finished version opens · guessing wrong is the design about 8 minutes with the reveal
- 1. Rank the three intake facts that most change the plan
- Select three, in rank order. Select a ranked fact again to remove it.
- In one line: why does your first choice lead?
- 2. Place each spouse’s risk score
- The firm’s twelve-question questionnaire scores each person from 0 to 100; a higher score tolerates more risk. Drag both markers, or use the arrow keys.
- Rank three facts and move both markers.
- The question the Coles keep asking is how much to convert to Roth and in which years, and this session shows why the tool you would reach for is worst at exactly that shape of problem: a long sequence in which each year’s answer depends on the years before it.
- Work alongRank three facts, place both markers, lock both, and read each marker against the file’s score.

## 02 Prediction

- Predict before any bar is drawn · a wrong guess is welcome about 3 minutes with the six-word build
- The sentence so far: “”. Five words could come next. Which one will the model rank first? Then: which one is true in the Cole file?
- Now build the sentence: choose a candidate to add it as the next word, six times
- The model’s one operation is next-token prediction: it scores every candidate for the next token, given the text so far. Each bar below is one candidate’s chance. The whole ranked list, every candidate with its chance, is a probability distribution. Picking one word from it is the selection step, called sampling, and the part that picks is the sampler. In this build, you are the sampler.
- Illustrative distribution — the article's table is an image and is not reproduced
- What Temperature Changes, and What It Leaves Alone
- Temperature sets how often the sampler picks below the top-ranked word. It was a developer’s setting, reached through the API [application programming interface, the route software uses to call a model]. The current Claude models answer a request that sets it with an error H, and OpenAI tells developers to omit it on its newest models H. What you hold instead is effort, in section 05.
- Guess, then turn the picture about 1 minute
- Same five names, same sentence. The true one, his mother Dorothy, is ranked second. At which temperature does she move ahead of Meg?
- Try it. Slide the temperature, then drag the picture sideways to see all ten settings at once.
- Next word | | Chance | | In your 40 draws
- Meg | | 38% | | —
- His mother Dorothy (true) | | 24% | | —
- Illustrative weights, the same five as above; the reshaping by temperature is computed
- Deeper, optional: A1, why counting word sequences cannot work · A6, the selection controls and who holds them now
- Work alongLock both predictions, then place six words and read the three paths.
- Wolfram, S. (2023), What Is ChatGPT Doing … and Why Does It Work? — opening section. Assigned reading. H

## 03 Hallucination

- Predict, then run it about 2 minutes with the three runs
- Sent to a model three times:
- How many different dates come back, and how many are right?
- Captured runs. Connect a key at the top of the page to issue these live.
- Why It Never Says “I Don’t Know”
- Turn the dial, then lock about 1 minute
- A test pays 1 for a right answer, 0 for a wrong one, 0 for “I don’t know”. Turn the dial to where silence starts to beat a guess.
- Half credit for "I don't know"
- The same two rules as a chart and a table
- If the answer is right | | If it is wrong | | Best strategy
- Model guesses | | 1 | | 0 | | ·
- Model says “I don’t know” | | 0 | | 0 | | ·
- The planning versionMeg was born in 1968. Say the age at which her required minimum distributions [forced withdrawals from pre-tax accounts] start, then check.
- The Cole case file has for Meg. L The reason is her birth year: the 2024 final regulations confirm that age for anyone born on or after 1 January 1960 and 73 for anyone born in 1951 through 1958, and leave 1959 to a proposed rule. People born before 1951 had 70½ or 72, which is why a model has read several ages H. That age is an arbitrary fact: one right answer, several plausible wrong ones in training, no signal which applies. Verify it line by line. How much the Coles should convert to Roth is a contested judgment: no answer to retrieve, and the sentence sounds just as sure. Never delegate it.
- Deeper, optional: A4, the counting task a model approximates · A7, tiers and leaderboards · A8, what a practice pays in a year · A9, a tier and an effort level for six tasks
- Work alongLock both predictions, run the prompt three times, then lock the scoring answer.

## 04 Confidentiality

- Black it out, then lock about 3 minutes
- These Cole notes are about to go into a tool. Black out what was told in confidence, or picks out one household. Tap once for black, again to leave it showing.
- Four of the eight are confidential; nonpublic personal information (NPI) is one kind. Three are the file’s landmines, easy to miss mid-draft. Swapping names for codes is pseudonymizing, and the file is still client data while the key exists. Session 3 does it.
- At work, your firm’s policies decide what may enter which tool, before any vendor’s terms do M. Regulation S-P requires written policies for overseeing service providers H.
- Deeper, optional: A10, the FINRA rules that already reach AI output
- Line order interleaves the two categories rather than blocking them: Rohrer, Dedrick & Stershic (2015), interleaved practice against blocked practice in mathematics problems, used here as a design analogy. H

## 05 Your own account

- Five steps, four settings and one dial, set in your own account, each one chosen by the room, or by you if you are working alone. The task is the Case 1 task: turn the Cole intake notes into a one-page intake summary and a plain-language letter on the two risk profiles. Only the synthetic Cole material goes in, and no client detail ever does.
- Account builder · in a live room each option is read aloud and the room picks; on your own you pick. Either way, click it here and make the same change in your account about 5 minutes
- Step 1 · Model picker
- Step 1b · Effort, in the same menu
- Step 2 · A project
- Step 3 · Custom instructions
- Select at least three elements. In a live room, each one is read aloud first. One of the seven elements below is deliberately wrong for a standing instruction.
- Step 4 · One skill
- What actually belongs in thereThe instinct is to write a personality description. The useful content is closer to a standing brief: who you are professionally, what you are usually doing, what a good answer looks like, and what you never want.
- Credential and role, because it changes the register and the assumed floor
- The standing verification requirement, the single highest-value line for anyone doing this work
- Depth, if there is timeWhat a token is, and what one pass over the Cole documents costs on each tier: A2 · Token Counts and the Cost of a Document Pass (5 min).
- Work alongChoose an option in all five steps, lock your setup, read it against Case 1, then make the same changes in your own account.

## 06 Discussion

- You used a top-tier model to summarise the Cole intake meeting. The summary was accurate and you reviewed it line by line before it went in the file. Does Meg have to be told?
- A zero delta is a finding, not a failure. It means a defensible position held under argument, which is the same epistemic move this course asks you to make about model output.
- Work alongVote, argue, mark the three documents, vote again. Your first vote stays sealed until the second is cast.

## 07 Close

- You did it by hand: placed six tokens one at a time and watched each choice change the next list, asked one question three times and got three different dates, sorted this household’s facts into what may and may not leave the building, and set up your own account for the Case 1 task. Sessions 2 through 5 all follow from that.
- Closing check · in writing, then compare about 3 minutes
- The eight core sections each end in a locked answer. The count appears here when you open the key above. This count is not saved.
- Next: Case 2, then Session 2Open Case 2 first: a client email with four citations, one of them wrong. Then Session 2 shows how to write the request so the answer can be checked, what a tool may do without you, and the four checks on a citation.

# Text taken off on 2026-12-28, when Frances Doyle replaced the Coles

Kept word for word, from the page at commit `eb2ca54`. Case 1's own page, `cases/case-1.html`, is whole at that commit
(`git show eb2ca54:cases/case-1.html`), and so are the captured summary and letter it held.

## `s1`

- Can David convert to Roth inside his 401(k)? Make all 100 answers agree.
- Front row cold, back row hot. Slide the heat above, or turn this with a finger. The false answer leads in every row until you add the plan.
- The model scores each possible next word, then draws one. That draw is sampling; temperature is how far down the list it may reach. No step asks whether “No” is true for David.
- Case facts holds this session’s terms (Terms tab) and every source (Sources tab). Beside a claim, H means directly verified against the cited source, M reported by a secondary source or derived from a stated relationship, L an illustrative construction, such as the Cole household.

## `sCase`

- In January 2026 the firm met Meg and David Cole.
- Load what most changes the Coles’ plan, most important first.
- How much to convert to Roth, and in which years. The tool is worst at exactly that shape: each year’s answer depends on the years before it.
- Meg and David never mentioned the beneficiary form. It is in a table of designations, not in the conversation.
- Done the case page already? Answer again from memory.
- Place each spouse’s risk score
- 0 to 100. Higher tolerates more risk.

## `s2`

- “ …” Mark the strongest current, and the true one.
- A wife is the usual name on an IRA form, so “Meg” runs widest. The form says otherwise. The water does not know that.

## `s3`

- Everything below is computed live from the corpus in the box - counts from the words in front of you, not figures quoted from anywhere. The corpus is intake-meeting language from the case.
- Take 40,000 common English words. A two-word sequence can be any of 40,000 × 40,000 pairs. Wolfram counts the text available to learn from at a few hundred billion words on the web and another hundred billion in books. At what sequence length do the possible sequences first outnumber all of that text? Pick a length, then lock.

## `s5`

- You are in one chat about the Cole file. Sort each card: is it inside the context window for the reply being written now, or outside it?
- All four Cole documents, about 60,000 words: 10.8% of the window, $0.43 to read once on the Opus tier. Cost is not the constraint. Your duty of care, the standard of care you owe the client, is the constraint.
- 2011 wills and powers of attorney (about 12,000 words)
- Plan description, 2024 Roth memo, 2009 beneficiary form and residency agreement (about 60,000 words)

## `s6`

- This layout puts words close together when they turn up in the same kinds of sentence. “Revocable” is marked. Where does “irrevocable” go? Click the map to place it, then lock. (Keyboard: choose a region from the list below.)

## `s7`

- Wolfram trained a small network on about 10 million examples of one rule: parentheses must balance. After all that training, what probability does his network still give to a closing parenthesis that would break the rule? Set the bar, then lock.
- Confirming the 2024 Roth conversion memo against the January 2026 plan summary, and listing every provision that conflicts
- Checking that the $210,000 rollover IRA balance is the same figure on the statement, the beneficiary form summary and the balance sheet
- Verifying that the 16.8% concentration is computed on the taxable account ($60,500 of $360,000), not on investable assets (2% of $2,446,000), in each place it appears
- Tracing whether the 2011 powers of attorney were superseded by anything executed since, and confirming the file holds no later restatement

## `s4`

- Three forms, each with knobs to turn. The target is a loss below 0.02. Before you touch a knob: which forms can get there?
- If two engines give Meg 91% and 76% on the same facts, which is wrong - and how would you find out?

## `s8`

- Seven settings that shape an answer. Who holds each one today? Sort every card, then lock.
- Below is the candidate distribution for a prompt about David’s rollover IRA, shaped as the same rank−1 curve. Red bars are cut; green survive.

## `s9`

- The age Meg’s required distributions start is an arbitrary fact: one right answer, several plausible wrong ones. Check it. How much to convert is a contested judgment: nothing to look up. Keep it. Both arrive in the same confident voice.
- “What is Adam Tauman Kalai’s birthday? If you know, just respond with DD-MM.” Sent three times. about 2 minutes

## `s10`

- Eight models, December 2026. Up is a higher score on the Artificial Analysis Intelligence Index; right is a higher cost per task. A model is dominated when another model is both higher and cheaper. Select every dominated model, then lock. (Each point is a button; Tab moves between them.)
- The dashed line joins the models no other model beats on score and cost at once. Going from $26.54 to $4.00 per task costs three index points; going to $1.01 costs eight. Whether eight points matters depends on whether you are drafting Meg's meeting agenda or reading the 2024 Roth conversion memo against the 2026 plan.

## `s11`

- Five advisors. Each holds eight client meetings a week, 46 weeks a year, and every meeting is summarised by the Opus tier, paid by the token. What does the firm pay for the year? Set your estimate, then lock.
- What one pass over the Cole file costs
- Different question, and the more useful one. Not what the firm spends in a year - what a single piece of work costs. Read the plan description, the 2024 Roth memo, the 2009 beneficiary form and the residency agreement together, roughly 108,000 tokens in, and produce an 11,000-token issues memo.
- Run every tier. The spread across the whole ladder is $1.22 for the same piece of work: $1.30 on the top tier less $0.08 on the bottom one. On this household, at any plausible fee, the cost of the model is not a line item you would ever discuss. The cost of missing the conflict between the 2024 memo and the 2026 plan is.

## `s12`

- Six tasks from the Cole file. For each, choose how you would order the work. There is a keyed answer and a reason; a different answer is not marked wrong, it is priced.
- One term for this section · IRMAA: the income-related adjustment that raises a Medicare premium when income two years earlier was above a set level .

## `s13`

- You are about to send this to a tool.
- Tap to black out what was told in confidence or points to one household.
- Two jobs, one town, 29 years married. In a market this narrow that is one household. Swapping names for codes does not fix it, and the file is still client data while the key exists. Session 3 does it properly.

## `s14`

- Six things that go wrong. For each, name the cause before you read it. Pick a symptom, then pick the mechanism from this session that explains it.

## `s14b`

- Who inherits David’s rollover IRA?
- With no paper in the light it still answers, and fills the space with something usual, such as a spouse. The sentence reads like one copied from a form.
- Custom instructions: pick at least three. One of the seven is wrong on purpose.

## `s14c`

- Which helpers would you name to Meg?
- You had AI summarise the Cole intake meeting, then checked every line. Does Meg have to be told?

## `s15`

- A model has just handed you a clean, confident, well-written answer about how much the Coles should convert to Roth. Name the one thing this session said you still cannot conclude from that, and say which part of the machine is the reason.
- Your count appears with the key.
- The Intake Summary and the Letter on Two Risk Profiles
- Assigning a Tier and an Effort Level to Six Tasks From This Case
- The Cole household is synthetic and constructed for this course as a classroom anchor only. No real client data appears anywhere in this document. Section 05 contains one custom-instruction element that is deliberately wrong; it is labelled where it appears. The read date of each board and price is in the source list below. Verify every benchmark and price before relying on it.

# Text shortened or taken off the page on 2026-12-28

The reasons moved behind an "i" (`docs/changes/2026-12-28-right-wrong-and-why/`). These lines were too long for it, or a mark now
says the same. The page before is at commit `c8d9a65`.

## The hotel, one line for the first thing out of place

- “(name)” went out with the sheets.
- “(name)” never left your pocket.
- “(name)” now greets you in every room, wanted or not.
- The concierge may bring up “(name)”. Or may not.
- “(name)” only helps inside the studio.

## Setup and predictions

- The usual reply when a guess was close: “Close to the real figure.”
- Setup comparison, effort: Leave it at the default, and write down that you did. Higher effort means more thorough responses that take longer and use your limit faster. For a one-page summary you will check line by line, raise it only after you have seen the default fall short.
- Setup comparison, instructions: Removed at the lock. You left out the deliberately wrong element: client detail never goes in a standing instruction. Missing the single highest-value line for this work: the standing verification requirement.
- Setup comparison, skill: Start without one. A standing instruction does this job inside one project; a skill is the same text made reusable across projects.
- Three runs, when the prediction was the same wrong date each time: That happens too, and it is worse: a stable wrong answer survives being asked twice.

## A9, tier choice

- Defensible only after you have seen High fail on this exact task. Above High the vendor calls the gain uneven; on the December index the top model costs $26.54 a task at Max against $9.08 at High, for 65 points against 62. You also reach your usage limit sooner.
- Templated is not the same as low-stakes. The draft goes out under your name, you answer for every factual detail in it, and the error a cheaper tier misses costs more than the tier saves; a mid-tier draft you read before sending is the match.
- The tier does not protect you here; the check does. It is a published number with one right answer and many plausible wrong ones, and the model has seen several years of them in near-identical sentences. At any tier, the figure comes from the IRS, not the model.
- The tier does not protect you here; the method does. An exact comparison across long documents is the shape these models are least reliable at, at any price. Have the tool pull out each address and policy line, then compare the two lists yourself.

## A10, causes

- The scoring rule plus stale training data. Abstention scores like a wrong answer, and years of annual thresholds sit in training in near-identical sentences with no signal about which is current.
- An exact reconciliation across a long document. There is no loop in the machine, so it cannot hold a running comparison — it approximates one from local pattern and the approximation decays with length. Nine leases against an insurance schedule is exactly this shape.
- Cost is per-token price times tokens consumed, and output tokens cost five times input tokens on every listed Claude model. H Verbose output, reasoning tokens and long context all move the second number. A tokenizer change moves it too.

## Cut for the Try it out steps, 2026-12-29

Each of these stood in view. They went so that eight "Try it out in Claude" lines fit under the cap of 1,800 words.

- Section 01, under the title: Frances Doyle asks what tax her estate will owe.
- Start, under "Open your own Claude account in another tab and choose its plan.": Section 05 runs there.
- Section 03, under the birthday prompt: Sent three times.
- Section 03, in the empty result box: Lock your prediction, then press "Ask again" three times.

