# Spec

Status: accepted 2026-12-25. Decisions marked (you) come from the interview on 2026-12-25.

## 1. The analogy contract
Every core section names all six before anything is drawn.

| Part | Question it answers | River example |
|---|---|---|
| Familiar thing | What does a financial professional already understand without being told? | A river finds the easiest way down |
| AI idea | What one thing is being taught? | Temperature spreads or narrows a model's word choices |
| Mapping | Which part stands for which? At most four pairs, labelled on the scene | Width is probability; heat is temperature; a mouth is an answer |
| Steer | What does the learner move, and what changes as they move it? | Heat the land and the river splits |
| Breaks at | Where does the comparison stop being true? Shown to the learner | A river cannot be rerouted by one page of text; a model can |
| Real work | What does it change on Monday? | Consistent wording is not evidence |

**Two tests.** Steering: if the learner cannot change the outcome as they go, or a number says it just as well, cut the scene. Name-back: after the scene closes, the learner can say the AI idea using the familiar thing.

**Basis.** Gray and Holyoak (2021), *Mind, Brain, and Education* 15(3): start from a source the learner knows well, make the shared structure explicit, point out where it fails. Glynn's Teaching-With-Analogies steps include mapping and "indicate where the analogy breaks down". Alfieri, Nokes-Malach and Schunn (2013), 57 experiments: comparing cases beats other instruction, and stating the principle after the comparison beats stating it before. All three were read as abstracts and summaries, so they carry M until read in full, which is the first build step. No study was found on analogies for adults learning AI: that gap is stated in the document.

## 2. The section pattern
1. **Scene first.** Framed, in its own world: its own colors, setting and material. The mapping is labelled on the object, not in a legend.
2. **Finding.** One sentence after the learner acts.
3. **Lift.** The words live inside something in the scene that physically opens: lift the ground, pull the drawer. The scene stays live above them. The words are worth finding: short, with a chart or a surprise, and the "breaks at" line. The opener asks a question; it never says "learn more". (you)
4. **Work it.** Where a section has a real task, it follows, in plain Meridian.

Outside the frame, everything stays Meridian: outline, type, buttons, chips, titles. The frame is the only place a scene may use its own palette, a dark ground, shadow and 3D light. (you)

Live, the instructor runs the scene with the lift closed, then opens it when the room should read. A self-paced learner meets the same page. One view, no presenter mode.

## 3. Words
Words in view, folds closed, fall 50 to 60%: Session 1 from 3,592 to about 1,450 to 1,800. Meaning is kept: useful explanation moves into the lift. Repeats and page instructions move to `docs/content-bank/session-1.md`, sorted by section, for the content deep dive. Nothing is deleted without a copy there. (you)

## 4. Session 1, scene by scene
Titles stay literal (PEDAGOGY 3.8). Answer keys, sources and section minutes stay as they are.

| Section | Familiar thing | AI idea | What the learner steers | Breaks at |
|---|---|---|---|---|
| Opening, then 02 Candidate rankings | **A river** choosing its way down | Next-word probability and temperature | Heat; then add a source page | A river has one bed; a model re-scores after every word |
| Setup questions (bridge) | **A hotel stay**: room, guest profile, house, concierge's notebook | New chat, custom instructions, project, memory | Carry four belongings to where they will still be tomorrow | A concierge forgets by accident; memory has an off switch |
| 01 Case: intake summary | **Packing one car** for a move | A summary is a choice about what to leave behind | Load three facts; the plan tilts as each goes in or stays on the curb | A mover knows what was left; a summary does not say |
| 03 Same question three times | **An exam hall** of 100 students | Guessing pays when silence scores zero | The penalty for a wrong answer; hands go up or down as it moves | Students know when they are guessing |
| 04 What never enters a tool | **A postcard** instead of a sealed letter | Anything typed is readable by a third party | Black out lines, then turn the card over to see what the carrier learns | A vendor contract can add an envelope; firm policy decides |
| 05 Your own account | **A new assistant's desk** under a lamp (3D) | Context: the model works from what is in front of it | Move papers, instructions and a skill into the light; the draft changes | A real assistant would ask for the missing page |
| 06 Disclosure discussion | **A line of helpers**, calculator to ghostwriter | Where using a tool becomes something a client should know | Drag the line where telling the client begins, before and after the debate | A person can be asked what they did |
| 07 Close | **The objects from today**, back on one shelf | Fluent is not the same as true | Match each object to its idea, then to where it breaks | This is the check itself |

The temperature lift keeps today's sourced point: current Claude models return an error when a request sets it, so it is a concept here and effort is the control learners hold.

Session 1's appendix keeps its content and moves under the new shell. It gets no new scenes in this change.

## 5. Protection
`scripts/verify-scenes.mjs` reads a small committed baseline per page and fails when a scene is removed, a scene is hidden with no visible opener, words in view rise above the cap, a core section has no scene, or a scene lacks any of the six contract parts. Folding a scene behind a visible opener is allowed. (you) Only the instructor approves a baseline change. It covers Session 1 now; other pages join as they are rebuilt.

## 6. Flagged concerns
| # | Conflict | Severity | Recommendation |
|---|---|---|---|
| F1 | You chose the big scene first. PEDAGOGY 3.12, 9.1 and 9.6 say the case opener comes at minute zero | Important | The opening scene asks a Cole question, so the case is on screen at minute zero. Amend all three to say so |
| F2 | PEDAGOGY 7 says "no framework, no build step". You approved a 3D engine | Important | Allow three.js, pinned and written into the page by a script, only in lessons with a true 3D scene. The page still opens offline (1.8 holds). Cost: about 570 KB per lesson, 148 KB compressed. GitHub Pages allows 1 GB per site and 100 GB a month; the repo is 73 MB, so hosting is not the limit |
| F3 | DESIGN.md bans dark grounds, shadows and unrationed color | Important | Keep the ban on the page. Exempt the inside of a scene frame |
| F4 | Session 1 already has a 3D word landscape and two picture sections from today's merge. Their tests expect them | Important | The landscape moves into the river's lift and stays reachable. The exam hall and postcard replace the dial and the blackout page and keep their keys. `test-play.mjs` and `test-scene.mjs` change for those three only |
| F5 | "Commit before the answer shows" could hide pictures again | Important | The picture is always visible. Only the outcome waits for the learner's move |
| F6 | An analogy can teach something false | Important | The "breaks at" line is required, visible to learners, and checked by the script. You review the eight above |
| F7 | Non-negotiables change only on your instruction | None | No line of PEDAGOGY 1 changes |
