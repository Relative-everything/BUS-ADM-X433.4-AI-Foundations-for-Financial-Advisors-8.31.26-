# Plan: every Session 1 activity shows right, wrong and why

From: the instructor's message of 28 December 2026. Tier: Lite (it adds to activities that exist; no new scene). Status: accepted 28 December 2026, "Accept, with amber".

## What you get

- **The answer itself carries the verdict.** A wrong answer gets a red border and a ✗. A right one gets a green border and a ✓. The signs mean nobody has to tell red from green.
- **A small *i* sits on each verdict.** Click it and the reason opens right there, in one or two sentences. Click away, press Escape or click it again and it closes. Right answers have one too.
- **Less text on the page.** Reasons that print under a question today move behind the *i*.
- **Amber for "works, with a catch".** Some choices are not wrong. A deadline saved in a project works, but only inside that project. Red would teach something false.
- **A verdict comes only once the learner commits:** the scene's own finish (morning arrives, the hatch shuts, the model answers) or the Lock button. Until then nothing gives the answer away. Moving something clears the marks, so the learner can try again.

## 1. The nine scenes

| Scene | Marked today? | After |
|---|---|---|
| River | Says "all 100 are wrong" | The leading answer turns red at that moment, and green once the IRS page moves the river |
| Hotel | Names one mistake at most, as text | All four belongings marked at morning, with a reason for each place (section 3) |
| Car | No, until the guess is locked further down | After the hatch has shut on three boxes, open it: each loaded box is marked |
| Canoe | No | After the sixth fork, the name you steered to is marked. The rest of the sentence is not, because her file does not settle it |
| Postcard | Small words after the lock; reasons in a long list below | Each line gets a border and an *i* at the lock |
| Desk lamp | A line of text | The model's answer is marked. The line stays as a hint: "Which one is it missing?" |
| Shelf | "Not that one" | The wrong object gets a red border and an *i* saying what it stood for. Matched objects get a green one |
| Exam hall | It has a goal, not an answer | Unchanged. The title already says when the goal is met |
| Curtain | It asks for an opinion | Unchanged. There is no right answer to mark |

## 2. The questions

| Where | What gets marked |
|---|---|
| Core: four setup questions, the tax bill, likely or true, the birthday prompt | Each pick or guess, and the right one |
| Core: set up your own desk | Green if it matches the suggestion, amber if it differs. Red only for putting client details in an instruction |
| Appendix A1 to A10 | Every pick, sort, guess and flag |
| Guesses on a slider | Green inside the range the page already calls close, red outside it. The line showing the distance stays |
| Core: tell the client?, the closing answer | Unchanged: one is a vote, the other the learner marks |

Worked sums, comparison tables, charts and source notes stay on the page. Only the reasons move. With "Show the key without answering", the right answers appear in green and nothing is marked wrong.

## 3. The hotel's answers, for you to check

These are my wording and my calls. Everything else reuses keys and reasons already on the page.

| | Custom instructions | Memory | A project | Nowhere | Left in this chat |
|---|---|---|---|---|---|
| **Your style** | Right | Catch: may bring it up, or may not | Catch: works in that project only | Wrong | Wrong |
| **One job's rules** | Wrong: every chat gets them | Wrong: can turn up on another job | Right | Wrong | Wrong |
| **A deadline** | Catch: stays after the date passes | Right | Catch: only that project knows it | Wrong | Wrong |
| **A client's name** | Wrong | Wrong | Wrong | Right | Wrong: it was still typed into a tool |

The title still counts only the best place for each, as now. If all four stay on the bed, nothing is marked: that is the opening surprise, not an answer.

## 4. Two rules this touches

- **LESSON-DESIGN.md section 5** says never to use an info icon. It is written about the long explanation under a scene, so that nobody hides teaching behind a small button. You are now asking for an *i*. I recommend keeping the ban for explanations and allowing the *i* for one thing only: why this answer is right or wrong, in 40 words at most.
- **The desk setup** says "a different choice is not marked wrong". Amber keeps that promise.

I would also add the new standard to LESSON-DESIGN.md: "If an answer can be wrong, the answer says so, and says why behind an *i*." Sessions 0.1 and 2 to 5 then get it when each is rebuilt, not now.

## 5. Files

- `session-1/index.html`: the marks and the reasons.
- `docs/design/meridian/assets/lesson-kit.css` and `lesson-kit.js`: the shared mark, so later lessons use the same one.
- `scripts/test-marks.mjs` (new), `scripts/test-lesson-scenes.mjs`, `scripts/test-reset.mjs`; also `scripts/test-scene.mjs`, `scripts/verify-browser.mjs`, `scripts/test-play.mjs` and `scripts/test-clients.mjs`, only where they look for a reason in its old place. No expected answer or figure changes.
- `LESSON-DESIGN.md` and `MAINTAINING.md`: the rule and how to use the mark.
- `docs/content-bank/session-1.md`: any wording cut.
- `CHANGELOG.md`, `changelog/index.html`, `docs/next-term/DECISIONS.md`, `docs/deferred-work.md`, and the change folder `docs/changes/2026-12-28-right-wrong-and-why/`.

## 6. Order

1. The other editing thread finishes the lesson it is on and pauses.
2. Start from the latest `main`. The shared mark, then the hotel, then the other scenes.
3. The core questions, then the appendix.
4. The new test, the full gate, and screenshots at desktop and phone width, in normal and class view.
5. One fresh reviewer that did not build it.
6. Push the branch with a handback. The other thread takes it in and carries on. Nothing goes live until you ask.

## 7. Proof

The new test gives every activity a right and a wrong answer, and checks the border, the sign, the reason, the keyboard, the reset, and that nothing shows before the learner commits. The word limit stays at 1,800; the page has 1,794 in view now, and the marks add none on arrival.

## 8. Risks and what I rejected

- **What could break:** the resets, because each must also clear its marks. The reset test covers every one.
- **Riskiest step:** the canoe and river, where the answers are painted, not buttons. The mark has to follow the water.
- **Crowding on a phone:** marks can cover labels when several things share a small room. I will check the crowded cases by eye.
- **Rejected:** marking while the learner is still choosing (they would hunt for green without thinking), hover-only notes (they fail on a phone and over Zoom), and a score.

## Departures from plan

- Amber is also used in the tier question, for a tier that works and costs more than the task needs (D-514).
- The words "Leave out:" stand beside a green tick where the right move is to leave something out (D-516). They appear only after the lock.
- A postcard line turned over after the lock is marked again, not cleared (D-515).
- No existing test needed a change.
