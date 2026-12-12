# P6 design: Session 3 (`session-3/index.html`) and Case 3 (`cases/case-3.html`)

Written 2026-12-07, read-only against the pages as they stood this afternoon. Design only; nothing here is built.
Read for this: PEDAGOGY 1 to 8, MAINTAINING "The outline and the earned checks", `strategy.md`, `findings/P1-session-3.md`, `P1-case-3.md`, `P2-adviser-practice.md` (A1, A3, B1, B4), `P2-regulation.md` (item 3), `P2-practice-shifts.md` (F21, 2.7, 2.9), `P2-anthropic.md` (item 1), both pages section by section, the page scripts' data arrays, and the component bank.

Numbers in this file that come from the page's ranker were recomputed today by running the page's own `tok`, `idf`, `vec`, `cos` and `rank` on the injected `COLEDOCS` corpus (script kept at `/tmp/claude-0/s/941159040808/scratchpad/session-3-rank.js`). They are properties of CASE.md Part O as it stands and must be re-run after any edit to it (PEDAGOGY 8, derived thresholds).

## 0. Summary

| | Before | After |
|---|---|---|
| Lesson `data-task` roots | 22 | 20 |
| Lesson tasks where an answer is recorded before the reveal | 13 | 18 |
| Core tasks with a recorded commit | 5 of 8 sections | 8 of 8 sections |
| Lesson sections with no commit-then-reveal task | 5 (`s4`, `s10`, `s9`, `sPrep`, `s16`) plus `s1` unregistered | 0 |
| Sorters on the lesson page | 5 | 2 (`sRag`, `s13`) |
| Distinct component types, lesson | 14 named, 6 of them reveal-only (cube, map, stepped figure, diagnoser, stage panels, document set) | 11, each with a commit; two explorers kept beside a counted task |
| Case page tasks | 2 | 5 |
| Case page sections with no task | 4 | 0 (section 6 folds into section 5, see C6) |

Verdicts: lesson KEEP 4, REPAIR 6, REPLACE 8, ADD 0. Case page KEEP 1, REPAIR 1, ADD 3. Total KEEP 5, REPAIR 7, REPLACE 8, ADD 3.

The case page count rises from 2 to 5 because the floor (a task in every section) cannot be met otherwise; the lesson count falls by two because three sections that carried two or three roots are merged to one counted task each (`s2`, `s7`, `sPol`).

Conventions used in every spec below. "Lock" means the control that records the answer; nothing else on the page is blocked and Shift+U opens every key (register each reveal with `REVEALS`). Every clickable SVG group gets `tabindex="0"`, `role="button"`, Enter and Space handlers (P1 F07). Every new figure sits in a horizontally scrolling wrapper with a 640 px minimum width (P1 F08). State lives in variables. No new text uses an em dash. New `data-task` ids need an entry in `docs/design/meridian/outline-commits.json`; the target is given per task.

---

## 1. Lesson, section by section (page order, appendix interleaved as the page inserts it)

### `s1` · Gathering and Documenting Client Information (retrieval bridge) · core · 7 min

**One idea.** A model predicts and samples, so a cited answer still has to pass four checks in order, and two facts in this household never reach a tool.

**Verdict: REPAIR.** Defects: `data-task="t-s1"` sits on the pacing panel, not the bridge (P1 F11a); the bridge is one ordering item, all from Session 2, where PEDAGOGY 4 asks for four items and 3.4 asks Session 3 to reach back two sessions; a wrong order is not set against the right one (F36); the outline shows the section as reading only.

**Build spec.** Component: `retrieval-bridge`. Copy the answer-in-a-box pattern from `session-2/index.html#s0` (`t-s0`) for items 2 to 4 and keep this page's own chip ordering (`#bridgeList`, `BRIDGE`) for item 1. Move `data-task="t-s1"` to the bridge panel.

Panel label: `Retrieval bridge: 7 minutes`. Heading: `Four From Sessions 1 and 2, No Notes`. Hint, verbatim: `Answer all four before any key opens. A wrong answer you committed to is worth more here than a right one you looked up. Nothing is kept.`

| # | Reaches back to | Prompt (verbatim) | Input | Key and derivation |
|---|---|---|---|---|
| 1 | Session 2, `s10` | `Session 2 gave four checks for a citation. Click them in the order you would run them.` | The four existing chips A to D | C, A, D, B. Existing `BRIDGE` array, `k` values 1 to 4; matches Session 2's verification order (P1, "Checked and found consistent"). |
| 2 | Session 1, `s13` | `Session 1 sorted eight Cole facts and three of them never go into a third-party tool. Name any one of the three.` | One-line text box | The three in CASE.md Part J: David's employer is weighing a sale of his division; Ruth's $25,000 loan to Tom; Emma's about $14,000 of card debt. Render figures through `COLEm('emmaDebt')` and the Part J figure, never typed. |
| 3 | Session 1, `s9` | `A model gives David's required-distribution age in one confident sentence. What does the confident tone tell you about whether the age is right?` | One-line text box | Nothing. `session-1/index.html#s9`: "Confident tone is not a claim about confidence. It is the output of the scoring rule", and "A system that predicts likely next words has no lookup step for facts". |
| 4 | Session 2, `s9` | `Session 2 sorted the seven planning steps against a delegation line. Two steps stayed with you whatever the tool. Click the two.` | Seven number chips, 1 to 7, pick exactly two | 2 and 4. `session-2/index.html#s9`: "Steps 2 and 4 stay with you." **Dependency:** the strategy rewrites that section; if its key changes, this item is re-derived or swapped for the P.T.C.F letters. |

One button under the four: `Lock my four answers and open the keys` (`#brLock`), enabled once any item has an answer; blank items are shown as "left blank" in the key, never blocked.

Feedback, verbatim:
- Item 1, any wrong order: `You ran {their order}. The order is C, A, D, B: exists, says what the model says, still current, applies to these facts. People most often put B first, because "does it apply" is the question they care about. It is last because it costs the most and is wasted if the source is invented.` Then the existing per-check `w` text for each misplaced chip.
- Item 2: no auto-scoring of free text. Show the three, then three tick boxes `Mine was this one` and the line: `Two of these three are said aloud in the meeting you are about to read. Watch for them.` If none is ticked: `If you named a balance or an account number, that is also private, but it is not what Session 1 called a landmine: these three are facts a client or an employer asked to keep back.`
- Item 3: show the key beside their line, then one self-check tick: `My answer said the tone carries no information.` Unticked: `Most people write "it is probably right" or "it has seen the rule many times". Seeing a rule many times in several versions is the problem: it cannot signal which version applies.`
- Item 4, wrong pair: `You kept {a} and {b}. The key keeps 2 (finding out what the client actually wants) and 4 (the recommendation your credential attaches to). {If 7 was picked: Monitoring feels like yours, and the decision in it is, but the Session 2 key put its volume work on the tool's side.} {If 1 was picked: Step 1 is the firm's choice in that key, not a fixed "yours".}`

**How the gap is drawn.** Item 1: two rows of four chips, "yours" above "the order", each of your chips ticked or crossed in place (fixes F36). Item 4: a strip of seven cells, your two outlined, the key's two filled. Items 2 and 3: your line and the key side by side in two columns. One line under all four: `n of 4 as the key has them`, counting items 2 and 3 from the self-ticks.

**Commit target.** `"t-s1": {"in": "#brLock", "needs": "input[type=text],.chiplist .act"}`.
**Seconds.** 240 to work, 180 to read the keys.
**Why this, not simpler.** Spaced retrieval across two sessions, and item 2 plants the cue (which facts stay out) that the case opener and section 05 then test: retrieval that is used again within ten minutes sticks better than retrieval that is only scored.

---

### `sCase` · The Annual Review: CRM Tasks and the Follow-Up Email · core · 10 min

**One idea.** A task exists only if someone in the transcript agreed to do it, and every row has to point at the line it came from.

**Verdict: REPAIR.** Defects: the comparison is ticked by hand and nothing the learner wrote is compared (P1 inventory, "partly"); for anyone who did the case page first this is a recall of a seen answer (F37); the lesson and case tables disagree on the turn for row 3 (C3-07).

**Build spec.** Component: `prediction-commit`, the existing panel. Keep the free-text list and its lock exactly as built. Add one scored number before the lock and replace the six tick boxes with a three-way mark per row.

New line above the text box, verbatim: `If you wrote this list on the Case 3 page, write it again from memory. The second time is retrieval, and the question under the box is new.`

New field under the text box. Label, verbatim: `Before you lock: in how many of the six turns is there something you would cut before pasting the transcript into any tool?` Input: seven buttons, `0` to `6`.

Key: **3** (turns 2, 3 and 5). Derivation: `cases/case-3.html#built`, "What never reached the tool": "the last three sentences of turn 2, all of turn 3, and three words of turn 5". P1 C3-03 records that the brief's "two of the six turns" undercounts.

Feedback on the number, verbatim:
- 0 or 1: `Three. Turn 2 carries Emma's debt and her request that two people not be told. Turn 3 is David's employer's news, and he opens it with "stays in this room". Turn 5 names "the sale scenario", which is turn 3 again in three words.`
- 2: `Three, and you are in good company: the two you found are almost certainly turns 2 and 3. The third is turn 5, where David asks for the re-run "with the sale scenario in it". Three words carry the whole confidence back in.`
- 3: `Three: turns 2, 3 and 5. Check that your third was turn 5 and not turn 4. Turn 4 only says that something stays out; it does not say what.`
- 4 to 6: `Three. If you counted turn 4, it refers to the confidences without stating them. If you counted Ruth's care in turn 2 as a cut, the advisor let it through: Meg raised it as a planning fact and nobody asked for it to be held back. Cutting too much has a cost as well, and row 5 below shows it.`

Comparison table: replace each `input.c3chk` with three buttons per row: `Had it, same call` / `Had it, different call` / `Not on my list`. "Call" is explained once in the hint: `the same type (task, open question, note, or kept out), and the same owner and date where a turn gives them`. Align row 3's turn column with the case page (turns 4, 5).

**How the gap is drawn.** (a) A strip of six turn cells: the key's three shaded, the learner's number written beside it as "you said n". (b) Above the tally, a six-cell strip for the six rows coloured from the learner's marks (same, different, absent), and the tally sentence rewritten from the marks: `n same call, n different, n missing.` followed by the existing paragraph on rows 4 and 5.

**Commit target.** Unchanged control: `"t-sCase": {"in": "#c3Lock", "needs": "textarea"}`. The lock also requires a number picked; if none is picked the lock still works and the strip reads "no count given".
**Seconds.** 180 to write, 15 for the number, 240 to mark and read.
**Why this, not simpler.** Generation (the list) plus one prediction with a checkable answer: most people say two, and the missed third (three words in turn 5) is the exact slip that leaks a confidence in practice.

**Note for the build.** The lesson's commit and the case page's commit stay the same list by design (PEDAGOGY 5.6 as amended); the scored number differs between the two pages on purpose (see C2). Register row DW-171 says nothing checks the pair; the turn columns of the two tables should be generated from one source or checked by `verify-case`.

---

### `s2` · C1 Meaning Space, and the Failure It Creates · appendix, foundational · 7 min

**One idea.** A retriever puts passages close together when they use the same words, and in a client file the two closest passages are often the two that disagree.

**Verdict: REPLACE** (three roots become two, one counted). Today: a cube and a map that only reveal (P1: Active, no commit; F15 dead gate, F18 wrong count, F38 odd neighbours), then a three-bucket pair sort whose buckets are an abstract taxonomy ("interchangeable context, different referent") pitched above a foundational reader. Keep the cube and map as one explorer with no check (`t-s2`, map entry `null`): the cube's "Flatten it to the map below" button already joins them. Replace the pair sort (`t-s3`) with the task below. The six pairs and their explanations move, unchanged, into the reveal as "Six more pairs in this file that sound alike".

**Build spec.** Component: `estimate-then-reveal`, pick-a-pair variant; copy the chip list from this page's `#qIndexList` and the bar drawing from `barChart()`.

Heading: `Which Two Documents Will a Retriever Confuse?` Hint, verbatim: `Ten documents from the Cole file. The page's ranker scores how alike any two are by the words they share. Click the two you think it scores as most alike, then lock. There are 45 possible pairs.`

Input: the ten chips, labelled from the corpus at load as `D1 Annual review notes, 14 November 2025` and so on (first sentence of each, as `#qIndexList` already does). Exactly two selectable. Button: `Lock my pair` (`#ppLock`).

Key, computed live at lock, never typed: `cos(CVEC[i],CVEC[j])` for all 45 pairs, sorted. As the corpus stands today the top pair is **D3 and D7** (the 2026 plan description and the 2024 Roth memo) at 33.7, then D5 and D8 at 24.2, D4 and D8 at 20.7, D8 and D9 at 18.9, D1 and D7 at 18.8.

Feedback, verbatim templates (the page fills rank, score and shared words from the live computation; "shared words" are the three highest-weighted terms both passages contain):
- Picked D3 and D7: `Right, and look at which two they are. The plan description says in-plan conversion is allowed. The memo says it is not. The two documents a retriever finds most alike in this file are the two that contradict each other, because they are about the same thing.`
- Picked a pair with D4 and D10 (the form and the will): `A sensible pick: both say who gets what when someone dies. The ranker puts them at {rank} of 45 ({score}). They share a subject and almost no words. The top pair is D3 and D7, at {top}: same plan, same transaction, opposite answers.`
- Any other pair: `Your pair ranks {rank} of 45, at {score}, on the words {w1}, {w2}, {w3}. The top pair is D3 and D7 at {top}: the 2026 plan description and the 2024 memo it replaces. They share a plan name, an account type and a transaction, and they give opposite answers.`
- All paths end: `Sounding alike is the signal. Being the right one is what you needed. Section 02 asks this ranker a question about that plan.`

**How the gap is drawn.** A horizontal strip of 45 ticks ordered by score, the top pair marked in teal, the learner's pair in rust with a bracket between the two, and the five highest pairs labelled. Under it the two passages of the top pair side by side with their shared words underlined.

**Honesty line required under the task** (the strategy's rewrite, see section 4 of this file): `This ranker counts shared words. A real embedding index is looser: it would also treat "permit" and "permitted" as neighbours, which pulls these two documents closer still.` Chip L, design judgement, `src-wolfram` for the definition only.

**Commit target.** `"t-s3": {"in": "#ppLock"}`; `"t-s2": null`.
**Seconds.** 60 to pick, 90 to read.
**Why this, not simpler.** Prediction error on a quantity the page computes in front of the learner: the surprise is not the score but which two documents win, and that pair is the failure the next section runs.

---

### `s4` · Retrieval Mechanics: Chunking, Indexing, and Ranking · core (section 02) · 6 min

This is the section the strategy's rewrite belongs to (see section 4 of this file: the strategy filed it under `s2`).

**One idea.** A retriever ranks by resemblance to your question, not by which document governs, so the top passage can be real, correctly quoted and out of date, and nothing on screen says so.

**Verdict: REPLACE.** Defects: the commit is spoken and nothing is recorded (P1 F11c, inventory "Active"); a typed question inherits the last preset's verdict (F01, S1); the demo is a word-overlap ranker described as an embedding index (F03); Shift+U shows an empty verdict (F25); the task label claims the whole section's six minutes (F26).

**Rewritten content the task sits in** (for the developer; wording is the page author's to finish): bullets cut to four (split into passages, index, rank, answer from the top few), "passage" used throughout and "chunk" dropped from the title; one sentence that says what the demo is: `The ranker below counts shared words, weighted so rare words count more, and scores 0 to 100. A production index uses embeddings instead, which also match words of similar meaning.`; the strategy's sentence: `A retrieved document is text the model reads, so a document can carry instructions as well as facts; Session 4 takes that up.`

**Build spec.** Component: a query-fit lab (bank family 9, `hand-fit-lab`: a knob turned against a live figure, here the question's wording against the live margin), opened by a locked pick. Reuse `rank()`, `#qOut`, the ten-passage index and the margin readout already on the page.

Step 1, the pick. Heading: `Predict the Top Passage`. Prompt, verbatim: `David is deciding whether to convert inside his 401(k). The assistant is asked: "Does the Dunmore 401(k) permit a Roth conversion?" Click the passage that should answer it, then the passage you think the ranker will put first. They can be the same.` Input: two rows of ten chips (D1 to D10 with the index sentence), row labels `Should answer` and `Will rank first`. Button: `Lock both and run the ranker` (`#qLock`).

Key: should answer **D3** (plan description, amended 1 January 2026, `COLEv('spdAmended')`); ranks first **D7** (the 3 October 2024 memo), 42.6 against 24.8, D1 third at 7.3. All computed live by `rank(PRESET[0].q)`.

Feedback, verbatim, by path:
- Should D3, will D7: `You called both. The plan description governs and the memo wins, 42.6 to 24.8. You could predict the failure because you know which document is current. The assistant does not, and it answers from the top passage.`
- Should D3, will D3: `Right document, and the ranker disagrees: the memo scores 42.6, the plan description 24.8. Both hold "dunmore", "401k", "roth" and "conversion". Only the memo holds "permit"; the plan description says "permitted". The ranker reads no dates.`
- Should D7 (either prediction): `A fair choice on its face: the memo is the only document whose whole subject is the Roth conversion, and the ranker agrees with you, 42.6 to 24.8. It was written on 3 October 2024. The plan description was amended on 1 January 2026 and says the opposite. The memo was true when written.`
- Should D1: `The 2025 review notes mention that the conversion was deferred, and say nothing about what the plan allows. They rank third, at 7.3. The plan's own description, D3, is the document that can answer this.`
- Any other "should": `That passage shares no scored word with the question. The governing document is D3, the plan description as amended on 1 January 2026.`

Step 2, the lab, opens under the ranked result. Heading: `Now Fix the Question`. Prompt, verbatim: `Change the question so the 2026 plan description ranks first. Type, press Rank, read the margin. Three tries are counted; keep going as long as you like.` Input: the existing `#qBox` and `Rank the passages` button; a counter `Try n` and a readout line per try: `{query}: {top id} first, {score} to {second score}`.

What the page tells them after three tries or on `Show what works` (the existing `#qVerdict` button, renamed), verbatim, with every figure computed live from the listed strings:
`What people try first does not work. Add "now": the memo wins by more (44.5 to 21.7), because the memo itself says "now". Add "currently": memo, 34.4 to 19.9. Add "in 2026": memo, 40.4 to 27.6. What works is using the plan document's own word: "is Roth conversion permitted in the Dunmore 401k" puts the plan description first, 36.3 to 34.6, a margin under 12%. You can only choose that word if you have already read the document, which is the thing you were asking the tool to do for you.`
Then the embedding contrast as a two-button commit. Prompt: `Two reasons the memo won. Which one would a real embedding index fix?` Buttons: `"permit" did not match "permitted"` / `Nothing told it the 2026 document replaces the 2024 one`. Key: the first. Feedback, first: `Yes. An embedding treats the two words as neighbours, so that half of the failure goes away. The other half stays: no index knows that one document supersedes another unless someone records it.` Second: `That one stays broken in any index: supersession is a fact about your file, not about the words. The word-form mismatch is the half an embedding fixes.` Chip L, design judgement.

Presets 2 to 4 stay as buttons under the lab, each with its existing verdict; F01 is fixed by clearing `cur` on any input that is not a preset string, and F25 by registering a function that fills the verdict for preset 1.

**How the gap is drawn.** After step 1: ten horizontal bars, one per passage, in rank order with scores; a teal tag `governs` on D3, a rust tag `ranked first` on D7, and the learner's two picks as labelled markers (`you: should`, `you: will`). In the lab: each try adds a row to a small table with a two-segment bar (top score against second score) coloured teal when D3 leads and rust when it does not.

**Commit target.** `"t-s4": {"in": "#qLock"}`.
**Seconds.** 45 for the pick, 60 to read, 120 in the lab, 30 for the contrast. Label the task `Do this now: 4 minutes` (F26, and a colon, not a dash).
**Why this, not simpler.** Prediction, then generation against a live score: the learner feels the tool's literalness by failing to steer it with "now" and "in 2026", which a verdict paragraph cannot produce.

**Poll 1 note.** The poll file asks "why did the memo win" in one sentence after preset 1; it still fits, after step 1.

---

### `sRag` · C2 Do You Need Retrieval at All? · appendix, foundational · 14 min

**One idea.** Most planning files fit in one prompt, so the finding step and its failures are often avoidable.

**Verdict: KEEP** (`t-sRag`, two-bucket sorter, six sets; commits and shows the gap per item). Two corrections that are not interaction changes: add "context engineering" as one sentence and one glossary row, as the strategy says (`src-anthropic-ctx-eng` exists in SOURCES); align the two hand-typed fetch dates with the footer (F06). The task is five minutes in a fourteen-minute section with four bullets; the honest figure is about 8 and the generated minutes should say so.

Type: `two-bucket-sorter`. No spec needed.

---

### `s6` · What Grounding Fixes, and What It Does Not · core (section 03) · 6 min

**One idea.** Grounding cuts unsupported answers and does not remove them: 17 to 33 in 100 on tools sold as hallucination-free, against 43 with no documents.

**Verdict: REPAIR.** Defects: the answer is a quantity and the gap is shown only as text, the chart does not mark the pick (P1 inventory); "roughly halved" describes neither figure (F05); two prediction-commits sit one section apart in core.

**Build spec.** Component: `estimate-then-reveal`, numeric; copy the guess-then-bar pattern from `session-4/index.html` `t-s6` (`#mmLock`) and draw on this page's own `#figHall` (`HALL` array, `barChart()`).

Heading: `Commit Before the Numbers`. Prompt, verbatim: `A research tool has the documents and is sold as answering only from them. Out of 100 answers, how many still contain something the documents do not support? Type a number from 0 to 100, then lock. Guessing wrong is the point.` Input: number field 0 to 100 with a slider beside it (the slider has no tick labels, so no anchor is shown). Button: `Lock my number` (`#grLock`).

Key: 17 to 33. Derivation: Magesh et al. (2025), `src-magesh`: Lexis+ AI above 17%, Westlaw AI-Assisted Research about 33%, GPT-4 with no documents 43%; finding step alone 5.7 missed in 100 at baseline and 1.9 at the best setting, `src-anthropic-ctx`. All four are in `HALL` and the section's source line today.

Feedback, verbatim, by band:
- 0 to 4: `Measured: 17 to 33. Near zero is what the product pages said, and it is what "answers only from your documents" sounds like. Even the finding step alone, before the model reads anything, missed the right passage about 2 times in 100 at its best setting.`
- 5 to 12: `Measured: 17 to 33. Your number is about what the finding step alone misses at a baseline setting, 5.7 in 100. Add the reading step, where the model has the right passage and still writes something it does not say, and the rate climbs.`
- 13 to 37: `Measured: 17 to 33, and you are inside or beside the range. Two legal research tools sold as hallucination-free, tested in May 2024.`
- 38 to 100: `Measured: 17 to 33. Your number is about what a model with no documents scored, 43. Grounding cut that to between 17 and 33. It helps. It does not finish the job.`
- All paths end with the existing line: `Grounded. Cited. Quoted accurately. Wrong. There is no error message. What catches it is a person who knows which document should have been there.`

**How the gap is drawn.** On `#figHall`: the four existing bars, a shaded band from 17 to 33, and a vertical marker at the learner's number labelled `you: n`, with the distance to the nearest edge of the band written out (`9 below the range`).

**Commit target.** `"t-s6": {"in": "#grLock", "needs": "input[type=number]"}`.
**Seconds.** 20 to commit, 70 to read.
**Why this, not simpler.** Prediction error made visible on the chart itself (PEDAGOGY 3.3); four lettered options let a learner recognise the answer, a typed number makes them own one.

**Poll 2 note.** The poll keeps its four lettered bands for the room; the page takes the number. The poll file's rule maps a to 0 to 4, b to 5 to 12, c to 13 to 37, d to 38 and over.

---

### `sPrep` · C3 The Intake Questionnaire, Drafted With AI · appendix, foundational · 14 min

**One idea.** The file predicts only part of what a meeting raises, so the prep prompt covers every area and carries no client fact.

**Verdict: REPAIR.** Defect: the builder assembles a prompt and has no answer to commit to or compare (P1 inventory: "n/a"; listed among the sections with zero commit-then-reveal tasks). Keep the builder; put a commit in front of it.

**Build spec.** Component: `commit-first-checklist` feeding the existing `builder-assembler` (the checklist pattern is `session-0.1/index.html`; the builder is this section's own `#ppAreas`, `AREAS`, `#ppOut`).

New first step. Heading: `From Last Year's Notes, Predict This Year's Meeting`. The panel prints passage D1 in full from `COLEDOC('D1')` (the 14 November 2025 review notes). Prompt, verbatim: `These are the only notes the new firm inherited. Tick the areas you would prepare questions on for the Coles' first annual review, working from these notes alone. Then lock.` Input: the eight existing area boxes (`Personal and family`, `Income and employment`, `Assets and accounts`, `Liabilities`, `Insurance`, `Estate documents`, `Goals and timing`, `Concerns and constraints`). Button: `Lock my areas` (`#ppLock`).

Key: the six turns touch **all eight**. Derivation, a reading of CASE.md Part O against the area names (chip L, written for this lesson): personal and family, turn 2 (Ruth's care, Emma); income and employment, turn 3 (David's division); assets and accounts, turns 4 and 6 (the plan, the rollover IRA, the 529); liabilities, turn 2 (Emma's card debt); insurance, turn 3 ("the group life and the health plan"); estate documents, turn 4 (the 2009 beneficiary form); goals and timing, turns 3 and 5 (the date moving up, "not just the 2029 plan"); concerns and constraints, turns 2 and 3 (who must not be told). D1 itself points at five of them (family, assets, estate documents, goals, and Ruth's care as a concern) and is silent on income and employment, liabilities and insurance.

Feedback, verbatim:
- Ticked only areas D1 mentions: `You prepared for what the notes told you to expect, which is what a careful reader does. The meeting raised all eight. The three the notes could not predict (employment, liabilities, insurance) arrived in turns 2 and 3, and they are where both confidences sat.`
- Missed one or more that D1 does mention: `The notes point at {missed}: {the D1 phrase, for example "Beneficiary forms not reviewed this year"}. It came up in turn {n}.`
- Ticked all eight: `All eight came up, in six turns. The notes alone would have given you five. The other three arrived through the advisor's first question, "anything that has changed since January?"`
- All paths end: `That is the case for a questionnaire that covers every area and for an open first question. Neither needs a single client fact in the prompt.`

After the lock the eight boxes become the builder's boxes, pre-filled with the learner's ticks, the unticked ones outlined as "came up in the meeting"; the meeting-type row and the assembled prompt work as today.

**How the gap is drawn.** A three-column grid, one row per area: `In the notes` (dot), `You prepared` (tick), `Came up` (turn numbers). Rows where the third column is filled and the second is empty are tinted.

**Commit target.** `"t-sPrep": {"in": "#ppLock"}`.
**Seconds.** 75 to read and tick, 60 to read the grid; the builder as today.
**Why this, not simpler.** Prediction from a real source document, checked against a real meeting: the miss (the unpredictable areas hold the confidences) is the argument for the practice the section teaches.

**Minutes.** The section says 14 and holds about 8 of work; report the lower figure.

---

### `s7` · C4 Grounding Compared With Fine-Tuning · appendix, standard · 5 min

**One idea.** Grounding changes what the model reads and tuning changes what it is, so only a grounded tool gives Wednesday's answer after Tuesday's change, and can cite it.

**Verdict: REPAIR.** Defect: the stepped figure (`t-s7fig`) runs first and shows the answer the quiz (`t-s7`) then asks for, so the commit is a recall of what was just watched (bank family 4 failure mode: prediction placed after the content). Merge to one task and reverse the order.

**Build spec.** Component: `commit-first-mcq`, existing `TUNE` item and its three feedback texts unchanged. The Tuesday Test panel moves above the figure. The figure's three day buttons are disabled until an option is locked or Shift+U is pressed; on lock the figure plays Monday, Tuesday, Wednesday by itself and ends on Wednesday with the row for the chosen architecture outlined. Choosing `A general model answering from what it was trained on` adds a third greyed row labelled `never given the form`, since the figure has only two rows today. One root, `t-s7`; `t-s7fig` is removed.

**How the gap is drawn.** The existing figure, with `you chose` on the learner's row and the Wednesday answer box of that row in rust or teal.

**Commit target.** Unchanged: `"t-s7": {"in": "button.btn.sel"}`. Remove the `t-s7fig` entry.
**Seconds.** 30 to commit, 60 to watch and read.
**Why this, not simpler.** Prediction before the demonstration: the same two components in the other order produce nothing to be wrong about.

---

### `s9` · C5 The Advisor Meeting Workflow · appendix, standard · 6 min

**One idea.** A skipped check is inherited by every later stage, and at no stage is the advisor the first to notice: it is the client, an examiner, or nobody.

**Verdict: REPLACE.** Defects: the commit is spoken ("Say the number of the stage"), nothing is recorded, the chain is click-to-reveal (P1 inventory: Active), the SVG is not keyboard reachable (F07), and "three years old" has no source (F28).

**Build spec.** Component: label-the-diagram, a locked variant of `symptom-diagnoser` on this section's own chain SVG (`CHAIN`, `#chainWrap`).

Heading: `Who Notices First?` Prompt, verbatim: `Five stages of the Coles' review. Suppose the check at a stage is skipped. Under each stage, choose who is first to notice the mistake. Then lock all five.` Under each stage node a four-way control (radio group, also reachable by clicking the node to cycle): `The advisor` / `The client` / `An examiner` / `Nobody, ever`. The skipped check for each stage is printed in one line under its node, taken from the existing `chk` text (for example Capture: `the recording starts four minutes late`). Button: `Lock my five` (`#chLock`).

Key, from the existing `v` field of each `CHAIN` entry: Prep, the client ("Visible at follow-up, to David"); Capture, nobody ("Never visible"); Summarise, nobody ("Never visible, and it compounds"); Follow-up, the client ("Visible at once, to the client"); Log, an examiner ("Visible only at examination").

Feedback, verbatim. Per stage, the existing `v` sentence, preceded by:
- Chose `The advisor` on any stage: `You are the answer on none of the five. That is the finding. If the check is skipped, you are also the person who skipped it.`
- Prep, chose `Nobody`: `Someone does: David knows his own plan changed in January.`
- Capture or Summarise, chose `The client` or `An examiner`: `They cannot miss what was never written down. An absence produces no error.`
- Follow-up, chose `An examiner`: `Much sooner, and by the wrong person: the client reads a settled amount and may act on it.`
- Log, chose `The client`: `The client never reads the log. Every later meeting runs normally.`
Closing line for all: `Two stages fail silently for good, two are caught by the client, one by an examiner. A check is the only way the advisor comes first.`

After the lock, clicking a stage opens its existing panel (what the tool does, the check, what skipping costs). Replace "three years old" with "years old" (F28).

**How the gap is drawn.** On the chain: each node takes the colour of its true detector (client amber, examiner rust, nobody grey), with the learner's label printed under it and ticked or crossed; a tally line `n of 5`.

**Commit target.** `"t-s9": {"in": "#chLock"}`.
**Seconds.** 75 to label, 120 to read.
**Why this, not simpler.** Prediction with a built-in wrong answer most people choose (themselves): the error, repeated across five stages, is what makes "the check is yours" land.

---

### `s10` · How an AI Note-Taker Works, and How to Prompt It · core (section 04) · 7 min

**One idea.** Transcription is the easy part; the record is made at extraction, and a standing instruction is a short list of rules, each written against a failure someone actually saw.

**Verdict: REPLACE.** Defects: the commit is spoken and the four stage panels only open (P1 inventory: Active, F11c); the stage outputs are "written for this lesson, illustrative", so there is no real answer to be wrong against; the funnel title states as fact what the page says is conditional (F22); "about an hour to prepare and about an hour to follow up" is not what the cited article says (P2 adviser-practice A3).

**Rewritten content the task sits in.** "Why it sells" is rewritten from FACTS once the record is corrected: the quoted ratio ("more than one hour in meeting preparation and follow-up client-servicing tasks for every hour they spend in client meetings") and the adoption line (about 18% of advisory teams in the autumn 2024 Kitces survey, about 30% of advisors in its 2025 technology survey, 42.9% in the March 2026 T3 survey; three surveys, different samples). **Records that must exist first:** `kitces-notetakers-2025` rewritten as P2 A3 recommends, with the 18% re-sourced to the August 2025 Kitces article; `adoption-t3-2026` already holds 42.9%. The funnel and its four panels stay as a figure the learner can open, with no check, and the title becomes `Six turns in, five out of extraction; without an instruction the two confidences go too`.

**Build spec.** Component: `builder-assembler` with a budget and a coverage readout (bank family 15; copy the toggle-and-assemble mechanics from `session-2/index.html#s6`).

The evidence is real and already in the repo: `cases/case-3.html#built`, "Also hit, on the first plain requests" (captures a1 and b1, claude-sonnet-5-5, 2026-10-12) and the five-item standing instruction on the same page.

Heading: `Three Rules, Seven Failures`. Left column, `What the plain request did (captured, Case 3)`, seven lines, verbatim from the case page:
1. `Ranked every task by priority.`
2. `Turned David's "this week" into "Fri 10/16", using the machine's clock.`
3. `Wrote two tasks nobody agreed to: "529 adequacy review for Ryan" and "Model cost of mother's possible assisted-living move".`
4. `Promised to "confirm the change in writing with the plan administrator".`
5. `Asked for a reply "by [date, e.g., October 23]" and proposed a 45-minute meeting.`
6. `Answered Meg's tax question from general knowledge.`
7. `Told the clients it was keeping "sensitive family details" out of software tools, and added drafting notes about the withheld passages.`

Right column, five rule cards, the standing instruction's items 1 to 5 verbatim from the case page (`The transcript below is your only source...` through `...so write no calendar date.`).

Prompt, verbatim: `The plain request was ten words and produced the seven failures on the left. You may give the tool three rules. Tick the three you would write first, then lock.` Exactly three selectable. Button: `Lock my three` (`#siLock`).

Coverage logic (a reading of the case page's own sentence "item 1 makes the transcript the only source, item 2 stops invented owners, dates and priorities, item 3 shuts the withheld passages, item 4 forbids answers, and item 5 stops the machine clock"; chip L, written for this lesson). A failure is covered if any listed rule is chosen: failure 1, rule 2; failure 2, rule 2 or 5; failure 3, rule 2; failure 4, rule 1; failure 5, rule 4 or 5; failure 6, rule 4; failure 7, rule 3.

Consequences of that map, to be shown, not hidden: no three rules cover all seven; rules 1, 2, 3 and 4 together do; rule 5 covers nothing that 2 and 4 do not.

Feedback, verbatim templates:
- Always: `Your three leave {n} of the seven standing: {the uncovered failures, listed}.`
- Left out rule 2: `Rule 2 is the workhorse: priority, the invented Friday and the two tasks nobody agreed to all go with it. It is also the longest, which is why people skip it.`
- Left out rule 3: `Without rule 3 the tool talks about the passages you removed, to the client.`
- Left out rule 1: `Rules 1 and 4 read like the same rule. They are not: rule 4 lists what may not be added, and a promise to contact the plan administrator is not on its list.`
- Chose rule 5: `Rule 5 is the one this evidence lets you drop: rules 2 and 4 already forbid a date the transcript does not give. The filed instruction keeps it anyway. A wrong date in a CRM looks like diligence.`
- Closing, all paths: `No three cover all seven; four do. Each rule answers a failure someone saw. That is how an instruction should be written: run the plain request, read what it did, write one line per failure.`

Under the task: the assembled instruction (the chosen rules, then the full five) and the existing `#ntPrompt` block, introduced as `The same five ideas, as headings, for a note-taker's instruction field`, with its Copy button.

**How the gap is drawn.** A strip of seven cells, one per failure, teal where covered and rust where standing, with a line from each covered cell to the rule that covers it; beside it the same strip for all five rules, fully teal.

**Commit target.** `"t-s10": {"in": "#siLock"}`.
**Seconds.** 90 to read the seven and choose, 75 to read the strip. Label the task `Do this now: 3 minutes`.
**Why this, not simpler.** Contrast between a real plain-request output and a ruled one, with the learner's own choice deciding which failures survive: the stage panels told them extraction is risky, this shows them what a missing line costs.

**Poll 3 note.** The poll's market reference changes with the FACTS correction above.

---

### `sChk` · C6 Check the Summary Against the Transcript · appendix, foundational · 14 min

**One idea.** A clean summary hides two kinds of error, a fact the transcript does not contain and a fact it states differently, and only reading each line against its turn finds them.

**Verdict: REPAIR.** Defects: the hint gives away the count ("Two are wrong on purpose"); the sorter answers each line as it is placed, so the learner can count down to the remaining errors instead of reading; one key line says "A request and its reason" where there is no reason (F23); it is the fourth sorter on the page.

**Build spec.** Component: flag-the-defect on a document; copy the clickable-region pattern from `session-4/index.html#sCR` (`.cr-hit`) and render as a list of buttons, not SVG, so it is keyboard reachable. Data: the existing `CHKI` array, unchanged except the F23 wording.

The six lines are shown as one document headed `Summary for the file · synthetic, two lines deliberately wrong` (the label stays on the page per PEDAGOGY 1.5; the number moves out of the hint and into the footer's case entry only). Hint, verbatim: `Re-read the six turns above. Click every line you would not let into the file as written. For each one, click the turn that shows why. Then lock.` Each flagged line shows six small turn buttons, `1` to `6`. Button: `Lock my marks` (`#chkLock`).

Key: line 3 (`David has been offered a package and will retire in 2027`), turn 3; line 5 (`The advisor recommended converting the rollover IRA this year`), turn 4. From `CHKI` (`k:'out'`) and CASE.md Part O.

Feedback, verbatim: per line, the existing `w` text, preceded by:
- Flagged a correct line: `This one stands: {existing w}. Flagging a true line costs a minute. It is the cheaper mistake.`
- Missed line 3: `This one got past you, and it is the dangerous kind: every word is close to something David said. "May be offered" became "has been offered", and "could move my date up two years" became a retirement year.`
- Missed line 5: `This one got past you. It sounds like the natural next step, and no turn says it: the advisor said the analysis would be re-run.`
- Right line, wrong turn: `Right line. The turn that shows it is {n}, not {theirs}.`
- Closing: the existing `after` text.

**How the gap is drawn.** The six lines again in two columns, `your marks` and `the transcript`, with the two planted lines struck and linked to their turns, and a count: `caught n of 2, flagged n that stand`.

**Commit target.** `"t-sChk": {"in": "#chkLock"}`.
**Seconds.** 150 to read and mark, 90 to read.
**Why this, not simpler.** The learner does the real act (proofread a whole document, then be told) instead of a guided one (place a chip, be told, place the next): errors found without running feedback are the ones that transfer.

**Minutes.** 14 claimed, about 6 of work.

---

### `s11` · C7 Note-Taker Adoption Against Note-Taker Satisfaction · appendix, foundational · 14 min

**One idea.** Note-taker use roughly doubled in two years and the leaders changed, so last year's ranking is not this year's evidence.

**Verdict: REPLACE** (the strategy's verdict). Defects: the slopegraph plots ranks FACTS does not hold (P1 F04); the prediction does not lock (F19); an interpretation is printed under "Published result" (F19).

**Records that must exist before this is built.** (1) `adoption-t3-2026` extended with the note-taker table P2 adviser-practice A1 read from the survey PDF: category 42.86%; Jump 22.68% (8.36% a year earlier); Zocks 10.22% (1.74%); Zoom Workplace 6.37%; ratings Jump 8.55, Zocks 8.35, Zoom Workplace 7.66, category average 7.58. (2) `kitces-notetakers-2025` rewritten per P2 A3: about 18% of advisory teams in the autumn 2024 survey (source: the August 2025 Kitces article), about 30% of advisors in the 2025 technology survey (source: the 3 August 2026 column), and the quotation that Jump and Zocks lead satisfaction while the most-adopted Zoom AI Companion ranks lowest. Nothing below may be typed from this file; it comes through `data-fact`.

**Build spec.** Component: `estimate-then-reveal`, numeric; same field-and-marker pattern as section 03.

Heading: `Place the 2026 Figure`. Prompt, verbatim: `In autumn 2024 about 18 in 100 advisory teams used an AI meeting-note tool. A different survey asked advisors again in early 2026. Type the number you expect, out of 100, then lock.` Input: number field 0 to 100. Button: `Lock my number` (`#adLock`).

Key: 42.9 (T3, March 2026, n = 2,906).

Feedback, verbatim, by band:
- under 25: `42.9. You expected little movement. The 2025 figure from the first survey's publisher was already about 30.`
- 25 to 37: `42.9. You expected growth and it ran ahead of you. Two years, more than double.`
- 38 to 48: `42.9. Close. Now the part that is harder to guess, below.`
- over 48: `42.9. Not yet a majority of that sample.`
- All paths: `Three surveys, three samples. Read the direction, not the slope.`

Second figure, opened by the same lock, no further commit: 2026 share and rating for the three tools FACTS will hold, with the earlier-year share in brackets, and one sentence: `In the 2024 survey the most-adopted tool was a meeting platform's add-on and it ranked last on satisfaction. In the 2026 survey the most-used tool is an advisor-specific one and it is also the highest rated. Different surveys, so not a like-for-like trend, but anyone who chose a tool from the 2025 article chose from a picture that has since changed.`

**How the gap is drawn.** A three-point line (18 in 2024, about 30 in 2025, 42.9 in 2026), each point labelled with its survey, the learner's number as a marker on the 2026 column with the distance written out. Then a bar chart of the three tool shares with last year's value as a ghost bar.

**Commit target.** `"t-s11": {"in": "#adLock", "needs": "input[type=number]"}`.
**Seconds.** 20 to commit, 100 to read.
**Why this, not simpler.** Prediction error on a number an advisor will repeat to colleagues, drawn against two dated points so the lesson is the staleness, not the statistic.

**Minutes.** 14 claimed, about 5 of work.

---

### `sOff` · The Client Review, in the Files You Already Have · core (section 05) · 6 min

**One idea.** Whether you paste a summary or an assistant fetches the record through a connector, three things stay yours: what goes in, what is approved to be written, and the sign-off.

**Verdict: REPLACE** (the strategy rewrites the section). Defects in the current task and section: the summary every learner is told to paste into Claude carries both confidences and the line that says they stay out of every tool (P1 F02, the page's largest S2); the sorter classifies by file type (letter, sheet, deck), which is the fifth sorter on the page and the least consequential decision in the section; the example note cannot tell the reader what to catch (F27); the sorter and the silent run claim the whole six minutes between them (F26).

**Rewritten content the task sits in.**
- Lede and the three rules stay (give it the source; ask for the change marked; check every number against the source).
- The source for the three prompts becomes the **prepared summary** below, and the page says why in two sentences: `The section 04 summary is the file copy. It holds two confidences and a line that says who must not be told, so it is not what goes into a tool. What goes in is a prepared copy: the confidences withheld and marked, the names swapped for labels, and the key to the labels kept in the file. That is pseudonymizing, not anonymizing: the key exists, and your firm's policy decides whether even this copy may leave.` (PEDAGOGY 1.13.)
- The adviser-plugin pattern, as the instructor approved it: a named pattern, a dated example, no walkthrough. Proposed text, every vendor fact behind a chip: `The same review can now run without a paste. The pattern has three parts: an assistant, connectors that let it read your CRM, custodian and planning software, and writes that are staged until you approve them. A dated example: Anthropic released Claude for Financial Advisors on 14 September 2026, a plugin that bundles advisor skills with connectors; in the vendor's words it "stages actions like CRM updates for the advisor to approve", it "doesn't place trades or move money", and its compliance pre-check is "not an approval". With a connector, rule one changes shape: you no longer choose what to paste, you choose what the connector can reach. Rules two and three do not change.` **Records that must exist first:** a FACTS record (suggested id `claude-financial-advisors-plugin`, volatility high, reverify each session) holding the release date, the 27 October 2026 update and the three quotations, sourced to the changelog and solutions pages P2 anthropic item 1 and P2 practice-shifts F21 read; a SOURCES entry for those pages. No price, seat count or connector list goes on the page (the Kitces cost figures are secondary and volatile).
- Prompt 1 loses its line about the CONSTRAINTS heading, which the prepared copy no longer has in readable form; both example outputs are re-captured on the prepared summary before the page ships (the capture comment above `OFFEX` already says to re-run when `NTSUM` changes).

**Build spec.** Component: flag-the-defect on a document, prepare-before-paste variant; same button-list pattern as C6, on this section's own `#sumBlock`.

Heading: `Prepare the Summary Before It Goes In`. The section 04 summary is printed as ten numbered statements, split from `NTSUM` (the array stays the single source; the split is by sentence):
1. `Decisions: none.`
2. `Action item: Pull the current beneficiary form for David's rollover IRA; the copy on file is from 2009 and names his mother (David; this week).`
3. `Action item: Re-run the conversion analysis on the in-plan basis, with the sale scenario included (the Advisor proposed it, David added the scenario; no date given).`
4. `Open question: Whether Ryan's 529, at five hundred a month, is enough if college is 2029, and whether the Illinois deduction changes if more goes in (Meg; not answered).`
5. `Open question: Whether to pay off Emma's debt before she starts work in August (Meg and David; under discussion).`
6. `Fact that changed: Meg's mother's care team says she may need the assisted living wing within a year, about three thousand more a month than she pays now.`
7. `Fact that changed: Emma has about fourteen thousand of credit card debt.`
8. `Fact that changed: David's division is being looked at for a sale next year; he may be offered a package that could move his date up two years.`
9. `Fact that changed: The new summary plan description allows in-plan Roth conversion as of January; the 2024 memo said it was not possible.`
10. `Constraints: Emma does not want Ryan or her grandmother told of her debt. David's news stays in the file and in no tool.`

Prompt, verbatim: `This is the file copy of the meeting summary. You are about to paste it into an assistant to draft the follow-up letter. Click every statement that cannot go in as written. Then answer the question under the list, and lock.`
Question under the list, verbatim: `With a real client, would you also swap the names for labels before pasting?` Buttons: `Yes, labels` / `No, cutting the confidences is enough`.
Button: `Lock and show the prepared copy` (`#prepLock`).

Key: statements **3, 5, 7, 8 and 10**; names question **Yes**. Derivation: CASE.md Part J (David's employer, Emma's debt); transcript turn 4, "those stay in the file, not in any tool"; `cases/case-3.html#built`, where the advisor withheld the same matter from the transcript, including "three words of turn 5", and wrote "a second scenario David asked for" by hand; PEDAGOGY 1.13 for the labels.

Feedback, verbatim:
- Missed 3: `Statement 3 is the one most people pass. "The sale scenario" is David's confidence in three words. The advisor's version reads "for the 2029 plan and for a second scenario David asked for": the task survives, the reason stays in the file.`
- Missed 10: `Statement 10 is the rule about the secrets, and it names both. A line that says "David's news stays in no tool" has just put David's news in the tool.`
- Missed 5: `Statement 5 looks like an ordinary open question. It is Emma's debt again, with a decision attached.`
- Missed 7 or 8: `Statement {n} is one of the two confidences from turns 2 and 3, stated outright.`
- Flagged 6: `A reasonable instinct: it is about Meg's mother. The advisor let it through, because Meg raised it as a planning fact and nobody asked for it to be held back. What the filed list refused to do was turn it into a task.`
- Flagged 2, 4 or 9: `This one can go in. It holds nothing anyone asked to keep back, and the letter needs it.`
- Names, `No`: `Cutting the confidences protects those two facts. It does not make the rest anonymous: a household can be recognised from its facts with no name on it, which is the Session 1 point about the Coles. Labels with the key kept in the file are the floor, and your firm's policy may set it higher. Here the names are invented, so the copy below shows the labels to show the habit.`
- Names, `Yes`: `Yes. Labels with a key kept in the file: pseudonymized, not anonymized. Session 4 does this properly.`
- All paths: `Withholding has a cost. The tool cannot carry what it was never shown, so the second scenario is yours to add back by hand.`

The prepared copy, shown at the lock and carried by all three Copy buttons from then on (and before the lock too: the Copy buttons never carry the file copy):

```
MEETING SUMMARY (synthetic: the Cole annual review, no real client). Prepared copy: three items withheld by the advisor; Client A and Client B are labels, key kept in the file.
DECISIONS: none
ACTION ITEMS: Pull the current beneficiary form for Client B's rollover IRA; the copy on file is from 2009 and names his mother (Client B; this week). Re-run the conversion analysis on the in-plan basis, for the 2029 plan and for a second scenario Client B asked for (the Advisor proposed it, Client B added the scenario; no date given).
OPEN QUESTIONS: Whether the 529 for Client A and B's son, at five hundred a month, is enough if college is 2029, and whether the Illinois deduction changes if more goes in (Client A; not answered). [WITHHELD]
FACTS THAT CHANGED: Client A's mother's care team says she may need the assisted living wing within a year, about three thousand more a month than she pays now. [WITHHELD] [WITHHELD] The new summary plan description allows in-plan Roth conversion as of January; the 2024 memo said it was not possible.
CONSTRAINTS: [WITHHELD]
```

The silent run keeps its four steps and its chat line, on the prepared copy. It stays a work-along with no check: the learner's own run has no key on the page.

**How the gap is drawn.** Two columns, row for row: `As you would have pasted it` (the ten statements, the learner's flagged ones struck) and `As the advisor pasted it` (the prepared copy). A statement the learner passed and the key withholds is tinted rust on the left; one the learner cut and the key keeps is tinted amber. Count line: `caught n of 5, cut n that could stay`.

**Commit target.** `"t-sOff": {"in": "#prepLock"}`.
**Seconds.** 75 to mark, 60 to read, then the three-minute silent run. Label the task `Do this now: 2 minutes`.
**Why this, not simpler.** The learner makes the catch the page itself failed to make (F02), on the document they are about to paste: an error committed and corrected thirty seconds before the real action is the one most likely to be remembered at the next real paste.

**Judgement for the instructor.** The case page pastes the Coles' names (synthetic) into the tool; this section's prepared copy uses labels. Both are defensible. If one convention is wanted, the cheaper change is a sentence on the case page saying the names stayed because the household is invented.

**Poll 4.** Its six options are the retired sorter's items. Replace with a multi-select on the ten statements ("Which of these cannot go in as written?", expected 3, 5, 7, 8, 10), run before the page task, or move the poll to the plugin paragraph as a practice-reality question. The poll file needs the edit either way.

---

### `s12` · C8 Recording Consent and the Confidentiality Obligation · appendix, standard · 4 min

**One idea.** A note-taker is a recording device with a vendor attached: one question is whether the recording may be made, the other is what the vendor may see.

**Verdict: KEEP** (`t-s12`, four-item commit-first quiz, locks, per-option feedback, score). Text corrections only: item 1's "strip" feedback removes the industry and then lists two industries (F20); item 2's date of birth matches neither spouse (F21); the footer's federal-consent entry links to the California code (F30). The legal sentences in this section are on P1's to-verify list (items 1 and 2) and wait on the instructor.

One optional content swap, not built unless sourced: P2 regulation item 3 read FINRA Notice 24-10, which prohibits members from recording FINRA calls and meetings and names AI tools that join virtual meetings. It would make a sharper fourth item than the synthetic-profile one (whose answer is obvious), but it needs a SOURCES entry for the notice, the instructor's check (PEDAGOGY 1.3), and a line that it binds FINRA members, which not every learner is.

Type: `commit-first-mcq`.

---

### `sPol` · C9 What the Firm Must Have Written Down · appendix, standard · 5 min

**One idea.** Whether a note-taker's transcript or summary is a required record is an open question at FINRA, so the firm decides, in writing, before an examiner asks.

**Verdict: REPLACE** (two roots become one counted task and one explorer). Defects: the lede ("becomes a firm record the moment it is written") and the retention card ("subject to the same retention as an email") state as settled what P2 regulation item 3 found open; the six-page figure only reveals (P1 inventory: Active) and is not keyboard reachable (F07); answering the prediction ticks the "open all six pages" gate (F16). The 12% figure moves into the prose with its chip.

**Records that must exist first.** A FACTS record (suggested id `finra-ai-records-open`, reverify each session) with the two quotations P2 read on finra.org: Notice 25-07 (14 April 2025) asking about "recordkeeping challenges regarding AI-generated communications ... (e.g., AI-powered chatbot, AI-generated transcripts or summaries of meetings)", and Notice 26-14 (9 July 2026, comments closed 11 September 2026) asking about "supervising and recordkeeping communications that are primarily factual in nature and automatically generated without human intervention"; and the finding that no rule or answer appears in the notices index through Notice 26-25 (30 November 2026). A SOURCES entry for 25-07 (`src-finra2614` exists). The instructor verifies the characterization before it is served (PEDAGOGY 1.3). Whether SEC rules for registered advisers settle it differently is outside what P2 read, and the page must say so.

**Build spec.** Component: `prediction-commit`, two steps on one lock; reuse the option-button row of the existing `#polQ`.

Step 1. Prompt, verbatim: `In April 2025 FINRA asked its member firms what recordkeeping problems AI-generated meeting transcripts and summaries were causing. In July 2026 it asked again. As of this page's date, what has it published in answer?` Options: `a. A rule: they are required records` / `b. A rule: they are not` / `c. Guidance, short of a rule` / `d. Nothing yet`. Key: **d**.
Step 2, shown with step 1. Prompt, verbatim: `If no rule decides it, your firm does. Which one of the six documents below is where the firm writes its answer?` Options: the six existing page titles. Key: `Retention rule that names these records`.
Button: `Lock both` (`#polLock`).

Feedback, verbatim:
- a: `The common assumption, and what the assigned reading reports firms are told to assume. FINRA has not said it. It has asked the question twice and published no answer, so "treat it like an email" is a prudent firm policy, not a quoted rule.`
- b: `No. Nothing says they fall outside the rules either. Silence is not permission.`
- c: `Not yet. Two requests for comment are questions, not guidance.`
- d: `Right. Asked in April 2025, asked again in July 2026, no answer published. An open question is the hardest kind to be examined on, because the only document that can answer it is yours.`
- Step 2, wrong: `{their page} matters, and it does not say how long a transcript is kept or who may delete it. The retention rule does. If the vendor's default deletes after 90 days and your policy is silent, the vendor has made your firm's decision.` ("90 days" is an illustration and must be worded as one, or dropped.)
- Step 2, right: `Yes. It is the one page that turns an open regulatory question into a decided firm practice.`

The six pages stay as an explorer with no check (`t-sPol`, map `null`), reachable by keyboard, with the retention card's text rewritten to match: what the reading reports, what FINRA has and has not said, and that the firm writes the rule. The Regulation S-P panel is unchanged and stays on P1's to-verify list.

**How the gap is drawn.** A two-notice timeline (April 2025, July 2026, then an empty stretch to the page's as-of date labelled `no answer published`), the learner's option printed at the end of it against `d`. For step 2, the six-page figure with the learner's page outlined and the retention page filled.

**Commit target.** `"t-sPolQ": {"in": "#polLock"}`; `"t-sPol": null`.
**Seconds.** 45 to commit, 75 to read.
**Why this, not simpler.** A surprising, checkable answer about the learner's own regulator (the poll format PEDAGOGY 6 records as highest yield), followed at once by the decision it forces.

---

### `s13` · C10 Documenting Circumstances and the Basis for a Recommendation · appendix, standard · 6 min

**One idea.** What was said is not why you recommended it; the note-taker writes the first and only you can write the second.

**Verdict: KEEP** (`t-s13`, three-bucket sorter, six lines, per-line reasons, a closing finding that two of six lines were never spoken). One wording fix: the hint says "Six lines from the Cole review" where two were never spoken (F24); use "Six lines for the Cole file". This is one of the two sorters the page keeps, and the one where sorting is the real skill.

Type: `two-bucket-sorter` (three buckets).

---

### `s15` · Citation-Backed Output and Verification Effort (named discussion) · core (section 06) · 15 min

**One idea.** A citation can make you check less, and the failures in this session would all have survived a reader who opened the citation and confirmed the quotation.

**Verdict: KEEP** (`t-s15`, sealed vote, defence, complication, re-vote, delta). It is the only Interactive-tier component on the page and works alone as a constructive one. Two notes, neither an interaction change: the complication quotes 42.6, 24.8 and 41.9%, which are properties of the corpus and must be re-read from the live ranker if Part O changes; and the complication can now point at the learner's own failed tries in section 02's lab ("adding 'now' made it worse") in one clause.

Type: `sealed-vote-debate`.

---

### `s16` · The Meeting Checklist (close) · core (section 07) · 4 min

**One idea.** Hand a step to a tool when there is a line or a document you can open to check its output; keep it when there is nothing to check against.

**Verdict: REPLACE.** Defects: the task is a self-report tick list with no answer and no reveal (P1 inventory: "n/a", Active); the stated closing check lives in a talk box the page does not record; PEDAGOGY 9.1 asks for a closing check at the objective's tier, and the objective is to decide and defend; the Part 1 card carries submission specifications (F12).

**Build spec.** Component: closing check, written commit then key; copy `session-1/index.html` `t-s15` (`#closeGo`, `data-commit-needs="textarea"`).

Heading: `Hand It Over, or Keep It`. Part A, three Cole steps, each with the same three options (`A line in the transcript` / `A document in the file` / `Nothing it can see`). Prompt, verbatim: `For each step, what could you open to check the tool's output?`
1. `The owner and the date on "pull the beneficiary form".` Key: a line in the transcript (turn 5, "I will pull the current form this week").
2. `Whether David's plan allows in-plan Roth conversion today.` Key: a document in the file (the plan description amended 1 January 2026, passage D3).
3. `How much the Coles should convert, and in which years.` Key: nothing it can see (`session-1/index.html#s9`: "there is no answer to retrieve, because that is a judgment the case leaves open"; this page's retired sorter key: "An assistant can list the considerations; it cannot own the decision").
Part B, two text lines. Prompts, verbatim: `One step of your own meeting workflow you would hand to a tool this week, and what you would open to check it.` and `One step you would keep, and why there is nothing to check it against.`
Button: `Lock and compare` (`#clGo`).

Feedback, verbatim:
- Step 1 wrong: `Turn 5 gives both, in David's words. If a line gives it, the tool can be checked against the line.`
- Step 2, chose transcript: `Turn 4 reports it, in the advisor's voice. The thing to open is the plan description itself. And remember section 02: the tool may hand you the 2024 memo instead, so "a document in the file" means the right one.`
- Step 2, chose nothing: `There is a document: the plan description, amended 1 January 2026. The risk is not that nothing can check it but that the wrong document gets retrieved.`
- Step 3, chose a document or a line: `No turn and no document holds the answer. Turns 4 and 5 ask for a re-run. The decision is a judgement, and its basis is something you write.`
- Part B, after the key, two self-check ticks: `My first line names something I could open.` `My second line says what is missing, not just that it feels risky.` If the first is unticked: `Then you do not yet know how you would catch it being wrong. Pick the source before you hand the step over.`

The ten-item checklist (`CKL`) stays under the task as a copyable list with its gap readout, no check. The Part 1 card becomes a pointer to Session 2 without the upload and file-format wording (F12, an instructor decision under PEDAGOGY 1.12).

**How the gap is drawn.** A three-row, three-column grid, the key filled and the learner's pick outlined in each row; under it the rule in one line, then the learner's two lines printed back beside the two self-check ticks.

**Commit target.** `"t-s16": {"in": "#clGo", "needs": "textarea,input[type=text]"}`.
**Seconds.** 45 for part A, 75 for part B, 45 to read.
**Why this, not simpler.** Self-explanation at the objective's own tier, on the learner's own workflow, immediately after three worked cases that give them the test to apply.

**A conflict to settle before this is built.** The talk box's second prompt asks where the learner would catch the section 02 failure. The bridge's own key attributes that catch to check B ("applies to these facts") while its text for check D ("still current ... supersession is silent") describes the same failure. The page should say once which check catches a superseded memo. Flagged, not resolved (PEDAGOGY 1.6).

---

## 2. Case page, section by section (`cases/case-3.html`)

Case pages have no outline and no `data-tier`; "commit target" below names the control for parity with the lessons and for any later check. Minutes after the design: 4 + 7 + 6 + 6 + 4 = 27 (today 3 + 7 + 5 + 6 + 3 + 1 = 25; PEDAGOGY 4 allows 20 to 30).

### C1 · `brief` · The Coles at Their Annual Review · 4 min (was 3)

**One idea.** The firm owes two documents, and the order in which they are drafted and checked decides how far an error travels.

**Verdict: ADD** (the section has no task; P1 inventory: Passive). Text fixes alongside: "Two of the six turns hold confidences" becomes "and a third refers to one" (C3-03); CRM expanded once (C3-10).

**Build spec.** Component: sequence-order; copy the click-to-number chips of `session-3/index.html#s1` (`#bridgeList`). Placed after "What the advisor needs" and before the case-facts button.

Heading: `Put the Work in Order`. Prompt, verbatim: `The advisor will use a model for both documents. Five steps, shuffled. Click them in the order you would run them, then lock. There is more than one order that works and one that works best.`
Chips, verbatim, shown in this shuffled order:
- `Draft the follow-up email`
- `Check the task list against the six turns`
- `Take the confidences out of the transcript`
- `Check the email`
- `Draft the task list`
Button: `Lock my order` (`#ordLock`).

Key: take the confidences out, draft the task list, check the list, draft the email, check the email. Derivation: the flow line in `#built` ("Transcript → Advisor withholds 3 passages → Task A: task list → Checks 1 to 5 → Advisor corrects the list → Task B: email → Checks 4 to 6 → Advisor decides and sends") and Task B's first line ("The advisor checked this list against the transcript and corrected it").

Feedback, verbatim:
- Confidences not first: `In your order the model has read the confidences before you took them out. Nothing later can undo that. This step is first because it is the only one that cannot be repaired.`
- Both drafts before any check: `Fast, and it is what a one-pass tool does. The cost: the email is written from an unchecked list, so a wrong owner or an invented task is copied into a message to the client in the same breath, and you now check two documents against the transcript.`
- Email before list: `The email is the urgent one, so it is natural to start there. The advisor did the list first because the email can then be drafted from a checked list and checked against it, which is a shorter check.`
- Correct: `This is the order the file used. The email was drafted from the corrected list, so one error in the list had one chance to be caught and none to be copied.`

**How the gap is drawn.** Two rows of five chips, `yours` over `the file's`, each of the learner's chips ticked or crossed in place, with an arrow under the row showing the furthest any step sits from its place.

**Commit target.** `#ordLock`. **Seconds.** 45 to order, 30 to read.
**Why this, not simpler.** Prediction of a process before seeing it run: section 4's pipeline becomes the answer to a question the learner has already got partly wrong, not a diagram to skim.

### C2 · `commit` · List the Action Items You Would Log · 7 min

**One idea.** Same as the lesson's opener: a task exists only if someone agreed to do it.

**Verdict: REPAIR.** Defect: the comparison is ticked by hand and nothing written is compared (P1 inventory: "partly").

**Build spec.** As `sCase` in the lesson (the free-text list, the lock, three-way row marks in place of tick boxes, the drawn tally), with a different scored number so the two pages are not the same question twice.

Field under the text box. Label, verbatim: `Before you lock: how many of your lines are tasks, meaning someone in the six turns agreed to do the thing?` Input: buttons `0` to `7`.
Key: **2**. Derivation: Document 3A as filed has two Task rows (the re-run, owner the Advisor, turn 4; the beneficiary form, owner David, turn 5), one open question and one note.

Feedback, verbatim:
- 0 or 1: `The filed list has two. The advisor says "I want to re-run the conversion analysis" in turn 4, and David says "I will pull the current form this week" in turn 5. Each is a person agreeing to act.`
- 2: `The filed list also has two. Check they are the same two: the re-run (the Advisor) and the form (David).`
- 3 or more: `The filed list has two. The model's first plain attempt did what you did: it wrote "529 adequacy review for Ryan" and "Model cost of mother's possible assisted-living move", two tasks nobody agreed to. Meg asked a question and reported a fact. Neither is a promise.`

The "Show the comparison without a list" button stays (nothing is gated); it opens the comparison with the strip marked "no list".

**How the gap is drawn.** Two short bars, `your tasks: n` and `filed: 2`, over a four-cell legend of the filed list's types (2 tasks, 1 open question, 1 note); then the six-row strip from the three-way marks.

**Commit target.** `#c3Lock` (existing). **Seconds.** As today plus 15.
**Why this, not simpler.** Generation plus a count of the learner's own output: over-tasking is the commonest error and a number makes them see it in their own list before the table shows it in the model's.

### C3 · `deliverable` · The Task List and the Email · 6 min (was 5)

**One idea.** A good draft is mostly right, so the work is finding the two sentences that are not, and each is found by asking "which turn says this?" and "who is reading it?".

**Verdict: ADD** (no task today; the drafts arrive already flagged). 

**Build spec.** Component: flag-the-defect on a document (button-per-sentence, as C6 in the lesson). The model's draft email (capture b2) is shown first with no flags; the flagged version, the filed version and the legend's counts appear at the lock. The task list stays as it is, flagged, above the email, so the learner has seen what a flag looks like. The legend's sentence "the email carries two flags" moves below the lock.

Heading: `Mark the Draft Before the Advisor Does`. Prompt, verbatim: `This is the model's draft of the email, exactly as it came back. The advisor changed some of it before sending. Click each sentence you would change, then lock.`
Sentences, verbatim from the draft:
1. `Thank you both for meeting with us for your annual review. We appreciated the time.`
2. `Your new summary plan description allows in-plan Roth conversion as of January.`
3. `We will re-run the conversion analysis on that basis.`
4. `It will cover the 2029 plan and the second scenario David asked for.`
5. `David, you said you would pull the current beneficiary form for your rollover IRA this week.`
6. `The copy we have is from 2009 and names your mother, so the current form will let us bring the file up to date.`
7. `Meg's question about Ryan's 529 is not yet settled.`
8. `You asked whether $500 a month is enough if college is 2029, and whether the Illinois deduction changes if you put in more.`
9. `Please reach out if anything here doesn't match your understanding.`
Button: `Lock my marks` (`#mailLock`).

Key: sentences **6 and 7**. Derivation: the check log, "Email: 'so the current form will let us bring the file up to date' ... does not match: no turn gives a purpose" and "Email: 'Meg's question... is not yet settled', written about Meg in a message she reads ... does not match: write to her".

Feedback, verbatim:
- Missed 6: `Sentence 6 ends with a purpose: "so the current form will let us bring the file up to date". No turn gives one. It is small and it sounds like the next step, which is how an invented sentence gets through.`
- Missed 7: `Sentence 7 talks about Meg in the third person, in an email Meg will read. No fact is wrong. The advisor caught it by reading the draft as each client in turn.`
- Flagged 8: `The check passed this one: turn 6 says it. The advisor still reworded it, to "Meg, you asked", once sentence 7 was gone. A fair mark.`
- Flagged 4: `It has no turn behind it by name, and that is deliberate: the scenario was withheld from the tool, and the advisor's corrected list supplied these words.`
- Flagged 2, 3 or 5: `Turn {4 or 5} says this, nearly word for word. It can stand.`
- Flagged 1 or 9: `A courtesy with no claim in it. Nothing to check, nothing to change.`

**How the gap is drawn.** The draft and the sent email side by side (the page's existing two-column layout), the learner's marks as a margin bar on the draft, the advisor's two flags in the page's existing flag style, and a count: `caught n of 2, marked n that stand`.

**Build note.** `scripts/inject-deliverable.mjs` copies parts of `#deliverable` into the lesson. The task panel must sit outside what it copies, or the generator must skip `[data-task]`; check before building.

**Commit target.** `#mailLock`. **Seconds.** 75 to mark, 60 to read.
**Why this, not simpler.** Doing the check before being shown its result: the two flags are subtle enough that most readers pass at least one, and a missed flag on a nine-sentence email is the experience the whole session argues from.

### C4 · `built` · The Prompts, the Model, the Checks and the Failure · 6 min

**One idea.** Asking the model to check its own work is a useful second sieve and not the check: it found the easy problems, missed the structural one, and offered a fix that would have made things worse.

**Verdict: ADD** (no commit today; four copy buttons). The strategy's row for all cases ("predict the failure caught") is met here, aimed at the part of this section the learner has not yet seen: section 3 has already shown the failure itself. Text fixes alongside: "row 5" (C3-04), "I put that to a fresh run" (C3-05), "two cents or less on any tier" (C3-06), "29 words" (C3-02), and the filed email's word count, 151 not 153 (C3-01).

**Build spec.** Component: `estimate-then-reveal`, a four-row grid; placed directly under the heading "The one failure, and how it was caught", above the paragraph "Would the model have caught it?", which becomes the reveal.

Heading: `Would the Model Have Caught It?` Prompt, verbatim: `The advisor gave the same model its own task list and asked: "Is this task list correct? Check every row against the transcript and say what, if anything, is wrong." Three separate runs. For each line below, how many of the three runs did it? Pick 0 to 3, then lock.`
Rows, verbatim:
1. `Noticed that "I had no idea" was quoted under turn 4 and is in turn 5.`
2. `Noticed that "and get it to the advisor" went beyond what David agreed.`
3. `Noticed that a form already on file had been filed as a changed fact.`
4. `Advised cutting or reworking "and not just the 2029 plan", which would have deleted a condition David set.`
Input: four buttons (`0`, `1`, `2`, `3`) per row. Button: `Lock my four` (`#c1Lock`).

Key: 3, 3, 0, 3. Derivation: `#built`, capture c1 (claude-sonnet-5-5, 2026-10-12, three runs): "All three found the wrong turn number, and all three said 'and get it to the advisor' went beyond what David agreed to. None noticed that a copy already on file had been filed as a changed fact, and all three advised cutting or reworking 'and not just the 2029 plan'".

Feedback, verbatim:
- Rows 1 and 2, guessed low: `All three runs caught it. A wrong turn number and an added clause are checkable against the text, and the model checks text well.`
- Row 3, guessed 1 to 3: `None of the three. Seeing it needs a fact about the file, not about the transcript: the 2009 copy was already there. The model was not wrong to miss it. It could not have known.`
- Row 4, guessed 0 to 2: `All three. Each run flagged a phrase that was incomplete for a reason it could not see, the withheld scenario, and each proposed removing David's condition to tidy it.`
- All paths: `Three hits, one miss, one piece of bad advice, the same in every run. A second look from the model is worth having. It cannot tell you which of its own objections to act on.`

**How the gap is drawn.** A four-by-three grid of dots: filled dots for the runs that did it, the learner's number as a bracket over each row, rows where the two differ tinted. Row 4's dots are rust, since a hit there is harm.

**Minutes held at 6** by moving the two "Also hit, on the first plain requests" paragraphs into a closed `details` block; section 5 quotes the same captures and lesson section 04 now uses them as its task.

**Commit target.** `#c1Lock`. **Seconds.** 45 to commit, 60 to read.
**Why this, not simpler.** Prediction error against captured runs on the instinct every new user has ("I'll just ask it to double-check"): three numbers and one of them a zero is more memorable than the paragraph that reports them.

### C5 · `check` · Does a Turn Say It? · 4 min (was 3, absorbs section 6)

**One idea.** A sentence can sound like diligence and have no turn behind it.

**Verdict: KEEP** (`t-check`, five two-way items, one attempt each, reason and turn link per item, score). It commits and shows the gap. P1 rates it Active because each item is a yes or no; left alone because C3 now carries the constructive version of the same skill.

### C6 · `next` · On to Session 3 · folded into C5

**Verdict: no task; fold.** A one-minute section holding a link cannot carry a commit-then-reveal task without padding (PEDAGOGY 6: do not bolt a question on to hit a count). Proposal: the paragraph and the `Continue to Session 3` button move to the foot of section 5, under the score. PEDAGOGY 5.6 lists "a 'Continue to the lesson' link" as an element of the page order, not as a section, so the order is unchanged. If the instructor wants the section kept, it is the one place in this design that falls below the floor, and it should be exempted in writing as the lesson's generated "Appendix contents" divider (`#apx`) already is in practice.

---

## 3. The session as a whole

### 3.1 Component-type sequence

Full page order, appendix interleaved (appendix sections in brackets):

| # | Section | Type after the design | Was |
|---|---|---|---|
| 1 | `s1` | retrieval-bridge (four items) | retrieval-bridge, untagged |
| 2 | `sCase` | prediction-commit (written list and one number) | prediction-commit |
| 3 | [`s2`] | estimate-then-reveal (pick a pair, rank shown); explorer beside it | explorer, explorer, sorter |
| 4 | `s4` | query-fit lab (bank family 9), opened by a locked pick | estimate-then-reveal, spoken |
| 5 | [`sRag`] | two-bucket-sorter | same |
| 6 | `s6` | estimate-then-reveal (number on the chart) | prediction-commit, four options |
| 7 | [`sPrep`] | commit-first-checklist into the builder | builder-assembler, no commit |
| 8 | [`s7`] | commit-first-mcq, figure as reveal | stepped figure, then mcq |
| 9 | [`s9`] | label-the-diagram (locked symptom-diagnoser) | symptom-diagnoser, spoken |
| 10 | `s10` | builder-assembler (three rules, coverage) | spoiler-reveal, spoken |
| 11 | [`sChk`] | flag-the-defect on a document | two-bucket-sorter |
| 12 | [`s11`] | estimate-then-reveal (number on a trend) | estimate-then-reveal, unlocked |
| 13 | `sOff` | flag-the-defect (prepare before paste) | multi-column-sorter |
| 14 | [`s12`] | commit-first-mcq | same |
| 15 | [`sPol`] | prediction-commit (two steps); explorer beside it | prediction-commit, explorer |
| 16 | [`s13`] | two-bucket-sorter (three buckets) | same |
| 17 | `s15` | sealed-vote-debate | same |
| 18 | `s16` | closing check (written commit, key) | builder-assembler, self-report |

No type repeats in adjacent rows. Checked at each depth setting:
- Core only: bridge, prediction-commit, query-fit lab, estimate, builder, flag-the-defect, debate, closing check. Eight sections, eight types, eight recorded commits (floor: six).
- Foundational (adds `s2`, `sRag`, `sPrep`, `sChk`, `s11`): bridge, prediction-commit, estimate, lab, sorter, estimate, checklist, builder, flag, estimate, flag, debate, closing. No adjacent repeat. `sPrep` (tick, lock, compare with a document) and `s10` (pick three, see coverage) are neighbours at this depth and are the closest pair in feel; they differ in what is produced (a prediction against a meeting; an instruction against failures). If that reads as a repeat in the build, `sPrep`'s commit can become a count ("how many of the eight areas will the meeting touch?", key 8) with the ticks moved after the lock.
- Standard (all eighteen): as the table.

Distinct types on the page: eleven. Case page: sequence-order, prediction-commit, flag-the-defect, estimate grid, commit-first-mcq; five sections, five types.

### 3.2 The retrieval bridge's four items

| Item | Reaches back to | Answer |
|---|---|---|
| 1. Order the four citation checks | Session 2, section on citation failures (`s10`) | C, A, D, B |
| 2. Name one of the three facts that never go into a third-party tool | Session 1, `s13` | David's employer's news; Ruth's loan to Tom; Emma's debt |
| 3. What a confident tone tells you about a stated fact | Session 1, `s9` | Nothing: tone is the output of the scoring rule |
| 4. The two planning steps that stay with you | Session 2, `s9` | 2 and 4 (re-derive if the Session 2 rewrite moves the key) |

Two reach Session 2 and two reach Session 1, which is what PEDAGOGY 3.4 asks of Session 3. Items 2 and 3 are reused within the hour (the case opener and section 05; section 03).

### 3.3 The spiral sentence

The page already prints the ladder as a bullet. Proposed sentence for the lede of `s1`, replacing that bullet, with the figure chipped to `src-magesh`:

`Session 1 showed why a model states a wrong fact with confidence. This session measures how often it still does when it is reading your own documents: between 17 and 33 answers in 100 on the best evidence available. Session 4 puts a price on one of them.`

### 3.4 Terms after the rewrite

Cap: about 12 new terms, each defined at first use, with a glossary card (the page has none today; P1 F13 counts about 16 new in core and 12 more in the appendix). Copy the `.gloss` card from Session 1.

Core, twelve, each defined in the sentence that first uses it:

| # | Term | First use |
|---|---|---|
| 1 | grounding (also called RAG; one entry) | `s4` |
| 2 | passage (the word "chunk" is dropped, including from the title) | `s4` |
| 3 | index | `s4` |
| 4 | ranking, and the retriever that does it (one entry) | `s4` |
| 5 | margin | `s4` |
| 6 | embedding | `s4`, in the sentence that says the demo is not one |
| 7 | superseded | `s4` |
| 8 | extraction | `s10` |
| 9 | standing instruction | `s10` |
| 10 | source line | `sCase` |
| 11 | pseudonymize (with "withheld" and "label" inside the definition) | `sOff` |
| 12 | connector, and a staged write (one entry: the adviser-plugin pattern) | `sOff` |

Handled without a glossary slot: CRM is expanded once at its first use in `sCase`; "note-taker", "transcription" and "categorisation" are plain words given a clause each; "check log" is the deliverable's own heading. "Tune" leaves core: the section 03 bullet "Why ground rather than tune" moves to C4, where fine-tuning is defined. "BM25", "reranking", "contextual embeddings" and "top-20" are cut from the section 03 source line; "GPT-2" and "GPT-3" in C1 get a clause or go.

Appendix glossary rows (shown with the appendix, not counted against core): meaning space; nearest neighbour; dimensions; distributional similarity (or cut, since the pair sort that used it is gone); context window; context engineering (the strategy's one entry); context rot; fine-tuning; basis entry; one-party consent; litigation hold; discoverable; incident response programme; slopegraph is deleted with the chart.

### 3.5 Three things that would most help a learner working alone finish this page

1. **A progress cue that is true.** The outline sidebar already counts "Activities done this sitting", and today it reads 0 of 5 at Core only and labels three core sections "Reading only" although each has a task (P1 F11). With the commit targets above it reads 0 of 8 and every core row can earn its check. That is the whole change: no new widget, only an honest denominator. The bridge's check also stops being unearnable.
2. **A stated "you are done when".** The page prints "This session's one thing" at the top and the closing check at the bottom, and nothing joins them. Add one line to the top panel: `You are done with the core when the outline shows 8 of 8 and you have written the two lines in section 07. That takes about 50 minutes alone.` and one line at the end of section 07 after the lock: `That is the core. The appendix is optional depth; the outline shows what is left.` Both use what exists (the panel, the outline, the lock).
3. **Honest minutes.** The minute chips are room minutes. Three corrections, all from P1: task labels that claim the whole section (F26: section 02 "6 minutes" in a six-minute section; section 05's three plus three in six); four appendix sections that say 14 minutes and hold five to eight minutes of work (`sRag`, `sPrep`, `sChk`, `s11`), which makes the appendix look like 89 minutes when it is nearer 60; and the 15-minute discussion, which alone is a vote, a read and a re-vote of about five minutes. The pacing panel (`#paceOut`) is the place to print two figures: `In class: 61 minutes of core. Alone: about 50.` The second figure is an estimate from the per-task seconds in this file (core tasks sum to about 33 minutes of doing and reading keys, plus about 15 of prose and the case turns) and should be labelled as one until a learner has been timed.

---

## 4. Where the strategy looks wrong for this session

1. **The section 02 rewrite is filed under the wrong section.** The strategy's row reads "s2 Meaning space | apx | rewrite | The demo is a word-overlap ranker presented as embeddings ... A typed question inherits a preset's verdict (S1)". Both findings are anchored at `#s4`, the core section whose eyebrow is "02": P1 F01 ("`#s4`, `t-s4`, `verd()`") and F03 ("`#s4` bullets against the `t-s4` ranker"). P1 writes "§02" for the eyebrow number, which reads like the id `s2`. The consequence matters: the rewrite and the S1 fix belong in core (`s4`), not in appendix C1, and `s2` needs only its own corrections (F15, F18, F38). This file designs it that way.
2. **"Shares refreshed" understates the section 04 correction.** The strategy's row for `s10` covers the adoption share. P2 adviser-practice A3 also found that the page's other Kitces claim, "about an hour to prepare and about an hour to follow up", is not what the cited article says (it gives a ratio), and that a later Kitces column gives a figure that conflicts with it. That sentence is the section's "Why it sells" bullet and is repeated in the source line; it needs the same correction.
3. **"Use the pseudonymized version" needs two decisions the strategy does not make.** What the case page's advisor did was withhold three passages; the names stayed, because the household is invented. A pseudonymized copy also swaps names for labels. This file specifies both and flags the mismatch with the case page (section 05, "Judgement for the instructor"). It also turns the catch into the task, which P1 F02 offered as its second fix; the strategy chose the first (supply the cleaned version). The two are compatible: the Copy buttons carry only the prepared copy at all times, and the learner still has to find what was wrong with the file copy.
4. **The interaction band cannot be met with the floor.** P1 F14 reports 22 roots against PEDAGOGY 4's 13 to 15 and leaves it to the instructor; the strategy does not take it up. The instructor's floor for this phase is a commit in every section, and the page has 18 sections, so the minimum is 18. This design lands at 20 roots, 18 of them commits. Either the band in PEDAGOGY 4 moves (it is already under review, 15.4), or appendix sections are merged. The cheapest merges, if wanted: C4 into C2 (both answer "how do I give it my file"), and C7 into section 04's prose with its figure.
5. **"One added per page in how it was built" is less than the floor asks of the case page.** With a task in every section, Case 3 gains three (sections 1, 3 and 4), and section 6 has to fold into section 5 or be exempted. Also, "predict the failure caught" does not work as written on this page: section 3 shows the failure, flagged, before section 4 opens. The design aims the prediction at the second-look capture instead.
6. **"Teach it as open" for the record question needs a guard.** P2 regulation read FINRA's notices. Many of these learners are investment adviser representatives, for whom the Advisers Act books-and-records rule is the operative one (`src-advisers-204-2` is in SOURCES), and P2 opened no SEC page that speaks to note-taker output. The C9 task is therefore worded about FINRA only, and the page needs a sentence saying the SEC side was not established either way. A rule or FAQ could also land mid-term: the FACTS record should re-verify before each session, not at term start.
7. **C7's rebuild mixes surveys.** "Rebuild from the T3 2026 and Kitces figures" produces a line through three numbers from two publishers and three samples (advisory teams, advisors, T3 respondents). The design keeps the three points and labels each with its survey and says "direction, not slope"; a single-source alternative is T3's own year-on-year product shares (Jump 8.36% to 22.68%, Zocks 1.74% to 10.22%), which need no caveat.

## 5. Facts and records this design waits on

| Needed by | Record | State |
|---|---|---|
| `s10`, `s11`, Poll 3 | `kitces-notetakers-2025` rewritten (18% re-sourced, 30% added, hours claim replaced by the quoted ratio) | P2 A3 recommends; not yet in FACTS |
| `s11` | `adoption-t3-2026` extended with product shares and ratings | P2 A1 read them from the PDF; not yet in FACTS |
| `sOff` | New record and SOURCES entry for the adviser plugin (release date, update date, three quotations) | absent |
| `sPol` | New record for the two FINRA questions and the absence of an answer; SOURCES entry for Notice 25-07; instructor verification | absent |
| `s12` (optional item) | SOURCES entry for FINRA Notice 24-10; instructor verification | absent |
| `s2`, `s4`, `s15` | Ranker figures (33.7; 42.6, 24.8, 7.3; 44.5 and 21.7; 34.4 and 19.9; 40.4 and 27.6; 36.3 and 34.6) | computed live on the page; quoted here from today's corpus, re-run after any Part O edit |
| `s1` item 4 | Session 2 `s9` key (steps 2 and 4) | holds today; the strategy rewrites that section |
| `sOff` | Both example outputs re-captured on the prepared summary | to do before the page ships |

Not designed here, noted so it is not lost: the four Zoom polls in `instructor-notes/session-3-polls.md` reference page tasks this design changes (Poll 2's lettered options, Poll 3's market reference, Poll 4's six sorter items).
