# Plan: put the five short clients into every lesson

From: your messages and card answers of 28 December 2026. Tier: Full, with intent and design folded in here so there is one thing to accept. Status: accepted by the user 28 December 2026 (draft 2, with sources and the client material added on 28 December). It replaces the first version, which changed each client only when its lesson was rebuilt.

## What you get

- **One client and one question per lesson, in about ten bullets,** inside the lesson after its opening. The five case pages go.
- **No Cole material left on the live site.** The repository history keeps everything.
- **No mixed old and new.** I recommend going live only once all five lessons have switched. That is your call.

## What this does to Sessions 2 to 5 before the big update

They get the new client's words, figures, questions and answer keys inside the activities they have today. They look and work the same as now: no new scenes, no resets and no restyling, because the big update brings those. Some wording will be redone then. The clients, documents, answer keys and AI examples carry over.

## Order of work

| Step | Work | Who edits |
|---|---|---|
| 1. Write (drafted) | Full client material for Sessions 2 to 5: Dana's documents and meeting, Luis's file, the emails and answer keys. In the project files, for you to read | Nobody touches the repository |
| 2. Session 1 | Frances goes in with the new look and resets | The thread "Make Session 1 the model lesson", under its own plan |
| 3. Sessions 2, 3, 4, 5, then 0.1 | One commit each: new client in, its case page and links out | This thread, starting from the finished Session 1 branch |
| 4. Clear out | The Cole file, its scripts and the last mentions go, and a check proves none remain | This thread |

Step 1 is drafted in `client-material/index.html`. Accepting this plan covers that material and steps 3 and 4.

## What changes in each lesson

| Lesson | Client | Changes | Stays |
|---|---|---|---|
| Session 2 | Anita Rao, tax | The Roth email and its log, the memo interview, the prompt example, the seven-step train's tasks | The four citation checks, and the wrong age of 73 as the planted error |
| Session 3 | Dana Ruiz, debt | All ten search documents, the meeting, the note-taker examples, every score and key | The search, date map and filter activities |
| Session 4 | Luis Ortega, business | The client file and its key, hiding who he is, the audit trail, the secret offer | The rules, both breach clocks, the policy activity, and the current discussion |
| Session 5 | Ellen and James Park, retirement | The one-page answer, the five workflow steps, the eight meeting moments | The model calendar and the measured-speed activity |
| Session 0.1 | None | Three example lines and the case links | Everything else |

## Files that change

- **New:** `CLIENTS.md` and `scripts/test-clients.mjs` if Session 1's work has not already made them; `scripts/build-clients.mjs`, which places a client's bullets and figures so none is typed by hand; `docs/changes/2026-12-28-short-client-cases/` with this plan and the handback.
- **Pages:** `session-0.1`, `session-2`, `session-3`, `session-4` and `session-5`, and the course home page `index.html`.
- **Removed:** `cases/case-1.html` to `case-5.html`, whichever Session 1's work has not already removed; `CASE.md`; `docs/case-fact-inventory.md`; and in `scripts/`: `build-case`, `inject-case`, `verify-case`, `test-case-viewer`, `case-inventory`, `inject-deliverable`, `case-facts.json`, `case-corpus.json`, `case-extract.html` and `case-flowchart.html`.
- **Checks pointed at the new clients:** `verify-migration`, `verify-browser`, `verify-facts`, `build-sources`, `build-cardsort`, `editorial-regions` and its test, `test_live_console.js`, `editorial-baseline.json` and `docs/next-term/checks.mjs`. A check is changed only where it names the Coles or a case page.
- **Rules:** `PEDAGOGY.md` sections 3.12, 4, 5, 9.0, 9.1, 13 and 15; `LESSON-DESIGN.md` section 4; `ANALOGIES.md`; `EDITORIAL.md`; `MAINTAINING.md`; `CLAUDE.md`; `README.md`.
- **Instructor notes:** run sheets and polls for Sessions 2 to 5, the Session 3 course-site posts, the teaching aids that name a case, their PDFs, and `term-start-checklist.md`.
- **Sources and records:** `SOURCES.md` and the lists built from it, `facts/FACTS.json` where a record names a case page, `CHANGELOG.md`, `changelog/index.html`, `docs/next-term/DECISIONS.md`, `docs/deferred-work.md`.
- **Not touched:** `session-1/index.html` and its notes, and `scripts/scenes-baseline.json`. Old audits and change records stay as history.

## Choices I made for you

| Choice | Planned | Why |
|---|---|---|
| The side panel | Stays, much smaller: the ten bullets, Terms and Sources | It also holds each lesson's word list and source list. Moving those onto the page would add text |
| Old case page links | They stop working | A "moved" page would be leftover Cole material. Links on your course site need removing |
| The 40,300 words on the case pages | Kept in the repository history, not copied into the content bank | That many words would bury the bank |
| AI examples | Run again on a current model with the new clients, labeled with model and date. See Risks: this step needs a signed-in machine | An example written by hand must not be shown as a tool's answer |

## Figures to confirm

Accepting the plan confirms these for the checks. Frances's figures go with Session 1's plan.

| Client | Inputs | Expected answer | Source |
|---|---|---|---|
| Anita | $30,600 pension; $16,600 deduction; 12% bracket ends at $52,025 | $38,025 of room; $4,563 tax | Rev. Proc. 2026-35 sections 3.01 and 3.15 (H) |
| Anita | The same, converting $80,000 | $13,797.50 tax | Same (H) |
| Dana | $9,000 at 26%, $5,000 at 15%, $8,000 at 7%; $1,120 a month in all | Card first: 23 months, $3,331 interest. Loan first: 24 months, $3,814 | Computed; the check recomputes it a second way |
| Luis | Three offers: $5, $6 and $9 million | No keyed answer | Invented terms |
| Ellen and James | $84,000 spending; $48,000 benefits; $900,000 saved | $36,000 a year, 4.0%; 25 years if savings only match inflation | Computed |

Three statements now have a primary source and need your yes, which accepting this plan gives: required withdrawals start at 75 for people born in 1960 or later (T.D. 10001); the household keeps the larger Social Security benefit after the first death (42 U.S.C. 402(k)(3)(A)); and a sale to a child below full value counts partly as a gift (26 U.S.C. 2512(b)). All H, read 28 December 2026.

## Risks

- **Riskiest: Session 3.** Its search depends on the exact wording of ten documents. I write and test them in step 1, before any page changes.
- **Some work is done twice.** The big update will reword parts of Sessions 2 to 5 again. The gain is that the Coles are gone even if that update slips.
- **Undoing it:** each lesson is its own commit and can be reverted alone. No branch or history is deleted.

- **AI examples cannot be run from here.** The Claude command line is not signed in on this machine. Until they are run, the page says the example is pending, as `MAINTAINING.md` directs, and the work list gets a row. The four prompts are saved in `client-material/prompts/`.

## Rejected options

- **Wait for each lesson's rebuild.** This was my first plan. You said the case work can go ahead for all lessons.
- **Edit alongside the Session 1 thread.** Both would write to the same changelog, decision log and work list.
- **Rebuild the scenes at the same time.** You want Session 1 finished as the model first.

## Proof

- `node scripts/test-clients.mjs` passes for all five clients and finds no Cole name on any lesson.
- `node scripts/verify-scenes.mjs` passes with its baseline unchanged: no scene lost, no page over its word limit.
- The full gate in `MAINTAINING.md` passes, less the retired Cole checks, which the handback lists.
- Screenshots of each lesson at desktop and phone width, then one fresh reviewer who did not build it.
- It ends on a pushed branch. No pull request and no merge until you ask.

## Flags

- **Medium: two rules need a dated exception.** `PEDAGOGY.md` says one family runs through every session, and that a case should be a household the least experienced student could serve within a year. Your decisions change both.
- **Not something I can check:** a live class, a real phone, a Zoom share, or links on your course site.
