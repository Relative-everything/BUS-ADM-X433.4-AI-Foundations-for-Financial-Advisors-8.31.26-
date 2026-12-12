# P6 interaction design: session-0.1/index.html

Written 2026-12-07, read-only against the page as it stood that day (2,227 lines, 12 sections,
57 stated minutes, 14 `data-task` roots, no appendix, no case page). Design only: nothing here
is built. Inputs: PEDAGOGY 1 to 8, MAINTAINING "The outline and the earned checks",
`strategy.md`, `findings/P1-session-0.1.md`, `findings/P2-anthropic.md`,
`findings/P2-practice-shifts.md`, `facts/FACTS.json`, `SOURCES.md`, `CASE.md` Part J, the
component bank, and the `data-task` roots of Sessions 1 to 5.

Delivery mode: async, self-paced, the learner alone in their own account. No vote and revote,
no room. Every reveal therefore has to do the work a neighbour or an instructor would do: say
what the right answer is, say why a sensible person picked the other one, and where possible
send the learner to their own screen to see it.

## 0. Summary

| | Before | After |
|---|---|---|
| `data-task` roots | 14 | 14 |
| Sections with a task where the learner produces before a reveal and the reveal draws the gap | 3 by the P1 F03 reading (s0 t-privacy, s7, s8), plus s9 as a sentence | 12 of 12 |
| Distinct component types | 6 (P1: `commit-first-mcq` and `prediction-commit` are one widget) | 10 |
| Longest run of one type in consecutive sections | 8 (s1 to s8) | 1 |
| Minutes | 57 | 57 (s10 gives 1 to s11) |
| New terms | about 19 | 12 on the card, plus a strip of screen labels that are not terms |

Verdicts: **KEEP 1, REPAIR 3, REPLACE 10, ADD 0.**

The one design idea behind the replacements: the page teaches eight controls, and the thing an
adviser has to carry out of it is not eight definitions but one question asked eight times,
**"how far does this reach, and how long does it last?"** One chat, one project, the whole
account, the vendor's storage. Each task below makes the learner place something on that
ladder before the page says where it sits.

## 1. Component-type sequence

| Section | Task | Type after | Type before |
|---|---|---|---|
| s0 | t-plan | self-report (input to t-picker, not a commitment) | self-report |
| s0 | t-picker | predict-then-observe checklist (`commit-first-checklist`) | commit-first-checklist |
| s0 | t-privacy | estimate-then-reveal, time axis | commit-first-mcq |
| s1 | t-newchat | two-bucket-sorter | prediction-commit |
| s2 | t-project | prediction-commit, then a test in the learner's account | prediction-commit |
| s3 | t-instructions | multi-column-sorter over the lines of a document | prediction-commit |
| s4 | t-search | estimate-then-reveal, count axis, two estimates | prediction-commit |
| s5 | t-connectors | reach map (`commit-first-checklist`) | prediction-commit |
| s6 | t-skills | defect hunt in a document (`click-document-set`, commit variant) | prediction-commit |
| s7 | t-incognito | prediction-commit, with the time axis from s0 | prediction-commit |
| s8 | t-memory | truth grid (four chat modes by two properties) | prediction-commit |
| s9 | t-baseline | timed-ritual, two locks, two bars | timed-ritual |
| s10 | t-vocab | term matcher (twelve situations, twelve terms) | self-rating |
| s11 | t-ready | retrieval-bridge (four typed items) and a status strip | checklist |

Adjacent pairs, checked: s0 (checklist, estimate) / s1 sorter / s2 prediction / s3 multi-column /
s4 estimate / s5 checklist / s6 defect hunt / s7 prediction / s8 grid / s9 ritual / s10 matcher /
s11 bridge. No type appears in two neighbouring sections. Types that carry a commitment: 10
(predict-then-observe checklist and reach map counted as one family; estimate counted once).
Tasks with a commitment: 13 of 14 (t-plan is an input).

The eight "I did this" buttons stay as work-along gates. They are not tasks and are not counted.
Two of them gain a one-click observation report (s2 and s7, specified there) because those two
sections have an expected observation the page can respond to; neither gets a `data-task`.

## 2. Section by section

Conventions used in every spec below.

- "Question first": the task panel moves above the section's `p.big`; the teaching sentence
  moves into the reveal (strategy row "s1 to s6"; P1 F03).
- Every new component registers with `onRevealAll` so Shift+U opens its key, and marks its
  gate through `mark()` or `s0step()` as today.
- Every control is a native `button`, `input`, `select` or `textarea`. No drag. Correct and
  wrong marks are a glyph plus a word ("Found", "Missed"), never colour alone.
- Model names in controls are family names with no version (strategy X2); the one sentence
  that names versions carries its `data-fact` chip.
- Feedback strings are given verbatim. Straight quotes here; typeset as the page does.

---

### s0. What you need. Core, 5 min

**The one idea.** Your plan decides which models you can pick and whose switches you control;
and "delete" on a consumer plan means "gone within 30 days at best", which is why no client
information goes in.

**Corrections that are not interaction design (strategy row s0, P1 F01, F02, F04, F14, F19):**
Max $100 and Ultra $200 as two table rows from FACTS `claude-plans`; option values `max` and
`ultra`; hand-typed read dates generated from FACTS `retrieved`; `SELECT` added to the key
guard at line 2002. That last one becomes blocking under this design, because s10 uses twelve
selects.

#### t-plan: KEEP

Self-report, a menu. It withholds nothing and is not a commitment task; it is the input that
lets t-picker draw a gap. Keep its `data-commit` on `#planSel`.

#### t-picker: REPAIR (P1 F09, F16, F24)

Defects: the readout ignores the plan chosen in Task 1, so no gap can be shown (F16); an
empty click earns the outline check (F09); versioned names in labels (F24); "usage credits"
undefined (F14).

- **Component.** `commit-first-checklist`, the existing `#pickBoxes` pattern, with a second
  locked stage. Copy the two-stage lock from the s9 repair below.
- **Prompt, stage 1 (verbatim).** "Task 2 · the model picker. Before you open it: which of
  these four model families do you expect your plan to let you choose? Tick your prediction
  and lock it. A wrong guess is the point: plans differ more than people expect."
- **Inputs, stage 1.** Four checkboxes labelled "Fable", "Opus", "Sonnet", "Haiku". Button:
  "Lock my prediction".
- **Prompt, stage 2 (appears on lock, verbatim).** "Now open a new chat and click the model
  name beside the message box. Tick what the menu actually lists." Same four checkboxes,
  second row. Button: "Compare".
- **Correct answer and derivation.** There are two references and the learner's own screen
  is the senior one. (1) Observed: what they tick in stage 2. (2) Expected for the plan
  chosen in Task 1, from FACTS `claude-plans` notes: "Free includes Sonnet and Haiku; Pro
  includes Opus, Sonnet and Haiku with Fable through usage credits; Max, Ultra and Team
  Premium carry Fable at 50% of weekly limits." So Free = Sonnet, Haiku; Pro = Opus, Sonnet,
  Haiku (Fable shown only with credits); Max and Ultra = all four. **Team and Enterprise:**
  FACTS has no model list for Team Standard or Enterprise, and Team does not distinguish
  Standard from Premium in the Task 1 menu. For `team`, `ent` and `none` the "plan usually
  shows" column is omitted and the reveal says so. Do not infer a list.
- **Gap.** A four-row, three-column table: rows Fable, Opus, Sonnet, Haiku; columns "You
  predicted", "Your screen shows", "Your plan usually shows" (third column only for free,
  pro, max, ultra). Cells hold "Yes" or "No" in text; a row where prediction and screen
  differ gets a left rule and the word "Differs". Under it: "You predicted N of 4 rows as
  your screen shows them."
- **Feedback (verbatim), chosen by the first matching case.**
  - Prediction over-claimed (ticked a family the screen does not list): "You expected more
    than your plan lists. That is the common direction: the newest model gets the publicity,
    and the plan table decides who gets the model."
  - Prediction under-claimed: "Your plan lists more than you expected. Session 1 prices each
    of these, so you will know what choosing the larger one costs."
  - Screen differs from the plan's usual list: "Your screen and the plan table disagree. The
    screen wins. Model lists change often; write down what you see and the date."
  - Pro, Fable ticked in stage 2: "Fable on a Pro plan runs on usage credits. [UNVERIFIED:
    needs source: one clause saying what a usage credit is and whether it is bought]"
  - Team or Enterprise: "This page has no model list for Team or Enterprise plans, because
    an administrator can change it. Your screen is the record."
  - All rows match: "Your prediction, your screen and the plan table agree."
- **Fixed line under the table (existing, re-chipped).** "The four current models are Fable
  5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5." with the existing `claude-model-ids-and-retirements`
  chip.
- **Record that must exist first.** A definition of "usage credits" in FACTS `claude-plans`
  (P1 F14; P2-anthropic section 10 quotes the table cell "Usage credits" and nothing more).
  Until then the bracketed gap above ships, visibly.
- **`data-commit` target.** "Lock my prediction" (`#pickLock`), with a guard that at least
  one box is ticked or an explicit fifth box "None of these" is ticked. This closes F09.
  `s0step('pick')` fires on "Compare".
- **Seconds.** 60.
- **Why this and not a simpler one.** Prediction error against the learner's own screen: the
  answer is not on the page at all until they go and look, so the commitment cannot be
  recognition.

#### t-privacy: REPLACE (P1 F02; the answer is a quantity and is shown as text)

The question is the page's best prediction and stays. The widget changes because the answer
is a duration and five other durations sit behind it; a line shows all six at once.

- **Component.** `estimate-then-reveal` (bank family 10; anchors Session 1 s4 guess panel,
  Session 5 s5). A range input over ten labelled stops on a log time axis.
- **Intro above the control (verbatim; replaces the current intro, with its chips).** "Free,
  Pro, Max and Ultra accounts carry a setting called **Help improve Claude**. It decides
  whether Anthropic may use your chats to train future models. On these plans it is on
  unless you turn it off. Open your Privacy Settings now and read how yours is set."
- **Prompt (verbatim).** "You turn Help improve Claude off, then delete a conversation.
  Within how long is it removed from Anthropic's storage? Move the marker to your best
  guess, then lock it."
- **Input.** Stops, left to right: 1 hour, 1 day, 1 week, 30 days, 3 months, 1 year,
  2 years, 5 years, 7 years, 10 years. The marker starts at no stop (thumb hidden until
  first input) so the default does not anchor. Button: "Lock my guess".
- **Correct answer and derivation.** 30 days. FACTS `claude-consumer-retention` value: "with
  it off, a deleted conversation is removed from back-end storage within 30 days".
- **Gap.** The same axis redrawn as an SVG strip: the learner's marker (labelled "You"), the
  answer marker at 30 days, a bracket between them labelled with the ratio in words ("about
  30 times shorter than the stated bound", "about 60 times longer"), and four further ticks
  that appear only now, each with a one-line label, all from the same FACTS record's value
  and notes: 2 years "content flagged for review"; 5 years "de-identified data, if the
  setting is on"; 5 years "any chat you rate with a thumb, the whole conversation"; 7 years
  "safety-classifier scores". The three exceptions sit above the axis and the two setting
  cases below it, so the picture reads "what you control" against "what you do not".
- **Feedback (verbatim).**
  - 1 hour, 1 day or 1 week: "Shorter than the stated bound. Delete feels instant because the
    chat leaves your screen at once. Behind the screen, with the setting off, a deleted
    conversation is removed from storage within 30 days."
  - 30 days: "Right: within 30 days, and only with the setting off."
  - 3 months or 1 year: "Longer than the stated bound for this case, which is 30 days. Your
    instinct that things are kept for a long time is right for the other marks on the line."
  - 2, 5 or 7 years: "That is the right size for a different case on this line. The case you
    were asked about, setting off and chat deleted, is within 30 days."
  - 10 years: "Longer than any figure the vendor states. The longest on this line is seven
    years, for safety-classifier scores."
- **Shared closing paragraph (replaces the sentence F02 flags; verbatim).** "The plan table
  lists training as on unless you turn it off, and the privacy article names no default, so
  your own screen is the record: read it and write down what it says. Whichever way it is
  set, look at the line again. Nothing on it says 'gone at once'. That is why no real client
  information goes into a consumer chat, in this course or after it. Your firm's policy
  decides what may go into any tool, before the vendor's terms do."
  The last sentence is the PEDAGOGY 1.13 frame, which P1 V21 found missing.
- **Terms.** "De-identified", "training pipelines", "back-end storage" and "safety-classifier
  scores" (P1 F14) are replaced by the plain labels above; none is needed on this page.
- **`data-commit` target.** "Lock my guess" (`#privLock`), enabled once the marker has moved.
- **Seconds.** 45.
- **Why this and not the three-option question.** Prediction error on a magnitude: three
  options let the learner eliminate; a ten-stop line makes them own a number, and the redrawn
  line turns one fact into the whole retention picture without a paragraph.

**Gate g0** unchanged: plan chosen, comparison run, guess locked.

---

### s1. New chat and the model picker. Core, 5 min

**The one idea.** A new chat starts with an empty window; only what lives above the chat
(your instructions, memory, a project's instructions if you are inside it) comes in.

**Verdict on t-newchat: REPLACE.** P1 F03: the lede half-answers; and the three options are
one misconception and two fillers ("Only your last message"). The concept has six concrete
cases, so the learner should sort all six.

- **Component.** `two-bucket-sorter`, copied from Session 1 s13 (`.sorter`, deck of cards,
  select a card, two "Place in" buttons, "Check my work"). That implementation is already
  keyboard reachable.
- **Position.** First thing in the section, above the context-window paragraph.
- **Prompt (verbatim).** "You finish one piece of work and click New chat. Six things were
  true a minute ago. Which of them come into the new chat with you, and which stay behind?
  Place all six, then check. This is a guess on purpose: the next seven sections are the
  explanation."
- **Boxes.** "Comes into the new chat" and "Stays behind".
- **Cards, key and why (verbatim), with derivation.**
  1. "The ten messages you and Claude exchanged in the last chat." Stays behind. Why: "Each
     chat has its own context window: all the text Claude can reference when it writes a
     reply, the reply included. Those ten messages are in the other window." (FACTS
     `context-window-definition`.)
  2. "The PDF you attached in the last chat." Stays behind. Why: "An attached document is
     part of the window of the chat it was attached to. In a new chat, attach it again."
     (Same record: the window holds "every message and document in the request".)
  3. "Your custom instructions, saved in Settings." Comes in. Why: "They are an account
     setting and apply to all of your conversations. Section 03." (`src-personalization`.)
  4. "Something memory saved about you last week, with memory on." Comes in. Why: "Carrying
     context from earlier chats into new ones is what memory is for. Section 08."
     (`src-memory`.)
  5. "The instructions of your coursework project, when the new chat is opened outside that
     project." Stays behind. Designed to be mis-sorted. Why: "Project instructions apply
     only to chats inside that project. Open the chat one click to the left of it and they
     are not there. Section 02." (`src-personalization`, `src-claude-projects`.)
  6. "A correction you typed halfway through the last chat ('shorter, please'), with memory
     off." Stays behind. Designed to be mis-sorted. Why: "It felt like teaching Claude. It
     was a line of text in one window. To make a preference last, it goes into your
     instructions."
- **Wrong-path feedback.** The why above is shown for every card; a mis-sorted card adds one
  lead sentence. Cards 1 and 2 placed in "Comes in": "A natural guess if you think of Claude
  as one continuous assistant. It is one window per chat." Cards 3 and 4 placed in "Stays
  behind": "A natural guess once you know the window is empty. Two things sit above every
  chat and are added to it." Card 5 in "Comes in": "The usual slip: a project feels like an
  account setting. It is a room, and you are standing outside it." Card 6 in "Comes in":
  "The usual slip, and the one that causes the most repeated corrections."
- **Gap.** The sorter's own check state: each card shows "Right" or "Moved" and slides to
  its correct box; a score line "N of 6 as the product behaves"; and a one-line picture under
  the boxes, three stacked bands labelled "Your account: instructions, memory", "A project:
  its instructions", "One chat: its messages and files", with the two right-hand cards'
  landmines pinned to the band they belong to.
- **Teaching text after the reveal.** The existing context-window and token sentences with
  their chips, unchanged in wording.
- **Effort (strategy row s1).** Not in the sorter. It enters the "Do it" list as a named
  control: step 2 becomes "Click the model name beside the message box. The menu holds three
  settings: the model, the **effort** [how thorough each reply is; higher effort is slower
  and uses your limits faster], and thinking. Leave effort where it is and choose the Sonnet
  model." Source: `src-effort` (five levels; the record exists but lists only
  `used_for.session-4`), with the "three settings" and "reach your usage limits faster"
  quotes in P2-practice-shifts F14, read 2026-12-07. **Record needed first:** a
  `used_for.session-0.1` line on `src-effort`. Do not name the five levels from memory; the
  record's scope says five and P2 quotes only Low, Medium and High.
- **`data-commit` target.** `#ncCheck` ("Check my work"), enabled when all six are placed.
  Outline map: `"t-newchat": {"in": "#ncCheck"}`.
- **Seconds.** 75.
- **Why this and not the question first.** Pretesting with contrast: six concrete items force
  the learner to apply one rule six times before hearing it, and the two landmines are the
  two mistakes that otherwise appear in week 2 as "but I told it that already".

---

### s2. Projects. Core, 5 min

**The one idea.** A project's instructions bind every chat inside it and nothing outside it;
and the instructions are the only part of a project Claude reads.

**Verdict on t-project: REPLACE** (same component, new question). P1 F03: the lede states the
answer. The scope fact is now carried by the s1 sorter, so this section can test the fact
that actually surprises people and that the page currently buries in step 3: "Claude does
not see a project's name or description" (`src-claude-projects`).

- **Component.** `prediction-commit`, the page's existing `.pred` widget, with the P1 F25
  repair (on lock, the correct option gets a "Correct answer" tag whichever option was
  chosen).
- **Position.** First in the section.
- **Prompt (verbatim).** "An adviser creates a project and names it 'Synthetic data only:
  stop if anything looks real'. She leaves the project instructions empty. Inside the
  project she asks: 'What rule applies to this chat?' What does Claude say?"
- **Options (verbatim).**
  - A. "It states the rule in the project's name."
  - B. "It finds no project rule. It reads the project's instructions, not its name."
  - C. "It states the rule, and so does every other chat on her account."
- **Correct answer and derivation.** B. `src-claude-projects` scope: "Claude does not see a
  project's name or description"; "Set project instructions saves instructions that Claude
  uses for all the chats within the project".
- **Feedback (verbatim).**
  - A: "A fair guess: the name is at the top of her screen in every chat. It is on her
    screen, not in Claude's window. Claude does not see a project's name or description, so
    a rule written there binds nobody."
  - B: "Right. The instructions are the only part of a project Claude reads, and it uses
    them in every chat inside that project."
  - C: "Two steps too far. The name is not read at all, and even a rule saved in the
    project's instructions stops at the project's edge. Rules for every chat are a different
    setting, in section 03."
- **Gap.** Under the feedback, a three-row strip, each row a label and a reader: "Project
  name: read by you", "Project description: read by you", "Project instructions: read by
  Claude, in every chat in the project". The row the learner's option relied on is marked
  "Your answer relied on this".
- **Teaching text after the reveal.** The current lede, minus the clause the question now
  owns. Add one sentence, pending a source: "Some accounts are being moved to a new project
  layout; if your Projects screen does not match these steps, follow your screen."
  **Record needed first:** the "What are projects" article (support article 9517075, quoted
  in P2-anthropic section 12) has no SOURCES key that names the beta; add one or extend
  `src-claude-projects`.
- **"Do it", reordered so the learner sees the prediction happen.** Steps 1 to 3 as now
  (the name stays `BUS ADM X433.4 AI Foundations`). New step 4: "Before you add any
  instructions, start a chat inside the project and send: `What rule applies to this chat?`
  Note the answer." Then save the instructions (current step 4), ask again inside, ask again
  outside (current step 5). Three answers, one variable changed each time.
- **Observation report on the gate (not a task).** The "I did this" button becomes two
  buttons: "The three answers differed as predicted" and "They did not". The second opens:
  "Check two things. The chat you opened 'inside' shows the project's name above the message
  box. And the instructions were saved: reopen the project and look for them. If your
  account-wide instructions from an earlier session mention coursework, the outside chat may
  name a rule too; that is section 03 at work." Either button calls `mark('g2')`.
- **`data-commit` target.** `.vopt` in the task root (unchanged map entry).
- **Seconds.** 30 for the prediction; the account test is inside the section's 5 minutes.
- **Why this and not the old question.** Prediction error on a fact that contradicts the
  interface (the name is the most visible thing on the screen), followed by the learner
  reproducing the result themselves.

---

### s3. Custom instructions. Core, 6 min

**The one idea.** Account instructions reach every chat you will ever start, so they hold
only what is true of you in all your work: never a client, never one task's rules.

**Verdict on t-instructions: REPLACE.** P1 F03: the lede and the warning box both state the
answer above the question, and after s1 the scope fact is known. The live skill is editing:
deciding which lines belong at which level. Step 5 already asks the learner to "change one
line to suit you" with no guidance on what a good line is.

- **Component.** `multi-column-sorter` (bank family 13; anchor Session 2 s9), applied to the
  lines of one document. The key opens only after all seven are placed.
- **Position.** First in the section. The warning box "Account-wide means every chat" moves
  into the reveal.
- **Framing line above the document (verbatim).** "A constructed draft, written for this
  exercise with lines that do not belong. The household named in it is the course's
  synthetic Cole household." (PEDAGOGY 1.4 and 1.5.)
- **Prompt (verbatim).** "An adviser pasted these seven lines into Instructions for Claude,
  the setting that applies to her whole account. Decide where each line should live. You
  can disagree with the key afterwards; two of these are judgment calls."
- **Columns.** "Account instructions: every chat" / "A project's instructions: one body of
  work" / "Not in any instructions".
- **Lines, key and derivation.**
  1. "Give the answer first, then the reasoning." Account. (A line of the page's own starter
     set, `#starterText`.)
  2. "Define a technical term the first time you use it." Account. (Starter set.)
  3. "My client Meg Cole prefers a phone call to email." Not in any instructions. (The page's
     own warning: "Put no client name, account number or other identifying detail in your
     instructions"; the name is from `CASE.md` A.1.)
  4. "For the Roth conversion memo, show each step of the arithmetic on its own line."
     Project. (`src-personalization`: project instructions apply only to chats in that
     project; the page's "one project per body of work".)
  5. "Never invent a source, figure or citation." Account. (Starter set.)
  6. "The Coles' joint brokerage account number is [number]." Not in any instructions. (Same
     warning. The bracket is literal on the page: no plausible-looking number is printed.)
  7. "Write every answer as a one-page meeting agenda." Project. (Same rule as line 4;
     account-wide it would turn every answer into an agenda.)
- **Per-line feedback when misplaced (verbatim).**
  - Line 1, 2 or 5 placed in Project: "It would work there, for that project only. These are
    true of how you want every answer written, so they earn the account level."
  - Line 1, 2 or 5 placed in Not in any: "Nothing in this line identifies anyone, and it
    describes how you always want to be answered. It is exactly what the account level is
    for."
  - Line 3 or 6 placed in Account: "This is the mistake the section exists to prevent.
    Account instructions are added to every chat, including the ones you have forgotten
    about. A client's name or account number would ride along into all of them."
  - Line 3 or 6 placed in Project: "Closer, and still no. A project narrows who sees a rule;
    it does not make a consumer account a place for client identifiers. Your firm's policy
    decides that, before any vendor setting does."
  - Line 4 or 7 placed in Account: "It reads like a preference, and it is one task's rule.
    Saved account-wide, your next question about a restaurant gets arithmetic on separate
    lines, or comes back as an agenda."
  - Line 4 or 7 placed in Not in any: "It is a good instruction. It is just local: it belongs
    with the body of work it describes."
- **Gap.** The seven lines redrawn in their key columns; each line carries "Placed as the
  key has it" or "You: [column]. Key: [column]." A count per column: "Account 3, Project 2,
  Nowhere 2. You matched N of 7." Under it, the starter set appears with the three kept
  lines highlighted in place, so the learner sees that the lines they just approved are the
  ones they are about to paste.
- **Optional eighth line, not in the key until a source exists.** "CRITICAL: you MUST NEVER
  make a mistake." The vendor's current guidance says to remove emphasis written for older
  models (P2-practice-shifts F1, F3, read 2026-12-07). It needs a SOURCES record for the
  prompting guide before it can ship with a chip; Session 2 is its home, so my recommendation
  is to leave it out here.
- **"Do it" change.** Step 5 becomes: "Add one line of your own. Test it against the three
  columns first: is it true of all your work, and does it name no one?"
- **`data-commit` target.** `#ciCheck` ("Check against the key"), enabled when all seven are
  placed. Map: `"t-instructions": {"in": "#ciCheck"}`.
- **Seconds.** 120.
- **Why this and not a scope question.** Generation of a decision rule through contrast:
  seven lines that differ on exactly two dimensions (who it identifies, how much of your work
  it is true of) make the learner induce the rule they will need every time they edit this
  box, and two of the seven are the errors that create a confidentiality problem.

---

### s4. Search and research. Core, 5 min

**The one idea.** Search is one or two lookups, research is five or more read against each
other, and in both a citation is a claim about a page until you open the page.

**Verdict on t-search: REPLACE.** P1 F03: the lede gives the mapping one line above a
question that asks for the mapping. The distinction is a magnitude with a vendor-stated
range, and the learner can count it on their own screen.

- **Component.** `estimate-then-reveal` with two number inputs and an optional third,
  observed value. Not adjacent to its other use (s0).
- **Position.** First in the section; the two-tool paragraph moves into the reveal.
- **Prompt (verbatim).** "Claude can go beyond what it already knows by searching the web.
  Each search it runs, and each page it opens, is one step. Here are two requests an adviser
  might send. Before you send either: how many steps do you expect each to take? Enter a
  number for each and lock them."
  "Request 1: 'What is the current federal funds target range?'"
  "Request 2: 'Compare three ways to sequence withdrawals in retirement and summarize the
  trade-offs.'"
- **Inputs.** Two numeric fields (0 to 99, strict integer pattern, the F17 validation rules)
  labelled "Steps for request 1" and "Steps for request 2". Button: "Lock both".
- **Correct answer and derivation.** Request 1: one or two. Request 2: five or more, over
  one to three minutes. `src-tools3`: "web search for plain factual queries that take one or
  two tool calls; research for five or more tool calls over one to three minutes" (the
  record says the wording is verbatim from the vendor page). The page already glosses a tool
  call as "each search or page read is one".
- **Gap.** One horizontal axis, 0 to 12 with an open end marked "more". Two shaded bands
  from the source: 1 to 2 labelled "Web search", 5 and up labelled "Research, over one to
  three minutes". Two markers, "Your request 1" and "Your request 2", each joined to its band
  by a bracket carrying the distance in steps ("3 steps above the band", "inside the band").
- **Feedback (verbatim), one line per request.**
  - Request 1, guess 0: "A fair guess if you expect Claude to know it. The range changes,
    and this is a question about today, so it takes a lookup: one or two steps."
  - Request 1, guess 1 or 2: "Inside the vendor's stated range for a plain factual question."
  - Request 1, guess 3 or more: "More than a plain factual question needs by the vendor's
    description, which is one or two steps. Count what your own screen shows; the screen
    wins."
  - Request 2, guess 0 to 4: "Under. A comparison has to read several sources against each
    other. The vendor's description of research is five or more steps over one to three
    minutes."
  - Request 2, guess 5 or more: "Inside the stated range. Note the cost: research can use up
    your limits faster than a plain search."
  - Request 2 guess not greater than request 1 guess (added line): "You gave the broad
    question no more steps than the lookup. The whole difference between the two tools is
    that gap."
- **Teaching text after the reveal.** The current two-tool paragraph with its chips, then the
  two names: "The first tool is **web search**. The second is **research**."
- **"Do it" change, closing the loop.** After step 2 add: "Count the searches and pages your
  screen lists for request 1 and enter the number here." A third field, "My screen showed",
  adds a third marker to the axis when filled. It is optional and is not the commitment.
  Step 3 (open two cited links) is unchanged; it is the most important sentence in the
  section and stays in the page's words: "A citation names a source; opening it is what makes
  it evidence."
- **One caveat sentence, pending a record.** P2-practice-shifts F36 quotes the research
  article read 2026-12-07: research uses connector tools "automatically, without asking for
  approval each time", and on mobile skips connectors with no sign. That is a second reason
  for s5's rule and is worth one sentence here. **Record needed first:** extend the scope of
  `src-claude-research` to carry those two sentences.
- **`data-commit` target.** `#srLock` ("Lock both"), `data-commit-needs` both fields. This
  needs the all-fields semantics that P1 F10 asks for in `build-outline.mjs` (strategy X4).
- **Seconds.** 45, plus 15 for the observed count.
- **Why this and not "which tool for which request".** Prediction error on a quantity, then
  an observation: the learner owns two numbers, sees them against two bands, and then counts
  the real thing in their own account, which is the only way "five or more" becomes a
  remembered size.

---

### s5. Connectors. Core, 4 min

**The one idea.** A connector is not scoped by your question: it gives Claude your own reach
in that service, to read and possibly to change, which is why no work system is connected
in this course.

**Verdict on t-connectors: REPLACE.** P1 F03: "it can reach what you can reach" is in the
lede. And a one-of-three choice hides the misconception that matters, which is partial:
people believe Claude gets the folder they asked about.

- **Component.** `commit-first-checklist` drawn as a reach map: a short list of things in a
  firm's file storage, each with a tick box. Not adjacent to its other use (s0).
- **Position.** First in the section; both the lede and the warning box move below it.
- **Prompt (verbatim).** "An adviser connects Claude to her firm's file storage for one
  reason: she wants a summary of the meeting notes in the Cole household's folder. Tick
  everything Claude can now reach. The household is the course's synthetic one."
- **Items (verbatim), key and derivation.** All six rest on `src-claude-connectors` scope:
  "Claude inherits each person's permissions from the connected service; connecting grants
  Claude permission to access and potentially modify data in the service."
  1. "The Cole folder she asked about." Yes.
  2. "Every other client folder her login can open." Yes.
  3. "The firm's shared templates folder, which her login can open." Yes.
  4. "The partners-only folder her login cannot open." No.
  5. "A file a colleague attached to a chat in his own account." No. (Attaching is a
     different route; the page's current feedback A says the same.)
  6. "The ability to change or delete files, wherever her login can." Yes, potentially.
- **Feedback (verbatim), first matching case leads, then the row notes.**
  - Only item 1 ticked: "This is the most common picture, and the one to unlearn: Claude gets
    what I asked about. A connector is not scoped by your question. Claude inherits your
    permissions in that service, so it can reach what you can reach."
  - Item 4 ticked: "Not beyond her. It inherits her permissions and no more, so the folder
    her login cannot open stays closed."
  - Item 5 ticked: "That file is in someone else's chat, not in the storage service. A
    connector reaches into the service, and only as her."
  - Item 6 not ticked: "Reading is half of it. Connecting gives Claude permission to access
    and potentially to change data in that service."
  - Items 1, 2, 3 and 6 ticked, 4 and 5 clear: "Right, all six. Her question was about one
    folder. Her permission was about all of them."
- **Gap.** The list redrawn as a two-column table, "You said" and "The connector gives",
  each cell "Reaches" or "Does not"; rows that differ are marked "Differs". Above it, two
  counts as a pair of bars on one scale of 6: "You gave Claude N things. The connector gave
  it 4."
- **Teaching text after the reveal.** The connector definition with its chip. MCP shrinks to
  a parenthesis and loses its bold (see the term list). Then the warning box, with the one
  sentence of reason the strategy asks for (verbatim proposal): "The reason is not only what
  Claude could read. A document or an email can contain text written to instruct an
  assistant, and an assistant that can both read it and act in your systems can be steered by
  it. Session 4 takes this apart." **Record needed first:** a SOURCES record for the vendor's
  safety article (support article 13364135, quoted in P2-practice-shifts F45: "two things
  must be true at the same time: Claude can read information outside your trusted boundary,
  and can perform actions that could compromise the user"). Then the PEDAGOGY 1.13 sentence:
  "Whether a work system may ever be connected is your firm's decision, in writing, before it
  is yours."
- **Click path (strategy row s5, s6).** P2-practice-shifts F28: since 2026-11-20 on Free,
  Pro, Max and Ultra "Customize in the sidebar becomes Plugins", with filters for skills and
  connectors; Team from 2026-11-30; Enterprise to follow. `src-directory` still records
  "Customize". Step 1 must name both until the rollout ends: "Open **Plugins** in the left
  sidebar and filter to connectors. On some Team and Enterprise accounts this is still
  called **Customize**, with a Connectors tab." **Record needed first:** a SOURCES record for
  the changelog entry, and the instructor's check on a live account (strategy says so).
- **Step 4 stays and moves on to the page lightly.** The written question for the compliance
  lead is the section's most practice-relevant output. Keep it off-page (the page stores
  nothing) and add three prompts under the step so a learner alone knows what a good question
  covers: "What can it read? What can it change? Who approved it, and where is that written
  down?" This is not a task and adds no `data-task`.
- **`data-commit` target.** `#cnLock` ("Lock my ticks"), guarded as t-picker is: at least
  one tick. Map: `"t-connectors": {"in": "#cnLock"}`.
- **Seconds.** 50.
- **Why this and not one-of-three.** Prediction error made countable: the gap between "one
  folder" and "four of six" is the whole lesson, and a tick list is the only form in which
  the partial belief can be expressed and then seen to be partial.

---

### s6. Skills. Core, 6 min

**The one idea.** A skill is a folder with one plain-text file, `SKILL.md`, and Claude
decides when to load it from the description line, so the description has to say what the
skill does and when to use it.

**Verdict on t-skills: REPLACE.** P1 F03: "You add your own by uploading a ZIP" is in the
lede; and options A and C ("A link to a web page", "A PDF") are not beliefs anyone holds. The
section's real risk for a learner alone is the seven-step build failing at step 3 or step 4
with nobody to ask. So the task is to find the faults in a broken one before building a good
one.

- **Component.** `click-document-set` (anchor Session 3 sPol), commit variant: the lines are
  toggle buttons, nothing is revealed on click, and one "Check" button scores the selection.
  This is the "flag a defect in a document" form.
- **Position.** After a two-sentence definition (what a skill is; that the format has a few
  fixed rules), before the "Do it" steps. The plan list and the settings paragraph move
  below the task, with Ultra added from FACTS `claude-skills-format` (P1 F05).
- **Framing line (verbatim).** "A deliberately defective skill, built for this exercise."
  (PEDAGOGY 1.5.)
- **Prompt (verbatim).** "A colleague sends you a skill that will not upload, and when she
  gets it in, Claude never uses it. Four of these seven lines are the reason. Mark the four,
  then check. The rules you need are two sentences long and you have not been told them yet:
  guess."
- **The document, one toggle per line (verbatim).**
  1. `Folder: Plain English Summary   File inside it: skill.docx`
  2. `name: Plain English Summary`
  3. `description: Summarizes things.`
  4. `# Plain-English summary`
  5. `1. Read the passage the user pasted. Add no fact that is not in it.`
  6. `2. Write one paragraph of about 100 words for a reader with no finance background.`
  7. `Packaged as: skill.docx on its own, compressed to skill.zip`
- **Key and derivation.** Defective: 1, 2, 3, 7. Sound: 4, 5, 6 (they are lines of the page's
  own sample, `#skillText`).
  - Line 1: the file must be named `SKILL.md` and be plain text. `src-agent-skills`: "A skill
    is a folder with a SKILL.md file"; the page's step 3: "Save it as plain text, not as a
    Word or rich-text file."
  - Line 2: `src-agent-skills`: name "at most 64 characters, lowercase letters, numbers and
    hyphens". Capitals and spaces break it.
  - Line 3: `src-agent-skills`: description "saying what the skill does and when to use it";
    and the SOURCES record at `SOURCES.md` line 2456: "the assistant decides from that
    description when to apply the skill". This line says neither clearly, and says nothing
    about when.
  - Line 7: FACTS `claude-skills-format`: "Upload a ZIP of the skill folder"; the page's step
    4: "The folder, with SKILL.md inside it, goes into the ZIP."
- **Feedback (verbatim), per line.**
  - Line 1 missed: "The format wants one file with one exact name, SKILL.md, saved as plain
    text. A Word file is the commonest way this fails, because double-clicking a new file
    opens Word."
  - Line 2 missed: "The name takes lowercase letters, numbers and hyphens only, 64 characters
    at most. 'Plain English Summary' has capitals and spaces. The fix is
    plain-english-summary."
  - Line 3 missed: "This is the one that uploads fine and then never runs. Claude decides
    when to load a skill by reading its description. 'Summarizes things' does not say when.
    Compare the sample below: it names the requests that should trigger it."
  - Line 7 missed: "The ZIP has to contain the folder, with SKILL.md inside it. Zipping the
    file on its own leaves out the folder the format expects."
  - Line 4, 5 or 6 marked: "This line is sound. The instructions under the heading can be
    ordinary numbered steps; the fixed rules are all in the first few lines and in how the
    folder is packaged."
- **Gap.** The seven lines redrawn with a margin mark each: "Found" (defective, marked),
  "Missed" (defective, unmarked, with the fix printed beside it), "Sound" (unmarked, sound),
  "Flagged in error" (sound, marked). A score line: "You found N of 4 and flagged M sound
  lines." Directly below, the corrected sample (`#skillText`) with lines 1, 2, 3 and the
  packaging step highlighted, so the broken and the working version sit one above the other.
- **Description rule (strategy row s6).** The reveal for line 3 carries it from
  `src-agent-skills`. The stronger wording, "as short as possible while making it clear when
  the model should use them", is in P2-practice-shifts F31 from another vendor's developer
  blog with no publication date captured; it needs a SOURCES record and I would not import
  it for one clause.
- **Click path.** Same change as s5: Plugins, filter to skills, with the Customize wording
  kept for accounts not yet moved. P2-anthropic section 11 also records a second label for
  the setting, "Create and edit files", in the updated Settings layout: name both.
- **`data-commit` target.** `#skCheck` ("Check my four"), guarded to at least one line
  marked. Map: `"t-skills": {"in": "#skCheck"}`.
- **Seconds.** 100.
- **Why this and not "what do you upload".** Error detection as generation: finding faults
  makes the learner derive the format's rules from a counter-example, and the four faults are
  the four places the seven-step build actually fails, so the task is also the
  troubleshooting guide a learner alone needs.

---

### s7. Incognito. Core, 4 min

**The one idea.** Incognito keeps a chat out of your history and your memory; it does not
keep it out of the vendor's storage or, on a firm plan, out of the firm's exports.

**Verdict on t-incognito: REPAIR.** P1 calls it a genuine prediction, and it is: three
options, three real beliefs. Defects: the correct option is never marked (F25); the lede
above it states half of option B; the answer contains a duration and is given as text.

- **Component.** `prediction-commit`, unchanged widget, plus the correct-answer tag.
- **Repairs.**
  1. Move the panel above the lede. Replace the lede's opening with one orienting line that
     gives nothing away (verbatim): "Claude has a ghost icon at the upper right of a new
     chat. It opens an **incognito chat**. Before you read what that means, say what you
     think it means."
  2. Question and options unchanged.
  3. Add the gap: the s0 time axis again, smaller, with three marks: "A: the moment you
     close it" at the far left with the learner's choice flagged if A; "Incognito chat: 30
     days by default" from `src-claude-incognito`; and, greyed, s0's "Deleted chat, training
     off: within 30 days". Caption (verbatim): "The same 30 days as section 00. Incognito
     changes what you and Claude's memory can see. It does not shorten the line."
  4. Feedback A gains the reason a sensible person picks it (verbatim, prepended): "The word
     promises it, and a browser's private window trained us to expect it."
  5. Feedback C gains the same (verbatim, prepended): "On a personal plan nobody else was
     ever looking. On a firm plan somebody is."
  6. The warning box stays where it is, with the 1.13 clause added: "Your firm's policy, not
     a chat mode, decides what client information may go into a tool."
- **Observation report on the gate (not a task).** Two buttons replace "I did this": "The
  regular chat did not know the code word" and "It knew it". The second opens: "Then
  something carried it. Check that the first chat showed the Incognito label and the dark
  border before you typed, and that you asked in a new chat, not the same one." Either marks
  `g7`.
- **Optional line, pending a re-read.** P2-anthropic section 3: on accounts with the new
  experience "Claude can't create files or run code in incognito chats". One clause, once
  `src-claude-incognito` carries it.
- **`data-commit` target.** `.vopt` (unchanged).
- **Seconds.** 30.
- **Why keep it.** It already produces a prediction error on a belief the product's own name
  invites; the repair adds the picture and ties it to the number committed 30 minutes
  earlier (spaced retrieval of s0).

---

### s8. Memory. Core, 4 min

**The one idea.** There are four ways to "keep a chat out of things" and each removes
something different; deleting a chat does not delete what memory took from it.

**Verdict on t-memory: REPLACE.** The current question is genuine but sits directly after the
same widget in s7, and it tests one cell of a table the learner needs whole. After s7 they
have every fact needed to fill the table by reasoning, which is the right moment to ask.

- **Component.** Truth grid: a small table of Yes / No toggles, checked together. New on
  this site; nearest bank family is 13 (items against columns, key after all are placed).
  Each cell is a two-button group ("Yes", "No") with `aria-pressed`.
- **Position.** After a two-sentence definition of memory (what it is; that you can read
  and delete each entry), before the plan-default paragraph.
- **Prompt (verbatim).** "Four chats. For each one, answer two questions: is it still in your
  chat history, and can something from it be sitting in Claude's memory? Fill all eight
  cells, then check. Two of them surprise most people."
- **Rows and key, with derivation.**

  | Chat | Still in your history? | Can it have left something in memory? | Source |
  |---|---|---|---|
  | "An ordinary chat, memory on." | Yes | Yes | `src-memory`: memory saves as you chat |
  | "A chat started with Memory switched off in the + menu." | Yes | No | `src-memory`; the page's feedback B: "Unlike incognito, the chat stays in your history" |
  | "An incognito chat." | No | No | `src-claude-incognito`: "not saved to chat history or to memory" |
  | "An ordinary chat, memory on, that you deleted afterwards." | No | Yes | `src-memory`: "deletion of a conversation not deleting the memory generated from it" |

- **Per-cell feedback when wrong (verbatim).**
  - Row 2, history "No": "Switching memory off for one chat changes what Claude draws on and
    adds to. The chat itself is kept like any other."
  - Row 2, memory "Yes": "That is what the switch prevents. It has to be set before the first
    message; it cannot be changed once the chat starts."
  - Row 3, either "Yes": "An incognito chat is saved to neither. That is all it does: section
    07."
  - Row 4, history "Yes": "Deleted means gone from your list."
  - Row 4, memory "No": "The surprise in this section. Deleting a chat does not remove the
    memory entries made from it. They are deleted one by one, in Settings."
  - Row 1, any "No": "With memory on, an ordinary chat is the default case: kept in your
    history, and open to memory."
- **Gap.** The grid redrawn with each cell showing the learner's answer and, where it
  differs, the key beside it ("You: No. Key: Yes."), and a score "N of 8". Then one fixed
  row appears beneath the four, not answerable, spanning both columns (verbatim): "And on
  the vendor's side, for all four: kept for a period. An incognito chat is retained for 30
  days by default; a deleted chat is removed from storage within 30 days when Help improve
  Claude is off. None of the four is a client-data setting."
- **Teaching text after the reveal, with the strategy's corrections.** All from the memory
  article as P2-anthropic section 4 quotes it, read 2026-12-07; `src-memory` must be
  re-read and its scope extended before the page states them (its `figures.session-0.1`
  line still says Free, Pro and Max and "off for each member"):
  - on by default for Free, Pro, Max and Ultra;
  - on Team and Enterprise an owner controls availability, and whether it starts on depends
    on when the organization was created (the article gives 31 October 2026 as the line);
  - each project has its own memory, used alongside your account memory;
  - never saved, even if you ask: government ID numbers, criminal history, financial account
    numbers, immigration status (already on the page);
  - where it is managed: P2-practice-shifts F33 quotes "Settings > Your Claude"; the page
    says "Settings, then Memory". **Instructor live check**, same as the Plugins path.
- **One sentence that makes the never-saved list matter to an adviser (verbatim proposal).**
  "Read that list as an adviser would: an account number is on it, and almost everything
  else you might say about a client is not. That is why step 3 below asks you to delete any
  entry that describes a client." The inference is the page's own and needs no figure.
- **`data-commit` target.** `#mmCheck` ("Check the grid"). Credit when all eight cells hold
  an answer; a press with gaps says "Three cells are empty. Fill them, or press again to see
  the key" and a second press opens the key without credit. Never blocks. Map:
  `"t-memory": {"in": "#mmCheck"}`.
- **Seconds.** 80.
- **Why this and not the one-cell question.** Contrast with self-explanation: eight cells
  across four near-identical cases make the learner separate "history" from "memory" as two
  independent switches, which a single best-answer question lets them skip.

---

### s9. Baseline timing worksheet for Homework 1. Core, 6 min (plus the timed task)

**The one idea.** Measure the task by hand before AI touches it, and write the guess down
first, because the distance between the two is the first thing Session 1 uses.

**Verdict on t-baseline: REPAIR** (P1 F08, F10, F17, F18). The ritual is right: it is the
page's one generation task with the learner's own material. Four defects: the guess can be
edited after the clock stops; the gap is a sentence; the section's minutes hide the task's
own length; the parser accepts "1,000" as 1 and "Infinity".

- **Component.** `timed-ritual`, same fields, two locks.
- **Stage 1.** Fields: "One recurring task you do by hand today" (textarea) and "My guess,
  in minutes". Button: "Lock my guess". On lock the two fields become read-only and a line
  appears (verbatim): "Locked: [N] minutes for '[task]'. Now do the task by hand with a
  timer. The six minutes on this section cover choosing and recording. The task itself adds
  its own length, on top of this page's hour: do it now, or carry on and come back. Keep
  this tab open; the page forgets on reload, so the guess is also worth writing on paper."
- **Stage 2 (enabled on lock).** Fields: "Minutes by hand" and "What it produced,
  concretely". Button: "Record it".
- **Validation (F17).** Accept `^\d{1,4}([.,]\d)?$` only, after trimming; reject anything
  else with "Enter minutes as a number, for example 35." `isFinite` and greater than zero.
  "1 minute" singular.
- **Gap (F18).** Two horizontal bars on one scale whose maximum is the larger value: "Your
  guess" and "The clock". The difference is a bracket between the bar ends labelled, for
  example, "15 minutes longer than you guessed (75%)". The percentage is of the guess, as
  the current script computes it (20 against 35: 15 / 20 = 75%; P1 recomputed these). If
  equal: "Your guess was exact."
- **Feedback (verbatim).** Over: "The task took longer than you thought. The measured number
  is the baseline; the guess is what you would have reported without the clock." Under: "The
  task was quicker than you thought. The measured number is the baseline." No claim about
  which direction is typical: the repo holds no figure for that.
- **Copy line.** As now, plus the gap: `Task: ... | Guess: 20 min | By hand: 35 min | Gap:
  +15 min | Produced: ...`
- **`data-commit` target.** `#blLock` ("Lock my guess"), `data-commit-needs` both stage-1
  fields (all-fields semantics, F10). The gate `g9` turns green on "Record it", as now. The
  outline check and the gate then mean two different true things: committed, and finished.
- **Seconds.** 60 for stage 1, 60 for stage 2. The task between them is the learner's own.
- **Why the two locks.** Prediction error needs a prediction that cannot be revised after
  the outcome is known; one button for both numbers lets hindsight edit the guess.

---

### s10. Vocabulary card. Core, 4 min (was 5)

**The one idea.** Twelve names for twelve things you have now operated; you can pick the
right one when a situation calls for it.

**Verdict on t-vocab: REPLACE** (strategy row s10: rewrite; P1 F11, F13, F20). Today the
learner ticks what they think they cannot define and a card opens: no definition is
produced, and six of the twelve terms belong to Session 1.

- **Component.** Term matcher: twelve one-line situations, each with a menu of the twelve
  terms. Built from the existing `.sel` control (`#planSel`); results reuse the card's
  existing `.unk` flag. Requires the F19 fix (`SELECT` in the key guard) or the arrow keys
  will jump sections while a menu has focus.
- **Prompt (verbatim).** "Twelve situations from an adviser's week. Pick the term each one
  describes. A term can be used more than once if you think so; in the key each is used
  exactly once. Then check: the card opens with your misses marked."
- **Situations and key (verbatim).** Menu order is alphabetical.
  1. "A 40-page plan document, your question and Claude's answer all have to fit inside this
     at once." Context window.
  2. "The unit that limit is counted in: a word, or a piece of one." Token.
  3. "You sent the same line to the Sonnet model and the Haiku model. The difference between
     them is one of these." Model tier.
  4. "The setting in the model menu that trades a more thorough reply for a slower one that
     uses your limits faster." Effort.
  5. "The workspace that keeps your coursework rules with your coursework chats and nowhere
     else." Project.
  6. "The one place where 'give the answer first' reaches every new chat on your account."
     Custom instructions.
  7. "You need a figure that changed this month, and one or two lookups will do." Web search.
  8. "You want three approaches compared from many sources and can wait a few minutes."
     Research.
  9. "The thing you looked at and did not switch on, because it would give Claude your own
     reach inside a work system." Connector.
  10. "A folder with a SKILL.md file that Claude loads when a request matches its
      description." Skill.
  11. "A chat that stays out of your history and your memory, and is still retained for 30
      days by default." Incognito chat.
  12. "The reason a new chat can already know something you said last week." Memory.
- **Derivation.** Each line restates a definition already on the page with its chip: items
  1 and 2 FACTS `context-window-definition` and the token gloss in s1; 3 the s1 step 5
  gloss; 4 `src-effort` and P2-practice-shifts F14; 5 and 6 `src-personalization`; 7 and 8
  `src-tools3`; 9 `src-claude-connectors`; 10 `src-agent-skills`; 11 `src-claude-incognito`;
  12 `src-memory`.
- **Feedback for the six likely swaps (verbatim); any other miss shows the key term and its
  card definition.**
  - Project and custom instructions swapped (5, 6): "These two differ only in reach. A
    project's instructions stop at the project. Custom instructions cover the account."
  - Web search and research swapped (7, 8): "Both go to the web. Search is one or two
    lookups; research is five or more, read against each other, and takes minutes."
  - Context window and token swapped (1, 2): "The window is the container. The token is the
    unit it is measured in."
  - Model tier and effort swapped (3, 4): "Tier is which model. Effort is how hard the model
    you chose works on one reply. They are two separate settings in one menu."
  - Incognito chat and memory swapped (11, 12): "Memory is what carries over. Incognito is a
    chat that memory does not touch."
  - Connector and skill swapped (9, 10): "A connector reaches into another service. A skill
    is a set of instructions in a folder; it reaches nothing."
- **Gap.** A twelve-segment bar, one segment per row, each marked "Right" or "Missed", with
  the count "N of 12". Each missed row shows "You: [term]. Key: [term]." The card opens
  beneath with the missed terms flagged by the existing `.unk` style and listed first.
- **The card (strategy: scope to this page's twelve).** Context window, token, model tier,
  effort, project, custom instructions, web search, research, connector, skill, incognito
  chat, memory. Definitions are the page's own bold-defined sentences. The heading changes
  from "The twelve terms Session 1 uses" to "The twelve terms this page used". The six
  Session 1 terms (next-token prediction, probability distribution, sampling, temperature,
  hallucination, NPI) leave this page; Session 1 already carries the identical card (P1:
  wording identical to `session-1/index.html` lines 1493 to 1504).
- **`data-commit` target.** `#vocabGo` ("Check my twelve"). Credit when all twelve rows hold
  a choice; with gaps, the same two-press rule as s8. This also closes F11 and F20. Map:
  `"t-vocab": {"in": "#vocabGo", "needs": "select"}` with all-fields semantics.
- **Seconds.** 170.
- **Why this and not tick-then-card.** Retrieval in a new context: the learner has to pull
  each term out from a situation, not from its definition, 5 to 45 minutes after first
  meeting it; self-rating asks only whether the word looks familiar.

---

### s11. What to have ready. Core, 3 min (was 2)

**The one idea.** You are ready for Session 1 when three things exist outside this page (the
account, the project, the baseline number) and you can say, without looking, where a rule
goes and what a connector gives away.

**Verdict on t-ready: REPLACE** (strategy row s11; P1 F12 and the inventory: the only
section with no commit-then-reveal task).

- **Component.** `retrieval-bridge` (bank family 5; anchor Session 2 s0): four typed items,
  one "Show the four answers" button, then a three-way self-mark per item. On this page it
  closes the sitting instead of opening it, because there is no earlier session to reach.
- **Prompt (verbatim).** "Four questions from earlier on this page. One line each, from
  memory, no scrolling back. Then show the answers and mark yourself. Getting one wrong here
  is cheaper than getting it wrong in Session 1."
- **Items, model answers (verbatim) and where each reaches back.** See section 3 below; the
  four items are specified there once.
- **Gap.** For each item, the learner's line and the model line side by side, then three
  buttons: "Had it", "Had part of it", "Missed it". A four-segment bar fills from the marks,
  and each "Missed it" prints a link: "Reread section 05" and so on. This is the gap the
  learner draws themselves, which is the honest form when the answer is a sentence.
- **Status strip (replaces the three tick boxes; not a task).** Three rows read from the
  page's own variables, so the learner sees what this sitting has and has not recorded:
  - "Paid plan chosen in section 00: [Pro]" or "not chosen yet", from `#planSel`. If Free or
    No account: "Below the course minimum: this is the one to fix before Session 1."
  - "Project created in section 02: marked done" or "not marked", from `done.g2`.
  - "Baseline recorded in section 09: [35 min]" or "guess locked, task still to time" or
    "not started", from the s9 state.
  Under it (verbatim): "This page forgets on reload, so a row can say 'not marked' for
  something you did yesterday. Your account and your notes are the record." Then the Case 1
  box and links, unchanged. `g11` turns green when the four answers have been shown.
- **`data-commit` target.** `#rdShow` ("Show the four answers"), `data-commit-needs` all
  four textareas (all-fields semantics). Map: `"t-ready": {"in": "#rdShow", "needs":
  "textarea"}`. A press with an empty box follows the two-press rule.
- **Seconds.** 150 for the four lines, 20 to mark.
- **Why this and not a tick list.** Spaced free recall: producing four sentences with the
  page out of sight, 15 to 50 minutes after the sections that taught them, is the only task
  on the page that tests what the learner will actually have in Session 1.

## 3. The retrieval bridge: four items

PEDAGOGY 3.4 and section 4 put the retrieval bridge in Sessions 2 onward. Session 0.1 is the
first page and has no earlier session, so none of the four items reaches back to one. I have
designed the bridge as the page's close instead, reaching back to its own sections across
the sitting. Stated plainly so nobody reads it as a claim that 3.4 is met in the usual way.

| # | Item (verbatim) | Model answer (verbatim) | Reaches back to | Derivation |
|---|---|---|---|---|
| 1 | "You want one rule to reach every chat you ever start, and another to reach only your coursework chats. Where does each one go?" | "The first goes in Instructions for Claude, the account setting. The second goes in the project's instructions. Not in the project's name: Claude does not read that." | s3 and s2 (about 35 and 40 min earlier) | `src-personalization`, `src-claude-projects` |
| 2 | "A colleague says: 'I only connected it so Claude could read one client folder.' In one line, what did the connector actually give Claude?" | "Everything her login can open in that service, and possibly the ability to change it. A connector is not scoped by the question." | s5 (about 25 min) | `src-claude-connectors` |
| 3 | "You delete a chat. Name one thing that is not deleted with it, or not deleted at once." | "Any memory entries made from it stay until you delete them one by one. And the chat itself is removed from the vendor's storage within 30 days, not at once, and only with Help improve Claude off." | s8, s7 and s0 (about 10, 15 and 50 min) | `src-memory`, FACTS `claude-consumer-retention` |
| 4 | "Claude gives you a figure with a link beside it. What has to happen before that link counts as evidence?" | "You open it and check that the page says what Claude says it says." | s4 (about 30 min) | the page's own sentence in s4 step 3 |

Carry-forward, for whoever owns Sessions 1 and 2: Session 1 has no bridge and Session 2's
reaches back one session, so nothing on this page is retrieved again by design. Items 1 and 2
are the two I would hand to Session 1's account-build section (s14b) as an opening line, and
item 3 to Session 4's bridge, where "delete the chat" hygiene comes up (P2-anthropic section
4 makes the same link).

## 4. The spiral sentence

For the page (verbatim proposal, to sit in s0 under "How to work through it" and again as
the last line of s11): **"Every control on this page answers one question, how far does this
reach and how long does it last: one chat, one project, your whole account, the vendor's
storage. Session 1 explains why the model behind the controls behaves as it does, Session 3
measures how often it goes wrong, and Session 4 prices what that costs you."**

The second sentence is the declared ladder of PEDAGOGY 3.6, unchanged. The first is this
page's rung below it: where things live.

## 5. Terms after the rewrite

Cap: about 12 (PEDAGOGY section 4). P1 F13 counted about 19.

**On the card, bold-defined at first use, 12:** context window, token, model tier, effort,
project, custom instructions, web search, research, connector, skill, incognito chat, memory.

**Leaves the count:**

| Term | Was | Becomes |
|---|---|---|
| MCP | bold-defined in s5, no card | one unbolded parenthesis in the s5 reveal: "(the standard behind connectors is called MCP, the Model Context Protocol; Session 5 returns to it)", chip kept on FACTS `mcp-name`. This is the price of adding effort. |
| Next-token prediction, probability distribution, sampling, temperature, hallucination | on the card, not taught here | off this page; Session 1's card |
| NPI | first appears as a tick label | off this page; the page says "client information" throughout, and Session 1 s13 defines NPI |
| De-identified, training pipelines, back-end storage, safety-classifier scores | undefined (F14) | replaced by plain labels on the s0 time axis |
| Commercial terms, open standard, organization policy | undefined (F14) | reworded: "a business agreement", cut, "a setting your administrator controls" |
| Usage credits | undefined (F14) | defined in one clause in the t-picker reveal once FACTS carries the definition; not a card term |

**There is no appendix on this page, so nothing can move to an appendix glossary.** What I
propose instead is a short strip under the card titled "Labels on your screen", explicitly
not terms to learn: Help improve Claude; Instructions for Claude; Plugins (Customize on some
accounts); Code execution and file creation (Create and edit files on some accounts); the
ghost icon. Each with where it is. These are proper names of controls; a learner alone needs
to find them, not define them, and listing them separately keeps the card honest at twelve.
"Context engineering" (P2-practice-shifts row 11 suggests it for this card) should not be
added: it would be a thirteenth term and Session 3 is its home in the strategy.

## 6. Three things that would most help a learner finish this page alone

1. **Say what "done" is at the top, and show it at the bottom.** The page's definition of
   done exists only in s11's three ticks and in `instructor-notes/session-0.1.md` ("At the
   start of Session 1, check"). Move the three end states into s0's "How to work through it"
   box as "You are done when" (account signed in, project exists, baseline number written
   outside the page) and let s11's status strip report against them from the page's own
   variables. Also rewrite each Work-along cue from an instruction into a finish line; they
   are nearly there already ("Create the project, save its instructions and ask the same
   question inside and outside it" becomes "Done when you have three answers to the same
   question").
2. **Make the progress cues tell the truth, and name the short path.** The outline already
   shows "Activities done this sitting: N of 14" and a minute meter. P1 found the meter can
   never read 57 and says "core" on a page with no appendix (F21), and that four checks
   disagree with the page's own gates (F09 to F12). Fix those through `build-outline.mjs`
   (strategy X4), relabel the meter "about N minutes left", and add one sentence in s0: "If
   you have 25 minutes, not 60: sections 00, 02, 03, 09 and 11 are the ones Session 1 leans
   on." That list is grounded: the instructor's Session 1 check asks for the account, the
   project and the baseline; s3 says "Session 1 builds on this text"; the five sections sum
   to 5 + 5 + 6 + 6 + 3 = 25. And say once, in s0, what the page already says in s9: it
   forgets on reload. A learner who loses eleven green cues to a refresh with no warning
   stops trusting the page.
3. **Honest minutes where the page knows they are not.** Each eyebrow already carries its
   minutes. Two are not honest today. s9's 6 minutes excludes the task being timed (F08): the
   repair says so in the lock message and the eyebrow should read "6 min, plus your task".
   And s6 asks a novice to create a folder and a plain-text file, zip the folder, find a
   menu that has just moved and upload, in 6 minutes; P1 did not time it and neither have I.
   The defect hunt will prevent the commonest failures, but the instructor should time s6 on
   a clean account, and if it runs to 9 or 10 the s0 sentence should say "about an hour, plus
   your timed task" with the table showing the real figure. The page's own advice in the s6
   gate ("If your plan keeps the setting off, walk the steps and mark this done") is the
   right model: give every section an explicit way to be finished when the account will not
   cooperate, because nobody is there to ask.

## 7. Where I think the strategy is wrong for this session

1. **"s1 to s6: reorder, question first" is not enough on its own.** Moving the lede fixes
   F03's mechanism, but four of the six questions have distractors nobody believes
   (t-skills: "A link to a web page", "A PDF"; t-newchat: "Only your last message"), and
   after s1 teaches scope, t-project and t-instructions ask a question the learner has just
   been told. Reordered, they would still be recognition. Evidence: the option text at page
   lines 1483 to 1485, 1516 to 1518, 1555 to 1557, 1660 to 1662. Hence REPLACE, not REPAIR,
   for five of the six.
2. **The widget run is s1 to s8, not s1 to s6.** The strategy varies the widget in s1 to s6
   and marks s8 "correct". That would leave s7 and s8 as the same widget in consecutive
   sections (P1 inventory: "the same type runs in eight consecutive sections, s1 to s8"),
   still against PEDAGOGY section 4. Hence the s8 grid.
3. **"Scope the card to this page's twelve" and "add the effort menu as a named control"
   collide.** The page's twelve (P1 F13) plus effort is thirteen. Something leaves; I have
   chosen MCP, because it is a name for plumbing the learner never touches on this page and
   Session 5 owns it. If the instructor would sooner keep MCP, the candidate to drop is
   token, which Session 1 defines again on its own card.
4. **A four-item close does not fit in 2 minutes.** The strategy gives s11 a
   commit-then-reveal check and leaves it at 2 minutes. Four typed lines need about 150
   seconds before marking. I have taken 1 minute from s10 (5 to 4; twelve menu picks at
   about 14 seconds each is 170 seconds, so 4 holds). Total stays 57: 5 + 5 + 5 + 6 + 5 + 4
   + 6 + 4 + 4 + 6 + 4 + 3.
5. **The click-path correction cannot be a clean swap.** "Customize became Plugins" is true
   for personal plans since 20 November, started on Team on 30 November and has not reached
   Enterprise (P2-practice-shifts F28). The page serves learners on all of them (the s0 menu
   lists Team and Enterprise), so both labels have to be on the page until the rollout ends.
   The same holds for the memory path ("Settings, then Memory" on the page; "Settings > Your
   Claude" in the July changelog; `src-memory`'s own note says "Memory from chats under
   Settings, Your Claude") and for the web-search switch, which the page already handles
   well in s4 step 1. All three need the instructor's live check, not only s5 and s6.
6. **s0 is asked to do more in the same 5 minutes.** It holds the page's introduction, a
   six-row plan table and three tasks; the strategy adds a plan comparison and a definition.
   My repairs add about 40 seconds. I have left it at 5 because I have no timing evidence
   either way, but it is the section most likely to be 7 in practice, and it is the first
   one a learner meets.
7. **The compliance frame is missing from the strategy row for this page.** PEDAGOGY 1.13
   requires "firm policy governs before vendor terms" wherever client information is
   touched; P1 V21 notes the page states neither that nor Reg S-P. The page touches it in
   s0, s3, s5, s7 and s8. I have written the firm-policy sentence into the s0, s3, s5 and s7
   reveals. I have not written a Reg S-P sentence: that is a regulatory characterization and
   PEDAGOGY 1.3 reserves it for the instructor.

## 8. Maintainer notes for the build

- **Outline map** (`docs/design/meridian/outline-commits.json`, then regenerate): t-plan
  `#planSel`; t-picker `#pickLock`; t-privacy `#privLock`; t-newchat `#ncCheck`; t-project
  `.vopt`; t-instructions `#ciCheck`; t-search `#srLock` needs `input`; t-connectors
  `#cnLock`; t-skills `#skCheck`; t-incognito `.vopt`; t-memory `#mmCheck`; t-baseline
  `#blLock` needs `textarea,input[type=text]`; t-vocab `#vocabGo` needs `select`; t-ready
  `#rdShow` needs `textarea`. Fourteen entries for fourteen tasks.
- **`data-commit-needs` must mean all matched fields inside the task root**, not any one
  (P1 F10). Four specs above depend on it. That is an `outline.js` change and a version bump
  on the markers, for all six lessons at once.
- **Key guard:** add `SELECT` at line 2002 (F19). With twelve menus in s10 it is no longer
  cosmetic.
- **Shift+U:** each new component needs an `onRevealAll` function that draws its key with no
  learner answer (the grid shows the key column only; the time axes show the answer marks
  only; the sorters place every card correctly). P1 F22 found the current override leaves
  `#pickRead` empty; the same care is needed nine more times.
- **Derived thresholds (PEDAGOGY section 8):** the answer keys in s1, s3, s5, s6, s8, s10
  and s11 are properties of specific sentences in `SOURCES.md` and FACTS. `src-memory`,
  `src-directory`, `src-effort`, `src-claude-research` and `src-claude-projects` are all due
  a re-read before the term; re-derive the keys after each.
- **Records that must exist or change before the corresponding text ships:** FACTS
  `claude-plans` (what a usage credit is; whether Team Standard and Enterprise have a model
  list); `src-effort` (`used_for.session-0.1`); a new record for the Plugins changelog entry
  or a re-read of `src-directory`; a new record for the vendor safety article behind the s5
  reason sentence; `src-memory` scope and `figures.session-0.1` (Ultra, the organization
  date, project memory alongside account memory, the settings path); `src-claude-research`
  scope (connectors used without approval, skipped on mobile); a record for the projects
  beta notice. Where a record is missing the spec either prints `[UNVERIFIED: needs source]`
  or leaves the sentence out; none is filled from memory.
- **390 px:** the s8 grid is 3 columns by 5 rows and the s5 table 3 by 7; both need the
  `dt tight` treatment the plan table uses. The two axes are SVG and must not repeat the
  case-map fault (P1 F23): minimum rendered text 12 px, with horizontal scroll under 600 px
  if the ten stops do not fit.
- **Not checked.** I did not open the page in a browser, time any section, or read any
  vendor page; every product fact above is quoted from FACTS, SOURCES or the two P2 files.
  The other lessons' components were read from their markup, not exercised.
