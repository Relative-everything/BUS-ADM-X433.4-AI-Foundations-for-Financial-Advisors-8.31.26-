# Plan: make Session 1 the model for every other lesson

From: the instructor's messages of 28 December 2026. Tier: Full, with intent and design folded in here so there is one thing to accept. Status: accepted 2026-12-28 (draft 4, as presented).

## What you get

- **A professional, uniform look for all text outside the scenes,** in the Learning app style you chose. The scenes keep their own colors and styles inside their frames.
- **A class view for teaching live.** One button in the top bar switches the page to larger type, large answer tiles and fewer words, the parts of Studio you liked.
- **Frances Doyle in place of the Coles,** throughout Session 1: ten bullets, one question, a $40 million estate.
- **No locked scenes, and a reset on everything:** every activity and all nine scenes, with the circular arrow.
- **Labels you can read on a Zoom share,** and none overlapping on a phone.
- **A written standard** taken from the finished page, so the other lessons can be rebuilt to match.

Sessions 0.1 and 2 to 5 get no resets and no restyling now. They get both in the big update. The other thread swaps their clients after this work is pushed.

Your detailed Session 1 notes can arrive at any point. I will add them as a further round, not wait for them.

## 1. The look

What makes the page look old today: the text column is narrower than the scenes, three typefaces compete, hints look like typewriter output, every item sits in its own thin gray box, a yellow "Work along" box repeats in every section, and some links are plain browser blue.

- One width for scenes, headings and questions.
- One typeface for reading and buttons. Typewriter type only for real prompts and model output.
- One question panel, used by every activity: steps, question, answers, buttons, reset, always in the same places.
- One style each for a key point, a rule, a source note and a fold-out. The yellow boxes go; their instruction moves into the question panel.
- Applied to the core and the ten appendix sections, so the page has no old corner.

**Class view** is the same page, not a second one. Your place, answers and resets carry over when you switch. It hides small notes, sources and side text, and never a scene or a question. The page opens in the normal view, and students can use the button too.

The new style goes on Session 1 alone, in its own file. The other lessons take the same file when they are rebuilt.

## 2. The new client

| Part | Becomes |
|---|---|
| River | "Was the estate tax exemption cut in half in 2026?" All 100 agree on yes, and all are wrong. The 2027 IRS page moves the river |
| Car | Eight facts about Frances; three fit |
| Two risk-score markers | One marker: guess the tax bill, from $0 to $16 million |
| Canoe | "Frances's IRA form names her children." The form says her sister Joan |
| Postcard | Four public tax figures and four private lines |
| Desk lamp | The will alone says Nora and Paul; add the 2008 form and the answer is Joan. The stage that needed a second paper goes unless the build finds a natural one |
| Curtain | The same question, asked for Frances |
| Finished summary and letter | New ones, run on a current model and labeled with its name and date. The model tool is not signed in here; if that stays so, the old pair comes off and the new one follows, never written by hand |
| Appendix, run sheet and polls | New examples and keys for Frances |

The ten bullets sit inside the lesson, after the main scene. The side panel keeps Terms and Sources; its family facts and map go. `cases/case-1.html` and links to it are removed from the current site; the history keeps them.

**Accepting this plan approves these invented private lines for the postcard:** her children do not know the IRA names Joan; her son Paul quietly borrowed money from her; she has a new diagnosis she has not shared. The fourth is a set of details that would identify her: 74, sold the family company, her town, $40 million.

**It also confirms these figures:**

| Figure | Value | Source |
|---|---|---|
| Exemption for a death in 2027 | $15,480,000 | Rev. Proc. 2026-35, section 3.44 (H) |
| Rate above it | 40% | Form 706 instructions, July 2026 (H) |
| Tax on $40,000,000 | $9,808,000 | $24,520,000 x 40%, by hand |
| Tax if the old law had returned | About $13.2 million | Exemption rounded to $7 million; our stand-in, not an IRS figure (INF 85-95%) |
| Yearly gift exclusion, 2027 | $20,000 | Rev. Proc. 2026-35, section 3.46 (H) |

**Still missing:** a primary source that an IRA form overrides a will. I will look for one and bring it to you. The canoe and desk lamp do not state it as law until you confirm it.

## 3. Unlock and reset

- **Canoe:** paddle at once. The two guesses sit beside it.
- **Postcard:** its lines stay live after you answer.
- **Reset:** puts the activity back to its starting state, before or after an answer or the key, and clears its check in the outline. "Undo" shows for 8 seconds where typed work could be lost.
- Quiz-style activities keep their "Lock my answer" button. Reset reopens them.

A first trial on a throwaway copy returned 8 of 10 activities exactly to fresh. The postcard card and the account setup share parts with other scripts and need their own handling.

## 4. Rules to settle

| Conflict | Rule that wins |
|---|---|
| When a scene opens | Live on arrival, never behind a lock |
| What is on screen first | The main scene; the client comes later |
| One view for everyone, no presenter mode (`DESIGN.md`) | One page with an optional class view |
| Reserve time | 20 minutes. Session 1's run sheet and page change now, the others with their rebuilds |
| Review questions and discussion | About 4 minutes, and 15 to 20 |
| Which lesson to copy | Session 1, once you sign it off |
| One family for the whole course | One client and one question per session. A large estate is fine when the question is one short calculation |
| Class transcripts, chat and polls | Never in this public repository |

The projector check becomes a Zoom share check, and two stale notes are corrected.

## Files that change

- **Pages:** `session-1/index.html`; `cases/case-1.html` removed; links to it in `index.html`, `session-0.1/index.html`, `session-2/index.html` and `README.md`.
- **New:** `CLIENTS.md` with Frances only; `scripts/test-clients.mjs`; `scripts/test-reset.mjs`; `scripts/build-lesson-kit.mjs`; `lesson-kit.css` and `lesson-kit.js` in `docs/design/meridian/assets/`, which hold the new look and the reset; `docs/changes/2026-12-28-session-1-exemplar/`.
- **Shared code:** `outline.js` and its copy on each lesson, so a check can clear; `scripts/build-outline.mjs`, `scripts/build-appendix.mjs` and `scripts/test-lesson-scenes.mjs`. The scripts that tie Session 1 to the Coles stop reading Session 1 and Case 1, and keep working for the other lessons: `inject-case`, `inject-deliverable`, `verify-case`, `test-case-viewer`, `case-inventory`, `build-cardsort`, `verify-migration`, `verify-browser`, and `docs/next-term/checks.mjs`.
- **Rules:** `CLAUDE.md`, `PEDAGOGY.md`, `LESSON-DESIGN.md`, `ANALOGIES.md`, `MAINTAINING.md`, `EDITORIAL.md`, `docs/design/meridian/DESIGN.md`, `audit/README.md`.
- **Notes and records:** `instructor-notes/session-1.md`, `session-1-polls.md` and `term-start-checklist.md`; `SOURCES.md`, `facts/FACTS.json`; `docs/content-bank/session-1.md`; `CHANGELOG.md` and its page; `DECISIONS.md`; `docs/deferred-work.md`.
- **Not touched:** `CASE.md`, Cases 2 to 5, and the lesson content of Sessions 0.1 and 2 to 5. The word limit stays at 1,800 and all nine scenes stay.

## Order of work

1. Commit this plan and run the full gate for a starting record.
2. Rules. One commit.
3. The look. Push, so you can open it.
4. The new client. Push.
5. Unlock the two scenes, then the resets. `test-reset.mjs` is written first and must fail on the old page.
6. Scene labels to at least 16 px on the desktop in seven scenes, and the phone overlaps.
7. Full gate, screenshots at desktop and phone width, then one fresh reviewer who did not build it.
8. Handback on the pushed branch `claude/project-thread-b2k8jf`. No pull request and no merge until you ask.

## Risks

- **Riskiest step: the client swap.** About 140 lines of the page name the Coles or use their figures. A new check fails the page if any remain.
- **If Session 1 goes live first,** it shows Frances while Sessions 2 to 5 still show the Coles. I suggest holding the merge until the other thread has swapped them.
- **Class view doubles the looks to check.** Every activity is tested and screenshotted in both.
- **Two looks on the site** until the big update: Session 1 new, the rest old. That is the cost of settling the model first.
- **Undoing it:** each step is its own commit and can be reverted alone.

## Rejected options

- **Studio style for everyone:** the dark panels compete with the scenes when students work alone.
- **Restyle every lesson now:** five of the six are about to be rebuilt.
- **Resets before the client swap:** several would be built twice.
- **Colors and type only, same layout:** the narrow column and stacked boxes are most of what looks like plain text.

## Proof

- `test-reset.mjs` passes on every Session 1 activity and all nine scenes, at 1366 px and 390 px.
- `test-clients.mjs` recomputes the figures above and finds no Cole name on Session 1.
- `verify-scenes.mjs` passes with all nine scenes and the 1,800-word limit unchanged.
- No text under 16 px in any scene at 1366 px.
- The full gate in `MAINTAINING.md` passes; the handback carries its summary lines.

I cannot check a real phone, a live Zoom share or a class.
