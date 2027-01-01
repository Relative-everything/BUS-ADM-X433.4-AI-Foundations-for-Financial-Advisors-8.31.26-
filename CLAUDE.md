# CLAUDE.md

A pointer, not a rulebook. Everything binding lives in the files below; read them
before editing, in this order of precedence (PEDAGOGY.md §0 states it).

**Any work on a lesson page, a redesign, a trim, an audit or a fix, starts by reading
`LESSON-DESIGN.md` in full.** The course has one through-line: each AI idea is taught through
something the learner already knows, worked by hand. Earlier rounds kept undoing that by accident.

| File | Governs |
|---|---|
| `PEDAGOGY.md` | Learning design: what a lesson must do and why. §1 non-negotiables win; §4 parameters next. Instructor-owned. |
| `LESSON-DESIGN.md` | What a learner sees and does: the analogy contract, scenes, the lift, word caps, and §8, what may not be undone. |
| `ANALOGIES.md` | The familiar thing for each core section, all six lessons. Update the row with the scene. |
| `TRY-IT-OUT.md` | Why each "Try it out" is there, with its sources and the date it was last run on a real Claude. Update the row with the strip; it holds no prompt text. |
| `MAINTAINING.md` | Repo mechanics: layout, validators, the pre-push gate, the purge list, the client and sources pipelines, the live-console rules. |
| `EDITORIAL.md` | Prose and markup rules: dashes (D1: no new em dashes), chips, quotation, the editorial baseline and its ratchets. |
| `CLIENTS.md` | The five invented clients, one per session, each with one question and a worked answer. Edit here and run `build-clients`; never retype a figure. The Cole family is retired: no served page may name it. |
| `facts/FACTS.json` | Every volatile external fact. Cite with `data-fact`; re-verify the week before each session. |
| `SOURCES.md` | Every cited source. Footers are generated from it; `last_verified` is written only by a human at a terminal. |
| `docs/deferred-work.md` | The single register of open work. Off-site term tasks live in `instructor-notes/term-start-checklist.md`. |
| `docs/design/meridian/REFERENCE.md` | The reference standard for a rebuilt lesson: the parts of a section, thirteen rules learned on Session 1, the sign-off list. `section-starter.html` beside it is one wired section to copy; `scripts/test-reference.mjs` holds both. |
| `docs/design/WHY.md` | Why each December 2026 design choice was made, in the instructor's words: what it replaced, where it lives, how far it reaches. Read it before proposing to change one. |
| `docs/design/meridian/` | The Meridian design system, applied to every styled page on 2026-11-16: design rules, the style sheets the STYLE fence is built from (`assets/`), the outline script and its commit map, the migration record and the audits. |

Working rules that bite most often:

- Served pages (`index.html`, `session-*/index.html`) carry no grading, due-date, submission or LMS language, no text addressing the instructor, no browser storage, and no external request beyond Google Fonts and the opt-in live console.
- Never edit inside a generated or versioned fence (`STYLE`, `CLIENT`, `CLIENTFILE`, `SOURCES`, `READINGS`, appendix regions, `LM`/`LMBOX`/`LMSTYLE`). Change the source and regenerate; the console's `LM` and `LMSTYLE` fences are byte-paired between Sessions 1 and 4 (the box, `LMBOX`, is in Session 1 only).
- Run the gate before pushing: `NODE_PATH=$(npm root -g)` plus the skill path variables, then every `verify-*`, `test-*`, `build-* --check` script in `scripts/`, `docs/next-term/checks.mjs`, `verify-browser.mjs`, and `docs/design/meridian/test-outline.mjs`. Run `test-lesson-scenes` and `test-reference` with no other browser open. MAINTAINING lists what is red by design.
- Never remove or hide a scene, raise words in view, or change `scripts/scenes-baseline.json` without the instructor's say-so. A trim, a fact pass or a minutes change is not say-so.
- For a new scene, offer the instructor three familiar things, your pick first. A row marked Accepted or Built in `ANALOGIES.md` is settled: do not offer it again.
- A finished lesson gets one fresh reviewer who did not build it. No other subagents unless the instructor asks.
- Record every substantive change in `CHANGELOG.md` and rebuild `changelog/index.html`; every judgment call in `docs/next-term/DECISIONS.md`; every open item as a register row.
- The Fall 2026 change folders under `docs/changes/` are history and read red against the 2027 pages by design.
