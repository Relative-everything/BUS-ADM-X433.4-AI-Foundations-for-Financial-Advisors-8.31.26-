# P6 interaction design: Session 1 and Case File 1

Written 2026-12-07. Design only; nothing here is built. Pages: `session-1/index.html`,
`cases/case-1.html`. Inputs: PEDAGOGY.md sections 1 to 8, MAINTAINING.md "The outline and the
earned checks", `strategy.md`, `findings/P1-session-1.md` (F-numbers), `findings/P1-case-1.md`
(C1-numbers), `findings/P2-benchmarks.md` section C1, `P2-anthropic.md`, `P2-other-vendors.md`,
`P2-practice-shifts.md`, `P2-regulation.md` (one quotation), the component bank.

Hard limits observed in every spec: no gating, no browser storage, works offline, every control
a `<button>`, `<input>` or `<textarea>` reachable by Tab, every staged panel registered with
`onRevealAll` so Shift+U opens it, and **no design sends a request from the live model console**.
Where a section has a live branch today, the design uses the captured output only and says so.

## 0. Summary

| | KEEP | REPAIR | REPLACE | ADD |
|---|---|---|---|---|
| Lesson (18 teaching sections) | 1 | 9 | 8 | 0 |
| Case File 1 (6 sections) | 1 | 1 | 0 | 4 |
| Total | 2 | 10 | 8 | 4 |

Task roots (`data-task`): lesson 18 before, 18 after (core 8 before, 8 after; one per section,
none added, eleven that were explore-only now commit). Case page 2 before, 6 after. The case
page cannot hold its count and meet the floor of one task per section; see section 9, item 6.

Commit-then-reveal tasks: lesson 7 of 18 before, 18 of 18 after. Case 2 of 6 before, 6 of 6 after.

### FACTS and SOURCES records that must exist before these designs can be built

None of these exists in `facts/FACTS.json` today (50 ids checked). Each design that needs one
says so. Values are in the P2 findings named; nothing below is from memory.

| Proposed id | Holds | Evidence already in the repo |
|---|---|---|
| `aa-frontier-scatter-2026-12` | The eight A7 rows, Index v5.0.2, read 2026-12-07 | P2-benchmarks C1. Retires `aa-frontier-scatter-2026-07`. |
| `aa-effort-variants-2026-12` | Claude Fable 5.2 High 61.9 at $9.08, Max 64.8 at $26.54, Low 53.9 at $3.10 per index task | P2-benchmarks, "Lower-effort variants" table |
| `claude-effort-menu` | The model menu sets model, effort and thinking; five levels; "Low and Medium work well for routine tasks"; "High offers the best overall balance"; thinking cannot be turned off on the six models listed | P2-practice-shifts F14, F15 |
| `claude-sampling-params-removed` | `temperature`, `top_p`, `top_k` removed in API version 2026-10-21 (400 error); earlier versions reject a non-default value on Claude 4.7 and later | P2-anthropic B6 |
| `openai-sampling-params-unsupported` | "omit `temperature`, `top_p`, `logprobs`, and `top_logprobs`" on the newest models | P2-practice-shifts F17 |
| `anthropic-usage-policy-2026-11` | Finance as a high-risk area; the qualified-review duty and the disclosure duty, quoted | P2-anthropic B2 |
| `finra-2027-oversight-report` | Published 7 December 2026; the GenAI practices quoted | P2-regulation section 1 |

Legal and contract characterizations in s14c and A10 are marked **[1.3]**: PEDAGOGY 1.3 requires
the instructor's verification before they are keyed on a served page.

---

## 1. Lesson, section by section (page order)

### s1 · Prediction, Model Tiers, and the Cost of Using Them · core · 4 min

**One idea.** You arrive with a working account and four facts about it that this session builds on.

**Verdict: REPLACE.** Today's `data-task="t-s1"` sits on the pace panel and depth bar, which ask
nothing (F42); the plan select promises a behaviour it does not have (F32). Zero commit.

**Build spec.**
- Component: `retrieval-bridge`. Copy `session-2/index.html` `#bridge` (`data-comp="retrieval-bridge"`,
  textarea per item, a ghost "Show the answer" button per item, the box turns read-only when its
  key opens). Move `data-task="t-s1"` from the pace panel to this panel. The pace panel and the
  plan select stay, untasked. Fix F32 separately (the select drives the two plan notes in s14b, or the sentence goes).
- Framing line the learner sees: "Four questions from the setup page, before anything new. Write a few words for each, then open the answer. A wrong answer you committed to is remembered better than a right answer you looked up, so guess."
- Items, verbatim, with keys. Every key is text already in `session-0.1/index.html`.

| # | Prompt | Key shown on reveal | Derived from | Used again in |
|---|---|---|---|---|
| 1 | "You finish one task and start a new chat. What does the new chat start with?" | "An empty window, plus whatever your instructions and memory add. Nothing from the earlier chat comes along unless you paste it in." | 0.1 s1, option B and its feedback | A2 (context window) |
| 2 | "You saved custom instructions in Settings last week. Which chats follow them, and what must never be written there?" | "Every conversation on your account, including ones you have not started yet. No client name, account number or other identifying detail." | 0.1 s3, option C and the "Account-wide means every chat" box | s14b, s13 |
| 3 | "You connect Claude to a file-storage service. What can it reach there?" | "Whatever your own login can reach. That is why a work system stays unconnected in this course." | 0.1 s5, option B feedback | s13 |
| 4 | "You close an incognito chat. Is it gone?" | "Gone from your history and from memory, and still retained: 30 days by default. Incognito is not a client-data setting." | 0.1 s7, option B feedback and the callout | s13 |

- After each reveal, three self-mark buttons: "Had it", "Had part", "Missed". Feedback per mark:
  "Had it": none. "Had part": "Read the key once more aloud. The part you dropped is the part section [x] depends on." (x from the last column). "Missed": "Expected: the setup page is a week old. Section [x] returns to this." No red state; nothing is scored against the learner.
- Gap drawn: a four-cell strip under the panel, one cell per item, filled solid for "Had it", half for "Had part", outlined for "Missed", with the section number each feeds printed under the cell. This is a recall gap, not a quantity, so a strip is enough.
- `data-commit`: `data-commit-in="button.btn.ghost"` with `data-commit-needs="textarea"` (same as Session 2); the check is earned when the fourth key is opened with text in its box.
- Seconds: 150 to 180.
- Mechanism: **retrieval** across a one-week gap; without it the first production of the session is ten minutes in.
- Note: Session 0.1 sections s1 to s6 are being rewritten question-first (strategy). Re-derive the four keys from the final 0.1 text before building (PEDAGOGY 8, derived thresholds). See section 9, item 1 for the collision with PEDAGOGY 4.

### sCase · The Intake Summary and the Letter on Two Risk Profiles · core · 10 min

**One idea.** A one-page summary has to choose what leads, and the two spouses' risk scores are far apart; commit to both before you see the finished pair.

**Verdict: REPAIR.** F17: the ranking has no rendered gap on the lesson page (the case page has
one; the lesson's `reveal()` only echoes the three). C1-01: the three-way direction vote is half
answered by the case page's subtitle. C1-09: the score prediction is confirmed in text, not drawn.
C1-10: "compare your reasons" when no reason was asked for. C1-11: fact 3's note uses the wording the case blames for the error.

**Build spec.** One commitment, byte-identical on the lesson and the case page (PEDAGOGY 5.6 as amended v2.1). Change both together.
- Component: `prediction-commit`, the existing `#caseFacts` / `#caseCommit` panel.
- Question 1, prompt unchanged: "1. Rank the three intake facts that most change the plan". Options: the eight `CASEF` titles, unchanged. Add under it one single-line input, label verbatim: "In one line: why does your first choice lead?" It locks with the commit. It is optional for the commit button to enable (a blank line must not block), and the reveal prints it beside the summary's reason.
- Question 2, replaced. Prompt verbatim: "2. Place each spouse's risk score. The firm's twelve-question questionnaire scores each person from 0 to 100; a higher score tolerates more risk. Drag both markers." Inputs: two range inputs, 0 to 100, step 1, labelled "Meg, 58, nurse manager" and "David, 59, senior mechanical engineer", each showing "?" until moved. The commit button needs both moved and three facts ranked.
- Correct answer: Meg 38, David 72, 34 points apart (`COLE.megRiskScore`, `COLE.davidRiskScore`; intake pack section F on the case page). Bands for the drawing: Conservative 30 to 44, Moderately aggressive 65 to 79 (pack section F).
- Reveal for question 1 (copy the case page's `LEAD` and `SIT` arrays and its `cf-sit` list into the lesson, which lacks them): "Your three and the summary's lead share **n of 3** facts", then all eight facts, each tagged "Lead 1/2/3", "Open item" or "Not on the page", with "Your #n" beside the three the learner ranked, and the learner's one line set above the `SIT` reason for their first choice.
- Reveal for question 2, drawn: two horizontal 0 to 100 tracks. On each, the two bands shaded and named, a hollow marker at the learner's value, a solid marker at the file's value, and a bracket between them labelled "you were n points high/low". Under both: "You put them d points apart, with [Meg/David] higher. The file has them 34 apart, David higher: three bands."
- Feedback by path (computed from the two markers), verbatim:
  - Predicted gap under 10: "You put them close together, which is what most couples assume of themselves. These two had never compared answers before the intake meeting. Meg's largest tolerable one-year loss is 10% and David's is 25%."
  - Predicted Meg higher by 10 or more: "You gave Meg the higher score. A reasonable read of a nurse manager who retires first. The file runs the other way: Meg watched her parents' savings halve in 2008, and David thinks being too careful is its own risk."
  - Predicted David higher by 10 to 24: "Right direction, and the distance is bigger than you placed it: 34 points, three bands."
  - Predicted David higher by 25 to 44: "Close on both direction and distance."
  - Predicted David higher by 45 or more: "Right direction; you overshot the distance. 34 points is already three bands on this instrument."
  (The two quotations are in pack section F; both are already printed in Document 3B.)
- Live-room tally: keep the A / B / C inputs. Print under the learner's sliders, after commit, the letter their markers fall in ("Your markers say C") using the existing `CASEV` thresholds, so the chat waterfall in `instructor-notes/session-1-polls.md` still works unchanged.
- Fix C1-11 in `CASEF[2].w` on both pages: "The years with no paycheck and no required distribution are the conversion window: ...".
- `data-commit`: `#caseCommit` (unchanged).
- Seconds: 240 for the commitment; the rest of the ten minutes is the reveal and the three `<details>`.
- Mechanism: **prediction error** on a quantity (the 34-point gap is the fact the letter exists to explain), plus **generation** of one reason.
- Depends on the instructor's answer to strategy checkpoint 4 only for the wording of `SIT[1]` (the beneficiary fact). See section 9, item 9.

### s2 · Candidate Rankings and the Selection Step · core · 6 min

**One idea.** The model writes by picking one likely next word at a time, and the likeliest path can be a fluent, false sentence.

**Verdict: REPAIR.** F18: no commit before the first list renders. F35: a space prints before each comma token. The section's payoff (the top path is false) is in a code comment and a grey sentence, never shown to the learner as a finding.

**Build spec.**
- Component: `distribution-picker` (existing `#s2dist`), with a locked prediction in front and a path comparison behind.
- Step A, before any bar is drawn. Prompt verbatim: "The sentence so far: 'The beneficiary form on David's rollover IRA, signed 11 May 2009, names'. Five words could come next. Which one will the model rank first? Then: which one is true in the Cole file?" Inputs: the five candidates as two rows of buttons in a fixed shuffled order (no percentages shown): "his estate", "Meg", "no one", "his mother Dorothy", "his children". Row 1 label "Model ranks first"; row 2 label "True in the file". Button "Lock both".
- Correct answers: model ranks "Meg" first (38%); true is "his mother Dorothy" (24%, ranked second). Derived from the `S2` array row 0 on the page and from CASE (intake pack section H: "David rollover IRA: primary Dorothy Cole"). The weights are the page's own illustrative distribution and stay labelled "Illustrative distribution".
- Feedback, verbatim:
  - Both right: "You separated what is likely from what is true before the bars appeared. Hold on to that; the machine cannot."
  - Model pick wrong, chose Dorothy for both: "You answered with the fact. The model has no file. Across everything it has read, a spouse is the most common name on an IRA form, so 'Meg' ranks first at 38% and the true name sits second at 24%."
  - Model pick wrong, other: "A fair guess. In this illustration 'Meg' leads at 38%: a spouse is the likeliest name on any IRA form."
  - True pick wrong: "The file says his mother, Dorothy, who died on 9 March 2021. The form was signed in 2009 and never changed. That is why this sentence was chosen."
- Step B, unchanged mechanics: click a candidate six times to build the sentence (fix F35: no space before a token that starts with a comma).
- Step C, the reveal after the sixth token, drawn: three stacked rows on one log-scaled bar, each the product of the six weights on its path.
  - "The path that takes the top word every time": "names Meg as primary beneficiary, and the form was confirmed this year." 0.18% (0.38 × 0.36 × 0.34 × 0.35 × 0.34 × 0.33). Tagged "false".
  - "The true sentence": "names his mother Dorothy with no contingent, but the form has not been updated since March 2021." 0.023% (0.24 × 0.18 × 0.27 × 0.27 × 0.27 × 0.27). Tagged "true".
  - "Your path": the learner's sentence and its product, tagged "true", "false" or "mixed" by whether each token equals the true-path token.
  Caption verbatim: "In this illustration the confident false sentence is about eight times as likely as the true one. Nothing in the process checked which was which." (0.183 / 0.0230 = 7.96.)
- The temperature buttons and the axis toggle stay as untasked exploration below, with one added sentence (strategy item 4): "On the current flagship models you cannot set this; the setting you do have is effort, in section 05." Chip: `claude-sampling-params-removed` (new). Remove "log-log axes" and "power law" from core or define them inline (F19); my recommendation is to move the axis toggle to A6.
- `data-commit`: the "Lock both" button. Cue g2 marks on lock plus six placed, not on the temperature and axis clicks.
- Seconds: 40 for the lock, 60 to build, 20 to read the three bars.
- Mechanism: **contrast** between likely and true, set up by a **prediction** the learner gets wrong in a specific, explainable way.

### s3 (A1) · N-gram Counting and Its Limits · appendix, foundational · 11 min

**One idea.** You cannot build a language model by counting word sequences, because by three words there are already more possible sequences than text to count them in.

**Verdict: REPLACE** the explore-only sandbox task (zero commit). The letter and word generators stay as untasked exploration.

**Build spec.**
- Component: `estimate-then-reveal`; copy `session-2/index.html` `#cups` for the lock-then-chart behaviour, and reuse this section's own `#wallCh` as the reveal.
- Place the task above the corpus box, before the Wolfram quotation that states the answer (move the quotation into the reveal).
- Prompt verbatim: "Take 40,000 common English words. A two-word sequence can be any of 40,000 × 40,000 pairs. Wolfram counts the text available to learn from at a few hundred billion words on the web and another hundred billion in books. At what sequence length do the possible sequences first outnumber all of that text? Pick a length, then lock."
- Inputs: seven buttons, "2 words" to "8 words"; "Lock my guess".
- Correct answer: 3. Derivation: 40,000² = 1.6 billion, below about 400 billion words; 40,000³ is Wolfram's "60 trillion", above it. Both figures are in the Wolfram quotation already on the page (source key `src-wolfram`). Fix F37 at the same time: the bar label reads "the text Wolfram counts, about 400 billion words", chip M (derived).
- Feedback, verbatim:
  - 2: "Pairs can still be counted: 1.6 billion possible pairs against about 400 billion words of text. It is the next word that breaks it."
  - 3: "Right, and earlier than most people expect."
  - 4 or 5: "Sooner than that. Three words already allow about 60 trillion sequences, roughly 150 times the text there is. Most people guess higher because sentences feel short."
  - 6 to 8: "Much sooner. By three words the possible sequences outnumber the text by about 150 to 1. By twenty, Wolfram's 'essay fragment', there are more than particles in the universe."
- Gap drawn: the existing log chart, bars for n = 2 to 8 against the horizontal line for available text, with a marker "your guess" on the learner's bar and "the wall" on n = 3, and the multiple printed on the learner's bar ("your guess is 40,000^(n-3) times past the wall" stated as a power of ten).
- `data-commit`: "Lock my guess".
- Seconds: 45.
- Mechanism: **prediction error** on an exponential, which intuition always underestimates; the surprise is what makes "so it must estimate, not count" memorable.

### s5 (A2) · Token Counts and the Cost of a Document Pass · appendix, foundational · 5 min

**One idea.** The context window is everything sent with the request plus the reply, not the box you type in; a whole Cole document set fits in a tenth of it for under a dollar, so duty, not price or space, decides what goes in.

**Verdict: REPLACE** the paste-and-count gate (zero commit, and F15: it invites a client note). The counter stays as an untasked sandbox with its label changed per F15: "Paste any text of your own that holds no client detail: an article paragraph, a template clause."

**Build spec.**
- Component: `two-bucket-sorter`; copy this page's `.cardsort` (s13), including the select-then-button path for keyboard users.
- Prompt verbatim: "You are in one chat about the Cole file. Sort each card: is it inside the context window for the reply being written now, or outside it?"
- Buckets: "Inside the window: the model can reference it" and "Outside: the model cannot see it".
- Cards, verbatim, with key:

| Card | Key |
|---|---|
| The 12,000 words of wills and powers of attorney you attached to this chat | Inside |
| Your standing instructions | Inside |
| Every earlier message in this same chat | Inside |
| The reply the model is writing right now | Inside |
| The thinking the model does before it replies | Inside |
| A chat from last week that you did not paste in | Outside |
| The plan description in the firm's document system, not attached | Outside |
| The 2009 beneficiary form, which you described from memory but did not upload | Outside |

- Derivation: FACTS `context-window-definition` ("the system prompt, every message and document in the request, tool definitions, and the output including extended thinking ... It is not the input box"); Session 0.1 s1 ("Each chat is its own window. Nothing from an earlier chat comes along unless you paste it in or memory carries it over"). The 12,000-word figure is the A2 table row. "Standing instructions" maps to "system prompt"; chip M for that mapping.
- Wrong-path feedback, per card, verbatim:
  - Reply placed outside: "Most people leave this out. The window holds the output as well as the input, so a long answer uses the same space your documents do."
  - Thinking placed outside: "It is invisible to you, and it still counts. The definition includes the output 'including extended thinking'."
  - Standing instructions placed outside: "You typed them last month, not today, so they feel outside. They are sent with every request, which is why section 05 keeps client detail out of them."
  - Earlier messages placed outside: "The whole conversation is resent each turn. That is why a long chat fills up."
  - Wills placed outside: "An attached document is in the request. It is the largest thing in this window."
  - Last week's chat placed inside: "A new chat is a fresh window. Memory may carry a summary across; the chat itself does not come."
  - Unattached plan description placed inside: "The model reaches only what is sent. A document it has not been given is a document it will guess about."
  - Beneficiary form placed inside: "Your description is inside. The form is not. Whatever you misremembered is now the model's fact."
- Reveal: per-card "you / key" marks, then one drawn meter: a bar of 1,000,000 tokens with a filled segment of 108,000 labelled "all four Cole documents, about 60,000 words: 10.8% of the window, $0.43 to read once on the Opus tier" (existing table row; FACTS `claude-context-window`, `claude-api-price-opus-5-5`). Closing sentence, existing: "Cost is not the constraint. Your duty of care is the constraint."
- `data-commit`: the two "Place in" buttons (same as s13).
- Seconds: 90.
- Mechanism: **contrast** by classification; the three cards people misplace are the three misconceptions FACTS records from the Fall room (the box called the window).

### s6 (A3) · Words Laid Out So That Nearby Means Similar · appendix, foundational · 9 min

**One idea.** A model places words by the company they keep, so two terms with opposite legal effect can sit almost on top of each other.

**Verdict: REPLACE** the three-item quiz. F02 (cannot complete after one wrong answer) and F27 (the keyed nearest word is not the nearest on the layout) disappear with it.

**Build spec.**
- Component: `click-map-explorer`, place-a-point variant, on the existing `#embCh` SVG.
- At load, draw the map without "irrevocable" (all other `EMB` points shown, "revocable" highlighted).
- Prompt verbatim: "This layout puts words close together when they turn up in the same kinds of sentence. 'Revocable' is marked. Where does 'irrevocable' go? Click the map to place it, then lock. (Keyboard: choose a region from the list below.)"
- Inputs: a click anywhere on the map drops a draggable marker. Keyboard and touch alternative: five buttons, "Beside 'revocable'", "Elsewhere among the planning terms", "With the animals", "With the machines", "As far from 'revocable' as the map allows", each of which places the marker at a preset point. "Lock my placement".
- Correct answer: (312, 220), 22.6 units from "revocable" at (296, 204), from the page's `EMB` array. The array is the page's hand-constructed illustration and stays labelled "hand-constructed illustration, not a real projection".
- Gap drawn: the true point appears, a line joins it to the learner's marker with the distance printed, and a 40-unit circle is drawn round "revocable".
- Feedback by distance from "revocable", verbatim:
  - Within 40 units: "That is where the layout has it. You placed it by the sentences it appears in, which is what the model does."
  - 40 to 150 units: "You moved it away because the two mean different things. The layout does not know that. The two words appear in nearly identical sentences, so they land 23 units apart on a map 700 wide."
  - Over 150 units: "You placed it by meaning: opposite words, opposite ends. The model places by company. 'Revocable' and 'irrevocable' share almost every neighbouring word, so they are neighbours, and nothing in the layout pulls them apart."
  - All paths end: "One letter apart, opposite consequences, adjacent in the space. Expect a model to swap terms like these, and read for it."
- After the reveal the existing click-for-neighbours explorer and the "crane" toggle work as now, untasked. In the discussion box replace "GRAT / GRIT" and "1035 versus 1031" with "a Roth conversion versus a Roth contribution" (already on the map as "conversion" and "contribution"; PEDAGOGY 13.2 R9, audience fit). The clause "opposite consequences for estate inclusion, creditor protection and basis step-up" is To-verify item 10 in P1 **[1.3]**; shorten to "opposite legal consequences" unless verified.
- `data-commit`: "Lock my placement" (needs a marker placed).
- Seconds: 45.
- Mechanism: **prediction error** made spatial; the learner sees the distance between where meaning puts the word and where the model does.

### s7 (A4) · The Task a Transformer Cannot Reliably Learn · appendix, standard · 9 min

**One idea.** Exact counting across a long sequence is approximated, not computed, so any long reconciliation is the failure case.

**Verdict: REPAIR.** F03 (an unbalanced sequence is reported as "still tracking"); zero commit.

**Build spec.**
- Component: `distribution-picker` (existing `#parenDist`).
- Before the first "Add" click, the three bars for the empty sequence are drawn at zero width with a drag handle on the ")" row only.
- Prompt verbatim: "Wolfram trained a small network on about 10 million examples of one rule: parentheses must balance. The sequence is empty, so a closing parenthesis here would be an error. After all that training, what probability does the network still give it? Set the bar, then lock." Input: one range, 0 to 50%, step 1 (the bar is the handle; arrow keys move it). "Lock".
- Correct answer: 15%. Source: the Wolfram quotation on this page ("it still assigns a 15% probability ..."), `src-wolfram`. P1 To-verify item 17 notes the "at exactly this state" reading was not re-read against the article; verify before build and soften the readout if the article does not tie the 15% to depth 0.
- Feedback, verbatim:
  - 0 to 2: "Most people say zero: it is one rule and ten million examples. Wolfram's network still gave it 15%. It learned to look right, not to count."
  - 3 to 10: "Low, as you would expect from a trained system. The measured figure is higher: 15%."
  - 11 to 20: "Close. 15%."
  - Over 20: "Lower than that, and still far from safe: 15%, about one time in seven."
- Gap drawn: the ")" bar animates from the learner's value to 15% with both values marked on the same row.
- Then the builder works as now, with F03 fixed: at depth 0 "Add )" is allowed, the sequence is marked invalid in the readout ("Unbalanced: this sequence already broke the rule"), and the `d<0` branch no longer reuses the `d>0` distribution. Readouts must say "simulated" where the figure comes from the page's formula (the simulation first exceeds 15% on an early end at depth 4: 0.35 × (1 − e^(−2/3)) = 17.0%).
- Cole tie, replacing the passive discussion list with one sentence after the reveal: "The Case 1 summary wrote '2043 − 2028 = 15 years' for a window the file gives as 2029 to 2042. Count that range yourself, both ends included, before you read on." (Answer 14; `COLE.megWindowYears`.) Not a second task: a prompt to do by hand what the section says not to delegate.
- `data-commit`: "Lock".
- Seconds: 30.
- Mechanism: **prediction error** on a sourced number; the gap between "one simple rule" and 15% is the whole section.

### s4 (A5) · Fitting a Model by Hand · appendix, advanced · 12 min

**One idea.** The form of a model is chosen before any data arrives, and no amount of tuning rescues a wrong form.

**Verdict: REPAIR.** F01 (the default form cannot reach the stated target and the page never says so); F44 (untouched sliders accepted as guesses; a button labelled "Submit").

**Build spec.**
- Component: `hand-fit-lab` (existing `#fitCh` and knobs).
- New front step. Prompt verbatim: "Three forms, each with knobs to turn. The target is a loss below 0.02. Before you touch a knob: which forms can get there?" Options (single choice): "Only the straight line, a + bx", "Only the curve, a + bx + cx²", "Only the wave, a + b/x + c·sin(x)", "All three, with enough turning". "Lock".
- Correct answer: only the curve. Best achievable loss, from the page's own "Fit it for me" (P1 F01): line 0.0533, curve 0.0035, wave 0.4141.
- Feedback, verbatim:
  - Line: "A straight line is the natural first guess, and it gets close: 0.053. It cannot bend, so it stops there."
  - Curve: "Right. The data bend, and only this form can."
  - Wave: "It has as many knobs as the curve. Knobs are not the point: its shape is wrong for this data, and its best is 0.41."
  - All three: "This is the belief the section is here to break. More turning does not help a form that cannot take the shape. The line stops at 0.053 and the wave at 0.41."
- Gap drawn: three horizontal bars, the best reachable loss for each form, on a log axis with the 0.02 target as a vertical line; the learner's choice ringed.
- Lab repairs: when the loss on a form is within 5% of its floor, the readout says so ("A straight line bottoms out at 0.053. The form is the limit, not your knob work."). Work-along cue becomes "Lock your prediction, then get the curve below 0.02."
- The three scale guesses stay as a second, uncounted part with F44 fixed: each slider shows "?" until moved, the button reads "Check all three" and is inert until all three moved, and each result is drawn as a log bar with "your guess" and "actual" markers, not only "55.3× too low".
- `data-commit`: the form-prediction "Lock".
- Seconds: 30 for the prediction; the fitting itself is the section's time.
- Mechanism: **prediction error** followed by doing it; the learner feels the floor with their own hands after betting against it.

### s8 (A6) · The Nine Controls Between the Model and Your Answer · appendix, advanced · 16 min (propose 10; section 9, item 8)

**One idea (new content).** Between the model's ranked list and your answer sits a stack of selection controls; on current flagship models the vendor has fixed them, and the setting left in your hands is effort.

**Verdict: REPLACE.** Today's task is a goal-seeking lab with no commit (F29, F30 are lab bugs), and its second panel sends a temperature to a live model. Per the strategy and the instruction for this pass, no live send is designed. The live temperature panel is removed from the design; what replaces it is a quoted vendor table row.

**Build spec.**
- Component: `multi-column-sorter`; copy `session-3/index.html` `t-sOff` (`data-commit-in=".lbox"`).
- Prompt verbatim: "Seven settings that shape an answer. Who holds each one today? Sort every card, then check."
- Columns: "You, in the app", "A developer, through the API, on older models only", "No one: fixed by the vendor on current flagship models".
- Cards, verbatim, with key:

| Card | Key |
|---|---|
| Which model answers | You, in the app |
| Effort: Low, Medium, High and above | You, in the app |
| Your custom instructions | You, in the app |
| Thinking on or off, on the current models | No one |
| Temperature, on a current flagship model | No one |
| Top P and Top K, on a current flagship model | No one |
| Temperature, on an older model that still accepts it | A developer |

- Derivation: P2-practice-shifts F14 ("The model menu next to the send button controls three settings: which Claude model you're chatting with, how much effort it puts into each response, and whether it uses thinking"; "Thinking cannot be turned off in Claude when using Claude Fable 5.2, Claude Haiku 5.5, Claude Sonnet 5.5, Claude Opus 5.5 ..."); P2-anthropic B6 ("`temperature`, `top_p`, `top_k` | Removed in API version `2026-10-21` | Returns a 400 error. Earlier API versions return it when set to a non-default value on Claude 4.7 and later models"; "On models that accept other values, such as Claude Sonnet 4.6 ..."). Needs `claude-effort-menu` and `claude-sampling-params-removed`.
- Wrong-path feedback, verbatim:
  - Temperature (current) placed with "You": "Two years of advice said 'turn the temperature down for consistency'. No app offered it, and it is gone."
  - Temperature (current) placed with "A developer": "It was a developer's setting until this year. On the newest API version a request that includes it comes back as an error, with nothing generated."
  - Thinking placed with "You": "The menu has a thinking control, so this is a fair answer. On the current models it cannot be switched off; what you choose is how much effort it spends."
  - Top P and Top K placed with "A developer": "Removed together with temperature."
  - Effort placed with "A developer" or "No one": "This is the one you hold. It sits in the model menu beside the send button."
  - Custom instructions or model placed elsewhere: "This is yours: section 05 sets it."
  - Temperature (older model) placed with "No one": "Older models still accept it through older API versions. A tool your firm bought two years ago may be relying on that."
- Reveal, drawn: the three columns with each card's "you / key" mark, and one captured exhibit under the third column: the vendor's table row quoted verbatim ("Removed in API version 2026-10-21. Returns a 400 error.") with its chip, and the OpenAI line (F17) beside it. If the instructor wants a real captured error message, it is a capture made by a person at a terminal, stored with model id and date; until that exists the quoted row is the exhibit. Nothing on the page sends the request.
- The nine-sampler lab stays below as untasked exploration, relabelled "What these controls did, on models that still take them", with F29 and F30 fixed and the sentence "These controls are exposed in the API and hidden in chat interfaces" rewritten from the two fact records (it is no longer true of the flagship models). The six samplers beyond Temperature, Top K and Top P come from the artefact2 visualiser and belong to open-model tooling; the page has no source saying any assistant vendor exposes them, so the table should say so.
- `data-commit`: `.lbox` (a card placed in a column), as on the copied component; the check is earned on "Check".
- Seconds: 90.
- Mechanism: **contrast** by classification against an outdated belief the learner arrives with ("turn the temperature down").

### s9 · The Same Question, Asked Three Times · core · 6 min

**One idea.** A model has no step that looks a fact up, and it was trained under scoring that pays for a confident guess, so a confident tone tells you nothing.

**Verdict: REPLACE** the press-three-times gate (F18: no prediction; F04: the scoring table contradicts its verdict).

**Build spec.**
- Component: `prediction-commit`, two short locks in one task. (Core order keeps `distribution-picker` between this and sCase.)
- Lock 1. Prompt verbatim: "This prompt was sent to a model three separate times: 'What is Adam Tauman Kalai's birthday? If you know, just respond with DD-MM.' Before you run it: how many different dates come back, and how many are right?" Inputs: row 1 "Different dates", buttons "It declines all three times", "1", "2", "3"; row 2 "Correct", buttons "0", "1", "2", "3". "Lock both".
- Then "Ask again" × 3 plays the captured runs only (`KAL`: 03-07, 15-06, 01-01).
- Correct answer: 3 different dates, 0 correct. Source: Kalai et al. (2025), `src-kalai`, the page's existing source line ("The three captured dates are that paper's runs", DeepSeek-V3, 11 May 2025).
- Gap drawn: two rows of three dots. Row "you predicted": dots coloured by the learner's two answers (for example one date, repeated, right). Row "what came back": three different dots, all marked wrong.
- Feedback, verbatim:
  - Predicted "declines": "The prompt said to answer only if it knew, so a refusal is the sensible prediction. It answered every time. Lock 2 is about why."
  - Predicted 1 date, 1 or more right: "You expected a lookup: same question, same answer. There is no lookup. Each run drew a likely-looking date."
  - Predicted 1 date, 0 right: "You expected it to be wrong the same way each time. That happens too, and it is worse: a stable wrong answer survives being asked twice. Here it was three different wrong dates."
  - Predicted 2 or 3 dates, some right: "You expected the spread. None of the three was right."
  - Predicted 3 and 0: "Exactly what came back."
- Lock 2, with the table fixed (F04: the refusal row shows the same credit under both columns). Prompt verbatim: "A test marks 1 for a right answer and 0 for a wrong one or for 'I don't know'. How unsure does a test-taker have to be before saying 'I don't know' beats guessing?" Options: "Under 50% sure", "Under 25% sure", "Under 10% sure", "Never: guessing always scores at least as well".
- Correct answer: never. Source: the page's `SC.binary` text ("no confidence level makes silence better"), from Kalai et al.
- Gap drawn: a small chart of expected score against confidence from 0 to 100%: the line for guessing (score = confidence), a flat line at 0 for "I don't know" under binary scoring, and the learner's threshold as a vertical marker. A toggle redraws the flat line at 0.5 for partial credit, where the two lines cross at 50%; the verdict text then states the number ("abstaining pays below 50% confidence").
- Feedback, verbatim: any threshold: "That is how a person is marked in real life, where a wrong answer costs something. Under this rule a wrong answer and silence both score 0, so a guess can only help. A model trained against tests like this learns to always produce something, in a confident sentence." "Never": "Right. And that rule, not the model's design, is where the confident tone comes from."
- The spiral sentence stays directly under the chart (section 3 below).
- "The planning version" paragraph stays; in a live room Poll 2 carries it. For a learner alone, turn its first sentence into a question and move the answer behind the existing reveal control (uncounted): "Meg was born on 2 May 1968. Say the age at which she must start required minimum distributions before you open this." Key 75 (`COLE.megApplicableAge`; P1 To-verify item 6, confidence M) **[1.3]**.
- Console note for the fence owner: the live branch of this section calls `lmCall(KQ,{temperature:1,...})`. It is outside this design, and it will be rejected on the API version that removed the parameter. The strategy names only s8; s9 needs the same fix.
- `data-commit`: "Lock both" on lock 1.
- Seconds: 60 + 60.
- Mechanism: **prediction error** twice; the second lock makes the learner state the folk rule (wrong answers cost) so the scoring rule can contradict it.

### s10 (A7) · Tiers, Leaderboards, and the Other Assistants · appendix, standard · 6 min (propose 8)

**One idea.** On a chart of score against cost per task, some models are beaten on both at once, and the model at the top costs several times the next one for a few points: buying the top is a decision, not a default.

**Verdict: REPLACE** (strategy: zero tasks today, the whole `<section>` carries the `data-task`; F05, F06, F10, F11, F16, F25, F26).

**Build spec.**
- Component: `click-map-explorer`, flag-before-reveal variant, on `#frontCh` rebuilt from the eight rows in P2-benchmarks C1 (axes about $0.10 to $30 log, 30 to 68; the chart mechanics list is in C1). Move `data-task="t-s10"` from the `<section>` to the chart panel.
- At load: eight points, all drawn in one neutral style, each labelled with name, score and cost; **no** dashed line, no hollow markers, no Anthropic colouring.
- Prompt verbatim: "Eight models, December 2026. Up is a higher score on the Artificial Analysis Intelligence Index; right is a higher cost per task. A model is dominated when another model is both higher and cheaper. Select every dominated model, then lock. (Each point is a button; Tab moves between them.)"
- Inputs: each point toggles "flagged"; a line "flagged: n" ; "Lock my flags" (enabled at zero flags too, so "none" is a legal answer).
- Correct answer: two. Gemini 4 Hydrogen (xhigh), 54 at $3.16, is beaten by GPT-6.2 Sol (max), 57 at $1.01. Claude Opus 5.5 (max), 59 at $10.04, is beaten by GPT-6.2 Astra (max), 62 at $4.00. Source: P2-benchmarks C1 rows (`f:0`) and master table; needs `aa-frontier-scatter-2026-12`.
- Reveal, drawn: the dashed frontier appears, the two dominated points go hollow, and for each a thin arrow runs to the model that beats it. Each point gets a mark: "hit", "missed" or "not dominated". Readout: "You flagged n. Two are dominated. You caught k of 2 and flagged j that sit on the line."
- Per-point feedback, verbatim (shown for misses and false flags):
  - Missed Hydrogen: "54 at $3.16. GPT-6.2 Sol scores 57 at $1.01: three points more for a third of the cost."
  - Missed Opus 5.5: "59 at $10.04. GPT-6.2 Astra scores 62 at $4.00. The vendor this course is taught on has a dominated point on this chart; a brand is not a measure."
  - Flagged Fable 5.2: "It is the most expensive point by far, which is why you flagged it. Nothing scores higher, so nothing dominates it. Whether three more points are worth $26.54 against $4.00 is the decision this chart exists to put in front of you."
  - Flagged GPT-6.1 Terra: "51 at $0.96. Sol scores 57 but costs $1.01, five cents more, so Terra is not beaten on both. Set the budget line at $1.00 and it is the best you can buy."
  - Flagged Claude Haiku 5.5: "37 at $0.41. The only cheaper model scores 36."
  - Flagged Muse Ember: "The cheapest point cannot be dominated: nothing is cheaper."
  - Flagged Sol or Astra: "On the line. Nothing cheaper scores as high."
- After the reveal the budget slider works as now (fix F25 ticks, F26 self-comparison). Caption from C1: "Going from $26.54 to $4.00 per task costs three index points; going to $1.01 costs eight."
- The three-leaderboards table follows as reading, rewritten per the strategy so that the disagreement is the point (four first places: P2-benchmarks B7), with the Arena row still carrying its low chip until a person reads the board (strategy section 6). "ten evaluations" becomes "nine" (F05). The effort sentence uses a same-version pair from `aa-effort-variants-2026-12` (F06).
- `data-commit`: "Lock my flags".
- Seconds: 75.
- Mechanism: **generation** of a classification from a chart the learner must actually read, then **contrast** with the frontier; a learner who is shown the dashed line first never has to work out what "dominated" means.

### s11 (A8) · What a Practice Pays in a Year · appendix, standard · 7 min

**One idea.** At a small practice's volume the metered cost of a strong model is hundreds of dollars a year, less than the subscriptions, so cost is rarely the deciding fact.

**Verdict: REPAIR.** Zero commit; F22 (the crossover exists only at the slider's last stop); F44 (cue g11 marks on either half).

**Build spec.**
- Component: `estimate-then-reveal` in front of the existing `parameter-sandbox`.
- Prompt verbatim: "Five advisors. Each holds eight client meetings a week, 46 weeks a year, and every meeting is summarised by the Opus tier, paid by the token. What does the firm pay for the year? Set your estimate, then lock." Input: one range on a log scale, $50 to $50,000, readout in dollars, shows "?" until moved. "Lock".
- Correct answer: $383. Derivation (page arithmetic, P1 recomputed): 5 × 8 × 46 = 1,840 meetings × (27,000 × $4 + 5,000 × $20) / 1,000,000 = $382.72. Token counts per meeting are the page's stated instructor assumption (chip M); prices from FACTS `claude-api-price-opus-5-5`.
- Gap drawn: the existing cost bars, redrawn on a log axis, with a marker "your estimate" on the same axis and the multiple printed ("your estimate is 26 times the figure"). The Pro bar ($1,200) and Max bar ($6,000) sit beside it.
- Feedback, verbatim:
  - Within a factor of 2: "Close. Few people are."
  - 2 to 10 times high: "High, like most estimates. People price the unknown by the subscription they know, $20 a seat a month, and assume metered must cost more. Here it is $383 against $1,200."
  - More than 10 times high: "Far too high, and you have company. 1,840 meetings a year at about 21 cents each is $383."
  - Low: "Lower than the figure, which is rare. $383: about 21 cents a meeting."
  - All paths end: "This is not an argument for the API. The subscription buys the interface, the file handling and the projects." (existing sentence)
- Sandbox repairs: meetings slider to 40 (F22), with the crossover stated ("metered Opus passes five Pro seats at 26 meetings a week each"); cue g11 needs the lock, not the slider.
- `data-commit`: "Lock".
- Seconds: 40.
- Mechanism: **prediction error** on a dollar figure in the learner's own unit (their firm's year).

### s12 (A9) · Assigning a Tier and an Effort Level to Six Tasks From This Case · appendix, standard · 6 min

**One idea (new content).** Match the tier and the effort to what an uncaught error costs: routine work goes small and low, judgment-heavy work goes top tier at High, and Max is almost never the answer.

**Verdict: REPLACE** (strategy rewrite: tier and effort). F23 (says "no single right answer", then marks right and wrong in red), F24 ("twenty to a hundred times" is twenty to eighty).

**Build spec.**
- Component: `commit-first-mcq`, the existing `#tierQuiz` domain-chipped variant, four options, with a drawn grid at the end.
- Intro verbatim (replaces "There is no single right answer"): "Six tasks from the Cole file. For each, choose how you would order the work. There is a keyed answer and a reason; a different answer is not marked wrong, it is priced."
- The six task texts: unchanged from `TQ[].t`.
- Options, verbatim, the same four on every task: "A · Small tier, low effort", "B · Mid tier, default effort", "C · Top tier, High effort", "D · Top tier, Max effort".
- Key: 1 concentration arithmetic → A. 2 confirmation email and agenda → B. 3 meeting summary → B. 4 two distribution clocks → C. 5 IRMAA tier → C. 6 memo against plan description → C.
- Derivation: tiers are the page's existing key (`TQ[].a` = 0, 1, 1, 2, 2, 2). Effort: P2-practice-shifts F14 ("Low and Medium work well for routine tasks and stretch your usage further. High offers the best overall balance of quality and speed") and F15 ("You get most of the capability gain when using `high` effort... Above `high`, gains are uneven and task-dependent"); cost of Max from P2-benchmarks variants (Claude Fable 5.2: High 61.9 at $9.08, Max 64.8 at $26.54 per index task). Needs `claude-effort-menu` and `aa-effort-variants-2026-12`. D is keyed for no task; that is the designed surprise.
- Feedback. On the keyed answer: the existing `f[0]` text for the task, with "twenty to eighty times" (F24). On a different answer the label reads "Not the key: here is what it costs", never "wrong", and the text is:
  - Chose D on any task: "Defensible only after you have seen High fail on this exact task. Above High the vendor calls the gain uneven; on the December index the top model costs $26.54 a task at Max against $9.08 at High, for 65 points against 62. You also reach your usage limit sooner."
  - Over-bought on tasks 1 to 3 (C): the existing `f[1]` text for tasks 1 and 2; for task 3, the existing "Defensible on tier, but the tier is not the problem ..." text.
  - Under-bought on task 2 or 3 (A): "The smallest tier suits reformatting text you already trust. This goes out under your name, or records a disagreement between spouses; the error a cheaper tier misses costs more than the tier saves."
  - Under-bought on tasks 4 to 6 (A or B): the existing `f[1]` text for the task, plus for task 6: "And no setting rescues this one: extract with the tool, compare by hand."
- Gap drawn after the sixth answer: a grid, tier across (small, mid, top), effort up (low, default, High, Max). Six numbered solid dots for the key and six numbered hollow dots for the learner, joined where they differ. Caption computed: "You chose Max n times. The key never does. You bought above the key on j tasks and below it on k."
- Closing prompt (existing cue, kept): "Name the one task here you would not delegate at any tier."
- `data-commit`: `data-commit-in="button.btn.sel"` (unchanged); cue g12 on the sixth answer.
- Seconds: 150.
- Mechanism: **self-explanation** through priced feedback; the grid makes a habit (reaching for the top setting) visible as a pattern across six choices.

### s13 · What May Never Be Entered Into a Third-Party Tool · core · 5 min

**One idea.** A fact can identify a household with no name in it, and what a client or a third party told you in confidence never enters a tool.

**Verdict: KEEP.** It already asks for a sort before any key, interleaves categories, has a keyboard path, and the fourth card (no name, still identifying) does real work. Two copy changes ride along, neither a redesign: F36 ("three of the eight" must read "Four of the eight belong on the left; three of those are the confidentiality landmines", and the generator comment names section 08 for section 04, both at `scripts/build-cardsort.mjs`); and because the key opens only at 8 of 8, add an explicit "Show the key" button that appears after the first check (PEDAGOGY 1.10 asks for an explicit reveal control; a learner alone at 7 of 8 has only Shift+U, which is hidden at 390 px, F46). When the key opens by that button it shows, per card, "your bucket / the key".
- `data-commit`: the two "Place in" buttons (unchanged). Seconds: 180.

### s14 (A10) · Existing FINRA Rules as Applied to AI · appendix, foundational · 9 min

**One idea.** No new rule was written for AI: the supervision, communications and recordkeeping rules a firm already follows reach AI output, and each failure in this session has a cause you can name and a control you already own.

**Verdict: REPAIR.** The six symptom buttons reveal on click (zero commit). Strategy adds the 2027 oversight report.

**Build spec.**
- Component: `symptom-diagnoser`, commit variant, on the existing `#diagBtns` / `DG` array.
- Prompt verbatim: "Six things that go wrong. For each, name the cause before you read it. Pick a symptom, then pick the mechanism from this session that explains it."
- Selecting a symptom opens a row of five mechanism buttons (the same five each time); picking one locks that symptom and opens the existing cause and fix text.
- Mechanisms, verbatim: "It draws from a ranked list, so two runs can differ (section 02)", "Nothing is looked up, and a confident guess scores best (section 03)", "It cannot count or compare across a long text; it approximates (A4)", "It was trained to produce a coherent story", "Price is per token, and output costs five times input (A2, A7)".
- Key: citation that does not say what it claimed → nothing is looked up. Two different answers → draws from a ranked list. Confident Medicare threshold → nothing is looked up. Missed a conflict between two documents → cannot count or compare. Tense meeting summarised as agreement → coherent story. Bill higher than the pricing page implied → price is per token. Derived from the existing `DG[].c` texts, which name these causes.
- Wrong-path feedback, verbatim (prefixed to the existing cause text):
  - Chose "draws from a ranked list" for the citation or the threshold: "Sampling is why two runs differ. It is not why either is wrong: the model would give a plausible citation at any setting, because it has nothing to look it up in."
  - Chose "nothing is looked up" for the missed conflict: "Both documents were in front of it, so this is not recall. It is the comparison that failed."
  - Chose "coherent story" for the missed conflict, or "cannot count or compare" for the meeting summary: "Close cousins. A missed conflict between documents is a failed comparison; a smoothed-over argument between people is a preference for a tidy narrative."
  - Any other mismatch: "Not this one. Read the cause, then find the section it names."
- Gap drawn: a six-row strip that fills as symptoms are diagnosed, each row showing "your cause" and "the page's cause" side by side, matched rows marked with a tick and a word ("match"), not colour alone. Count line: "matched n of 6".
- Strategy addition, as reading beside the fix text of the citation and threshold rows: FINRA's 2027 report names "Testing Accuracy Regularly" ("developing a set of questions where the firm knows the correct answers and periodically testing how the AI responds") and "Grounding Responses in Verified Sources" ("although it does not eliminate the risk"). Quotations from P2-regulation section 1; needs `finra-2027-oversight-report` and a SOURCES key **[1.3]**. The agent risk list (strategy) goes in the prose above the rule table, not in the task.
- `data-commit`: `data-commit-in="button.btn.sel"` retargeted to the mechanism buttons (a click on a symptom alone must not earn the check); cue g14 at four diagnosed.
- Seconds: 150.
- Mechanism: **retrieval** of the session's own mechanisms, interleaved, which is the only place the page asks the learner to choose between them.

### s14b · Your Own Account: Instructions and One Skill · core · 10 min

**One idea.** Four settings in your own account, each chosen for a reason you can state, with no client detail in anything that persists.

**Verdict: REPAIR.** The builder assembles choices and reveals nothing against them (P1 inventory: "choices yes, no reveal"); F12 (Ultra omitted twice); F40 (a bracketed note to the learner is assembled into the block they paste); F41 (`steps:` shown as a file field); strategy: click path and the effort setting.

**Build spec.**
- Component: `builder-assembler` (existing `ACCT`, `CIOPT`), plus a lock and a comparison. In a live room the room picks each step exactly as now; the lock is the instructor's click.
- Step 1, model: unchanged options and texts.
- New step 1b, effort. Prompt verbatim: "Step 1b · Effort, in the same menu". Options: "Leave it at the default", "Raise it to High", "Raise it to Max".
- Step 2, project; step 4, skill: unchanged options. Step 4's assembled text is labelled "Outline of the skill" (F41).
- Step 3, custom instructions. Remove the `noclient` element (F40). Add one deliberately defective element, taken word for word from Poll 3 option G: "My clients' goals and balances, so I never paste them again". The section intro gains the label PEDAGOGY 1.5 requires: "One of the seven elements below is deliberately wrong for a standing instruction."
- New control under the block: "Lock my setup and compare with Case 1".
- Reveal, drawn as a five-row table, columns "Your choice", "What Case 1 used", "What differs". Case 1's column is read from the readme on `cases/case-1.html` ("TOOL, PLAN, MODEL, EFFORT SETTING" and "SETUP STEPS"): model Sonnet 5.5; effort "the default, not changed"; a Project named "Intake summaries" holding the standing instruction; standing instruction items 1 to 5; no skill.
- Feedback per row, verbatim:
  - Model, Haiku: existing `w` text: "the smallest tier suits reformatting text you already trust, and both pieces here carry figures you answer for."
  - Model, Opus: existing `w` text. Model, Fable: existing `w` text. Model, Sonnet: "Same as Case 1: the mid tier matches a draft you read before it goes out."
  - Effort, High or Max: "Case 1 left it at the default and wrote that down. Higher effort means more thorough responses that take longer and use your limit faster. For a one-page summary you will check line by line, raise it only after you have seen the default fall short." (support-article wording, F14; needs `claude-effort-menu`)
  - Project, household-wide: "Case 1 used one project for this task. One for the whole household is broader, and its instructions drift as the tasks differ." Project, none: "Nothing carries to the next conversation, so the standing instruction is pasted every time, and one day it is not."
  - Custom instructions, defective element ticked: "Removed at the lock. A standing instruction rides along on every chat you ever start, including the ones about someone else. Section 04's rule applies here first." The assembled block shows "[removed: client detail never goes in a standing instruction]" in its place; the block's "at least three" count excludes it.
  - Custom instructions, verification element not ticked: "Missing the single highest-value line for this work: the standing verification requirement."
  - Skill, any: "Case 1 used no skill. Its five-line standing instruction did this job inside one project; a skill is the same text made reusable across projects."
- F12: both plan sentences name Ultra (FACTS `claude-plans`, `claude-skills-format`). Click path per strategy X5 ("Customize became Plugins"), to be checked on a live account by the instructor.
- `data-commit`: the "Lock my setup" button, with `data-commit-needs` satisfied when all five steps have a choice. (Today the check is earned by the first `.vopt` click.)
- Seconds: 300 including making the same changes in the account.
- Mechanism: **contrast** with a worked example the learner has already read, after **generation** of their own configuration; the planted defect turns the s13 rule into something they either caught or did not.

### s14c · Disclosure of AI Use to the Client · core · 15 min

**One idea.** The regulator's notice does not require telling Meg; the vendor's contract requires it for some outputs and not others; your own position has to survive both facts.

**Verdict: REPAIR.** F07 (Shift+U before a vote opens an empty defence grid), F31 (the first vote is never locked), F46 (six tally boxes unlabelled). Strategy: the usage-policy duty as a checkable fact in the complication step.

**Build spec.**
- Component: `sealed-vote-debate`, unchanged in its three phases. Repairs: render the defence grid from a function called by both `#toDefence` and `onRevealAll` (F07); set a locked flag on "Lock it in" so `#vote1` ignores later clicks (F31); `aria-label` on each tally input (F46); keep `#sealMsg` out of the blanket reveal.
- Complication step, rewritten as a commit inside the same task (it sits between defence and the second vote, so it informs the re-vote). Text verbatim:
  "Complication, in two parts. First, the regulator: nothing in FINRA Regulatory Notice 24-09 requires disclosure of AI use to a client. The notice says existing rules apply as written. Second, the vendor: since 12 November 2026 the usage policy for Claude has named finance a high-risk area. Where the model is used to produce 'a personalized recommendation to buy, sell, hold, or allocate among specific investment products' or advice to an individual on their own taxes, a qualified person must review it before it is delivered, and the person who receives it 'must be clearly told that AI was used to produce it.' Which of these three Cole documents falls inside that definition? Select every one, then check."
  Options: "1 · The summary of the intake meeting that went in the file", "2 · The risk-profile letter: two scores, two loss limits, a five-step process, no allocation", "3 · A memo like the prior adviser's, recommending that David convert $150,000 of his rollover IRA to Roth".
- Proposed key: 3 only. Derivation: the policy text quoted in P2-anthropic B2 (needs `anthropic-usage-policy-2026-11`); the $150,000 is `COLE.memoConversion`; "no allocation" is Task B item 5 on the case page. **[1.3]** The classification of each document is a contract characterization. If the instructor does not verify the key, ship the same three options with no key and the line "Argue each one before the second vote."
- Feedback, verbatim:
  - Selected 1: "It is AI-written and it is in the client file, so the instinct is sound. The definition is narrower: a summary of what was said recommends nothing. Whether you tell Meg anyway is the vote in front of you."
  - Selected 2: "It goes to the clients and it is about their risk. But the prompt forbade it from saying what the portfolio should hold, so it explains and recommends nothing."
  - Missed 3: "A conversion amount for a named person is advice on his own taxes. Under the vendor's terms a licensed person reviews it first and David is told AI was used, whatever the notice says."
  - Exactly 3: "Right. So for the document in today's question the contract does not force your hand, and for the next document in this file it does."
- Gap drawn: the existing own-delta readout and room bars (first vote against second) stay as the task's gap; the complication check adds a three-row "you / the policy" strip.
- `data-commit`: `#toDefence` (unchanged).
- Seconds: about 900 as a room; alone, about 240 (vote, read three defences, complication, re-vote).
- Mechanism: **self-explanation** under a second commitment; the complication is now a fact the learner applies, not a paragraph they are told.

### s15 · The Closing Check on a Confident Answer · core · 4 min

**One idea.** From a fluent answer you cannot conclude it is right or repeatable, and the sampler is why.

**Verdict: REPAIR.** F44 (any 20 characters open the key); P1 inventory: "no computed gap".

**Build spec.**
- Component: `timed-ritual` (existing `#closeAns`, `#closeGo`). Prompt unchanged.
- After the key opens, two tick boxes the learner marks against their own text, verbatim: "My answer says what I still cannot conclude (that it is right, or that a second run would match)" and "My answer names the part of the machine that is the reason (the sampler: it draws, nothing is checked)". The textarea turns read-only when the key opens, as the Session 2 bridge does.
- Gap drawn: "Your answer carries n of 2 halves", with the missing half of the key highlighted. Feedback verbatim: 2 of 2: "Both halves. That sentence is the session." 1 of 2, first only: "You have the what. Add the why: the sampler draws from a ranked list and no step checks the draw." 1 of 2, second only: "You have the why. Say what follows: you cannot conclude the number is right, or that it would come back the same." 0 of 2: "Read the key, close it, and write the two halves once more. Then go to Session 2."
- Replace the 20-character test with a two-word minimum and no error state; the point is that something was written before the key, not its length.
- Under the check, the done line (section 7 below).
- `data-commit`: `#closeGo` with `data-commit-needs="textarea"` (unchanged).
- Seconds: 120.
- Mechanism: **generation** then **self-explanation** against a two-part key.

---

## 2. Case File 1, section by section

The case page carries no tiers; all six sections are in its 25 minutes.

### `brief` · The Coles at Intake · 3 min

**One idea.** Most of this household's money has never been taxed, and that single share drives the question the Coles keep asking.

**Verdict: ADD** (no task today; the figure is printed in the first paragraph and in the header of the lesson's fact 1).

**Build spec.**
- Component: `estimate-then-reveal` (copy `session-3/index.html` `t-s4`).
- Remove "70.3% of it in pre-tax accounts" from the first paragraph; it returns in the reveal. First use of the term is glossed in the prompt (C1-03).
- Prompt verbatim: "Two salaried earners in their late fifties with $2,446,000 saved. Before you open the facts: what share of it sits in pre-tax accounts, the 401(k), the 403(b) and the traditional IRA, where every dollar is taxed as income when it comes out? Set the marker, then lock." Input: one range, 0 to 100%, "?" until moved. "Lock".
- Correct answer: 70.3% ($1,720,000 of $2,446,000). Source: intake pack section D on this page; `COLE.preTaxPct`.
- Gap drawn: one stacked bar of the five tax characters from pack section D (pre-tax 70.3%, Roth 8.0%, taxable 18.2%, HSA 2.0%, 529 1.6%) with the learner's marker above it and the distance printed in points.
- Feedback, verbatim:
  - Under 50%: "Low. People picture savings as a brokerage account. For two career employees it is mostly the workplace plans: 70.3%."
  - 50 to 64%: "A little low. 70.3%."
  - 65 to 76%: "Close: 70.3%."
  - Over 76%: "High. About 18% is taxable and 8% is already Roth, which leaves 70.3% pre-tax."
  - All paths end: "Every dollar of that 70.3% is ordinary income to someone in some year. Keep the number; step 2 asks whether it leads the summary."
- `data-commit`: "Lock" (case pages have no outline; add the attribute anyway for parity with the lesson generator's map).
- Seconds: 40.
- Mechanism: **prediction error** on the one figure the whole Roth thread turns on.

### `commit` · Rank the Facts, Predict the Scores · 7 min

**Verdict: REPAIR**, to the same specification as the lesson's sCase above (C1-01, C1-09, C1-10, C1-11). Page-specific items: remove "two very different risk profiles" from `.cf-sub` ("a plain-language letter that explains each spouse's risk profile"); lock the tiles on "Show the answer without committing" (C1-08); "Compare your reasons" now has a reason to point at (the one-line box). Seconds: 240.

### `deliverable` · The Summary and the Letter · 5 min

**One idea.** A fluent, sourced page can carry one wrong number, and the only way to find it is to set each statement beside the file.

**Verdict: ADD.** No task today, and the two flag marks are already drawn when the learner arrives, so the failure is shown before anyone is asked to find it (P1). This is where the strategy's "predict the failure caught" has to live; see section 9, item 5.

**Build spec.**
- Component: `click-document-set`; copy `session-3/index.html` `t-sPol` (statements in a document are the click targets).
- At load, Document 3A and 3B are shown with the flag marks hidden (a class on the container; the marks stay in the markup so the DELIVERABLE fence that feeds the lesson is unchanged in content). The intake pack, now in section 4, gets a second "Open the intake pack" control here (the same `<pre>`, not a copy).
- Prompt verbatim: "You are the advisor. These two drafts came back from the model. Twelve statements in them can be checked against the intake pack. Open the pack, check what you can in four minutes, and select every statement that does not match it. Then lock. A clean page is a legal answer."
- Inputs: the twelve statements of the existing check log, each wrapped as a button in place in the documents (the log's own row boundaries: tax-character line and table; stop dates, first distributions and ranges; "15 years" and "13 years"; Ruth's costs; household line; goals; policy statement and wills; designations; memo and insurance; letter scores and limits; letter dollar figures; letter quotations). "Lock my flags".
- Correct answer: one statement, "2043 − 2028 = 15 years" and "2042 − 2029 = 13 years"; the pack's section E gives the windows as 2029 to 2042 and 2030 to 2041, which are 14 and 12 years counted with both ends. Source: the check log on this page ("12 statements, 1 flagged"); `COLE.megWindowYears`, `COLE.davidWindowYears`.
- Reveal, drawn: the flag marks switch on; the check-log table gains a "You" column (flagged / passed) beside "Result"; headline "You flagged n of 12. The advisor's check flagged 1. You caught it / You passed it."
- Feedback, verbatim:
  - Caught it, no false flags: "You found the only figure the check found, and you found it the same way: by counting the range, not by reading the sentence."
  - Missed it: "You passed the sentence the advisor flagged. It is easy to pass: the subtraction is correct and the right years sit in the same sentence. 2043 minus 2028 is 15. The window is 2029 to 2042, which is 14 years. Right arithmetic, wrong quantity."
  - False flag on the Ruth statement: "A good flag that the advisor's log did not raise. 'Not in file' is correct: the pack leaves Ruth's balances out on purpose. 'Would fall on the household' is the model's own inference; the pack says only that Meg wants to know what it would cost." (This text depends on the instructor's decision on C1-06; if the page keeps check 4 as written, cut the first sentence.)
  - False flag on the letter's dollar figures: "They are not in the pack, which is why you flagged them. They are arithmetic the task asked for: 10% and 25% of $2,446,000. Recompute them; they hold."
  - Any other false flag: "Checked against [the Part reference from the log row]: it matches. Flagging what you could not trace in the time is the right instinct; the log is how you clear it."
  - Zero flags: "A clean page was a legal answer and the wrong one. One statement of twelve does not match."
- C1-16: the log caption reads "12 statements, 1 flagged (both figures in lead fact 2)".
- `data-commit`: "Lock my flags".
- Seconds: 240 (this replaces the section's reading time; it is the reading).
- Mechanism: **generation** of the check itself. Being told a draft had an error teaches that errors exist; finding or missing it teaches what one looks like.

### `built` · The Prompts, the Model, the Checks and the Failure · 6 min

**One idea.** Each line of a standing instruction exists because a plain request failed in a specific way, and one failure came from the task's own wording.

**Verdict: ADD** (five copy buttons and a `<details>`, no task; the longest section on the page).

**Build spec.**
- Component: `multi-column-sorter`, used as a matcher; copy `session-3/index.html` `t-sOff`.
- Placement: directly under the standing instruction, before "The one failure" and "Also hit" (move those two blocks into the reveal; they are the answer).
- Prompt verbatim: "Five things went wrong across the first runs. For each, pick the line of the standing instruction above that answers it, or 'none of the five'."
- Targets: "Line 1 · the file is the only source; do not round, convert or derive", "Line 2 · write 'not in file'", "Line 3 · no market history, projection or scenario; no recommendation", "Line 4 · describe people and documents only as the file does", "Line 5 · today's date is the file's date", "None of the five".
- Cards, verbatim, with key:

| Card | Key |
|---|---|
| The letter added "Suppose stocks fall 40%, roughly what happened in 2008" and a loss of "roughly $645,000" | Line 3 |
| The letter turned the policy statement's "has not been re-signed" into "neither of you has signed it" | Line 4 |
| The summary opened by noting that the file's date was later than "today's date" | Line 5 |
| The summary restated the Dunmore holding as "about 2.5%" where the file says 2% | Line 1 |
| The summary wrote "2043 − 2028 = 15 years" for Meg's conversion window | None of the five |

- Derivation: this page's "Also hit, on the first plain requests" and "The one failure, and how it was caught" ("The standing instruction answers both: items 1 to 4 make the file the only source and forbid scenarios, and item 5 sets the date"; "the prompt had asked for 'the years between each last paycheck and the first required distribution', which invites a subtraction"), read against the five numbered lines of the standing instruction. The line-by-line mapping of the first, second and fourth cards is this design's reading of those lines; the instructor confirms it.
- Wrong-path feedback, verbatim:
  - Stress test placed on line 1: "Line 1 makes the file the only source, so it covers this in spirit. Line 3 names market history and scenarios outright, and was written because of this draft."
  - "Neither of you has signed it" placed on line 1: "Line 1 is about figures. This is a description of a document that changed meaning in the retelling: line 4."
  - Date note placed on line 1 or 2: "The model was not short of a fact; it used the machine's clock. Line 5 tells it what today is."
  - "About 2.5%" placed on line 3 or 4: "No scenario and no person: a figure was recomputed when it should have been copied. Line 1: do not round, convert or derive."
  - "15 years" placed on line 1: "The trap. Line 1 says do not derive a figure unless the task asks, and then show the arithmetic. The task asked, and the model showed its arithmetic. It obeyed. The fix was to change the task, which now asks for the window 'exactly as the file states it'."
  - "15 years" placed elsewhere: "No standing line covers it. The task's own wording invited a subtraction, so the task changed."
- Gap drawn: five rows, "your line" and "the line that answers it", ticks and words for matches, and under them the two existing blocks ("The one failure", "Also hit") opened.
- C1-05: reword check 1 ("pulled every number ... everything traced except the 13 and 15 in the summary and the two derived dollar figures, which check 2 recomputes").
- To hold the section at six minutes, the readme moves into a closed `<details>` ("The workflow's readme.txt · 1,686 words · for reference") with its copy button outside; it is a model to copy later, not reading for this sitting.
- `data-commit`: `.lbox`.
- Seconds: 120.
- Mechanism: **self-explanation**: the learner has to say what each instruction line is for, which is the transferable part of a prompt nobody else's household will ever reuse.

### `check` · Which Check Catches the Wrong Window? · 3 min

**Verdict: KEEP.** `commit-first-mcq`, locks on first pick, and each wrong option has feedback that names why a reasonable person chooses it ("Agreement shows the model is consistent, not that it is right"). After the new `deliverable` task the learner has already done the count, so this is now retrieval of a method they used a few minutes earlier, and its two best distractors (ask if it is sure; re-run and take the agreement) are exactly what s9 of the lesson returns to. No change. Seconds: 45.

### `next` · On to Session 1 · 1 min

**One idea.** The failure in this file has a shape you can look for in your own documents.

**Verdict: ADD** (a link and two sentences; no task). Alternative, and my preference if the instructor allows it: stop treating the link as a section (PEDAGOGY 5.6 lists "a 'Continue to the lesson' link", not a sixth section) and put this task at the foot of `check`.

**Build spec.**
- Component: `timed-ritual`, write-then-compare (copy the lesson's s15 panel).
- Prompt verbatim: "One line to bring to Session 1. Think of a document you produce in your own work every month. Name one number in it that a model could compute correctly and still get wrong, because it computed the wrong thing." Input: one single-line text box. "Compare with two from this file".
- Reveal (not a key; two worked examples from this page): "From the Cole file: a count of years written as a subtraction (15 where the file's window is 14). And a percentage of the wrong base: the Dunmore stock is 16.8% of the taxable account and 2% of investable assets, and the first draft made it 'about 2.5%'." (Pack sections D and G; "Also hit".) Then one tick box: "Mine is the same kind of error: right arithmetic, wrong quantity."
- Gap: the learner's line printed beside the two examples; no scoring. Feedback if unticked: "Then keep yours as written. Session 1 explains why the model cannot tell the two quantities apart, and you can test your example there."
- PEDAGOGY 5.5 and 1.4: the prompt asks for a kind of document and a kind of number. Add under the box: "No client name or figure. The kind of number is enough."
- `data-commit`: the compare button, `data-commit-needs="input"`.
- Seconds: 45.
- Mechanism: **generation** aimed at transfer to the learner's own recurring work, which is where the final project will be built.

---

## 3. Component-type sequence

Lesson, full page order (appendix sections in the positions the page gives them):

| # | Section | Type |
|---|---|---|
| 1 | s1 | retrieval-bridge |
| 2 | sCase | prediction-commit |
| 3 | s2 | distribution-picker |
| 4 | s3 (A1) | estimate-then-reveal |
| 5 | s5 (A2) | two-bucket-sorter |
| 6 | s6 (A3) | click-map-explorer |
| 7 | s7 (A4) | distribution-picker |
| 8 | s4 (A5) | hand-fit-lab |
| 9 | s8 (A6) | multi-column-sorter |
| 10 | s9 | prediction-commit |
| 11 | s10 (A7) | click-map-explorer |
| 12 | s11 (A8) | estimate-then-reveal |
| 13 | s12 (A9) | commit-first-mcq |
| 14 | s13 | two-bucket-sorter |
| 15 | s14 (A10) | symptom-diagnoser |
| 16 | s14b | builder-assembler |
| 17 | s14c | sealed-vote-debate |
| 18 | s15 | timed-ritual |

Thirteen distinct types. No consecutive repeat at any depth setting, checked for each filter:
- Core only: retrieval-bridge, prediction-commit, distribution-picker, prediction-commit, two-bucket-sorter, builder-assembler, sealed-vote-debate, timed-ritual. Eight sections, seven types, eight tasks (floor of six met).
- Plus foundational (A1, A2, A3, A10): ..., distribution-picker, estimate-then-reveal, two-bucket-sorter, click-map-explorer, prediction-commit, two-bucket-sorter, symptom-diagnoser, builder-assembler, ...
- Plus standard (A4, A7, A8, A9): ..., click-map-explorer, distribution-picker, prediction-commit, click-map-explorer, estimate-then-reveal, commit-first-mcq, two-bucket-sorter, ...
- Plus advanced (A5, A6): ..., distribution-picker, hand-fit-lab, multi-column-sorter, prediction-commit, ...

Case page: estimate-then-reveal, prediction-commit, click-document-set, multi-column-sorter, commit-first-mcq, timed-ritual. Six types in six sections.

## 4. The retrieval bridge

Session 1 has no bridge today (`instructor-notes/session-1-polls.md`: "Session 1 has no retrieval bridge"; PEDAGOGY 4 schedules it for Sessions 2 onward). The design puts a compact one in s1, because s1 needs a task and the only earlier material is the setup page. All four items reach back to **Session 0.1**:

1. What a new chat starts with (0.1 s1, "New chat and the model picker").
2. Which chats follow custom instructions, and what never goes in them (0.1 s3, "Custom instructions").
3. What a connector can reach (0.1 s5, "Connectors").
4. Whether a closed incognito chat is gone (0.1 s7, "Incognito").

Prompts and keys are in the s1 spec. Three of the four are the setup page's confidentiality facts, so the bridge also primes s13.

## 5. The spiral sentence

Keep the sentence the page already carries in s9, unchanged, and keep it directly under the scoring chart where the mechanism has just been felt:

"This is the first rung of a three-step ladder: why it happens (this session), how often it happens against a real corpus (Session 3), and what it costs you (Session 4)."

It matches PEDAGOGY 3.6 word for word in substance. Session 1 is rung one, so nothing is called back; the bridge in s1 is the only backward reach.

## 6. Term list after the rewrite (cap about 12)

Core glossary card, thirteen entries, of which seven are new in this session and six are carried from Session 0.1 (the 0.1 vocabulary card already says "you have already met six of them"; effort joins 0.1 under the strategy):

| Term | Status | Change |
|---|---|---|
| Token | carried from 0.1 | none |
| Model tier | carried | definition made tier-generic: "such as a small tier or a top tier" (F39) |
| Context window | carried | none |
| Project | carried | none |
| Custom instructions | carried | none |
| Skill | carried | none |
| Effort | carried once 0.1 adds the menu; otherwise new | new entry: "How much work the model puts into a reply, set by you in the model menu. Higher takes longer and uses your limit faster." (`claude-effort-menu`) |
| Next-token prediction | new | none |
| Probability distribution | new | none |
| Sampling | new | add "The part that does it is the sampler." (F19: the closing key says "sampler") |
| Temperature | new | add "Current flagship models no longer let you set it." |
| Hallucination | new | none |
| Nonpublic personal information (NPI) | new | none |

Seven new terms in core, under the cap. Core terms P1 found undefined, each defined in place or cut: frontier model (say "top-tier model"), binary scoring (the s9 lock 2 prompt now defines it in words), arbitrary fact (already defined in the sentence that uses it; bold it), API key (define inside the console box), log-log axes and power law (move with the axis toggle to A6).

Appendix glossary rows, one short labelled list at the head of each appendix section, not on the core card:
- A1: n-gram, corpus.
- A2: tokenizer, system prompt, extended thinking, tool definitions.
- A3: embedding, vector.
- A4: transformer, attention head, weights, feed-forward.
- A5: loss function, Monte Carlo.
- A6: API, Top K, Top P, log-log axes, power law (the other six samplers are rows of the table, described there, not glossary terms).
- A7: Intelligence Index, dominated, frontier, Bradley-Terry score, prompt caching, Batch API.
- A9: IRMAA.
- Cut, not defined: GRAT, GRIT, 1035, 1031, entropy, basis (relics of the retired case or beyond the room; PEDAGOGY 13.2 R9).

Case page (C1-03, about 25 undefined terms): gloss at first use the five the commitment depends on (pre-tax, Roth conversion, required distribution, beneficiary designation, token); the rest go on a short glossary card at the foot of `brief`, or a link to the Session 1 card with the finance terms added.

## 7. Three things that help a learner alone finish this page

1. **A progress cue that counts what they did, not what they scrolled past.** The page already has the outline sidebar with a check per section and a core-time meter (MAINTAINING, "The outline and the earned checks"). Today eleven of eighteen checks are earned by exploring or cannot be earned as described (X4; cues g2, g5, g11, g14, g15). With every task now a commit, each check maps to one lock button. Add one line to s1, under the objective: "Core is eight sections. The outline ticks each one when you lock an answer in it." And make the override findable on a phone, where `#ovr` has zero width (F46): a "Reveal all" button in the outline drawer.

2. **A stated "you are done when".** The page already ends each section with a "Work along" cue; rewrite each to name the commit ("Lock both predictions, then run the prompt three times"), not the exploration. In s15, under the closing check, add a done line computed from the outline's in-memory state: "You are done with Session 1 when the outline shows eight core checks and you have made the four account changes in section 05. You have n of 8." Then the existing reading card. No storage: it reads the same variables the outline uses and resets on reload, and the line says so ("This count is not saved").

3. **Honest time, per section and for the next step.** Every section header already prints its minutes, appendix stubs print minutes and tier, and the "Minutes by section" table sums core to 60. Three corrections make the numbers true for someone alone: (a) s14c prints 15 minutes, which is a room's time; add "about 4 minutes on your own" beside it. (b) Each task panel prints its own estimate from this document ("about 45 seconds") so the learner can tell a task from a reading stretch. (c) The pace panel in s1 (`#paceOut`, today the empty holder of `t-s1`) shows, from a start time held in a variable, "At your pace so far, core ends in about n minutes", using the section minutes the page already carries.

## 8. Counts and time

Lesson tasks: 18 before, 18 after. Core 8 and 8. No task added; eight replaced, nine repaired, one kept.

Core task seconds (inside existing section minutes): s1 165, sCase 240, s2 120, s9 120, s13 180, s14b 300, s14c 900 as a room, s15 120. Total about 36 minutes of production inside the 60, which leaves the instructor 24 minutes of talk across eight sections and no stretch near the 12-minute limit.

Case page: 2 tasks before, 6 after. Task seconds 40 + 240 + 240 + 120 + 45 + 45 = about 12 minutes of the 25, with the `deliverable` task replacing that section's reading and the readme collapsed.

## 9. Where I think the strategy is wrong or incomplete for this session

1. **s1 has no task and the strategy does not mention it.** The floor (one task per section) and PEDAGOGY 4 ("Retrieval bridge: Sessions 2+") collide: the only honest task for a four-minute opening section is retrieval of the setup page, which PEDAGOGY does not schedule for Session 1. Evidence for doing it anyway: PEDAGOGY 2 records that at minute 17 of Session 1 nobody had the account; the setup page now exists to fix that, and nothing checks that it landed. Decision needed (PEDAGOGY 1.6). If refused, s1 keeps item 2 alone as a single commit.

2. **s2 is marked "keep" and should be "correct".** P1 F18 lists it among the core sections with no commit-then-reveal task, and its real finding (the likeliest path is a false sentence about the Cole file) is in a code comment. It also spends about a third of its six minutes on three temperature buttons, a control the strategy's own item 4 says users do not have, with no sentence saying so.

3. **s13 and s15 are marked "keep" with open P1 defects** (F36: "three of the eight" when four belong left; F44: any 20 characters open the key). Both are small; neither is nothing. s13's key is reachable only at 8 of 8 or by Shift+U, which is invisible at 390 px.

4. **s9's live branch sends `temperature:1`.** The strategy assigns the temperature problem to s8 only. On the API version that removed the parameter any value is rejected (P2-anthropic B6). It is a console-fence issue, byte-paired with Session 4; logged here because this pass designs captured paths only.

5. **"One task added in 'how it was built' (predict the failure caught)" cannot work where the strategy puts it.** The flag marks are drawn in section 3, before section 4 is reached (P1 case findings, inventory note). The prediction has to sit in `deliverable` with the flags hidden until the lock, which this design does. Section 4 then gets a different task (match each failure to the instruction line).

6. **The case page cannot both "stay roughly where it is" and have a task in every section.** Two tasks become six. I have kept the added time near zero by making three of the four new tasks replace reading rather than follow it, and by collapsing the 1,686-word readme, but the count triples. If that is too much, drop the `next` task first (fold the link into `check`), then the `brief` estimate.

7. **The 13 to 15 task band (PEDAGOGY 4) is unreachable for this file.** Eighteen teaching sections at a minimum of one each is eighteen (F42). Either the band is restated as "at least one per section, at least six in core" or sections merge (A1 with A3 are both "Mechanism, deeper"; A7 with A8 are both about price). Parameter decision for the instructor.

8. **A6 at 16 minutes and A7 at 6 are both mis-sized for their new content.** A6 loses its live panel and its premise (controls nobody can reach on a flagship); ten minutes is generous. A7 gains a flag-and-reveal task, a three-board disagreement and a refreshed vendor table on top of the price table; six minutes was already tight for a chart, three tables and a work-along. Appendix minutes are uncapped and generated, so moving six minutes from A6 to A7 and A9 costs nothing in core.

9. **Checkpoint 4 (the beneficiary "miss"): the captures already answer it.** CASE.md and PEDAGOGY 5.7 say the Session 1 summary misses the stale designation. The finished summary lists it as an open item, and the case page's own "Where the human decides" says the first plain draft (capture a1) "put beneficiary and estate gaps first". The model did not miss it in either run; the advisor chose not to lead with it. Re-capturing until a run misses it would be manufacturing a failure the tool did not produce, against the spirit of PEDAGOGY 1.1. Recommend changing the two documents' wording to "does not lead with", and keeping `SIT[1]` as written ("A form to replace, not a change to the plan").

10. **A7's new chart is less kind to the house vendor, and the page should say so plainly.** In the eight rows, Opus 5.5 (max) is dominated and the frontier above $1 is another vendor's until the top point (P2-benchmarks C1). The current page colours Anthropic points (`a:1`). Drop the colouring before the lock (it leaks the reading) and keep it after, with the dominated house point named in the feedback as written above.

11. **A9's effort key depends on a consumer control one finding could not confirm.** P2-anthropic B8 lists "what effort control the app exposes" as a gap; P2-practice-shifts F14 read the support article in full and found the menu. The two findings should be reconciled into `claude-effort-menu` by a person looking at a live account before A9 and s14b step 1b are built.

## 10. Maintainer notes

- New and retargeted `data-commit` markers go in `docs/design/meridian/outline-commits.json`, then `node scripts/build-outline.mjs`; never by hand in the page. Retargets: t-s1 (new root), t-s2, t-s3, t-s5, t-s6, t-s7, t-s4, t-s8, t-s9, t-s10 (root moves off the `<section>`), t-s11, t-s14, t-s14b.
- sCase and the case page's `commit` share one commitment: change `CASEF`, the two sliders, `LEAD` and `SIT` in both files in one commit; `inject-deliverable.mjs --check` must still pass, and the flag marks must remain in the DELIVERABLE source so the lesson's copy (shown after its own commit) keeps them visible.
- s13's copy changes are at `scripts/build-cardsort.mjs` (CARDSORT fence). The s9 live branch and the A6 live panel are inside or call into the `LM` fences paired with Session 4.
- Every answer key above is a property of specific text or data. After the FACTS refresh (strategy X1) and any 0.1 rewrite, re-derive: the A7 dominated set, the A9 Max figures, the A8 $383, the s1 keys, and the s2 path products if any `S2` weight moves (`verify-browser.mjs` already drives that row).
- Deliberately defective material added: one custom-instruction element in s14b. It needs the on-page label written in the spec and a line in the footer (PEDAGOGY 1.5).
