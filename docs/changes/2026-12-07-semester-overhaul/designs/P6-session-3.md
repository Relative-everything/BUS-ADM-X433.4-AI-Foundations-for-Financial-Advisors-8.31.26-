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
| Distinct component types, lesson | 11 named, 5 of them reveal-only | 11, all with a commit |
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
