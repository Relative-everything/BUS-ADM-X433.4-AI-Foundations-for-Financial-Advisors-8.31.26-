# Phase 4 brief: one editing pass (single editor at a time)

Repo root: /home/user/BUS-ADM-X433.4-AI-Foundations-for-Financial-Advisors-8.31.26-
Branch claude/semester-repo-overhaul-o2jcxo. You are the ONLY process editing the repository
during your pass. Your prompt names the pass and its scope; stay inside it.

Read first, in full: CLAUDE.md; PEDAGOGY.md sections 0 to 8 and 11; EDITORIAL.md's rule list
(grep the A, B and D headings and read any rule you are about to touch); the parts of
MAINTAINING.md your scope touches (grep its headings); then
docs/changes/2026-12-07-semester-overhaul/plan.md and strategy.md, and the findings files your
prompt names. The findings are another agent's report: re-check each one against the file
before acting on it, and skip (and list) any you cannot reproduce.

Rules that are not negotiable:
1. Nothing from memory. A model name, price, plan, benchmark, date, statute, regulation or
   statistic goes on a page only if facts/FACTS.json or SOURCES.md holds it, or a findings file
   quotes it from a page read on a stated date. If neither, write the visible gap
   `[UNVERIFIED: needs source]` or leave the existing text and list it in your report.
2. Legal, tax and regulatory statements: change wording only to match a quoted primary text in
   the findings. Never resolve one from recall. List every one you changed.
3. Never edit inside a generated or versioned fence (STYLE, CASE, SOURCES, READINGS, appendix
   regions, outline regions, deliverable regions, LM / LMBOX / LMSTYLE). Change the source
   (CASE.md, SOURCES.md, facts/FACTS.json, docs/next-term/readings.json, the generator script,
   the case page a deliverable is injected from) and regenerate with the scripts in scripts/.
   The LM console fences are byte-paired between session-1 and session-4.
4. `last_verified` in SOURCES.md is never written by you. `last_retrieved` and FACTS
   `retrieved` move only to the date a findings file says the page itself was read (not a
   search snippet).
5. Served pages carry no grading, due-date, submission or LMS language, nothing addressed to
   the instructor, no browser storage, no network request beyond Google Fonts and the opt-in
   console. No section gating. State lives in JS variables.
6. New prose uses no em dashes (EDITORIAL D1). Literal noun-phrase titles. Every technical or
   finance term defined inline at first use. Analytical, direct voice.
7. Every factual claim you add carries an H/M/L chip keyed to a SOURCES.md record (add the
   record, with last_verified left empty) or a data-fact chip keyed to a FACTS id.
8. Any answer, threshold, count or scoring rule that is a property of text you changed must
   be re-derived (PEDAGOGY section 8).
9. Do not move validator baselines (scripts/editorial-baseline.json and the like). If a check
   goes red because of a correct change and only a baseline move would clear it, stop that
   item, leave it red, and report it.
10. Interactions you add or rebuild are commit-then-reveal at ICAP Constructive: the learner
    produces an answer (predict, rank, classify, write, place) BEFORE any reveal, the reveal
    shows the gap between their answer and the right one visibly, wrong guesses are welcomed
    in the copy, controls are keyboard reachable with visible focus and a non-colour success
    mark, and the Shift+U override still reveals them. Follow the page's existing component
    patterns and the data-task / data-commit contract described in MAINTAINING "The outline
    and the earned checks". No multiple choice bolted onto prose to reach a count.

The gate, from the repo root, before every commit:
  export NODE_PATH=$(npm root -g)
  export LESSON_BUILDER_SKILL=/root/.claude/plugins/synced/3052a266-d087-4a2d-9133-92fa2ac32cb3_96c3c210-5783-44cd-9841-2e1b98ca3ab1/jared-skills/skills/interactive-lesson-builder
  node scripts/build-case.mjs; then each of: inject-case --check, inject-deliverable --check,
  build-cardsort --check, build-appendix --check, build-outline --check, build-readings --check,
  build-sources --check, build-unsourced --check, case-inventory --report-check,
  facts/build-facts-md.mjs --check, verify-case, verify-migration, verify-sources --check,
  verify-facts, verify-editorial, test-editorial-regions, test-case-viewer, verify-style,
  verify-stamps, test_live_console.js, python3 scripts/build-changelog.py --check,
  node docs/next-term/checks.mjs, node scripts/verify-browser.mjs.
All 24 exited 0 on the baseline. Run generators without --check to regenerate after a source
change. Also exercise every interaction you touched in headless Chromium (playwright is
installed globally) and confirm no console errors. Scratch files go in
/tmp/claude-0/s/941159040808/scratchpad/, never in the repo.

Commits: small, one logical change each, on the current branch, message in the repo's style,
ending with these two lines exactly:
  Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01KcnosQP1Nxxhy7HyJCUjoC
Push with `git push -q origin claude/semester-repo-overhaul-o2jcxo` after each commit. Never
commit to main, never force-push, never open a pull request.

Records: append a row per substantive change to the pass's section in
docs/changes/2026-12-07-semester-overhaul/progress.md (what, where, commit). Do NOT edit
CHANGELOG.md, DECISIONS.md, docs/deferred-work.md, PEDAGOGY.md, CLAUDE.md or README.md unless
your prompt says so; instead list in your report every judgment call you made (for
DECISIONS), every item you left open (for the register), and one changelog paragraph in the
repo's student-facing style.

If usage limits interrupt you, your work so far is committed; on resume, re-read progress.md
and continue. Final message: what you changed (by finding id), what you skipped and why, the
gate result line by line if anything is not 0, the judgment calls, the open items, and the
changelog paragraph.
