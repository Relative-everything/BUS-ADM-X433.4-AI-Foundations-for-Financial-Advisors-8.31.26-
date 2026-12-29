# Plan: TRY-IT-OUT.md, the register of why each Try it out is there

Status: accepted by the instructor on 2026-12-29 (the card "Accept the plan", all sessions, Draft rows kept).
Written 2026-12-29 against branch `claude/project-thread-8g2biy` (730ad50 read; a14e323 is its tip).

## What you get

A new file at the repository root, `TRY-IT-OUT.md`, shaped like `ANALOGIES.md`: one row per Try it out,
grouped by session, kept in the same commit as the strip it describes.

| Column | Holds | Why |
|---|---|---|
| Section and strip id | `s9` exam hall, `#try-exam` | Ties the row to the page |
| Tests | The one idea the prompt puts to Claude | A strip that does not test its section's idea is the fault found most often in the research |
| Predict / Check for | The question asked before sending, and what to look for after | Wording says "check for", never "you will get" |
| Why this one | 40 words at most | The rationale you asked for |
| Sources | `SOURCES.md` keys | No second copy of a citation |
| Confidence | H, M, L, INF or GAP, as on the review page | Shows how each source was read |
| Status | Built, Draft (run sheet only) or Proposed | 8 rows are Built today (Session 1); the rest are Draft or Proposed |
| Last run | Date a person ran it on a signed-in Claude, and the plan (Free, Pro) | Every row starts at "never"; only you fill it |

The register holds no prompt text. The page stays the only copy of each prompt, as agreed with the building thread.

## Files the change touches

1. `TRY-IT-OUT.md` (new). Session 1 rows from the built strips; Sessions 0.1 and 2 to 5 rows from the review page's records, marked Draft or Proposed. A short head: the nine rules, and the "not checked" list.
2. `SOURCES.md`: a record for each cited source it does not already hold. I cite 27; at least the AI Fluency course and OWASP are there already. `last_verified` stays empty on every new record, because only you write it at a terminal. Each `retrieval_note` says how I read the source (full text, abstract only, search extract).
3. `scripts/verify-tryit-register.mjs` (new), added to the gate: every `details.try` on a served page has a Built row with the same id; every Built row has a strip; every source key exists in `SOURCES.md`; "Why this one" is 40 words or fewer.
4. `CLAUDE.md`: one row in the governing-files table. `MAINTAINING.md`: the layout line and a paragraph under "The lesson kit". `LESSON-DESIGN.md` 1.2 section 4 and `PEDAGOGY.md` 3.18: one sentence each pointing to the register. `PEDAGOGY.md` is yours, so that sentence is listed here for your say-so.
5. `CHANGELOG.md` and the rebuilt `changelog/index.html`; `docs/next-term/DECISIONS.md`; `docs/deferred-work.md` rows for (a) no prompt run on a real Claude, (b) sources read only as abstracts, (c) Sessions 2 to 5 rows are Draft until each rebuild.
6. `docs/changes/2026-12-29-try-it-out-register/handback.md`.

## What it does not touch

- No served page. No scene, no word count, no `scenes-baseline.json`, no fence.
- No prompt wording. The rewordings on the review page stay proposals for the thread "Add live Claude practice to modules".
- The Session 5 chart of AI improving over time. That is a served-page change and needs its own plan.
- No legal, tax or regulatory statement enters the register.

## Order and checks

- Starts when the repository is free (source links, then the trunk scene, are ahead), from the latest `main`, or from the Try it out branch if it has not merged. Branch: `claude/project-thread-g1redk`. The coordinator gives the D and DW numbers then.
- `sdlc-loop` governs. The full gate in `MAINTAINING.md` runs before the push, and I report its summary lines, red-by-design included.
- One fresh reviewer checks the register against the pages and the sources.
- Finishes on a pushed branch with a handback. No pull request and no merge unless you ask.

## Open points you may want to change

- Draft rows in a root file: Sessions 2 to 5 rows describe strips that do not exist yet. Alternative: Session 1 only now, the rest added at each rebuild. I recommend keeping them, marked Draft, because the rebuilds are when the rationale is needed.
- Three sources (Crouch 2004, Deslauriers 2019, the Anthropic index PDF) I could not read in full. Their rows say so.
