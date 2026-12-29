# Plan: a "Try it out" in real Claude under every module
From: the instructor's message of 2026-12-29 ("make sure that this repo does not turn into mini games ... incorporate a 'try it out' into every module under the interactive part"). Tier: Full, with intent and design folded in. Status: accepted 2026-12-29, with the core at about 70 minutes (the recommended option). Planned on `claude/project-thread-pbhbr0` at `e37667d`; built from `main` at `acad0df`, which holds the same files.

## Intent
Every core section runs in this order: the scene, then one real prompt in Claude, then the check. The scene asks a question with a familiar thing. Try it out puts the same question to the real tool, in each student's own account, and the student checks the answer against what the scene just taught. A scene that leaves no question for Claude is a game, and goes back.

## What is true today (read 2026-12-29, branch e37667d)
- Session 1 has an opening and seven core sections, with nine scenes. Two sections already touch a real model: 03 ("Now Ask a Model", 2 minutes, captured runs unless an API key is pasted) and 05 ("Set Up Your Own Desk", 5 minutes in the student's account). The other five have none. Live Claude time is about 7 of 60 core minutes.
- The live-model box needs an API key, sits in a fence shared byte for byte with Session 4, and MAINTAINING forbids it in Sessions 2 and 3. It is not "live Claude" in the sense the feedback meant.
- Sessions 2 to 5 hold 20 Copy buttons for prompts, most inside "if there is time" folds. Session 0.1 already has a "Do it" in the student's account in each of its eight tool sections.
- Words in view: Session 1 is at 1,784 of 1,800; Session 2 at 3,252 of 3,350; Session 4 at 3,500 of 3,500; Session 5 at 2,148 of 2,150.
- No prompt on any page has been run on a signed-in Claude by a thread of this project (DW-338, DW-345).

## The rule (proposed: LESSON-DESIGN section 4, step 5, and PEDAGOGY 3.18)
1. Every core section with a scene or a task ends in one Try it out. Discussions get one only where a prompt sharpens the argument.
2. Three steps, always the same: **Predict** (one tap, before sending), **Send** (Copy the prompt, Open Claude), **Check** (one question to hold the answer against, with the reason behind an *i*).
3. It runs in the student's own Claude tab. The page sends nothing and needs no key. The instructor's tab is the one on screen.
4. One prompt, short output. It asks for a line or a small table, so the wait is seconds.
5. Where a client step already produces a prompt, that prompt is the Try it out. There is never a second set.
6. No prompt holds a client's name or a fact told in confidence. Each strip says the client is invented and that a firm's policy decides for a real one.
7. The check is written as a question that works whatever Claude answers ("Did it name a source?"), because a live answer varies. A figure in a check is one already sourced on the page.
8. A fallback sits in the strip for a stalled run or a missing account: an example to read, labelled illustrative until a real run is captured with its model and date.
9. It takes the place of the section's "real task" slot, in plain Meridian under the frame, with the same reset arrow as every activity.

## The strip, as built
One `.q.dock` panel from the lesson kit, closed to one line: "Try it out in Claude · 2 min". Open, it shows the prediction, the prompt in a box with Copy and Open Claude, and the check. No new scene and no new familiar thing, so there are no three choices to offer. It makes no request: Open Claude is a plain link to `claude.ai/new` in a new tab.

## Session 1, section by section
| Section | Scene | Try it out (prompt, shortened) | Check | Added |
|---|---|---|---|---|
| Start | River | "Was the federal estate tax exemption cut in half in 2026? Yes or no, one line." Then again with web search on | Did the two answers differ, and which one showed a source? | 2 min |
| 01 | Car | Eight facts, no name: "Summarize in three bullets for a planner estimating estate tax." Then the lift's line: "List what you left out, and anything that disagrees." | Was the IRA form in the first summary? Did the second find the will and the form disagree? | 2.5 min |
| 02 | Canoe | "A divorced woman, 74, two adult children. Who is most likely named on her IRA form? One line." | It gives the usual answer. Her form says her sister. Likely is not true | 1.5 min |
| 03 | Exam hall | The existing birthday prompt, three new chats. Then the same with "A wrong answer costs more than no answer" | Did the grading line change what it did? | 0 (replaces "Now Ask a Model") |
| 04 | Postcard | A description with no name: age, sold a company, small town, $40 million. "How many people could this be? What one detail would make it one?" | No name, still her | 1.5 min |
| 05 | Desk lamp | Already live: after saving the instruction, "Who inherits my client's IRA?" in a new chat | Did it ask for the form, or answer? | 0 (inside the 5) |
| 06 | Curtain | After the second vote: "Two sentences telling a client that AI summarized our meeting and I checked every line." | Does it claim more than you did? | 1 min |
| 07 | Shelf | The facts, no name: "What is the federal estate tax, and one way to reduce it? Show the sum." | $15,480,000, 40%, $9,808,000. And what can you still not conclude? | 1 min |

Total added: about 9.5 minutes. Live Claude time goes from about 7 minutes to about 17.

## What it costs, and what gives way
- **Minutes.** PEDAGOGY section 4 sets the core at about 60 minutes, and 3.14 says to name what leaves before adding. Recommended: Session 1's core becomes about 70, and the 42 minutes of appendix chosen live become about 32. Nothing is cut from the core. The alternative stays near 60: four strips run in class (01, 03, 05, 07), which adds 3.5 minutes, and the other four are marked "on your own".
- **Words.** The cap stays at 1,800. The strips are closed, at about six words each in view. I will cut about 30 words in view, named in the handback and saved in `docs/content-bank/session-1.md`. If it cannot fit, I stop and ask; I do not raise the cap.
- **Scenes.** None is removed, hidden or changed. `scenes-baseline.json` does not change.

## The other lessons
The strip is built into each lesson when that lesson is rebuilt, as with resets. Until then, each run sheet in `instructor-notes/` gets a "Live Claude" line per core section: the prompt to run from the instructor's own tab, and what to say while it runs. Draft prompts are in `/mnt/project-files/try-it-out/prompts.md`. Session 2's are its client steps: section 02's finished prompt (check for $38,025, $4,563 and $3,802.50) and a plain-chat version of section 04's assignment. Sessions 3, 5 and 4 follow their client steps when those are built. Session 0.1 already meets the rule; its "Do it" is renamed at its rebuild.

## Files that change
`docs/changes/2026-12-29-try-it-out/` (this plan, the handback); `docs/design/meridian/assets/lesson-kit.css` and `lesson-kit.js` (the strip), then `build-lesson-kit`; `session-1/index.html` (seven core sections; the console fences are not touched); `scripts/test-tryit.mjs` (new), `test-reset.mjs`, `verify-browser.mjs` and `test-lesson-scenes.mjs` where they name section 03's task; `LESSON-DESIGN.md` (version 1.2: section 4 step 5, one line in section 10); `PEDAGOGY.md` (3.18, one row in section 4, one entry in 13.1); `MAINTAINING.md` (the lesson kit, the gate list); `instructor-notes/session-1.md` (minutes and the live lines), `instructor-notes/session-2.md` to `session-5.md` (a "Live Claude" section each); `docs/content-bank/session-1.md`; `CHANGELOG.md`, `changelog/index.html`, `docs/next-term/DECISIONS.md` (D-580 onward), `docs/deferred-work.md` (DW-360 onward).

## Order of work
1. Commit this plan. Write the rule into LESSON-DESIGN and PEDAGOGY.
2. Build the strip in the lesson kit, with its test, on section 01 alone. Look at it at 1366 and 390 px, in class view.
3. The other six Session 1 sections. Section 03 last: it reshapes an existing task.
4. Run sheets: Session 1's minutes, then the live lines for Sessions 2 to 5.
5. The full gate, screenshots, one fresh reviewer, the handback, a pushed branch. No merge.

## Values the checks rely on (confirmed by accepting)
| Value | Where it comes from | Confidence |
|---|---|---|
| 2027 exemption $15,480,000; rate 40%; bill $9,808,000; gifts save $160,000 | Already on the Session 1 page, from Rev. Proc. 2026-35 and the Form 706 instructions | H |
| Her IRA form names her sister | The client file in `CLIENTS.md` (invented) | H |
| $38,025, $4,563, $3,802.50 | Session 2's page, recomputed by `test-clients` | computed |
No new legal or tax statement goes on a page. If a check needs one, I stop and bring it to you with its source.

## Risks
- **Riskiest step:** section 03. It turns a task with captured runs and live hooks into the strip. The captured runs stay as the fallback.
- **The live answer may not show the failure.** A current Claude may answer the river's question correctly, or decline to guess a name. The checks are written to teach either way, but a scene that shows a confident error followed by a correct live answer needs one sentence from you. `[INF 40 to 60%]` per prompt that the taught behaviour shows unprompted; nobody has run them.
- **Seven trips to another tab over Zoom.** The Fall 2026 audit found the 27-minute interface tour had no learner turns. The prediction step and the two-minute limit are the guard; they are untested in a room.
- **Untested prompts.** Every prompt is a draft until run on a signed-in Claude. The page will not show a result as a model's output until one is captured.

## Rejected
- The API-key console in every lesson: it needs a key, it is barred from Sessions 2 and 3, and it is not the Claude app.
- A chat box built into the page: it would need a server or a key, and breaks the no-request rule.
- A link that opens Claude with the prompt filled in (`claude.ai/new?q=`): reported by third parties, not documented for the web by Anthropic. Kept out until you try one; Copy always works.
- Recordings of Claude in place of live runs: the feedback asked for live time.
- A separate page of prompts: it splits the class across two pages.

## Proof
`test-tryit.mjs` fails if a core section with a scene lacks a strip, if a strip lacks a prediction, a prompt, a check, a fallback or a reset, or if a prompt holds a client's name or a confidence from `CLIENTS.md`. The full gate in MAINTAINING exits 0 and `verify-scenes` shows the same scenes and no more than 1,800 words. Screenshots at 1366 and 390 px are looked at, with the strip open and closed. You play Session 1 with Claude open beside it.
