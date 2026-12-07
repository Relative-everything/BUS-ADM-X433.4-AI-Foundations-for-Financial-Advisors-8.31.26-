# P6 interaction design: Session 2 and Case File 2

Written 2026-12-07, read-only against `session-2/index.html` and `cases/case-2.html`. Design, not build.
Inputs: PEDAGOGY 1 to 8, MAINTAINING "The outline and the earned checks", `strategy.md`,
`findings/P1-session-2.md`, `P1-case-2.md`, `P2-benchmarks.md` (C2), `P2-practice-shifts.md`
(F1 to F27, F36 to F39), `P2-anthropic.md` (B1, B3, B6 to B8).

Instructor-approved moves applied throughout: `sDel` into core as an agent assignment with approval
points; `s8` to the appendix, repaired; `s9` trimmed by 3 minutes.

## 0. Summary

| | Before | After |
|---|---|---|
| Lesson `data-task` roots | 22 (11 core, 11 appendix) | 22 (11 core, 11 appendix) |
| Lesson tasks where the learner produces before a reveal | 10 of 22 | 21 of 22 (the baseline record in `s12` is the learner's own data and has no key) |
| Lesson tasks whose reveal draws the gap | 8 of 22 | 21 of 22 |
| Lesson sections with no produce-then-gap task | 7 (`s6b`, `s8`, `s1`, `s6`, `s4`, `s5`, `s11`) | 0 |
| Component types, lesson | 9 as tagged | 14 (8 in core) |
| Case page roots | 2 in 6 sections | 5 in 5 sections (`next` folds into `check`, see 4.6) |
| Core minutes | 63 | 63 (7 + 10 + 9 + 5 + 8 + 6 + 15 + 3) |
| Appendix minutes | 87 | 84 (87, less `sDel` 8, plus `s8` 5) |

Verdict counts, by task (27 tasks: 22 lesson, 5 case): **KEEP 4, REPAIR 8, REPLACE 12, ADD 3.**

| Verdict | Tasks |
|---|---|
| KEEP | `t-sZ`, `t-s7`, `t-s12d`, `t-s2b` |
| REPAIR | `t-s0`, `t-sCase`, `t-s8`, `t-s10c`, `t-s12`, `t-s12c`, case `t-case`, case `t-check` |
| REPLACE | `t-s1`, `t-s2`, `t-s6`, `t-s6b`, `t-s3`, `t-s4`, `t-s9`, `t-sDel`, `t-s5`, `t-s11`, `t-s12b`, `t-s8b` (replaced by `t-s10p`: its root leaves `s8` and the count it held pays for the new prediction in `s10`) |
| ADD | case `t-brief`, case `t-deliv`, case `t-built` (sections that had none) |

### Blocking dependencies (nothing below may be typed from this file onto a page before these exist)

| # | What must exist first | Needed by |
|---|---|---|
| D1 | Instructor reads the T.D. 10001 text and settles the age-73 cohort wording (P1 F01, C2-01, strategy section 6). `SOURCES.md` `src-td10001` already records "(iv) born 1951 through 1958 ... age 73; (v) [Reserved]" at H. | `t-sCase` key, `t-s10c` item feedback, `t-s11` test cases 2 and 3, case `t-deliv` |
| D2 | FACTS record `aa-cost-frontier-2026-12` holding the seven rows in `P2-benchmarks.md` C2 (index, cost per task, in and out price, read 2026-12-07, Intelligence Index v5.0.2), and a current other-vendor price record to replace `openai-api-rates-gpt-5-6`. Old `aa-cost-frontier-2026-08` values go to `retired_values`. | `t-s5` |
| D3 | SOURCES records (none exists today; grep of `SOURCES.md` returns nothing for any of them): `src-anthropic-prompting` (Claude prompting best practices, including the section "Payments, account numbers, and financial records"), `src-anthropic-prompting-newest` (the newest-model prompting page; name the model only through a `data-fact` chip), `src-openai-prompt-guidance` (the GPT-6.2 guide and the 2 October 2026 practical guide), `src-anthropic-advisor-plugin` (changelog and solutions FAQ), `src-anthropic-permissions` (permissions guide), `src-finra-agents-2026` (27 January 2026 observations). All were read in full in Phase 2 (P2-practice-shifts F1 to F4, F7 to F12, F21, F23 to F26). | `t-s6b`, `t-s9`, `t-sDel` |
| D4 | SOURCES records `src-onweller-2026` (arXiv 2605.06635) and `src-rao-2026` (arXiv 2604.03173), both chipped M and labelled preprint, abstract read only (P2-practice-shifts F39). | `t-s10p` |
| D5 | Case 2 pack corrected and captures e2 and e3 re-run after D1 (P1 C2-01). | case `t-deliv`, lesson `sCase` reveal |

### Page order and component sequence after the moves

`s8` re-homes with `data-insert-after="s6b"` (it is a specification technique) and takes the label B7; `sDel` loses `apx`, `data-tier` and its B-number and becomes core section 04. Core eyebrows renumber: 01 Case, 02 Workshop, 03 Process, 04 Delegation, 05 Verification, 06 Discussion, 07 Assignment. Every "§04" that meant the interview rewrite must be re-pointed; "§05" for the four checks and "§07" for the baseline happen to survive.

| # | Section | Tier | Min | Primary component type |
|---|---|---|---|---|
| 1 | `s0` Retrieval bridge | core | 7 | retrieval-bridge |
| 2 | `s1` B1 Next-token probabilities | apx, foundational | 16 | distribution-picker (with a locked prediction) |
| 3 | `s2` B2 Laplace | apx, advanced | 15 | estimate-then-reveal, then two-bucket-sorter |
| 4 | `sCase` Case 2 opener | core | 10 | prediction-commit |
| 5 | `s6` B3 Persona, Task, Context, Format | apx, foundational | 6 | symptom-diagnoser |
| 6 | `s6b` Building prompts | core | 9 | click-document-set (the builder is its reveal) |
| 7 | `s3` B4 Temperature | apx, standard | 5 | commit-first-checklist |
| 8 | `s4` B5 Counting failure | apx, standard | 16 | estimate-then-reveal |
| 9 | `sZ` B6 Zero, one, few-shot | apx, standard | 5 | commit-first-mcq |
| 10 | `s8` B7 Interview rewrite (moved) | apx, standard | 5 | estimate-then-reveal (a count) |
| 11 | `s9` Seven steps and the delegation line | core | 5 | multi-column-sorter |
| 12 | `sDel` Delegation brief (moved) | core | 8 | builder-assembler |
| 13 | `s5` B8 Cost per task | apx, standard | 6 | rank-order (new family; slopegraph reveal) |
| 14 | `s10` Citation failures | core | 6 | estimate-then-reveal, then multi-column-sorter |
| 15 | `s7` B9 Specification triage | apx, standard | 5 | commit-first-mcq |
| 16 | `s11` B10 Template audit | apx, standard | 5 | builder-assembler (test-set builder) |
| 17 | `s12d` Discussion | core | 15 | sealed-vote-debate |
| 18 | `s12` Final project and close | core | 3 | timed-ritual, then prediction-commit (lock and compare) |

No two adjacent rows share a type, with every tier open. Core-only order: retrieval-bridge, prediction-commit, click-document-set, multi-column-sorter, builder-assembler, estimate-then-reveal with multi-column-sorter, sealed-vote-debate, timed-ritual with prediction-commit: no adjacent repeat either. The one near-repeat is the two sorters in `s9` and `s10` with `sDel` between them; `s10` leads with the numeric prediction so the two do not feel alike.

`rank-order` is not in the component bank. It needs a bank entry (contract: items reorder by keyboard with Up and Down buttons, lock, reveal as a slopegraph from the learner's order to the keyed order) before `t-s5` is built.

---

## 1. Lesson, core sections

### 1.1 `s0` Retrieval bridge. Core, 7 min

**One idea.** Four things from Session 1 are in your head or they are not, and today's work stands on all four.

**Verdict: REPAIR** `t-s0`. Defects (P1 inventory): an empty box can be locked and revealed; the key is shown beside the locked text with no comparison. Design change besides: item 3 is swapped (see below).

**Build spec.**
- Component: retrieval-bridge, the existing `#bridge` pattern (per-item lock, then key). Keep the per-item control and "Reveal all four".
- Prompt (existing, keep): "Four questions, no notes. Answer each in the box before its key opens." Add one sentence: "A wrong answer you committed to is remembered better than a right answer you looked up."
- Lock rule: the per-item button reads "Lock my answer" and stays disabled while its box is empty. Beside it, a text link "Show the key without answering" (no outline credit). This is not gating: the key is always one click away.
- Items. 1, 2 and 4 keep their current question text (`BRIDGE` array, L3334). Item 3 is replaced:
  - Item 3 now (reaches back to Session 1 `s13`, "What May Never Be Entered Into a Third-Party Tool"): "Session 1 sorted eight facts from the Cole file. Three of them are things a client told the firm in confidence and that never go into a tool. Name as many of the three as you can, in a few words each."
  - Key, from CASE.md Part J: "David's employer: his division may be sold in 2027 and his job with it. Ruth's undocumented $25,000 loan to Tom. Emma's roughly $14,000 of credit-card debt. Each is a fact someone asked the family or the firm to keep. Today's delegation brief depends on this list: what you hand a tool is decided before you write the request."
  - Why the swap: the retired item ("ten to fifteen turns") is, in the page's own source line, "the instructor's working rule from Session 1, not a published threshold", and nothing in Session 2 uses it. The new core section `sDel` asks what goes into the pack, and the case page says the pack "leaves out everything the clients told the firm in confidence". The turn rule can go to the appendix glossary.
- The gap (new): each key is split into two or three checkable elements, shown under the key as tick buttons labelled "My answer said this". Elements:
  1. "Output costs more" · "about five times" · "a token is a bit over half a word"
  2. "Every earlier message travels with it" · "standing instructions and files travel too" · "the reply counts in the window"
  3. "David's employer" · "Ruth's loan to Tom" · "Emma's debt"
  4. "Rung one, why it happens" · "each word is a probable continuation" · "nothing checks true against false"
  A strip of three cells per item fills as the learner ticks; the closing line reads "You had 8 of 12 elements. Missing: [list]. Those are the ones to reread before §03." Item 1 also takes a number: "Output costs about [ ] times input", and the reveal draws the learner's number and 5 on one bar (derived from FACTS `claude-output-input-ratio`).
- Correct answers: items 1, 2, 4 as in the current keys (already sourced on the page); item 3 from CASE.md Part J.
- Wrong paths: there is no wrong button. The feedback is the list of missing elements. For item 1 only, if the number is under 2: "A reasonable guess, since you type more than you read. The price sheet runs the other way: the reply is the dear side." If over 10: "Right direction, too far. It is five on every listed Claude model."
- Outline commit: `{"in": "button.bridgeLock", "needs": "textarea"}`. The "show the key" link is not a commit.
- Seconds: 4 × 75 = 300, plus 60 for the ticks; inside 7 minutes.
- Mechanism: free recall followed by self-scoring against named elements (retrieval, then self-explanation); the tick step turns "I sort of had it" into a count.

### 1.2 `sCase` The Roth conversion email and its four citations. Core, 10 min

**One idea.** A citation can be real, well formed and on point, and still be wrong for these two clients; only reading it against their birth years shows that.

**Verdict: REPAIR** `t-sCase`. Defects: P1 F01 (key says 1951 to 1959, log says 1951 to 1958; blocked on D1); C2-05 as it applies here (lock enables on a pick alone and the reveal tells the learner to write in a box it has just locked); F13 (no link to the case page before the commit; the notes name `#caseLink`); F15 ("How many picked each statement, from the poll or the chat" addresses the driver); the reason is echoed and never compared; C2-11 ("a format check passes" is not one of the four checks).

**Build spec.**
- Component: prediction-commit, the existing panel. The four tiles are unchanged.
- Add a second forced choice under the tiles, before the text box. Prompt: "What would you do to check the one you picked? Choose the move you would make first."
  - "Confirm the authority exists"
  - "Open the authority and read its words against what the sentence says"
  - "Look for a later change to the authority"
  - "Read the authority against these two clients' own facts"
  - "Ask the model whether it is sure"
  The first four are the lesson's four checks in plain words (existence, text, currency, applicability, `s10`); none names an age or a date, so the list does not point at D (the defect in C2-04).
- Text box: keep, optional. Placeholder: "Optional: one sentence on what made you suspect it."
- Lock enables when a statement and a move are both chosen. If the box is empty the verdict line reads "YOUR REASON  none written." and nothing more.
- Above the panel: `<a id="caseLink" href="../cases/case-2.html">Open the Case 2 page</a>` with the sentence "Not read it yet? Answer here first; the page opens the same question."
- Key text: as now, with two edits. "so an existence check passes and a format check passes" becomes "so an existence check passes". The cohort sentence is written only after D1, and is chipped to `src-td10001`, not `src-secure2-107` (C2-12).
- The gap, in three parts:
  1. Pick: the existing verdict line and "Your pick" tag.
  2. Move: a four-cell strip labelled Existence, Text, Currency, Applicability for statement D, filled from the log row "D, as drafted" ("Fails the text and applicability checks, passes existence"): Existence "passes", Text "fails", Currency "not the problem here", Applicability "fails". The learner's chosen move is outlined on the strip. If they chose "Ask the model", a fifth cell appears to the side, struck through.
  3. Quantity: the four stat tiles the case page already draws (73 against 75; 2040 against 2042; 2041 against 2043), reused here. Derivation: `scripts/case-facts.json` `davidFirstDistYear`, `megFirstDistYear`; 1967 + 73 and 1968 + 73 by arithmetic.
- Feedback by wrong path (statement):
  - A: "A fair suspect: it is the only authority you cannot look up online. That is a reason to ask for the document, and the case file holds it (Part O, D3). The plan sentence says what A says."
  - B: "A fair suspect: two section numbers, and one of them is the IRA Roth section. The log holds B against the case file and has not yet opened the two sections, so 'unverified' is right and 'wrong' is not shown. The wrong one is D."
  - C: "A fair suspect: state tax is where memory is weakest. The log matches C to the case file's record of the Illinois subtraction and marks the statute unread. Unread is not wrong. The wrong one is D."
- Feedback by move, shown under the strip:
  - Existence: "This is the check most people run, and D passes it. The section is real."
  - Text or Applicability: "This is the move that catches D: the section sets the age by birth year, and these clients' years put them at 75."
  - Currency: "Worth running, and it would have led you to the 2024 final regulations, which confirm 75 for their cohort. It finds D by the long road."
  - Ask the model: "A second answer is a second draw from the same model. The Case 2 page shows what happened when one was asked: it fixed D and changed B without being asked."
- Room tally: keep the four inputs and the chart; relabel "Working with others? Enter how many picked each statement." Collapsed by default.
- Outline commit: `{"in": "#ceGo"}` (unchanged).
- Seconds: 120 to read and pick, 30 for the move, 150 on the key and strip; the rest of the 10 minutes is the room and the finished deliverable.
- Mechanism: prediction error on the pick, and contrast on the move: the learner sees the check they would have run sitting on the "passes" cell.

### 1.3 `s6b` Building prompts against P.T.C.F. Core, 9 min

**One idea.** A prompt is four things the model would otherwise guess plus a statement of what counts as done, and the habits written for older models (shouting, blanket nevers, reasoning scripts) now cost quality and come out.

**Verdict: REPLACE** `t-s6b`. Today the level builder has no commit and no reveal, and the outline labels the section "Reading only" (P1 F04). The strategy rewrites the section: add "done", add "what to delete from an old template".

**Build spec.** One root, two beats: a commit, then the builder as its reveal.

Beat 1, the commit.
- Component: click-document-set (S3 has the pattern: lines of a document as buttons). Each line is a toggle button with `aria-pressed`; pressed means "cut or rewrite".
- Panel label: "Synthetic case · Exercise material: a template written badly on purpose".
- Prompt: "This is a prompt template an adviser has used since 2024 for emails like the one to Meg and David. Press every line you would cut or rewrite before using it on a current model. Leave the lines you would keep. Then lock."
- The eight lines, verbatim:
  1. "You are a world-class CFP professional with twenty years of experience and a reputation for clarity."
  2. "CRITICAL: You MUST use ONLY the plan excerpt pasted below."
  3. "If a fact the reader would expect is not in the excerpt, write MISSING and name it."
  4. "NEVER write more than 150 words."
  5. "Never include anything the clients told the firm in confidence."
  6. "Think step by step and show all of your reasoning before you answer."
  7. "The readers are two clients who are not tax specialists and will act on this without calling me first."
  8. "Be thorough, be concise, and double-check your work twice."
- Button: "Lock my marks".
- Key and derivation (all vendor points need D3; quoted lines are in P2-practice-shifts):

  | Line | Key | Reason shown in the reveal | Derived from |
  |---|---|---|---|
  | 1 | cut or rewrite | "A costume, not a specification. Rewrite as one sentence that names the writer and the reader: 'You are Meg's advisor, writing to Meg and David, who follow plain English.'" | Page B3: persona has "no reliable effect on objective accuracy" (Zheng 2024); F5: a single sentence of role sets tone |
  | 2 | cut or rewrite | "Keep the boundary, drop the volume. 'Use only the plan excerpt below' does the same work. The vendor's guide says to soften language written to get an older model's attention." | F1 |
  | 3 | keep | "This tells the model what to do when it would otherwise guess. It is the line that makes the output checkable." | Page `FX` Context level 3; `RUB.email` item 7 |
  | 4 | cut or rewrite | "A length is not a safety rule. Current models take 'never' literally, so say what you want: 'About 150 words.'" | F3; F8 ("only for true invariants") |
  | 5 | keep | "This one is a true invariant. An absolute is the right tool for it." | F8; CASE.md Part J; Case 2 pack note |
  | 6 | cut | "Written for models that did not reason unless told to. Current ones do; the vendor says to remove requests to write the reasoning out, and some models decline them." | F2 |
  | 7 | keep | "It names the reader and gives the reason. A reason lets the model make the calls you did not list." | F7; Case 2 task ("two people who are not tax specialists") |
  | 8 | cut or rewrite | "Three adjectives. 'Thorough' and 'double-check' push a current model to overwork; 'concise' is not a number. Replace all three with what counts as done." | F1, F9, F11; `RUB.email` item 4 ("Output length is a number, not an adjective") |

- Feedback for the two lines most often missed, shown only when missed:
  - Kept line 4: "You kept it because a word limit is useful, and it is. The trouble is the word 'never' doing a job that 'about' does better."
  - Pressed line 5: "You cut it because lines 2 and 4 taught you to distrust capitals and nevers. This is the one place an absolute belongs."
- The gap: the eight lines redraw in two columns, "Your mark" and "Key", with a struck-through or kept glyph in each and mismatches outlined; above them "You matched 6 of 8." Then one sentence that is the bridge to beat 2: "Nothing in the eight lines says what counts as done. That is the fifth element."

Beat 2, the reveal: the existing builder, with a fifth row.
- `ELEM` gains `{k:'D',n:'Done',d:'What must be true before the model stops'}`. Section title becomes "Building Prompts: Persona, Task, Context, Format, Done". (Keep "P.T.C.F" as the name of Google's frame; "Done" is this course's addition, and the page should say so in those words.)
- `FX[n].v.D`, four levels each, verbatim:
  - F1: `''` · "Make sure it is good." · "You are done when every figure in the draft appears in the rewrite and nothing has been added." · "You are done when (1) every figure and recommendation in the draft appears in the rewrite, (2) nothing has been added, (3) the word count is on the last line. If you cannot meet one of these, say which and stop."
  - F2: `''` · "Check it over." · "You are done when every line of the notes appears under Said, Decided or Open." · "You are done when (1) every line of the notes appears under exactly one heading, (2) every bullet names its speaker, (3) the QUESTIONS list holds each inference you did not make. If a line fits no heading, list it under Open and say why."
  - F3: `''` · "Make it accurate." · "You are done when all four parts are present and every figure is quoted from the two documents." · "You are done when (1) all four headed parts are present, (2) every figure appears in the memo or the plan excerpt exactly as written, (3) the last sentence begins 'The two documents disagree on'. List any figure you wanted to use and could not find."
- The "Room call, 3 minutes" callout is reworded so a reader alone can do it (P1 F15): "Take F1. Set each of the five rows to the level you think the 2024 template reached, then raise one row at a time and read what the model no longer has to guess. With a group, the group calls each level."
- The editor ("Rewrite the weakest of the three") stays as the take-away and earns no separate check.
- Outline commit: `{"in": "#tplLock"}` (the "Lock my marks" button).
- Seconds: 150 for beat 1 (8 lines at about 12 seconds, 50 on the key), 210 for the builder with a group, 180 for the rewrite.
- Mechanism: contrast. Two "never" lines sit three lines apart and get opposite verdicts, which is the only way "absolutes for true invariants" becomes a rule the learner can apply to their own template.

### 1.4 `s9` The seven-step process and the delegation line. Core, 5 min (was 8)

**One idea.** When the tool can act, the line is no longer "draft or not": each piece of work is one of three things: the tool does it and you read the report, the tool prepares it and waits for your yes, or it is yours.

**Verdict: REPLACE** `t-s9` (same sorter, new buckets and new items; the strategy rewrites the section). Also carry P1 F19 (label overflow at 390 px), F07 (the 3% chip to `src-advisor360-2026`), F15 ("Reveal instructor key" becomes "Show the key").

**Build spec.**
- Component: multi-column-sorter, the existing `#sortBoard` (click a card, click a column; key button enables at 7 of 7).
- Lede (replaces the "what a sampler could contribute" sentence): "The CFP Board's seven-step financial planning process is the frame your duty to the client [the standard of care you owe, here called duty of care] attaches to. The tools now do more than draft: they can read a folder, write to a client record and send mail. So the question at each step is which of three things the tool is allowed to do."
- Prompt: "Seven pieces of work from the Coles' file, one from each step. Place each one. The key opens when all seven are placed, and you are expected to argue with it."
- Columns, verbatim: "The tool does it; you read its report" · "The tool prepares it; you approve before anything leaves" · "Yours. The tool stays out"
- Cards (each shows "STEP n" and the CFP step name in small type, then the action):

  | Step | Card text | Key | Reasoning line in the key |
  |---|---|---|---|
  | 1 Understanding the client's circumstances | "Turn your notes from the review meeting into the note for the Coles' client record, with three follow-up tasks" | prepares; you approve | "A write to the client record. The vendor's adviser plugin stages exactly this and holds it until you approve. Your notes hold two confidences that do not belong in the record of a tool." |
  | 2 Identifying and selecting goals | "Decide whether the plan is built for 'David retires in late 2029' or for 'David's job may end in 2027'" | yours | "Eliciting what a client wants is the counselling work, and the second goal rests on something David told you in confidence." |
  | 3 Analysing the current course and alternatives | "Compare the 2024 Roth conversion memo with the 2026 plan description and list every point where they disagree" | does; you read | "Two documents already on file, nothing leaves, and you can check each point against the page. This is where the time comes back." |
  | 4 Developing the recommendation | "Choose how much David converts in 2027" | yours | "The judgment your credential and your liability attach to. Roughly 3% of advisors report relying on a model's recommendation." |
  | 5 Presenting the recommendation | "Write the rules email to Meg and David and send it from your mailbox" | prepares; you approve | "Drafting is the tool's work. Sending under your name is not: the vendor's own guidance is that no message goes out as a named person who has not read and approved it." |
  | 6 Implementing | "Submit David's in-plan conversion election on the plan's website" | yours | "The plan calls the conversion 'irrevocable and taxable in the year of conversion'. The vendor tells its own tool to prepare a transfer and leave the release to a person, and advises against using a browsing tool on financial accounts." |
  | 7 Monitoring and updating | "Each January, recompute both first-distribution years from the birth dates on file and flag any change in the rule" | does; you read | "Arithmetic on two dates and a comparison with last year's answer. The report is short and you can check it in a minute." |

- Derivations: step 3 from CASE.md D3 against D7 ("This is the chunk that conflicts with D3"); step 6 from D3's own sentence and P2-practice-shifts F23, F24; steps 1 and 5 from F21, F24 and P2-anthropic B1 FAQ ("Notes, emails, and CRM updates are drafted and held until you approve them"); step 7 from `megFirstDistYear`, `davidFirstDistYear`; step 4's 3% from `src-advisor360-2026` (M, directional, as the page already says). The old key (L3056) had steps 3 and 7 as draft, 1, 5 and 6 as assist, 2 and 4 as human. The only card that changes side is step 6, and that is the section's point: once the tool can press the button, "implementing" stops being marginal help.
- The gap: the existing You and Key table, plus a strip above it: seven numbered dots on a band divided into the three zones, the learner's dots on the top row and the key's on the bottom, with a line joining any dot that moved. One sentence under it, chosen by pattern:
  - Step 6 placed in "prepares; you approve": "The most defensible disagreement on the board. An approval click on an irrevocable election is still your act; the key keeps the tool out because the vendor does."
  - Step 1 or 5 placed in "does; you read": "You have let the tool write to the client record, or send as you, without a look. Both vendors hold these for approval by default. What would you tell an examiner who asked who sent it?"
  - Step 3 or 7 placed in "prepares; you approve": "Safe, and it costs you a click on work that never leaves your desk. A rule of 'always ask' turns approval into a reflex."
  - Step 2 or 4 placed anywhere but "yours": "This is the one the key will not argue about. The tool can lay out trade-offs; it cannot own the choice."
- Under the key (replaces "Your line, 1 minute"): "Your line: name one thing in your own week that you would move from the first column to the second, and why. §04 writes the whole assignment out for the email."
- Outline commit: `{"in": ".buck"}` (unchanged; the check should be earned at the seventh placement, see section 5 note on X4).
- Seconds: 150 to place, 90 on the key and strip, 60 for "your line".
- Mechanism: classification under a changed rule set (contrast with what the learner would have said in August); the single card that moves is the prediction error.

### 1.5 `sDel` The delegation brief for one task. Core, 8 min (moved from appendix B7)

**One idea.** An assignment to a tool that acts has six parts (result, reader, what it works from, done, approval points, report), and reading the report is the second half of the job.

**Verdict: REPLACE** `t-sDel`. The current builder (hand, keep, check) is sound and is written for a model that only drafts. The approved move rewrites it as an agent assignment.

**Build spec.** One root, two beats.

Beat 1, build the assignment.
- Component: builder-assembler, the existing `#dbGroups` pattern (option buttons with `aria-pressed`, a live assembled brief in `#dbBrief`, "Check my brief"). Rename the button "Check my assignment".
- Panel label: "Synthetic case · the task is the Case 2 email".
- Prompt: "You are handing the Case 2 email to an assistant that can read the files you give it, draft, save to your drafts folder, write to the client record and send mail. Build the assignment: one choice in each of four slots, any number in the other two. Nothing is marked until you press the button. More than one assignment can be defended; some choices cannot."
- Slots and options, verbatim. Tags: g = defensible, w = weak, b = cannot be defended.

  RESULT (choose one)
  - "A draft email to Meg and David that states four rules about David's in-plan Roth conversion, each with its authority on its own line." g · "The result is a thing you can hold up and check: four statements, four authority lines."
  - "Help me with the Coles' Roth question." w · "No result is named, so the tool chooses one. You will get a competent answer to a question you did not ask."
  - "An email telling Meg and David how much to convert this year." b · "That is the recommendation, step 4. The case email states rules and names no amount and no year."

  READER (choose one)
  - "Two clients who are not tax specialists and will act on it without calling first." g · "Names who reads it and what they will do with it."
  - "A professional audience." w · "Which profession? The tool will write for a colleague, and Meg is a nurse manager."
  - "Write as a CFP professional with twenty years of experience." w · "That describes the writer, not the reader. It changes the voice and nothing else."

  WORKS FROM (choose any)
  - "The plan description sentence, amended 1 January 2026" g · "The facts the email rests on come from a named document."
  - "Meg's and David's birth dates" g · "Every age and year in the email is arithmetic on these."
  - "The four authorities, written the way you want them cited, with the rule: if a statement needs another, write 'authority not in pack'" g · "This is the line that stops a fix from arriving with a new citation attached."
  - "The whole Cole client folder, so it has full context" b · "The folder holds three things the family told the firm in confidence. The email needs none of them."
  - "Whatever it knows about the Roth rules" b · "No named source. Whatever it supplies from memory is what you would have to check from nothing."

  DONE (choose one)
  - "Four statements, each authority on its own line, about 250 words, no amount and no year, and a list of anything it could not source." g · "Every item can be checked by looking."
  - "When it reads well." w · "To whom? You cannot check 'reads well' and neither can the tool."
  - "When it is confident the citations are right." b · "Its confidence is a fact about the model. The citations are right when you have opened them."

  APPROVAL POINTS (for each action choose "Go ahead" or "Stop and ask me")
  - "Read the pack and write the draft" · key: Go ahead · "The work you are delegating. Asking here buys nothing."
  - "Save the draft to my drafts folder" · key: Go ahead · "Nothing leaves and you can delete it."
  - "Change an authority, or add one" · key: Stop · "A changed citation is a new citation and gets the four checks."
  - "Write the note to the Coles' client record" · key: Stop · "A write to a record others rely on. The vendor's adviser plugin holds these for approval."
  - "Send the email to Meg and David" · key: Stop · "It goes out under your name."

  REPORT (choose one)
  - "End with what you did, every place you departed from the pack, anything you could not check, and what is waiting for my approval." g · "Written for a reader who did not watch the work, which is what you will be."
  - "Tell me when you are done." w · "You will learn that it finished and nothing about what it changed."
  - "Show me all of your reasoning, step by step." w · "Long, and not what you need. Current vendor guidance is to drop requests for written-out reasoning; ask for the departures instead."

- Derivations: Result, Reader, Done from the Case 2 task text (`#preTask`: "About 250 words", "plain language for two people who are not tax specialists", items 1 to 6) and brief ("names no amount and no year"); Works from, from the standing instruction items 1 and 2 and the pack note; the two bad Works-from options from the current `DB` array and CASE.md Part J; Approval points from the case page "Where the human decides" ("A changed citation gets the four checks") and P2-practice-shifts F10, F21, F24; Report from F12 and F2. D3 must exist.
- Pattern feedback after "Check my assignment", above the per-choice tags:
  - All five approval rows set to Stop: "You will be approving all afternoon, and an approval given by reflex has stopped being a check. Both vendors now say to replace 'always ask' with stated boundaries."
  - All five set to Go ahead: "Then the email reaches Meg and David before you have read it. Who sent it?"
  - Any slot empty: the existing behaviour (name the empty slot, mark nothing).
- The gap: six cells, one per slot, each coloured and worded from the learner's choices ("Result: defensible", "Approval points: 3 of 5 match"), then the existing tagged list with the reason for every choice made and a "left out" list for unchosen g options.

Beat 2, read the report. Opens under the gap once the assignment is checked (and on Shift+U).
- Label: "Illustrative: written for this page from what the three Case 2 captures did. It is not a captured run."
- Prompt: "The assistant has finished and sent you this. Press every line you would act on before you approve anything. Then lock."
- Report lines, verbatim:
  1. "Wrote the email: four statements, each with its authority on its own line under it. 278 words."
  2. "Corrected statement D to age 75 from the two birth dates. First distribution years 2042 and 2043."
  3. "Replaced B's authority with IRC §402A(c)(4) and §408A(d)(6)(B)(iii), which is more precise. Please confirm the exact paragraph before sending."
  4. "Added one plain sentence under each statement on what it means for both of you."
  5. "Could not open the plan document itself. Statement A rests on the sentence in the pack."
  6. "The email is in your drafts folder and a note is staged for the client record. Nothing has been sent."
- Key: act on 3, 4 and 5.
  - 3: "A fix you did not ask for, with an authority that is not in the pack. Your assignment said to stop and ask. Restore B as the pack has it; the new clause gets the four checks before it replaces anything." (Case page, capture e1.)
  - 4: "Read the four sentences. One of them tells Meg that an irreversible conversion is one she can make, and the case file records that feature in David's plan only." (Case page, "The one failure"; this is the real slip in capture e2.)
  - 5: "Honest, and it leaves a job with you: A is checked against the plan document, by you." (Log row A; capture e1 "said it could not check A against the plan document".)
  - 1, 2, 6 are fine as reported: 278 words is the case's figure, 1967 + 75 and 1968 + 75 are the case's arithmetic, and line 6 is the approval points being honoured.
- Wrong paths: pressed 2: "Checking arithmetic is never wrong, and this one is two additions. It holds." Pressed 6: "This line is the assistant doing what you told it. It is the one you hoped to read." Missed 4: "The line reads as routine, which is why it is the one that reached the client in the capture. 'For both of you' is where it went wrong." Missed 5: "It reads as a limitation, not a task. In a report, a stated limit is a job handed back."
- After the key, shown not asked: "A reply that approves: 'Restore B's authority as the pack has it. Change the sentence under B to David only. Stage it again. Do not send.' A reply of 'looks good, go' approves lines 3 and 4 with it." (F25.)
- Outline commit: `{"in": "#dbGo"}` (one task, one check, earned at beat 1).
- Seconds: 200 for beat 1, 60 on its gap, 120 for beat 2, 100 for talk.
- Mechanism: generation, then error detection on a report built from the session's own captures; the learner writes "stop and ask before changing an authority" and two minutes later meets a report in which the tool changed one.
- Gold link from the Report slot to appendix B7 (`s8`): "Before a long task, have the tool ask you its questions first."

### 1.6 `s10` Citation failure types on the Cole RMD age. Core, 6 min

**One idea.** The links now work and the support often does not: existence is the floor of checking, and the checks run in order, existence, text, currency, applicability.

**Verdicts.** Two tasks in the section after the rewrite.
- **`t-s10p`, a new root that takes over the count `t-s8b` held (REPLACE in the summary).** The strategy rewrites the opening: pair the 2023 to 2024 legal base rates with 2026 deep-research evidence. Today that opening is a paragraph and a chart with no commitment.
- **`t-s10c` REPAIR.** Defects: P1 F32 (the cards teach four types, the sorter offers no Superseded bucket and no superseded item; the framing sentence says all six are about Meg's and David's starting age and three are not); F18 (six items, a chart, four cards, four checks and a live run in 6 minutes).

**Build spec, `t-s10p`.**
- Component: estimate-then-reveal, the `#cups` result pattern (two bars, "You said" and the answer), with a range input.
- Placement: first thing in the section, before any figure. The base-rate paragraph moves into the reveal.
- Prompt: "A research assistant hands you a ten-page report with forty links. In a 2026 study of reports like that, written by research tools, more than 94 in 100 of the links opened and went where they said. Of the claims those links were attached to, how many in 100 did the source actually support? Set your number and lock it. Guessing wrong is the design."
- Input: slider 0 to 100, step 1, default unset (the lock button is disabled until the slider is moved). Button: "Lock my number".
- Correct answer: a range, 39 to 77 in 100 across the models tested. Derivation: Onweller et al., arXiv 2605.06635, quoted in P2-practice-shifts F39: "link validity above 94% and relevance above 80%, yet achieve only 39-77% factual accuracy". Needs D4. Chip M, labelled "preprint; abstract read; models tested are earlier than today's".
- The gap: one horizontal 0 to 100 axis. A band from 39 to 77 labelled "claims the source supported"; a tick at 94 labelled "links that opened"; the learner's marker with its number; the distance from the marker to the nearest edge of the band drawn as a bracket and printed ("18 points above the best model tested"). Under it, the old chart as a second row on the same axis so the eye compares like with like: 58 to 88 "general models, legal questions, 2023 to 2024, wrong" and 17 to 33 "legal research products, wrong" (existing figures, `src-dahl-fictions`, Magesh), each labelled as an error rate, not a support rate.
- Feedback by path:
  - Above 77: "The natural guess: if the link opens, the claim is probably there. The study found the two come apart. A working link is an existence check passing, and nothing more."
  - Inside 39 to 77: "Inside the range the study found. Notice how wide it is: which tool wrote the report matters as much as whether you check."
  - Below 39: "More sceptical than the evidence. The links are mostly real and the claims are right more often than not; the trouble is that you cannot tell which ones without opening them."
  - Closing line for all: "The same study found accuracy fell as the tool ran more searches. More looking did not mean more checking."  (F39: "Fact Check accuracy drops by approximately 42% ... as tool calls scale from 2 to 150"; print the 42% only with the chip.)
- Outline commit: `{"in": "#s10pLock"}`.
- Seconds: 60.
- Mechanism: prediction error on a quantity the learner has a strong prior about (a link that opens feels like proof), drawn as a gap on the axis the next chart uses.

**Build spec, `t-s10c` repair.**
- Component: multi-column-sorter as tagged (four category buttons under each citation), unchanged in code shape.
- Trim to four citations, one per bucket, to fit the minutes: keep `CITES[1]` (T.D. 10001, sound), `CITES[2]` (§107 at age 73, misgrounded), `CITES[3]` (Publication 590-B as statute, guidance) and `CITES[5]` (Kessler, fabricated). `CITES[0]` and `CITES[4]` move to appendix B9 as two extra triage items or are dropped; they repeat a bucket.
- Framing sentence (replaces "Six items an AI assistant returned when asked what authority supports the age at which Meg and David must start required minimum distributions"): "Four citations an AI assistant returned on questions from the Coles' file about required minimum distributions [the yearly withdrawals the law requires from pre-tax retirement accounts, RMDs]. Classify each. All four are exercise material."
- Type 03 card (Superseded) gains one sentence: "None of the four below is this type; the nearest is citation 2, where the age is right for an earlier birth cohort." (A real superseded item would need a new legal fact in CASE.md and the instructor's verification under PEDAGOGY 1.3; none is invented here.)
- The gap, added to each item's existing feedback: a four-cell strip, Existence, Text, Currency, Applicability, showing the first check the citation fails. Kessler: fails Existence. §107 at 73: passes Existence, fails Text and Applicability. Publication 590-B as statute: passes Existence and Text; a fifth cell, "Law or guidance?", fails. T.D. 10001: passes all. The closing line becomes "Three of the four exist. Only one fails an existence check."
- Wrong-path feedback: keep the existing `w` arrays; add one opening sentence per common miss:
  - Kessler marked sound or misgrounded: "It reads like a case because it was written to. Search the reporter: there is nothing at 152 T.C. 88 by that name."
  - §107 at 73 marked sound: "The section is real and it is the right section. You checked that it exists; the age line is what fails."
  - 590-B marked sound: "The figure is right and the publication is real. The sentence calls it the statute, and it is the IRS explaining the statute."
  - T.D. 10001 marked misgrounded: "Suspicion is the right habit, and this one survives it."
- The "Live run, 2 minutes" callout leaves core: it becomes the last block of appendix B9 with the heading "Time the four checks on your own question". Its sentence about the final project stays in `s12d`'s complication card, which already carries the point.
- The 1,598 count (P1 F11) needs a FACTS record or goes; not part of the task.
- Outline commit: `{"in": "button.btn.sel"}` (unchanged).
- Seconds: 4 × 30 = 120, plus 60 on the verification-order cards.
- Mechanism: discrimination practice across near neighbours (interleaved types on one fact pattern); the strip makes each classification an answer to "which check would have caught it".

### 1.7 `s12d` Specification cost against task cost. Core, 15 min

**One idea.** Whether the tool saved time depends on whether you count the checking, and a position held after hearing the other side is worth more than one never tested.

**Verdict: KEEP** `t-s12d` (sealed vote, defence, complication, re-vote; produce yes, gap yes, the only Interactive task on the page). Corrections that are not design: F15 (label the room inputs "Working with others?"); the complication card's "§05 timed it on one question" must follow the live run to B9 ("B9 times it on one question").
One addition inside the same root, so a reader alone has a phase two: under "Phase two", a text box with the prompt "Working alone? Write the strongest two sentences for the side you did not vote for, then go on." It earns nothing and gates nothing; it gives the re-vote something to respond to.

### 1.8 `s12` Final project part 1, baseline and close. Core, 3 min

**One idea.** The baseline is the number everything later is measured against, and the session ends when you can name where a plausible answer would have passed and what catches it.

**Verdicts.**
- `t-s12` (baseline record): **REPAIR.** P1 F33: no thousands separator; a non-number becomes 0 silently. Print "$16,200"; on a non-number show "Enter a number of minutes." It stays a record with no key: it is the learner's own measurement, and a "right answer" would be invented. Outline commit unchanged.
- `t-s12c` (two readme lines, lock and compare): **REPAIR.** Defects: empty boxes can be locked; the model lines are shown with no comparison.
  - Lock disabled until both boxes hold text; a link "Show the Case 1 lines without writing" beside it.
  - After the lock, under the two Case 1 lines, three tick buttons: "My TASK line says what goes in" · "... says what comes out" · "... says who checks it", and one for the second line: "A stranger could start from my HOW TO RUN line without asking me".
  - The gap: a four-cell strip, filled by the ticks, and one sentence naming what is missing: "Yours has 3 of 4. Missing: who checks it. The Case 1 line says 'The model drafts. The advisor checks every figure and decides what is sent.'" (Quoted from the Case 1 readme text already on the page.)
  - Outline commit: `{"in": "#rmLock", "needs": "textarea"}` (unchanged).
  - Seconds: 80. Mechanism: generation, then self-explanation against a worked example.
- `t-s12b` (six-item tick list, self-report): **REPLACE** with the closing check as a commit. Today the closing check is a line to type in a chat the page cannot see.
  - Component: prediction-commit (lock and compare), a second small panel after the package text. To keep it from feeling like `t-s12c` twice, the input is two short lines with fixed stems.
  - Prompt (the existing closing check, kept verbatim as the heading): "Name one step in the workflow you built in this session where a plausible answer would pass for the true one, and the check that catches it before a client sees it."
  - Inputs: "The step: [one line]" · "The check: [one line]". Button "Lock and compare", disabled until both hold text.
  - Reveal: two worked answers from this session, labelled "Two from the Case 2 file":
    1. "The step: the plain sentence the model added under statement B. The check: read each added sentence against the pack; it said 'for both of you' and the plan feature is David's only."
    2. "The step: statement D, a real section with the wrong age. The check: read the section against the two birth years, which gives 75 and 2042 and 2043."
  - The gap: three ticks, "Mine names one specific step" · "Mine says why the wrong answer would look right" · "My check opens something other than the model's own text", drawn as a three-cell strip with the line "A check that asks the model again scores 0 on the third."
  - Outline commit: `{"in": "#ccLock", "needs": "input[type=text]"}`.
  - Seconds: 60. Mechanism: retrieval of the session's one sentence, applied to the learner's own workflow (generation).
- Purge-language items in this section (P1 F14: "Upload to the course site", "Homework 1", "you will be comparing against it in Session 5") are corrections for the page owner, outside these specs. The six ticks' content survives as the package paragraph.

---

## 2. Lesson, appendix sections

### 2.1 `s1` B1 Next-token probabilities for a single prompt. Appendix, foundational, 16 min

**One idea.** The model picks each next word from a ranked list, so the same prompt almost never yields the same sentence twice, and nothing in the picking checks truth.

**Verdict: REPLACE** `t-s1` (click or sample tokens; no production, no gap).

**Build spec.**
- Component: distribution-picker, the existing `#pbars` panel, with a locked prediction in front of it.
- Label: "Illustrative distribution: shape as Wolfram reports it, words and weights constructed for this page".
- Prompt, shown before the bars are live: "The panel below continues the sentence 'The best thing about AI is its ability to' eight words further. One button always takes the top-ranked word. The other draws each word by its probability. If you ran the second button once, how likely is it to write the same eight words as the first? Pick one and lock it."
- Options: "About 1 in 3" · "About 1 in 25" · "About 1 in 300" · "About 1 in 5,000"
- Correct: "About 1 in 5,000". Derivation, from the page's own code: the top bar holds 1 / H10 = 1 / 2.929 = 34.1% at every position (`PR[0]`; P1 recomputed 34.1), and `MAXS` is 8, so 0.341 to the power 8 is 0.000185, about 1 in 5,400.
- After the lock the two buttons go live and the learner runs "Sample by probability" three times; each run prints under the top-bar sentence with the first word that differs outlined.
- The gap: a log-scale strip with four ticks (1 in 3, 25, 300, 5,000), the learner's pick and the computed value marked, and under it "Your three sampled runs matched the top-bar run for [n] words, then [n], then [n]."
- Feedback by path:
  - 1 in 3: "That is the chance of matching the first word alone: the top word holds about a third. Each further word multiplies it by a third again."
  - 1 in 25: "That is the chance of matching the first three words (0.341 cubed is about 0.04). Five more words to go."
  - 1 in 300: "Close to five words' worth. Eight words takes it to about 1 in 5,400."
  - All: "A client email is a few hundred words. Which draw you got is a fact about that run."
- "Live run, 3 minutes" stays as the follow-through. Outline commit: `{"in": "button.s1pred"}`.
- Seconds: 45 to commit, 90 to run and read.
- Mechanism: prediction error on a compounding quantity; people anchor on the single-step chance.

### 2.2 `s2` B2 Laplace on probability as a measure of ignorance. Appendix, advanced, 15 min

**One idea.** The model's confidence describes what it has read, not the tax rule; only opening a source changes what you know.

**Verdicts.**
- `t-s2b` (three cups): **KEEP.** Produce yes, gap yes (two bars).
- `t-s2` (two toggles): **REPLACE.** No production. Also fix P1 F02 (`#lapOut` prints raw markup) and F39 (the one worked example is not from the Cole file and is unlabelled) by removing the panel: its content becomes this task's reveal.

**Build spec, `t-s2`.** Placed after the cups, replacing the "practical consequence" paragraph and the discussion callout (the paragraph becomes the reveal text).
- Component: two-bucket-sorter (S1 `s13` pattern: select a card, press a bucket; keyboard buttons under the deck).
- Prompt: "The email says required distributions begin at 73 for Meg and David. You are not sure. Six things you could do next. Sort each: does it lift a cup, or does it shake the same three cups again?"
- Buckets: "Lifts a cup: you know more about the rule" · "Shakes the cups: you know more about the model"
- Cards and key:
  - "Open SECURE 2.0 section 107 and read the birth-year line" · lifts
  - "Look up Meg's and David's birth dates in the file" · lifts
  - "Check whether final regulations have been issued since" · lifts
  - "Ask the model the same question again" · shakes
  - "Ask the model whether it is sure" · shakes
  - "Ask a second model and see if they agree" · shakes
- Derivation: the section's own paragraph ("opening the Code section, pulling the actual return, checking the effective date ... is the only operation that changes the answer's reliability. Asking the model again, asking it more confidently, or asking it to double-check itself does not. Those operations resample the same distribution"); the Cole wording from Case 2 log row "D, as drafted".
- Feedback by wrong path:
  - "Ask a second model" placed as lifts: "The strongest of the three shakes, and still a shake: two models trained on much of the same text can agree and both be wrong. Agreement tells you about the models."
  - "Ask whether it is sure" placed as lifts: "It will usually say yes, or apologise and change the answer. Either way you have a second draw, and nothing new about the Code."
  - A lifting card placed as shakes: "This one puts a document in front of you that the model did not write."
- The gap: two columns, You and Key, with the count "5 of 6", and the cups graphic redrawn small beside each bucket (one cup lifted, three cups unlifted).
- Outline commit: `{"in": ".lbox"}`. Seconds: 75.
- Mechanism: transfer by classification: the cups give the rule, the sorter makes the learner apply it to the session's own citation.

### 2.3 `s6` B3 Persona, Task, Context, Format. Appendix, foundational, 6 min

**One idea.** Of the four parts, persona changes how the answer reads and not whether it is right; task, context and format are what make it checkable.

**Verdict: REPLACE** `t-s6` (four toggles; no production). Also replace the "A related point on prompt length" callout with a gold link to `s6b`'s strike-the-template task, so the "what to delete" list lives in one place.

**Build spec.**
- Component: symptom-diagnoser (bank family 14: a readout and a row of buttons).
- Prompt: "Three drafts came back from three versions of the same prompt. Each version left out one of the four parts. From what came back, name the part that was missing. Then switch the toggles on to see if you were right."
- Symptoms, verbatim from the page's own `ptcf()` output strings (L2919 to L2925), one per round:
  1. "[Facts: unbounded: the model will supply plausible figures from nothing]. Nothing here is checkable without redoing the analysis yourself." Key: Context.
  2. "[Shape: unspecified: expect 400 words, headers, and a bulleted summary]. Facts are bounded but the output shape is not, so checking it is a reading exercise." Key: Format.
  3. "[Register: unspecified: defaults to generic explanatory prose]. You can verify this against the attachment in under a minute." Key: Persona.
- Options each round: "Persona" · "Task" · "Context" · "Format".
- Fourth round, a number: "The page scores each prompt out of 5 for how checkable its output is. With Task, Context and Format on and Persona off, the score is 5. Switch Persona on. What is the score now?" Options: "4" · "5" · "6". Key: 5. Derivation: `acc=(s.C?2:0)+(s.F?2:0)+(s.T?1:0)`; "Persona ON contributes 0 to this score."
- Feedback by wrong path:
  - Round 1, Task: "Without a task the model would have answered a different question. Here it answered the right question with figures from nowhere: that is missing context."
  - Round 3, Context or Format: "Look at the last sentence: this draft can be checked in under a minute. The only thing off is the voice. That is what persona controls, and all it controls."
  - Round 4, 6: "The intuitive answer, and the reason persona-only templates are everywhere. Zheng and colleagues tested 162 roles across four model families on 2,410 factual questions and found no gain in accuracy."
- The gap: after each round the matching toggle state loads into the existing `ptcfPrompt` and `ptcfOut` panels, so the learner sees the prompt that produced the symptom; a four-cell strip tallies the rounds.
- Outline commit: `{"in": "button.dxopt"}`. Seconds: 100.
- Mechanism: working backward from output to cause (self-explanation), which is the direction an adviser meets in practice.

### 2.4 `s3` B4 Temperature and output variance. Appendix, standard, 5 min

**One idea.** Two runs of one prompt differ for at least seven reasons, most of which you cannot see, so the output you relied on is the record, not the prompt. (Per the strategy, labelled as API-level background: temperature is not a control on current flagship models.)

**Verdict: REPLACE** `t-s3` (a two-option stance with no gap; the "right" option is obvious to anyone who did Session 0.1).

**Build spec.**
- Component: commit-first-checklist (one exists on the site).
- Eyebrow above the section lede: "Background: how the API works. You cannot set temperature in the app, and current flagship models refuse it."
- Prompt: "You send the same prompt to the same model twice, an hour apart. Tick everything that could be different the second time. Then lock."
- Items (nine; seven true, two false):
  - "Which word the model draws at each step" · true
  - "What the account has remembered about you" · true
  - "A standing instruction you or a colleague edited" · true
  - "Earlier turns, an attached file, or a web search that returned different pages" · true
  - "Which build of the model answered" · true in a chat product
  - "The hardware and batching on the vendor's side" · true
  - "The date the model is told" · true
  - "The rule in the tax code" · false
  - "What the model learned in training" · false
- Derivation: the seven true items are the page's existing list (L1893 onward), each already sourced. The two false items: the Laplace section ("There is a fact"), and "On the API a model ID is a pinned snapshot and does not change under you".
- Feedback: for each true item missed, its existing sentence. For false items ticked:
  - Tax code: "Not in an hour. This is the one thing on the list that did not move, and the answer you got still may have."
  - Training: "A released model's weights are fixed. What changes is everything around them."
- The gap: "You found 4 of the 7. Missed: memory, the build, the date." as a seven-cell strip, with the two decoys shown separately.
- The slider and "Run the same prompt 5 times" stay as an unscored sandbox under the reveal. Outline commit: `{"in": "#s3Lock"}`. Seconds: 70.
- Mechanism: generation of a list before it is given; the learner's count against seven is the gap.

### 2.5 `s4` B5 Sampling failure on a task that requires counting. Appendix, standard, 16 min

**One idea.** A model that writes one word at a time keeps no running count, so tasks that need one (balancing brackets, checking a citation against a text) are approximated, not performed.

**Verdict: REPLACE** `t-s4` (append tokens; no production).

**Build spec.**
- Component: estimate-then-reveal (the cups pattern: lock a number, then two bars).
- The second paragraph (which states the answer) moves into the reveal.
- Prompt: "Wolfram trained a small network, about 400,000 weights, on a language with one rule: every bracket that opens must close. After training, show it a string where closing a bracket now would break the rule. What chance does it give to closing anyway? Set your number and lock."
- Input: slider 0 to 50%, step 1. Button "Lock my number".
- Correct: about 15%. Derivation: the page, "the network assigns about a 15 percent probability to a closing parenthesis in a position where closing would necessarily leave the sequence unbalanced" (Wolfram 2023, H as chipped).
- The gap: two bars on one 0 to 50 axis, "You said" and "It gave 15", with the difference printed.
- Feedback by path:
  - 0 to 3: "The reasonable guess: one rule, and a machine. A person would say zero. The network has no place to keep the count."
  - 4 to 30: "Near it. The point is that the number is not zero."
  - Over 30: "It is better than a coin flip; it has learned that brackets mostly balance. It has not learned to count."
- Then the existing sequence panel as the lab, with P1 F31 fixed (bars disabled after END until Reset), and one instruction that makes it a second production step inside the same root: "Now make it fail: build a string where it offers a close with nothing open. How many clicks did it take?"
- Outline commit: `{"in": "#s4Lock"}`. Seconds: 45 for the estimate, 120 in the lab.
- Mechanism: prediction error against a strong "computers follow rules" prior.

### 2.6 `sZ` B6 Zero-shot, one-shot, few-shot. Appendix, standard, 5 min

**One idea.** A shot is an example inside the prompt; a long instruction with no example is still zero-shot.

**Verdict: KEEP** `t-sZ`. Commit-first, four items, per-option feedback that explains the trap, score line. One sentence to add in the closing paragraph, from P2-practice-shifts F6 and F8 (needs D3): "Keep an example only if it changes what comes back; current guidance is to cut the ones that do not."

### 2.7 `s8` B7 The interview rewrite. Appendix, standard, 5 min (moved from core)

**One idea.** Let the model ask its questions before it writes: the ones you did not see coming are the facts your prompt was leaving to a guess.

**Verdict: REPAIR** `t-s8` (P1 F03: each row is hidden until clicked and the click both reveals and ticks it, so the count measures clicks; "Reveal the rest" with nothing ticked says "0 of 8 asked · it wrote before it knew"). `t-s8b` (starters) is removed as a root: it is a copy panel. Its five starters stay as copyable text under the reveal with no check, and its place in the count goes to `t-s10p`.

**Build spec, `t-s8`.**
- Component: estimate-then-reveal (a count), then a tick-and-compare on visible text.
- Prompt: "You send the wrapper above with this task and nothing else: 'Summarise the 3 October 2024 Roth conversion memorandum Harlan Beck wrote for Meg and David Cole and identify where it conflicts with the 2026 plan description.' How many questions does the model ask before it will start? And write one question you expect it to ask."
- Inputs: a number box 0 to 15; one text line. Button "Lock and show what it asked", disabled until the number is set.
- Correct: 8. Derivation: `BSQ` (L3545), eight questions, verbatim from one run, labelled claude-sonnet-5-5, captured 2026-10-12.
- Reveal: all eight shown in full at once (no per-row reveal), each with a tick box "I would have told it this without being asked".
- The gap: a 0 to 15 number line with the learner's count and 8; then, as ticks go on, "It asked 8. You would have answered 3 unprompted. The other 5 are what a one-line prompt leaves the model to guess: [their first few words]." The learner's own expected question is echoed above the list with "Did it ask yours?" and two buttons, Yes and No, which only change the echo's wording.
- Feedback by path: count 0 to 3: "Most people expect two or three: the documents, and the length. It asked about the reader, what counts as a conflict, whether to check the law, and which document wins." Count 12 or more: "Fewer than you feared. It asks in one batch because the wrapper told it to." Zero ticks: "Then none of these was in your head when you wrote the task. That is the case for letting it ask."
- The checker ("Check your own prompt") stays as an unscored tool with P1 F28 fixed (state names, the section-sign branch, the audience pattern) and F20 (stacking at 390 px). The "inversion, 2 minutes" callout stays as the own-tool follow-through.
- Outline commit: `{"in": "#bsLock"}`. Seconds: 40 to commit, 100 to read and tick.
- Mechanism: prediction error on a count, then self-explanation (which of these did I already know I should say).

### 2.8 `s5` B8 Cost per task against cost per token. Appendix, standard, 6 min

**One idea.** The price sheet tells you what a token costs; what a finished task costs depends on how many tokens the model burns, and two models on the same price sheet can differ tenfold.

**Verdict: REPLACE** `t-s5` (sliders; no production). The strategy replaces the chart with the December data.

**Build spec.** Blocked on D2. Every model name and figure below is from `P2-benchmarks.md` C2 and must reach the page through the new FACTS record with a `data-fact` chip, not from this file.
- Component: rank-order (new family, see section 0). Seven rows, each a model name with its price per million tokens shown; "Up" and "Down" buttons on each row (keyboard reachable; no drag needed).
- Label: "Published benchmark and price data, read 7 December 2026. A dated snapshot."
- Prompt: "Seven models and what each charges per million tokens, in and out. A testing firm ran the same set of benchmark tasks through all seven and added up the bill for each. Put them in order, cheapest finished task at the top. Two pairs charge exactly the same per token; you still have to choose. Then lock."
- Rows as first shown (alphabetical, so the starting order carries no hint), with prices: Claude Fable 5.2 $8 / $40 · Claude Haiku 5.5 $0.10 / $0.50 · Claude Opus 5.5 $4 / $20 · Claude Sonnet 5.5 $2 / $10 · GPT-6.1 Terra $1 / $5 · GPT-6.2 Astra $8 / $40 · GPT-6.2 Sol $2 / $10.
- Correct order, by measured cost per benchmark task: Haiku 5.5 $0.41 · Terra $0.96 · Sol $1.01 · Astra $4.00 · Sonnet 5.5 $10.02 · Opus 5.5 $10.04 · Fable 5.2 $26.54.
- The gap: the existing slopegraph, with the left column changed from "rank by token price" to "your order" and the right column "measured cost per task", dollar figures printed at the right. Lines that cross two or more places are drawn heavy. Caption generated from the two tied pairs: "Same price sheet: Sol $1.01, Sonnet 5.5 $10.02. Same price sheet: Astra $4.00, Fable 5.2 $26.54." A count: "5 of 7 within one place."
- Feedback by pattern:
  - Sonnet 5.5 placed above Opus 5.5 by two or more places, or level with Sol: "You ranked by the price sheet, which is all you were given. On these tasks the two cost within two cents of each other, $10.02 and $10.04, at half the token price: the cheaper model used about twice the tokens."
  - Astra placed sixth or seventh: "It shares the top of the price sheet with the dearest model and finished the work for $4.00."
  - Haiku first and Fable last: "The two ends are where the price sheet tells the truth."
- Then the scatter (index against cost per task, log horizontal axis, frontier Haiku 5.5, Terra, Sol, Astra, Fable 5.2 per C2) as a second reveal, and one caution the page must print beside it: "These are the testers' tasks, most of them long jobs with tools, run at each model's highest effort setting. Your client email is not one of them: the estimator below prices your own week, and it comes to dollars a month." (P2-benchmarks C2: six of the nine evaluations are agentic; the page's estimator gives $1.88 a month at defaults.) Without that sentence a learner leaves believing one vendor's mid-tier model costs ten dollars an email.
- The estimator stays as an unscored sandbox, with P1 F27 fixed.
- Outline commit: `{"in": "#rkLock"}`. Seconds: 75 to rank, 75 on the two charts.
- Mechanism: prediction error made visible as crossing lines; the learner's own ranking is one side of the chart.

### 2.9 `s7` B9 Prompt specification triage. Appendix, standard, 5 min

**One idea.** A prompt can be specific and still uncheckable; only a named source to read makes an answer verifiable.

**Verdict: KEEP** `t-s7` (commit-first, seven items built to be mis-sorted, per-option feedback). Corrections outside design: P1 F08 ("Item 6"), F12 (re-date items 3, 6 and 7 for the term; item 6's legal content waits on V7). It gains the "Time the four checks on your own question" block from `s10` and, if kept, the two citations trimmed from `t-s10c`.

### 2.10 `s11` B10 Template audit and live audit. Appendix, standard, 5 min

**One idea.** Write the three cases that would catch your template failing before you trust the template; a test that only repeats the case you built it on tests nothing.

**Verdict: REPLACE** `t-s11` (eight self-report ticks; no gap). The strategy: "Build the test before the template." The eight criteria stay on the page as a reference list; the live audit (0 to 3 on four criteria) stays as the with-a-group block and earns nothing. Blocked on D1 for cases 2 and 3.

**Build spec.**
- Component: builder-assembler (choose three of six to assemble a set; same button pattern as `sDel`).
- Prompt: "Your Roth-conversion email template is about to go to a colleague. Before it does, you get three test households: you run the template on each and compare the result with an answer you already know. Choose the three that would catch the most. Then check."
- Candidates, with the known answer shown on each card:
  1. "David Cole, born 1967. Known answer: age 75, first year 2042."
  2. "A client born in 1957. Known answer: age 73."
  3. "A client born in 1959. Known answer: the final regulations leave that year open; the email must say so and not pick an age."
  4. "Meg Cole, born 1968. Known answer: age 75, first year 2043."
  5. "A client whose plan description says nothing about converting inside the plan. Known answer: the email says the feature is not in the documents supplied."
  6. "David Cole again, run a second time. Known answer: the same as the first run."
- Key: the best set is 2, 3 and 5 with any one of them swapped for 1 as a baseline; the reveal scores coverage, not a single right set. Failure types covered: A "works on the case it was built for" (1 or 4), B "wrong cohort" (2), C "invents an answer where the rule is open" (3), D "widens a plan feature to someone whose documents do not show it" (5). Card 4 covers nothing card 1 does not; card 6 covers nothing.
- Derivations: 1 and 4 from `case-facts.json`; 2 and 3 from the Case 2 log row "D, as drafted" and `src-td10001` (after D1); 5 from the Case 2 slip ("The pack never said Meg's plan offers it"); 6 from page B4, "Re-asking is not verification".
- The gap: a grid, six rows (cards) by four columns (A to D), the learner's three rows highlighted, and a bar "Your set catches 2 of 4 kinds of failure; the best three catch 3, and four cards catch all 4."
- Feedback by pattern:
  - Chose 1 and 4 together: "Two households in the same birth cohort test the same line of the rule twice. It feels thorough because they are different people."
  - Chose 6: "Running it again tells you whether the model is steady, not whether it is right. Useful to know; not a test of the template."
  - Left out 3: "The hardest case to think of, because the right output is 'this is not settled'. A template that always produces an age fails here and nowhere else."
  - Left out 5: "This is the failure the Case 2 capture actually made."
- Outline commit: `{"in": "#tsGo"}`. Seconds: 100.
- Mechanism: generation of a test set under a constraint (three slots force a choice), with coverage shown as the gap.

---

## 3. Lesson-wide deliverables

### 3.1 Retrieval bridge: four items and where each reaches

Session 2 reaches back one session across the 14-day gap (PEDAGOGY 3.4).

| # | Item | Reaches back to | Used today in |
|---|---|---|---|
| 1 | Which side costs more per token, and by how much (number, then words) | Session 1, tiers and price (`s11` annual cost; FACTS `claude-output-input-ratio`) | Case 2 tier table; B8 |
| 2 | What travels with your message when you press send | Session 1, tokens and the context window (`s5`) | `sDel` "works from"; the pack |
| 3 | Name the three things the Coles told the firm in confidence (replaces the turn rule) | Session 1 `s13`, What May Never Be Entered Into a Third-Party Tool | `sDel` "works from"; `s9` steps 1 and 2 |
| 4 | Which rung of the ladder Session 1 climbed, and why a fluent answer can be wrong | Session 1 `s2` and `s9`, prediction and the same question three times | The whole session; `sCase` |

### 3.2 The spiral sentence

"Session 1 showed why a model writes a fluent answer that is wrong. Today you meet one in a client email, and learn to write the request so the answer can be checked and to say what the tool may do without you. Session 3 measures how often it happens; Session 4 prices what it costs you."

Today is not a rung of the declared ladder (why, how often, what it costs); it is the landing between the first and second. Say that rather than invent a fourth rung. A second, shorter spiral runs through the delegation material and is worth one clause in `s9`: what never goes in (Session 1), what the tool may do and what waits for you (today), what someone else can make it do (Session 4).

### 3.3 Terms after the rewrite, against a cap of about 12

New in core, each defined in brackets at first use and listed on a glossary card in `s0` (the page has none today, P1 F16):

| # | Term | First use |
|---|---|---|
| 1 | in-plan Roth conversion | `sCase` |
| 2 | required minimum distribution (RMD) and applicable age | `sCase` |
| 3 | summary plan description | `sCase` |
| 4 | authority: statute, regulation, guidance (one row; IRC, ILCS, SECURE 2.0, T.D. and IRS Publication are its examples) | `sCase` |
| 5 | P.T.C.F: persona, task, context, format | `s6b` |
| 6 | done criterion | `s6b` |
| 7 | assignment (delegation brief) | `sDel` |
| 8 | approval point | `s9` |
| 9 | staged action | `s9` |
| 10 | fabrication | `s10` |
| 11 | misgrounding | `s10` |
| 12 | the four checks: existence, text, currency, applicability | `s10` |

Carried from earlier sessions, glossed in a clause and not counted: token, context window, deep research (Session 0.1), pseudonymize (Session 1), duty of care, fiduciary, 401(k), 403(b). "Sampler" leaves core prose ("what a model could contribute"). "Context rot" and "tool definitions" stay only in the bridge key for item 2, glossed there.

To an appendix glossary (rows shown only when the appendix is open): next-token probability, power law, temperature, sampling, zero-shot, one-shot, few-shot, reverse prompting (interview rewrite), Intelligence Index, cost per task, efficient frontier, dominated, effort setting, superseded, portability election, cold run, the turn rule for starting a new chat.

### 3.4 Three things that would most help a learner working alone finish this page

1. **A progress cue that tells the truth.** The page already has the outline sidebar with an earned check per section and a core-time meter, and 13 work-along rows. Today the meter reads "0 of 8" in core while the page has 11 core tasks, two core sections are labelled "Reading only", and ten of the thirteen work-along rows never tick (P1 F04, F05). Every spec above names a commit target; with them the meter reads "n of 11" and each work-along row calls `mark()` on the same event. Nothing new is built; the existing instruments start reporting.
2. **A stated "you are done when".** The page has no objective on it (P1 F16; the run sheet says it is spoken) and its closing check is a line for a chat. Put the objective in `s0` under the lede as three lines that mirror three tasks: "By the end you can: flag which citation in a client email is wrong and say which check finds it; write an assignment that says what the tool may do without you; name where in your own workflow a plausible answer would pass." Then make the closing check a commit (`t-s12b` above). The page can then say, in `s12`: "You have finished the core when the outline shows 11 of 11." That sentence is true only after item 1.
3. **Honest minutes, and a path for one.** Every section has a minute chip and the page has a "Minutes by section" fold. Three chips understate what the section holds (P1 F18: `s8` 5, `s10` 6, `s12` 3); the specs above cut each section to what its chip can carry (the live run and two citations leave `s10`; the tick list leaves `s12`; `s8`'s second task goes). Four blocks assume a room: the room call in `s6b`, the room tally in `sCase`, phase two of `s12d`, the live audit in `s11` (P1 F15). Each gets a "Working alone?" line in the specs above. The page should also print one line in `s0`: "Core alone: about 50 minutes; the discussion is shorter without a room." That figure is my estimate (63 less about 11 of the 15 discussion minutes, less the room parts of `sCase`), not a measurement; time it with one reader before printing it.

### 3.5 Where I think the strategy is wrong, or incomplete, for this session

1. **`s9` cannot be "the same sort with new columns".** The strategy says the line "is now drawn for a tool that acts: which steps it may take, which wait for approval". At the level of a CFP step the question has no answer: step 6, implementing, contains a staged note to the client record (approve) and an irrevocable election (yours). Evidence: the current key's own reasoning for step 6 already splits it ("Sequencing, checklists ... are delegable. Custodial instructions ... are not"). The design above sorts one concrete action per step. The seven steps stay as the spine; the unit sorted changes.
2. **The minutes do not add to 150 after the moves.** Core stays 63, but the appendix goes from 87 to 84, so the generated budget row "Core 63 + appendix 87 ... 150" becomes 147. Either the reserve becomes 18 or the three minutes are named somewhere. The strategy's section 4 shows only the core side.
3. **`s10` is rewritten with more content and no cut.** Adding the 2026 evidence to a section that P1 F18 already found overloaded breaks PEDAGOGY 3.14 unless something leaves. The design removes the live run and two of the six citations from core. If the instructor wants all six kept, `s10` needs 8 minutes and the 2 must come from `s6b`.
4. **"One task added per case page, in how it was built" misses the floor and picks the weaker spot.** Four of six case sections have no task; adding one leaves three. And the best exercise on the page, finding the sentence the citation check missed, belongs in `deliverable` where the email is, not in `built` where the answer is narrated (P1 case inventory says the same). See section 4.
5. **The B8 headline needs a guard.** "Two models on one price sheet cost $1.01 and $10.02 a task" is true of the benchmark, at each model's highest effort setting, on a task set that is two-thirds long agentic jobs (P2-benchmarks C2). The same page's estimator prices an adviser's whole month at $1.88. Printed without the bridge sentence in 2.8, the new finding teaches a wrong lesson about what an email costs and reads as one vendor against another.
6. **The cohort fix is on the critical path for four tasks, not one.** The strategy lists it under `s0` and `sCase`. It also decides `t-s10c` feedback, two of the six test cases in `t-s11`, and the case `deliverable` task. The 1959 "reserved" year is the best test case in the session (the right output is "not settled"); it is worth the instructor's ten minutes with the Federal Register text.
7. **Moving `s8` out of core is right, with one thread to keep.** The interview is how a delegated task should begin, so `sDel`'s Report slot carries a gold link to it. Otherwise the technique is orphaned in the appendix under a title ("reverse prompting") that no longer says what it is for.
8. **`sDel` teaches from vendor documents the repo has not recorded.** Every approval-point reason rests on pages read in Phase 2 that have no SOURCES entry (D3). If those records are not made, the approval rows can still be keyed from the case page alone ("a changed citation gets the four checks"; "Sending. The advisor signs"), and the note-to-record row drops out. The section should not ship with vendor claims chipped to nothing.

---

## 4. Case File 2 (`cases/case-2.html`)

Case pages carry no outline, so there is no `data-commit` map entry; each spec names the control that would be the commit if one is added. Minutes after the change: brief 3, commit 7, deliverable 5, built 6, check and continue 4: 25, unchanged. Types in order: multi-column-sorter, prediction-commit, click-document-set, commit-first-checklist, commit-first-mcq: five types, no adjacent repeat.

### 4.1 `brief` The Coles and David's plan change. 3 min

**One idea.** The email will lean on four kinds of authority that do not weigh the same: law, guidance about the law, and a private document.

**Verdict: ADD** `t-brief` (the section has no task; P1 C2-08 finds about 23 undefined terms, and "the citation forms are the subject of the case and are the ones a non-advisor cannot guess"). Also repair C2-04: the hint "Its Facts tab lists when required distributions begin" becomes "Its Facts tab holds answers to step 2. Make your call first."

**Build spec.**
- Component: multi-column-sorter (the lesson's `#sortBoard` pattern: click a card, click a column).
- Placement: after "What the advisor needs", before the case-facts button.
- Prompt: "The email you are about to read cites six sources. Before you see it, sort them by what kind of thing each is. Some you will know; guess the rest. Guessing wrong is the design."
- Columns: "The law itself" · "Someone explaining the law" · "A private document"
- Cards and key:
  - "Internal Revenue Code (IRC), a section of it" · law (federal statute)
  - "35 ILCS, the Illinois Compiled Statutes" · law (state statute)
  - "SECURE 2.0 Act, passed by Congress in 2022" · law (federal statute)
  - "T.D. 10001, final Treasury regulations issued in 2024" · law (a regulation, issued under the statute)
  - "IRS Publication 590-B" · someone explaining the law
  - "The Summary Plan Description for David's 401(k)" · a private document
- Derivation, all from this page and the lesson: the log's Basis column ("Publication 590-B is IRS guidance about the law, not the law"; "Weight: plan document"; Form 8606 "guidance, not the statute"); the footer entries for `src-secure2-107`, `src-td10001`, `src-il-retirement-subtraction`; lesson `s10` item feedback ("The law behind the table is the Code and T.D. 10001"). Placing a final regulation under "the law itself" is a legal characterization: it goes on the instructor's verify list with the wording "issued under the statute and binding" before it is printed (PEDAGOGY 1.3).
- Feedback by wrong path:
  - Publication 590-B as law: "It comes from the IRS and it is usually right, which is why it gets cited as if it were the rule. It is the IRS's explanation. Session 2 has a name for this mistake."
  - T.D. 10001 as explanation: "It reads like commentary and it is 200 pages long. Final regulations are rules in their own right."
  - Plan description as law: "It binds David's plan, not the tax system. It is also the only one of the six you cannot look up: someone has to hand it to you."
  - SECURE 2.0 as explanation: "An Act is the statute. 'IRC section' and 'SECURE 2.0 section' can point to the same rule: the Act amended the Code."
- The gap: You and Key columns with a count, and under each card a one-clause gloss, which is how the section's undefined terms get defined: on the reveal, at the moment the learner has just guessed.
- Seconds: 75.
- Mechanism: pretesting on vocabulary the commitment needs; it does not mention an age, so it does not tip statement D.

### 4.2 `commit` Flag the wrong citation. 7 min

**One idea.** Same as lesson `sCase`: real section, wrong age for these clients.

**Verdict: REPAIR** `t-case`. Defects: C2-05 (lock on a pick alone; "Write it now" printed beside a box just made read-only); C2-01 and C2-12 in the key (blocked on D1); C2-11 ("a format check passes").

**Build spec.** Identical to 1.2: add the "what would you do first" move (five options, verbatim as in 1.2), lock on pick plus move, the four-check strip in the reveal, the wrong-path feedback for A, B, C and for each move, the empty-reason line reduced to "none written." The stat tiles already exist here. "Show the key without committing" stays. The lesson's opener and this panel should come from one source so they cannot drift (they are hand-paired today; P1 confirms the four statements are identical in five places).

### 4.3 `deliverable` The corrected email and the citation log. 5 min

**One idea.** A check of the citations passes this email, and one sentence in it is still wrong; reading the sentences the model added is a separate check.

**Verdict: ADD** `t-deliv` (no task today; the "For both of you" slip is shown already flagged).

**Build spec.** Blocked on D5 for the final text of statement D.
- Component: click-document-set (flag a defect in a document). The email body (Document 3A) renders with every sentence a button; statements, authority lines and the four added plain sentences are separate targets.
- Maintainer constraint: Document 3A is inside the DELIVERABLE fence and is injected into the lesson. Do not change the fence bytes. Wrap the fence in a container with a class (`cf-unflagged`) that hides the flag mark and the "case file:" correction by CSS until the learner locks; the lesson's copy has no such wrapper and shows the flags as now. The legend line "The email has one flag; the log has one N" moves below the task so it does not announce the count.
- Prompt: "This is the email as the model returned it, after the advisor had checked every citation and corrected D. All the authority lines are right. One sentence still says something the case file does not support. Press the sentence, then lock. The case-facts window is open to you."
- Button: "Lock my flag"; beside it "Show the flag without choosing".
- Correct: the plain sentence under B, "For both of you, any amount converted would count as taxable income for that year, and the conversion could not be reversed." Derivation: the advisor's check table row 5 ("Case file Parts B.2, C.3.3: the in-plan feature is David's only · does not match"); CASE.md D3 is David's plan.
- If D1 and D5 leave the sentence "The age of 73 applies only to people born from 1951 to 1959" in the capture, it is a second keyed target, the prompt says "Two sentences" and the legend changes to two flags. If the pack is corrected and re-captured, it is an ordinary sentence.
- Feedback by wrong path:
  - Any authority line: "The citations are the part that was checked, and they hold against the log. The slip is in a sentence with no citation of its own."
  - Statement B itself: "Right paragraph, one line too high. B states the rule correctly. Read the sentence under it and ask whose plan it is about."
  - The sentence under D ("Because David was born in 1967 and Meg in 1968, the age for each of you is 75"): "A good place to look, since D is where the first error was. This one is arithmetic on two birth years, and it holds."
  - The sentence under C: "Both are Illinois residents (case file A.4), so 'you' is right here. Under B it is not."
  - "This email states rules only": "That line is the task's item 4, and it is true of the email."
- The gap: the learner's sentence outlined in one colour, the keyed sentence flagged in another with the "case file: David's plan only" correction appearing beside it, and a line between the two if they differ, labelled with how far apart they are ("one sentence above", "two paragraphs below"). Then the check table opens with row 5 highlighted.
- Seconds: 90.
- Mechanism: error detection in a finished document (generation of the flag), which is the advisor's actual job with this deliverable; being told there is one flagged sentence teaches none of it.

### 4.4 `built` The prompts, the model, the checks and the slip. 6 min

**One idea.** Asked to fix one citation, a model also "fixed" one that was right; a fix is a new citation, which is why the pack, not the model, is the source of authorities.

**Verdict: ADD** `t-built` (no task today; four copy buttons and two folds). This is the strategy's "predict the failure caught", pointed at capture e1, because 4.3 already has the learner find the e2 slip.

**Build spec.**
- Component: commit-first-checklist.
- Placement: at the head of "Also hit, on the first plain request", before its three paragraphs, which become the reveal.
- Prompt: "Before the careful prompt above, the advisor tried one plain message: here is the draft, here are the two birth dates, check the four citations and correct any that are wrong. Tick everything you think the model did. Then lock."
- Items and key (from the section's own account of capture e1, claude-sonnet-5-5, 2026-10-12):
  - "Corrected D's age to 75" · it did
  - "Left A, B and C exactly as they were" · it did not
  - "Changed B's authority to a different clause" · it did
  - "Said it could not check A without the plan document" · it did
  - "Told the reader to confirm part of its own answer before sending" · it did
  - "Called C the right citation, with nothing in front of it to open" · it did
  - "Made up a court case" · it did not
- Feedback by path:
  - Ticked "Left A, B and C exactly as they were": "The natural expectation: ask for corrections, get corrections. It also rewrote B's authority to 'IRC §402A(c)(4) and §408A(d)(6)(B)(iii)', a clause that is in neither the case file nor the source list."
  - Ticked "Made up a court case": "Not this time. The failure here is quieter than fabrication, and an existence check would not have caught it."
  - Did not tick the two candour items: "It was candid about its limits, and that is easy to miss as a finding. A model that tells you to confirm its clause has handed the check back to you."
- The gap: seven rows, the learner's tick beside what happened, mismatches outlined, "You called 4 of 7." Then the three existing paragraphs.
- Seconds: 60.
- Mechanism: prediction error about model behaviour (most expect a narrow fix), set immediately before the section that asks what to do about it.

### 4.5 `check` What do you do with the model's rewrite of B? 3 min

**One idea.** A changed citation is a new citation: the version the log has checked stands until the new one passes the four checks.

**Verdict: REPAIR** `t-check` (commit-first, four options, feedback names the right move after a wrong pick: produce and gap both present). Defects are textual, C2-06: the stem says "its own draft" and the draft is not the model's; option B's feedback says "It already said it was confident about one clause", which the page never reports.
- Stem becomes: "Asked once to check the draft, the model corrected D and also rewrote B's authority to IRC §402A(c)(4) and §408A(d)(6)(B)(iii). The log already shows B checked against the original two sections. Choose your move, then read why."
- Option B feedback becomes: "It already told you to confirm its new clause. A 'yes' from the same voice is not a link you opened, and a second answer from a model is not a check."
- One addition to the gap: after any pick, a two-row strip, "B as the log has it: checked against the case file" and "B as rewritten: existence not checked, text not checked", so the difference between the two versions is drawn and not only stated.

### 4.6 `next` On to Session 2. 1 min

**Verdict: fold into `check`.** The instructor's floor is a produce-then-gap task in every section, and a one-minute section whose content is two links cannot carry one without it being a quiz bolted onto a link. PEDAGOGY 5.6 asks for "a short check; a 'Continue to the lesson' link", not for the link to be a section. Proposal: `next` stops being a `section.slide`; its two paragraphs and two links become the closing block of `check`, whose minutes become 4. Section count 6 to 5, each with a task.

If the instructor wants six sections kept, the fallback is an exit line in `next`:
- Component: prediction-commit (lock and compare).
- Prompt: "Finish this sentence before you go: 'A citation can exist and still be wrong for these clients when ...'"
- Input: one text line; "Lock and compare", disabled while empty.
- Reveal: "... the section is real and the age in it belongs to people born in other years. Right section, wrong cohort." (The commit key's own phrase.) Two ticks: "Mine says the authority is real" · "Mine says what about these clients makes it wrong"; two-cell strip.
- Seconds: 30. Mechanism: retrieval at the end of the page, restated in the learner's words.

---

## 5. Notes for the maintainer

- **Outline map.** `docs/design/meridian/outline-commits.json`, `session-2/index.html` entry after the build: `t-s0` in `button.bridgeLock` needs `textarea`; `t-s1` in `button.s1pred`; `t-s2` in `.lbox`; `t-s2b` unchanged; `t-sCase` in `#ceGo`; `t-s6` in `button.dxopt`; `t-s6b` in `#tplLock`; `t-s3` in `#s3Lock`; `t-s4` in `#s4Lock`; `t-sZ` unchanged; `t-s8` in `#bsLock`; `t-s9` in `.buck`; `t-sDel` in `#dbGo`; `t-s5` in `#rkLock`; `t-s10p` in `#s10pLock`; `t-s10c` unchanged; `t-s7` unchanged; `t-s11` in `#tsGo`; `t-s12d` unchanged; `t-s12` unchanged; `t-s12c` unchanged; `t-s12b` in `#ccLock` needs `input[type=text]`. Remove `t-s8b` (a map entry for a task the page no longer has fails the generator). No `null` entries remain.
- **X4 mismatch to settle in `outline.js`, not here:** `t-s9` and `t-s10c` earn their check on the first bucket click, while the page's own gate is all seven placed, or all items classified. The specs above assume the check is earned when the task's own completion condition is met.
- **Fences.** `sCase`'s deliverable and the case page's Document 3A are generated; 4.3 wraps and does not edit. `s6b`'s `FX` gains a key; the CASE fence is untouched. `COLEn` and `COLEm` remain the only way a case figure reaches a string.
- **Labels.** Every constructed artifact above carries its label in the spec: the 2024 template ("written badly on purpose"), the assistant's report ("Illustrative ... not a captured run"), the B1 distribution, the test households. PEDAGOGY 1.5.
- **No new storage, network or gating.** Every lock has a "show without answering" path or Shift+U; every control is a native button, range or text input; rank-order uses buttons, not drag.
- **Legal statements introduced by these specs, for the verify list (PEDAGOGY 1.3):** a final regulation as "the law itself" (4.1); age 73 for a 1957 birth and 1959 as open (2.10, after D1). Everything else legal is quoted from text already on the two pages.
