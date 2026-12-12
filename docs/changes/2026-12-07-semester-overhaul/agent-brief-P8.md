# Phase 8 brief: fix pass from the independent reviews (single editor at a time)

Everything in agent-brief-P4.md applies (rules 1 to 10, the gate, the trailer lines, small
labelled commits, `git add` on your own paths only). Read it first. This brief adds the fix
scope and two instructor decisions taken by question tool on 2026-12-10.

Inputs: the P7 findings file for your pages; findings/P7-cohesion.md (rows that name your
pages, and section e, the control standard); pass-handbacks.md for your pages.

Fix every severity 2 row. Fix every severity 3 row that is a page defect you can reproduce;
list (do not fix) rows that need an instructor ruling, an API key, or a shared generator the
closing pass owns (case-map SVG, hub, README, CLAUDE.md, MAINTAINING.md).

## Decision 1: cut to fit the core (instructor, 2026-12-10)

Core minutes stay at the PEDAGOGY section 4 targets (about 60; Session 5 about 45; Session 0.1
is a setup page whose printed total must be honest). Do not raise a core chip to match the
work. Instead move work out of the timed core until it fits, measured the reviewers' way:
visible words outside closed details at 200 words a minute, plus each task's stated time.
Nothing is deleted. In order of preference: (1) prose that explains the key moves inside the
reveal (it is then read after the commit, and only the part the learner needs); (2) secondary
steps, extra examples and copyable artefacts go into a closed details element labelled by what
it holds; (3) a whole secondary activity moves to the appendix with a back-link. A safety
warning stays visible. Report per section: words visible before and after, task minutes, and
the measured total. Appendix sections and case pages are not cut: reprint their chips and
totals to the measured figure, and update every place the total is printed (header, budget
table, instructor notes, hub card if it prints one; list hub changes for the closing pass).

## Decision 2: one control standard everywhere (instructor, 2026-12-10)

Apply P7-cohesion section e's recommended standard on every task of every lesson and case page
in your scope:
- One lock wording and one behaviour on an incomplete answer (the lock names what is missing;
  it does not silently stay disabled).
- An on-screen "Show without answering" control on every task; it opens the key for good and
  earns no outline check and no work-along cue.
- Shift+U: one-way (never toggles off), with a permanent label in the top bar, on all six
  lessons; added to the five case pages with the same behaviour. It earns no outline check and
  ticks no cue.
- A commit made through any on-page route (a timeline pin, a list, a button) earns its check;
  nothing calls `.click()` by script on a commit control.
- No reveal table hides a column inside an unmarked scrolling box at 390 px: stack the rows
  under about 600 px, or give the wrapper a visible cue and `tabindex="0"`.
- Tap targets at least 40 px high at 390 px on pick rows and mini buttons.
If a shared style or script fence must change to do this, change its source and regenerate all
pages; say so in your report.

## Also

- Regulatory quotations are fixed only to the text recorded in SOURCES.md, FACTS or a findings
  file; sentences around a quotation are cut back to what the quotation says.
- The outline test `docs/design/meridian/test-outline.mjs` is part of your gate from now on.
- Append a "## Pass H" (or the letter your prompt gives) section to progress.md and
  pass-handbacks.md. Hand back in the P4 format, plus the per-section minutes table.

## Standing rules added by the coordinator, 2026-12-10 (binding on Passes H to L and later)

1. **Commit trailers** are now these two lines (they replace the lines in agent-brief-P4.md):
   `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` and
   `Claude-Session: https://claude.ai/code/session_01KcnosQP1Nxxhy7HyJCUjoC`.
2. **Reference implementation of Decision 2** is `session-5/index.html` and `cases/case-5.html` as
   rebuilt in Pass G. Copy its wording and mechanics exactly. Its Shift+U label (positioned over the
   generated top bar from 860 px up, hidden below, where a phone has no Shift key) meets the
   recommended standard in `findings/P7-cohesion.md` e.3 ("visible at 1280 px"). Do every change
   that table lists for your pages.
3. **Vocabulary**: apply the proposed fix of every row V-01 to V-13 in `findings/P7-cohesion.md` a.2
   that names your pages. One term, one wording, across the semester; a later page marks a callback
   with the session that taught it.
4. **Bridges rest on prior core content.** PEDAGOGY 3.13 makes the appendix optional depth, so a
   bridge item on appendix-only content tests what many learners never saw. Rewrite any bridge item
   that rests on an appendix section to rest on that session's core, with the answer that page gives
   today. Bridge format is pending the instructor (see "Instructor answers"); until answered, keep each
   page's existing format.
5. **Closing pointers**: each lesson ends with a pointer to what the next session actually opens with,
   as that page is now (`findings/P7-cohesion.md` b.2).
6. **Repeated appendix exercises** (`findings/P7-cohesion.md` f.2, F-01 to F-04): make the later
   exercise build on the earlier one (cite the earlier result, then extend it), not restart it.
7. **Assignment language**: CLAUDE.md bars grading, due-date, submission and LMS language on served
   pages. Reword requirement language ("Three cited sources minimum", "Homework 1", "Assignment" card
   headings, "Upload to the course site") to describe the work and good practice, with no requirement,
   due date or submission step. Log each.
8. **Case 4 naming**: PEDAGOGY 1.13 ("Teach pseudonymize, not anonymize ... student-facing materials
   say so explicitly"). Rename "De-Identified" to "Pseudonymized" wherever Case 4's title is printed
   on a page in your scope (list the hub card for the closing pass), unless the case's teaching point
   depends on "de-identified" being the firm's own mistaken label; then keep it in quotation marks as
   that label and say so on the page.
9. **Break length**: PEDAGOGY section 4 disagrees with itself (the "Mid-session break" row says 10
   minutes; the allocation row's rationale says "15 break"). Pending the instructor. Until answered,
   make each page and its notes agree on 10, the figure in the break row.
10. **Regulation S-P, 72 hours**: FACTS `reg-sp-compliance` closes the quotation early. The first pass
    that touches it (Pass J) corrects the FACTS value to the clause as recorded in SOURCES
    `src-regsp`, regenerates, and every page and note that quotes it follows.
11. **Gate reds at your start**: if the gate is red when you start for a reason outside your scope,
    record it, fix it only if it is trivial and mechanical, and report it. `test-editorial-regions` T7
    may be red for any page whose em-dash count fell in an earlier pass; the coordinator re-records
    those under the instructor's standing instruction. Never edit `scripts/editorial-baseline.json`.
12. **Read this brief again before your final commit**: instructor answers are appended below while
    passes run, and they override.

## Instructor answers

Given by question tool on 2026-12-10. These override the standing rules above where they differ.

1. **Break: 10 minutes** on every page and every note (replaces the "until answered" part of standing
   rule 9). The correction to PEDAGOGY section 4's allocation-row rationale is proposed at handback.
2. **Bridges: multiple choice on every bridge, Sessions 1 to 5** (Sessions 1, 2 and 3 convert from
   free recall; Sessions 4 and 5 align). Reference component: the Session 5 bridge as Pass G built it.
   Four items (PEDAGOGY section 4), each one pick among four options resting on that session's CORE
   (standing rule 4), with the answer that page gives. Every wrong option is a diagnostic distractor:
   it names a specific, plausible misconception, and its feedback says which and points to where the
   earlier page teaches it. The reveal shows the learner's pick beside the key, per the control
   standard. Each item is written so it can also run as a live poll; the instructor notes give each
   bridge a poll line with a decision rule in the form PEDAGOGY's poll section uses.
3. **Task count: keep one commit-then-reveal task per section.** Do not merge or remove tasks to reach
   PEDAGOGY section 4's 13 to 15 band; the coordinator proposes the band amendment at handback.
4. **Case 5, form of address: the third person is accepted.** The task block `#preTask` in
   `cases/case-5.html` is the prompt as sent for the 2026-10-12 capture (prompt sha256
   a8d11455f8e1), so it stays verbatim: editing it would misstate what the model was asked. Pass L
   instead: removes the learner task "find the instruction the draft breaks" with its lock, reveal,
   outline and cue wiring; rewrites the "form of address" bullet and every other place that calls the
   third person a miss so the case records that the reviewer accepted the draft as written in the
   third person although the task asked for "you"; regenerates the lesson's copy; updates the
   instructor notes. The coordinator adds the week-before item: the next capture uses a task version 4
   without "Address them as 'you'", so prompt and draft agree.
